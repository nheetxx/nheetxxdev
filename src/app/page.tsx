import Link from "next/link";
import { Hero } from "@/components/sections/Hero";
import { certificates } from "@/lib/data/skillset";
import { profile } from "@/lib/data/profile";
import { siteUrl } from "@/lib/seo";

export default function HomePage() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    image: new URL(profile.imageUrl, siteUrl).toString(),
    jobTitle: "Information Systems Student",
    description: profile.tagline,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Pamekasan",
      addressRegion: "East Java",
      addressCountry: "ID",
    },
    affiliation: {
      "@type": "EducationalOrganization",
      name: "Universitas Trunojoyo Madura",
    },
    sameAs: profile.socials.map((social) => social.href),
    knowsAbout: [
      "Cybersecurity",
      "Ethical hacking",
      "Responsible vulnerability disclosure",
      "Web development",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <section
        aria-labelledby="home-focus-title"
        className="mx-auto w-full max-w-5xl px-6 pb-12 sm:px-10 lg:mx-0 lg:px-8 lg:pb-16"
      >
        <article className="border-t border-line pt-8">
          <h2 id="home-focus-title" className="text-2xl font-semibold tracking-tight">
            Cybersecurity &amp; responsible disclosure
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            As an Information Systems student at Universitas Trunojoyo Madura, I’m
            developing my skills in cybersecurity and ethical hacking through web
            and systems projects, practical exercises, and responsible vulnerability
            reporting.
          </p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
            My work has received recognition from detikcom, Diskominfo Kutai
            Kartanegara, and Sumedang CSIRT.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {certificates
              .filter((certificate) => certificate.hallOfFameUrl)
              .map((certificate) => (
                <li key={certificate.issuer}>
                  <a
                    href={certificate.hallOfFameUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                  >
                    {certificate.issuer} Hall of Fame
                  </a>
                </li>
              ))}
            <li>
              <Link href="/portofolio/" className="text-accent hover:underline">
                Certificates and projects
              </Link>
            </li>
            <li>
              <Link href="/experience/" className="text-accent hover:underline">
                Education
              </Link>
            </li>
          </ul>
        </article>
      </section>
    </>
  );
}
