import Image from "next/image";

const headlineLines = [
  "Generations of Craft.",
  "A Standard of Excellence.",
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate min-h-[100dvh] overflow-hidden bg-white"
    >
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/hero-atelier.jpg"
          alt="Folded babywear, knitwear, and a linen shirt arranged in a bright garment studio"
          fill
          priority
          sizes="(max-width: 768px) 100vw, 70vw"
          className="hero-photo object-cover object-[78%_center]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/88 to-transparent md:w-[62%]" />
      </div>

      <div className="relative md:hidden">
        <div className="relative h-[46vh] min-h-72 overflow-hidden">
          <Image
            src="/images/hero-atelier.jpg"
            alt="Folded babywear, knitwear, and a linen shirt arranged in a bright garment studio"
            fill
            priority
            sizes="(min-width: 768px) 1px, 100vw"
            className="hero-photo object-cover object-[80%_center]"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto flex min-h-[auto] max-w-7xl items-end px-5 pb-16 pt-10 sm:px-8 md:min-h-[100dvh] md:items-center md:pb-24 md:pt-28">
        <div className="max-w-2xl">
          <h1 className="font-display text-[clamp(3.1rem,7vw,6.4rem)] leading-[0.92] tracking-[-0.04em] text-ink">
            {headlineLines.map((line, lineIndex) => {
              const words = line.split(" ");
              const wordOffset = headlineLines
                .slice(0, lineIndex)
                .reduce((count, current) => count + current.split(" ").length, 0);

              return (
                <span key={line} className="block">
                  {words.map((word, index) => {
                    const pairWithNext =
                      index === words.length - 2 && words.length > 2;
                    const paired = index === words.length - 1 && words.length > 2;

                    if (paired) {
                      return null;
                    }

                    const renderWord = (value: string, wordIndex: number) => (
                      <span key={`${value}-${wordOffset + wordIndex}`}>
                        <span className="hero-word">
                          <span
                            className="hero-word-inner"
                            style={{
                              animationDelay: `${80 + (wordOffset + wordIndex) * 70}ms`,
                            }}
                          >
                            {value}
                          </span>
                        </span>
                      </span>
                    );

                    if (pairWithNext) {
                      return (
                        <span
                          key={`${word}-${wordOffset + index}`}
                          className="whitespace-nowrap"
                        >
                          {renderWord(word, index)} {renderWord(words[index + 1], index + 1)}
                        </span>
                      );
                    }

                    return (
                      <span key={`${word}-${wordOffset + index}`}>
                        {renderWord(word, index)}
                        {index < words.length - 1 ? " " : null}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </h1>
          <p className="hero-copy mt-6 max-w-md text-[1.0625rem] leading-7 text-muted">
            Design-to-production manufacturing for childrenswear, ladieswear,
            and menswear.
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
