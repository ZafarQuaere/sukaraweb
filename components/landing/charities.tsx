import { charities } from "@/lib/site";
import { Reveal } from "./reveal";
import { StitchLine } from "./stitch-line";

export function Charities() {
  return (
    <section id="charities" className="pb-[5.5rem] lg:pb-36">
      <div className="shell">
        <StitchLine needle />
        <div className="mt-[5.5rem] grid gap-10 lg:mt-36 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h2 className="heading max-w-[9ch]">{charities.heading}</h2>
            <p className="body-copy mt-6 max-w-[36ch]">{charities.note}</p>
          </Reveal>

          <div className="border-t border-line lg:col-span-7">
            {charities.items.map((charity) => (
              <details key={charity.name} className="charity border-b border-line">
                <summary>
                  <h3 className="title">{charity.name}</h3>
                  <span aria-hidden="true" className="charity-icon" />
                </summary>
                <div className="space-y-4 pb-9">
                  {charity.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="body-copy">
                      {paragraph}
                    </p>
                  ))}
                  {charity.link ? (
                    <p>
                      <a href={charity.link.href} className="text-link" rel="noopener">
                        Visit {charity.link.label}
                      </a>
                    </p>
                  ) : null}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
