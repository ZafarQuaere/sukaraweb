import Image from "next/image";
import { processSteps } from "@/lib/site";
import { Reveal } from "./reveal";

export function Process() {
  return (
    <section id="process" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="section-heading max-w-3xl">From concept to collection</h2>
          <p className="body-copy mt-5">
            A clear path from first sketch to packed garments, with design,
            sourcing, sampling, production, and quality held together.
          </p>
        </Reveal>

        <ol className="mt-14 space-y-10">
          {processSteps.map((step, index) => (
            <Reveal key={step.title}>
              <li className="grid items-center gap-8 border-t border-line pt-10 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${index % 2 === 1 ? "lg:order-2" : ""}`}
                >
                  <p className="small-copy font-medium text-red">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-2 font-display text-[1.9rem] tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="body-copy mt-3">{step.copy}</p>
                </div>
                <div
                  className={`relative aspect-[16/10] overflow-hidden rounded-[1.6rem] lg:col-span-7 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={step.image}
                    alt={step.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
