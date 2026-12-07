import { CONTACT_EMAIL } from "@/lib/site";
import {
  MIN_FILL_MS,
  NAME_MAX,
  normalizeContact,
  validateContact,
} from "@/site/contact/validation";

// Envoi du formulaire de la popup de contact (docs/BRIEF.md, « Popup de contact, décisions du 2026-12-06 »).
//   POST /api/contact   Content-Type: application/json   (16 Ko au plus)
//   { "name": "…", "email": "…", "message": "…", "contact_ref": "", "startedAt": 1765000000000, "locale": "fr" }
// Réponses : 200 { ok: true } ; 400 corps invalide ou envoi trop rapide (TOO_FAST) ; 413 corps trop gros ;
// 415 pas du JSON ; 429 trop d'envois depuis cette IP ; 502 échec du service d'envoi ; 503 envoi non configuré.
// `contact_ref` est le champ piège (nom volontairement non standard, que l'autoremplissage ne vise pas).
//
// Envoi par l'API HTTP de Resend (https://resend.com/docs/api-reference/emails/send-email), sans dépendance :
//   RESEND_API_KEY  obligatoire, sinon 503 (la popup affiche alors l'adresse e-mail en repli) ;
//   CONTACT_TO      facultatif, destinataire (par défaut CONTACT_EMAIL) ;
//   CONTACT_FROM    facultatif, expéditeur (par défaut l'adresse de test de Resend, valable sans domaine vérifié,
//                   qui n'envoie qu'à l'adresse du compte Resend).
// Le visiteur reçoit la réponse par « Répondre » (reply_to). Corps en texte brut, jamais de HTML.
// Rien n'est stocké ni journalisé du contenu des messages. Variables vides = non définies (voir .env.example).

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RESEND_URL = "https://api.resend.com/emails";
const MAX_BODY_BYTES = 16 * 1024;
const RESEND_TIMEOUT_MS = 10_000;

// Limite par IP : 5 envois par fenêtre glissante de 10 minutes. Mémoire du processus, donc PAR INSTANCE :
// sur Vercel, chaque instance de fonction a son propre compteur (et le perd à l'arrêt). C'est un frein simple
// contre les rafales, pas une garantie globale ; une limite partagée demanderait un stockage externe.
// Seuls les envois valides réellement tentés comptent ; un créneau est rendu si l'envoi échoue (502).
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_KEYS = 5000;
const hits = new Map<string, number[]>();

/** Réserve un envoi pour cette IP (contrôle et écriture dans le même tour synchrone, sans course). */
function takeSlot(ip: string, now: number): boolean {
  if (hits.size > RATE_MAX_KEYS) {
    for (const [key, times] of hits) if (times[times.length - 1] <= now - RATE_WINDOW_MS) hits.delete(key);
    if (hits.size > RATE_MAX_KEYS) hits.clear();
  }
  const recent = (hits.get(ip) ?? []).filter((t) => t > now - RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

/** Rend le créneau réservé par takeSlot (envoi échoué : le visiteur peut réessayer sans être pénalisé). */
function releaseSlot(ip: string, at: number) {
  const times = hits.get(ip);
  const i = times?.indexOf(at) ?? -1;
  if (times && i >= 0) times.splice(i, 1);
}

/**
 * IP du visiteur. x-real-ip et x-forwarded-for ne sont fiables que derrière Vercel, qui les réécrit avec l'IP
 * réelle (un client ne peut pas les falsifier). Ailleurs (next start en direct), un client peut les forger.
 * Sans aucun de ces en-têtes, tous les visiteurs partagent le même seau « unknown ».
 */
function clientIp(request: Request): string {
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || "unknown";
}

/** Lit le corps en s'arrêtant dès qu'il dépasse la limite (un Content-Length absent ou faux ne suffit pas à passer). */
async function readBody(request: Request, limit: number): Promise<string | null> {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return new TextDecoder().decode(Buffer.concat(chunks));
}

const json = (status: number, body: Record<string, unknown>) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });
const ok = () => json(200, { ok: true });

export async function POST(request: Request) {
  const type = request.headers.get("content-type") ?? "";
  if (!/^application\/json(?:\s*;|$)/i.test(type.trim())) return json(415, { error: "UNSUPPORTED_MEDIA_TYPE" });
  const declared = Number(request.headers.get("content-length"));
  if (declared > MAX_BODY_BYTES) return json(413, { error: "PAYLOAD_TOO_LARGE" });

  const raw = await readBody(request, MAX_BODY_BYTES);
  if (raw === null) return json(413, { error: "PAYLOAD_TOO_LARGE" });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: "INVALID_JSON" });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json(400, { error: "INVALID_BODY" });
  const { name, email, message, contact_ref: trap, startedAt, locale } = body as Record<string, unknown>;

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return json(400, { error: "INVALID_BODY" });
  }
  if (trap !== undefined && typeof trap !== "string") return json(400, { error: "INVALID_BODY" });
  if (typeof startedAt !== "number" || !Number.isFinite(startedAt)) return json(400, { error: "INVALID_BODY" });
  if (locale !== "fr" && locale !== "en") return json(400, { error: "INVALID_BODY" });

  const values = normalizeContact({ name, email, message });
  const errors = validateContact(values);
  // Nom trop long : pas de message côté popup (le champ porte maxLength), seulement un refus ici.
  const fields = Object.keys(errors);
  if (values.name.length > NAME_MAX && !errors.name) fields.unshift("name");
  if (fields.length > 0) return json(400, { error: "INVALID_FIELDS", fields });

  // Champ piège rempli : réponse identique à un succès, rien n'est envoyé (seul cas de succès muet).
  if ((trap ?? "").trim() !== "") return ok();

  // Envoi moins de 3 s après l'ouverture : refus explicite (la popup affiche l'erreur « network » avec
  // l'adresse e-mail, les champs restent remplis, un nouvel essai passe). `startedAt` vient de l'horloge
  // du visiteur : un écart négatif (horloge en avance) n'est pas jugé.
  const now = Date.now();
  const elapsed = now - startedAt;
  if (elapsed >= 0 && elapsed < MIN_FILL_MS) return json(400, { error: "TOO_FAST" });

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return json(503, { error: "NOT_CONFIGURED" });

  const ip = clientIp(request);
  if (!takeSlot(ip, now)) return json(429, { error: "RATE_LIMITED" });

  const text = [
    `Nom : ${values.name}`,
    `E-mail : ${values.email}`,
    `Langue de la page : ${locale === "fr" ? "français" : "anglais"}`,
    "",
    "Message :",
    "",
    values.message,
    "",
    "--",
    "Envoyé depuis le formulaire de contact de jack0237.com. Répondez à cet e-mail pour écrire à la personne.",
  ].join("\n");

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO || CONTACT_EMAIL,
        reply_to: values.email,
        subject: `[jack0237.com] Message de ${values.name}`,
        text,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });
    if (!res.ok) {
      // Statut seulement : ni le contenu du message ni la réponse de Resend (qui peut le citer).
      console.error(`[api/contact] envoi refusé par Resend (HTTP ${res.status})`);
      releaseSlot(ip, now);
      return json(502, { error: "SEND_FAILED" });
    }
  } catch (error) {
    console.error(`[api/contact] Resend injoignable (${error instanceof Error ? error.name : "erreur"})`);
    releaseSlot(ip, now);
    return json(502, { error: "SEND_FAILED" });
  }
  return ok();
}
