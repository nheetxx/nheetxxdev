import { About } from "@/components/sections/About";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "About",
  "Learn about Fajarin Naufal Al Ghazir, an Information Systems student focused on cybersecurity, ethical hacking, and responsible vulnerability disclosure.",
  "/about/",
);

export default function Page() {
  return <About />;
}
