import { ethics, photos } from "@/lib/site";
import { Photo } from "./photo";
import { Reveal } from "./reveal";

export function Ethics() {
  return (
    <section id="ethics" className="section">
      <div className="shell">
        <Reveal>
          <h2 className="heading max-w-[14ch]">{ethics.heading}</h2>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <Photo
            photo={photos.fabricStore}
            aspect="aspect-[4/3] lg:aspect-[4/5]"
            position="object-[48%_center]"
            sizes="(min-width: 1024px) 56vw, 100vw"
            caption="Fabric store"
            className="lg:col-span-5"
          />
          <Reveal className="lg:col-span-7 lg:pl-8" delay={80}>
            <p className="lead">{ethics.lead}</p>
            <div className="mt-8 space-y-5">
              {ethics.background.map((paragraph) => (
                <p key={paragraph} className="body-copy">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <ol className="mt-16 border-t border-line lg:mt-28">
          {ethics.commitments.map((item, index) => (
            <li key={item.title} className="border-b border-line py-8 lg:py-10">
              <Reveal className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-3 lg:grid-cols-12 lg:gap-x-12">
                <span aria-hidden="true" className="title text-red lg:col-span-1">
                  {index + 1}
                </span>
                <h3 className="title lg:col-span-5">{item.title}</h3>
                <div className="col-start-2 lg:col-span-6 lg:col-start-auto">
                  <p className="body-copy">{item.copy}</p>
                  {"link" in item ? (
                    <a href={item.link.href} className="text-link mt-3 inline-block">
                      {item.link.label}
                    </a>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
