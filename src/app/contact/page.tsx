import { Contact } from "@/components/sections/Contact";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Contact",
  "Contact Fajarin Naufal Al Ghazir about responsible security testing, cybersecurity, or web development.",
  "/contact/",
);

export default function Page() {
  return <Contact />;
}
