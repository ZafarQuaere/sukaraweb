import Image from "next/image";
import { Reveal } from "./reveal";
import { ThreadDraw } from "./thread-draw";

export function Heritage() {
  return (
    <section id="heritage" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="section-heading">A manufacturer since 1985</h2>
          <p className="body-copy mt-5">
            Rahul Juneja founded Sukara in 1985 with five tailors in a small
            factory near Delhi. The company grew as a maker of fashion garments
            for European buyers, with a lasting focus on childrenswear,
            ladieswear, and sportswear.
          </p>
          <p className="body-copy mt-4">
            In-house and European designers, together with fashion stylists who
            research fabrics and designs, still shape the work. The aim remains
            the same: client satisfaction, designs that can be made well, and
            quality assurance from sample through to the full collection.
          </p>
          <div className="archive-card mt-8 rounded-[1.4rem] border border-line bg-paper px-5 pt-4 pb-5 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl tracking-[-0.02em]">
                From the Sukara archive
              </h3>
              <ThreadDraw>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 204 130"
                  className="h-12 w-20 shrink-0 text-red sm:h-16 sm:w-28"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                >
                  <path
                    d="M8 40C14 17 26 6 36 11c17 9 2 54 27 79 25 25 86 31 119 11 19-11 20-20 1-27"
                    pathLength="1"
                    strokeWidth="3"
                  />
                  <path
                    d="M16 42c7-21 17-28 25-24 13 8 1 50 26 73 25 23 84 27 116 9 16-9 13-15-3-21"
                    pathLength="1"
                    strokeWidth="1.8"
                    opacity=".72"
                  />
                </svg>
              </ThreadDraw>
            </div>
            <p className="small-copy mt-2 text-muted">
              Our original website featured the marks of the Foreign Trade
              Association (FTA), now known as amfori, and the Business Social
              Compliance Initiative (BSCI).
            </p>
            <div className="archive-marks mt-5 grid gap-3 sm:grid-cols-2">
              <figure className="flex min-h-[7.5rem] items-center justify-center rounded-[1.1rem] bg-white px-4 py-4">
                <Image
                  src="/brand/fta-logo.png"
                  alt="Foreign Trade Association (FTA)"
                  width={402}
                  height={178}
                  className="h-16 w-auto max-w-full object-contain sm:h-[4.5rem]"
                />
              </figure>
              <figure className="flex min-h-[7.5rem] items-center justify-center rounded-[1.1rem] bg-white px-4 py-4">
                <Image
                  src="/brand/bsci-logo.png"
                  alt="Business Social Compliance Initiative (BSCI), an initiative of the Foreign Trade Association"
                  width={654}
                  height={190}
                  className="h-14 w-auto max-w-full object-contain sm:h-16"
                />
              </figure>
            </div>
          </div>
        </Reveal>
        <Reveal variant="clip" className="lg:col-span-6">
          <div className="fabric-frame relative aspect-[4/3] rounded-[1.8rem]">
            <Image
              src="/images/design-studio.jpg"
              alt="Daylit design studio with a muslin sample on a dress form"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="photo-settle object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
