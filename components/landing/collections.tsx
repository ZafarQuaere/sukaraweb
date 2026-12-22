import Image from "next/image";
import { collections } from "@/lib/site";
import { Reveal } from "./reveal";

export function Collections() {
  return (
    <section id="collections" className="bg-paper px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="section-heading max-w-3xl">
            Four garment worlds, one manufacturing partner
          </h2>
          <p className="body-copy mt-5">
            Sukara develops and produces clothing across babywear, childrenswear,
            ladieswear, and sportswear, with fabric, fit, and finish treated as
            part of the same brief.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-12">
          {collections.map((item, index) => {
            const wide = index === 0 || index === 3;
            return (
              <Reveal
                key={item.id}
                variant="clip"
                delay={index * 80}
                className={wide ? "md:col-span-7" : "md:col-span-5"}
              >
                <article className="collection-card group">
                  <div className="fabric-frame relative rounded-[1.6rem] bg-white">
                    <div
                      className={`relative ${wide ? "aspect-[5/4]" : "aspect-[4/5]"}`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <h3 className="collection-title mt-5 font-display text-[1.7rem] tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="body-copy mt-2">{item.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
