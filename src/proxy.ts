import { NextResponse, type NextRequest } from "next/server";

// Article à l'URL mal encodée (`/blog/%E0%A4%A`, `/blog/%ZZ`) : le rendu de la route dynamique /blog/[id]
// décode le paramètre depuis l'URL d'origine (route-matcher.js), lève une DecodeError avant d'appeler la
// page, puis cherche une route /400 qui n'existe pas en App Router : 500 en texte brut. Une réécriture vers
// /blog/<id invalide> ne suffit pas (le paramètre est toujours lu dans l'URL d'origine) : on réécrit donc
// vers un chemin statique inexistant, qui rend la 404 du site (global-not-found) avec le statut 404.
export function proxy(request: NextRequest) {
  try {
    decodeURIComponent(request.nextUrl.pathname);
    return NextResponse.next();
  } catch {
    return NextResponse.rewrite(new URL("/__introuvable", request.url));
  }
}

export const config = { matcher: "/blog/:path+" };
