import Image from "next/image";
import { Reveal } from "./reveal";

export function Heritage() {
  return (
    <section id="heritage" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-6">
          <h2 className="section-heading">A manufacturer since 1985</h2>
          <p className="body-copy mt-5">
            Rahul Juneja founded Sukara near Delhi in 1985. The company grew as a
            maker of fashion garments for European buyers, with a lasting focus
            on childrenswear, ladieswear, and sportswear.
          </p>
          <p className="body-copy mt-4">
            That heritage still shapes the work: design support, careful fabric
            choice, and manufacturing that treats a sample as a promise for the
            full collection.
          </p>
          <div className="mt-8 rounded-[1.4rem] border border-line bg-paper px-5 pt-4 pb-5 sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-xl tracking-[-0.02em]">
                From the Sukara archive
              </h3>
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
                  strokeWidth="3"
                />
                <path
                  d="M16 42c7-21 17-28 25-24 13 8 1 50 26 73 25 23 84 27 116 9 16-9 13-15-3-21"
                  strokeWidth="1.8"
                  opacity=".72"
                />
              </svg>
            </div>
            <p className="small-copy mt-2 text-muted">
              Our original website featured the marks of the{" "}
              <a
                className="text-ink underline decoration-line underline-offset-4 hover:text-red"
                href="https://sukara.eu/images/fta_logo.jpg"
              >
                Foreign Trade Association (FTA)
              </a>
              , now known as amfori, and the{" "}
              <a
                className="text-ink underline decoration-line underline-offset-4 hover:text-red"
                href="https://sukara.eu/images/bsci_logo.jpg"
              >
                Business Social Compliance Initiative (BSCI)
              </a>
              .
            </p>
          </div>
        </Reveal>
        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem]">
            <Image
              src="/images/design-studio.jpg"
              alt="Daylit design studio with a muslin sample on a dress form"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
