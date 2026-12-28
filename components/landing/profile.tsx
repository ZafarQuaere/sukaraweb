import { photos, profile } from "@/lib/site";
import { Photo } from "./photo";
import { Reveal } from "./reveal";
import { StitchLine } from "./stitch-line";

const statSpans = ["md:col-span-6", "md:col-span-3", "md:col-span-3"];

export function Profile() {
  return (
    <section id="profile" className="section">
      <div className="shell">
        <Reveal>
          <h2 className="heading max-w-[14ch]">{profile.heading}</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="lead max-w-[30em]">{profile.lead}</p>
          </Reveal>
          <Reveal className="space-y-5 lg:col-span-5" delay={80}>
            {profile.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-copy">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>

        <dl className="mt-16 grid gap-10 md:grid-cols-12 md:gap-6 lg:mt-28">
          {profile.stats.map((stat, index) => (
            <div key={stat.label} className={`flex gap-5 lg:gap-7 ${statSpans[index]}`}>
              <StitchLine orientation="vertical" className="shrink-0" />
              <Reveal delay={index * 90}>
                <dt className="text-muted">{stat.label}</dt>
                <dd className="numeral mt-3">{stat.value}</dd>
              </Reveal>
            </div>
          ))}
        </dl>

        <div className="mt-16 grid gap-10 md:grid-cols-2 md:gap-6 lg:mt-28">
          <Photo
            photo={photos.building}
            aspect="aspect-[3/2]"
            sizes="(min-width: 1344px) 40rem, (min-width: 768px) 46vw, 100vw"
          />
          <Photo
            photo={photos.embroidery}
            aspect="aspect-[3/2]"
            position="object-[center_42%]"
            sizes="(min-width: 1344px) 40rem, (min-width: 768px) 46vw, 100vw"
            caption=""
            delay={90}
          />
        </div>

        <div className="mt-10 grid gap-10 md:mt-6 md:grid-cols-2 md:gap-6">
          <Photo
            photo={photos.showroomDresses}
            aspect="aspect-[3/2]"
            sizes="(min-width: 1344px) 40rem, (min-width: 768px) 46vw, 100vw"
            caption=""
          />
          <Photo
            photo={photos.showroomTable}
            aspect="aspect-[3/2]"
            sizes="(min-width: 1344px) 40rem, (min-width: 768px) 46vw, 100vw"
            delay={90}
          />
        </div>
      </div>
    </section>
  );
}
