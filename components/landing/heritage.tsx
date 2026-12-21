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
