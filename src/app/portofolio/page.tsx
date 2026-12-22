import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Certificates } from "@/components/sections/Certificates";
import { projects } from "@/lib/data/projects";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Portfolio",
  "Certificates, responsible vulnerability disclosure recognition, Hall of Fame links, and selected projects by Fajarin Naufal Al Ghazir.",
  "/portofolio/",
);

export default function Page() {
  return (
    <>
      <Certificates />
      <ProjectGrid projects={projects} />
    </>
  );
}
