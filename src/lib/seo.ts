import type { Metadata } from "next";

export const siteName = "Fajarin Naufal Al Ghazir";
export const siteUrl = "https://fajarinnaufal.vercel.app";
export const homeTitle = `${siteName} | Cybersecurity & Ethical Hacking`;
export const siteDescription =
  "Information Systems student at Universitas Trunojoyo Madura focused on cybersecurity, ethical hacking, web development, and responsible vulnerability disclosure.";

export function createPageMetadata(
  title: string,
  description: string,
  path: string,
  noIndex = false,
): Metadata {
  const fullTitle = `${title} | ${siteName}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
