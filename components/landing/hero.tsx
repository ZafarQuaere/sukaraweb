import Image from "next/image";

const headline = "Clothing made for lasting collections";
const headlineWords = headline.split(" ");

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
          sizes="(max-width: 768px) 100vw, 70vw"
          className="hero-photo object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-transparent md:w-[62%]" />
        <svg
          aria-hidden="true"
          className="hero-seam absolute inset-y-0 left-[46%] hidden h-full w-16 md:block"
          viewBox="0 0 64 900"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M28 18c10 86-16 164 4 248 18 76-14 148 6 232 16 70-12 148 8 230 8 34-4 78 6 154"
            pathLength="1"
            stroke="#d7261e"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative md:hidden">
        <div className="relative h-[46vh] min-h-72 overflow-hidden">
          <Image
            src="/images/hero-atelier.jpg"
            alt="Folded babywear, knitwear, a linen shirt, and a sports jacket arranged in a bright garment studio"
            fill
            priority
            sizes="(min-width: 768px) 1px, 100vw"
            className="hero-photo object-cover object-[80%_center]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[auto] max-w-7xl items-end px-5 pb-16 pt-10 sm:px-8 md:min-h-[100dvh] md:items-center md:pb-24 md:pt-28">
        <div className="max-w-xl">
          <h1 className="font-display text-[clamp(3.1rem,7vw,6.4rem)] leading-[0.92] tracking-[-0.04em] text-ink">
            {headlineWords.map((word, index) => (
              <span key={`${word}-${index}`}>
                <span className="hero-word">
                  <span
                    className="hero-word-inner"
                    style={{ animationDelay: `${80 + index * 70}ms` }}
                  >
                    {word}
                  </span>
                </span>
                {index < headlineWords.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="hero-copy mt-6 max-w-md text-[1.0625rem] leading-7 text-muted">
            Design-to-production manufacturing for babywear, childrenswear,
            ladieswear, and sportswear.
          </p>
          <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contact"
              className="btn-thread inline-flex h-12 items-center justify-center rounded-full bg-red px-6 font-medium text-white transition-colors duration-200 hover:bg-red-deep"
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
