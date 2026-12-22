import { formatAddress, site } from "@/lib/site";
import { InquiryForm } from "./inquiry-form";
import { Reveal } from "./reveal";

const linkClass =
  "text-ink underline decoration-line underline-offset-4 transition-colors duration-200 hover:text-red";

export function Contact() {
  const factoryAddress = formatAddress(site.address);
  const londonAddress = formatAddress(site.londonOffice);

  return (
    <section id="contact" className="px-5 py-24 sm:px-8 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <h2 className="section-heading">Start a conversation</h2>
          <p className="body-copy mt-5">
            Tell us about the collection, the category, and the timing. We will
            follow up by email.
          </p>
          <dl className="mt-8 space-y-5">
            <div>
              <dt className="small-copy text-muted">Email</dt>
              <dd className="mt-1 space-y-1">
                {site.emails.map((email) => (
                  <a key={email} className={`block ${linkClass}`} href={`mailto:${email}`}>
                    {email}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="small-copy text-muted">Studio and factory</dt>
              <dd className="mt-1 max-w-sm text-ink">{factoryAddress}</dd>
            </div>
            <div>
              <dt className="small-copy text-muted">Office numbers</dt>
              <dd className="mt-1 space-y-1">
                {site.phones.map((phone) => (
                  <a key={phone.href} className={`block ${linkClass}`} href={phone.href}>
                    {phone.display}
                  </a>
                ))}
              </dd>
            </div>
            <div>
              <dt className="small-copy text-muted">Fax</dt>
              <dd className="mt-1 text-ink">{site.fax}</dd>
            </div>
            <div>
              <dt className="small-copy text-muted">London operations office</dt>
              <dd className="mt-1 max-w-sm text-ink">{londonAddress}</dd>
              <dd className="mt-1">
                <a className={linkClass} href={site.londonOffice.phone.href}>
                  {site.londonOffice.phone.display}
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal className="rounded-[1.8rem] bg-paper p-6 sm:p-8 lg:col-span-7" delay={80}>
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
