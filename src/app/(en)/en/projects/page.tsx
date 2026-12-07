import { ProjectsPage } from "@/site/projects/ProjectsPage";
import { projectsMetadata } from "@/site/metadata";

// Page Projets (lot 2) : liste gérée dans le code (dictionnaires), page statique.
export const metadata = projectsMetadata("en");

export default function Page() {
  return <ProjectsPage locale="en" />;
}
