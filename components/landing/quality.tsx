import Image from "next/image";
import { photos, quality } from "@/lib/site";
import { Reveal } from "./reveal";
import { StitchLine } from "./stitch-line";

export function Quality() {
  return (
    <section id="quality" className="on-ink bg-ink text-white">
      <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/9]">
        <Image
          src={photos.sewingFloor.src}
          alt={photos.sewingFloor.alt}
          fill
          sizes="100vw"
          className="object-cover object-[center_62%]"
        />
      </div>

      <div className="section shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <h2 className="heading">{quality.heading}</h2>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <p className="lead">{quality.lead}</p>
            <p className="mt-6 max-w-[62ch] text-white/80">{quality.copy}</p>
          </Reveal>
        </div>

        <StitchLine needle className="mt-16 lg:mt-28" />

        <Reveal className="mt-12 grid items-end gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          <p className="numeral numeral-giant whitespace-nowrap lg:col-span-8">
            {quality.standard}
          </p>
          <p className="max-w-[48ch] text-white/80 lg:col-span-4 lg:pb-4">
            {quality.standardCopy}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
