import { site } from "@/lib/site";
import { InquiryForm } from "./inquiry-form";
import { Reveal } from "./reveal";

export function Contact() {
  const address = `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}, ${site.address.country}`;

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
              <dd className="mt-1">
                <a className="text-ink underline decoration-line underline-offset-4 hover:text-red" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="small-copy text-muted">Studio and factory</dt>
              <dd className="mt-1 max-w-sm text-ink">{address}</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal className="rounded-[1.8rem] bg-paper p-6 sm:p-8 lg:col-span-7">
          <InquiryForm />
        </Reveal>
      </div>
    </section>
  );
}
