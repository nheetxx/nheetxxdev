import { certificates } from "@/lib/data/skillset";
import { isSafeHttpsUrl } from "@/lib/validate";

export function Certificates() {
  return (
    <section
      aria-labelledby="portfolio-title"
      className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 pt-12 pb-6 sm:px-10 sm:pt-16 sm:pb-8 lg:mx-0 lg:px-12 lg:pt-20 lg:pb-10"
    >
      <header className="border-b border-line pb-6">
        <h1 id="portfolio-title" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Portofolio
        </h1>
        <p className="mt-2 text-sm text-muted">Certificates, security recognition, and selected projects.</p>
      </header>

      <section aria-labelledby="certificates-title" className="flex flex-col gap-5">
        <div>
          <h2 id="certificates-title" className="text-2xl font-semibold tracking-tight">
            Certificates
          </h2>
          <p className="mt-2 text-sm text-muted">Certificates and recognition for learning, participation, and responsible vulnerability reporting.</p>
        </div>

        {certificates.length > 0 ? (
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {certificates.map((certificate) => (
              <li key={`${certificate.title}-${certificate.issuer}`}>
                <article className="terminal-window h-full border border-line bg-surface">
                  {certificate.image ? (
                    <img src={certificate.image} alt={`${certificate.title} certificate`} className="aspect-video w-full bg-bg object-contain" />
                  ) : (
                    <div className="grid aspect-video place-items-center bg-bg text-sm text-muted">
                      Certificate image coming soon
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-semibold">{certificate.title}</h3>
                    <p className="mt-1 text-sm text-muted">
                      {certificate.issuer} · {certificate.date}
                    </p>
                    {certificate.hallOfFameUrl && isSafeHttpsUrl(certificate.hallOfFameUrl) && (
                      <a
                        href={certificate.hallOfFameUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block text-sm text-accent hover:underline"
                      >
                        View Hall of Fame
                      </a>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="terminal-window w-full border border-dashed border-line bg-surface p-6">
            <p className="font-medium">Still empty</p>
          </div>
        )}
      </section>
    </section>
  );
}
