import { compliance } from "@/lib/site";
import { Reveal } from "./reveal";

export function Compliance() {
  return (
    <section id="compliance" className="section bg-paper">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <h2 className="heading lg:sticky lg:top-32">{compliance.heading}</h2>
        </Reveal>

        <ul className="border-t border-ink/20 lg:col-span-7">
          {compliance.items.map((item) => (
            <li key={item.name} className="border-b border-ink/20 py-7 lg:py-9">
              <Reveal className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                <h3 className="title">{item.name}</h3>
                <div>
                  {item.detail ? <p className="text-muted">{item.detail}</p> : null}
                  {item.points ? (
                    <ul className="space-y-1 text-muted">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  ) : null}
                  {item.status ? (
                    <p className="stitched-label mt-3">{item.status}</p>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
