import Image from "next/image";
import { capabilities } from "@/lib/site";
import { Reveal } from "./reveal";

export function Capabilities() {
  return (
    <section id="capabilities" className="bg-ink px-5 py-24 text-white sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="section-heading max-w-3xl text-white">
            Craft that shows in the finished garment
          </h2>
          <p className="mt-5 max-w-[65ch] text-[1.0625rem] leading-7 text-white/72">
            Fabric choice, embroidery, wash, and inspection sit inside the same
            production conversation, so a collection keeps its character from
            sample to shipment.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {capabilities.map((item, index) => (
            <Reveal
              key={item.title}
              variant="clip"
              delay={index * 90}
              slow
              className={index === 0 ? "md:col-span-2" : ""}
            >
              <article className="capability-card group overflow-hidden rounded-[1.6rem] bg-white/5">
                <div
                  className={`fabric-frame relative ${index === 0 ? "aspect-[16/8]" : "aspect-[16/10]"}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes={index === 0 ? "(max-width: 1280px) 100vw, 80rem" : "(max-width: 768px) 100vw, 50vw"}
                    className="object-cover"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-[1.7rem] tracking-[-0.03em]">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[65ch] text-[1.0625rem] leading-7 text-white/72">
                    {item.copy}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
