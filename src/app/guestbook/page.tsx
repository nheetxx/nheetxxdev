import { Guestbook } from "@/components/guestbook/Guestbook";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata(
  "Guestbook",
  "Leave a public message for Fajarin Naufal Al Ghazir. Sign in with Google or GitHub to post.",
  "/guestbook/",
  true,
);

export default function GuestbookPage() {
  return <Guestbook />;
}
