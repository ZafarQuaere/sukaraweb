import { formatAddress, site } from "@/lib/site";
import { InquiryForm } from "./inquiry-form";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="section bg-paper">
      <div className="shell">
        <Reveal>
          <h2 className="heading">Start a conversation</h2>
        </Reveal>

        <div className="mt-12 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:order-2 lg:col-span-8">
            <InquiryForm />
          </Reveal>

          <Reveal className="lg:order-1 lg:col-span-4" delay={80}>
            <dl className="space-y-7">
              <div>
                <dt className="small-copy text-muted">Email</dt>
                <dd className="mt-1">
                  {site.emails.map((email) => (
                    <a key={email} className="text-link block w-fit py-1" href={`mailto:${email}`}>
                      {email}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="small-copy text-muted">Studio and factory</dt>
                <dd className="mt-1 max-w-[32ch]">{formatAddress(site.address)}</dd>
              </div>
              <div>
                <dt className="small-copy text-muted">Office numbers</dt>
                <dd className="mt-1">
                  {site.phones.map((phone) => (
                    <a key={phone.href} className="text-link block w-fit py-1" href={phone.href}>
                      {phone.display}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="small-copy text-muted">Fax</dt>
                <dd className="mt-1">{site.fax}</dd>
              </div>
              <div>
                <dt className="small-copy text-muted">London operations office</dt>
                <dd className="mt-1 max-w-[32ch]">{formatAddress(site.londonOffice)}</dd>
                <dd>
                  <a
                    className="text-link inline-block py-1"
                    href={site.londonOffice.phone.href}
                  >
                    {site.londonOffice.phone.display}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
