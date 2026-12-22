import { Reveal } from "./reveal";

const points = [
  {
    title: "Direct manufacturing",
    copy: "Sukara works as a manufacturer, taking a brief through development and into finished garments.",
  },
  {
    title: "European market experience",
    copy: "The company has long produced fashion clothing for buyers serving European markets.",
  },
  {
    title: "One partner, full path",
    copy: "Design, sourcing, sampling, production, and quality stay connected from first conversation to delivery.",
  },
];

export function Trust() {
  return (
    <section className="bg-paper px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="section-heading max-w-3xl">
            Built for brands that need a steady production partner
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {points.map((point, index) => (
            <Reveal key={point.title} variant="stitch" delay={index * 90}>
              <div className="thread-rule mb-6" />
              <div className="stitch-copy">
                <h3 className="font-display text-[1.55rem] tracking-[-0.03em]">
                  {point.title}
                </h3>
                <p className="body-copy mt-3">{point.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
