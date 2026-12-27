import Image from "next/image";
import { collections } from "@/lib/site";
import { Reveal } from "./reveal";

export function Collections() {
  return (
    <section id="collections" className="bg-paper px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="section-heading max-w-3xl">
            Three garment worlds, one manufacturing partner
          </h2>
          <p className="body-copy mt-5">
            Sukara develops and produces clothing across babywear, childrenswear,
            and ladieswear, with fabric, fit, and finish treated as part of the
            same brief.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {collections.map((item, index) => (
            <Reveal
              key={item.id}
              variant="clip"
              delay={index * 80}
            >
              <article className="collection-card group">
                <div className="fabric-frame relative rounded-[1.6rem] bg-white">
                  <div className="relative aspect-[4/5]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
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
          ))}
        </div>
      </div>
    </section>
  );
}
