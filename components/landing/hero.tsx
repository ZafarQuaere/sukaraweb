import Image from "next/image";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100dvh] overflow-hidden bg-white"
    >
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/hero-atelier.jpg"
          alt="Folded babywear, knitwear, a linen shirt, and a sports jacket arranged in a bright garment studio"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-transparent md:w-[62%]" />
      </div>

      <div className="relative md:hidden">
        <div className="relative h-[46vh] min-h-72">
          <Image
            src="/images/hero-atelier.jpg"
            alt="Folded babywear, knitwear, a linen shirt, and a sports jacket arranged in a bright garment studio"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[80%_center]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[auto] max-w-7xl items-end px-5 pb-16 pt-10 sm:px-8 md:min-h-[100dvh] md:items-center md:pb-24 md:pt-28">
        <div className="max-w-xl">
          <h1 className="font-display text-[clamp(3.1rem,7vw,6.4rem)] leading-[0.92] tracking-[-0.04em] text-ink">
            Clothing made for lasting collections
          </h1>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-7 text-muted">
            Design-to-production manufacturing for babywear, childrenswear,
            ladieswear, and sportswear.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full bg-red px-6 font-medium text-white transition-colors duration-200 hover:bg-red-deep"
            >
              Start a conversation
            </a>
            <a
              href="#capabilities"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-white/80 px-6 font-medium text-ink transition-colors duration-200 hover:border-red hover:text-red"
            >
              Explore capabilities
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
