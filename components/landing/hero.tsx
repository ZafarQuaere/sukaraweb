import Image from "next/image";
import { photos } from "@/lib/site";
import { StitchLine } from "./stitch-line";

export function Hero() {
  return (
    <section
      id="top"
      className="bg-paper pt-[4.5rem] lg:grid lg:min-h-[100svh] lg:grid-cols-12"
    >
      <div className="relative h-[34svh] min-h-60 overflow-hidden lg:order-2 lg:col-span-5 lg:h-auto">
        <Image
          src={photos.fabric.src}
          alt={photos.fabric.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="hero-photo object-cover"
        />
      </div>

      <div className="relative flex flex-col justify-center px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:order-1 lg:col-span-7 lg:py-16 lg:pr-16 lg:pl-[max(2rem,calc((100vw-84rem)/2+2rem))]">
        <div className="absolute inset-x-0 top-3 lg:hidden">
          <StitchLine />
        </div>
        <div className="absolute inset-y-0 right-4 hidden lg:flex">
          <StitchLine orientation="vertical" />
        </div>

        <h1 className="display hero-rise sm:max-w-[13ch]">
          Woven and knitted garments, made since 1985.
        </h1>
        <p
          className="body-copy hero-rise mt-7 max-w-[44ch] text-[1.125rem] sm:text-[1.25rem] lg:mt-9"
          style={{ animationDelay: "120ms" }}
        >
          Sukara is a government recognised star export house, manufacturing and
          exporting childrenswear and ladieswear.
        </p>
        <div
          className="hero-rise mt-9 flex flex-col gap-3 sm:flex-row lg:mt-11"
          style={{ animationDelay: "220ms" }}
        >
          <a href="#contact" className="button button-primary">
            Start a conversation
          </a>
          <a href="#profile" className="button button-secondary">
            Read our profile
          </a>
        </div>
      </div>
    </section>
  );
}
