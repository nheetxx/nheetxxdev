import type { Metadata } from "next";
import { ProjectGrid } from "@/components/sections/ProjectGrid";
import { Certificates } from "@/components/sections/Certificates";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = { title: "Portofolio" };

export default function Page() {
  return (
    <>
      <Certificates />
      <ProjectGrid projects={projects} />
    </>
  );
}
