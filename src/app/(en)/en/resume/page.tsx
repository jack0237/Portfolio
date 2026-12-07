import { ResumePage } from "@/site/resume/ResumePage";
import { resumeMetadata } from "@/site/metadata";

// Page CV (lot 3) : contenu géré dans le code (dictionnaires), page statique.
// /certifications redirige ici (next.config.ts) : aucune certification publiée.
export const metadata = resumeMetadata("en");

export default function Page() {
  return <ResumePage locale="en" />;
}
