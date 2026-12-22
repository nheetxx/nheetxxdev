import { Experience } from "@/components/sections/Experience";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Experience",
  "Explore the education and cybersecurity learning journey of Fajarin Naufal Al Ghazir at Universitas Trunojoyo Madura.",
  "/experience/",
);

export default function Page() {
  return <Experience />;
}
