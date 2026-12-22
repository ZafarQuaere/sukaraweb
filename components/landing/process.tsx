"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/site";
import { Reveal } from "./reveal";
import { usePrefersReducedMotion } from "./use-reduced-motion";

export function Process() {
  const reducedMotion = usePrefersReducedMotion();
  const listRef = useRef<HTMLOListElement>(null);
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const steps = stepRefs.current.filter((step): step is HTMLLIElement => Boolean(step));
    if (steps.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const index = steps.indexOf(visible.target as HTMLLIElement);
        if (index >= 0) setActive(index);
      },
      { rootMargin: "-32% 0px -42% 0px", threshold: [0.2, 0.45, 0.7] },
    );

    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const updateProgress = () => {
      const list = listRef.current;
      if (!list) return;

      const rect = list.getBoundingClientRect();
      const start = window.innerHeight * 0.38;
      const travel = Math.max(rect.height - window.innerHeight * 0.28, 1);
      const next = Math.min(Math.max((start - rect.top) / travel, 0), 1);
      setProgress(next);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [reducedMotion]);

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

        <ol className="mt-14 space-y-10 lg:hidden">
          {processSteps.map((step, index) => (
            <li key={step.title}>
              <Reveal variant="clip" delay={index * 40}>
                <div className="border-t border-line pt-10">
                  <span className="step-thread" aria-hidden="true" />
                  <p className="small-copy font-medium text-red">Step {index + 1}</p>
                  <h3 className="mt-2 font-display text-[1.9rem] tracking-[-0.03em]">
                    {step.title}
                  </h3>
                  <p className="body-copy mt-3">{step.copy}</p>
                  <div className="fabric-frame relative mt-6 aspect-[16/10] rounded-[1.6rem]">
                    <Image
                      src={step.image}
                      alt={step.alt}
                      fill
                      sizes="(min-width: 1024px) 1px, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <div className="mt-14 hidden lg:grid lg:grid-cols-12 lg:gap-12">
          <ol ref={listRef} className="relative lg:col-span-5">
            <div className="process-thread" aria-hidden="true">
              <span
                className="process-thread-fill"
                style={{ transform: `scaleY(${reducedMotion ? 1 : progress})` }}
              />
            </div>
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                ref={(node) => {
                  stepRefs.current[index] = node;
                }}
                className={`border-t border-line py-16 pl-8 ${
                  index === processSteps.length - 1 ? "pb-8" : ""
                }`}
              >
                <p
                  className={`small-copy font-medium transition-colors duration-200 ${
                    active === index ? "text-red" : "text-muted"
                  }`}
                >
                  Step {index + 1}
                </p>
                <h3 className="mt-2 font-display text-[1.9rem] tracking-[-0.03em]">
                  {step.title}
                </h3>
                <p className="body-copy mt-3">{step.copy}</p>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-7">
            <div className="sticky top-28">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.6rem] bg-paper">
              {processSteps.map((step, index) => (
                <Image
                  key={step.title}
                  src={step.image}
                  alt={active === index ? step.alt : ""}
                  fill
                  sizes="58vw"
                  className={`process-stage-image object-cover ${
                    active === index ? "is-active" : ""
                  }`}
                />
              ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
