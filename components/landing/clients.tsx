import { clients } from "@/lib/site";
import { ClientStrip } from "./client-strip";
import { Reveal } from "./reveal";
import { StitchLine } from "./stitch-line";

export function Clients() {
  return (
    <section id="clients" className="section bg-paper">
      <div className="shell">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 className="heading max-w-[11ch] lg:col-span-7">{clients.heading}</h2>
          <p className="body-copy lg:col-span-5 lg:self-end">{clients.copy}</p>
        </Reveal>
      </div>
      <div className="mt-14 lg:mt-24">
        <StitchLine />
        <ClientStrip names={clients.names} />
      </div>
    </section>
  );
}
