import { Capabilities } from "@/components/landing/capabilities";
import { Collections } from "@/components/landing/collections";
import { Contact } from "@/components/landing/contact";
import { Heritage } from "@/components/landing/heritage";
import { Hero } from "@/components/landing/hero";
import { Process } from "@/components/landing/process";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { Trust } from "@/components/landing/trust";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo.png`,
  foundingDate: site.founded,
  email: site.emails,
  telephone: site.phones.map((phone) => phone.display),
  faxNumber: site.fax,
  description: site.description,
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: "IN",
    },
    {
      "@type": "PostalAddress",
      streetAddress: site.londonOffice.street,
      addressLocality: site.londonOffice.city,
      postalCode: site.londonOffice.postalCode,
      addressCountry: "GB",
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Collections />
        <Process />
        <Capabilities />
        <Heritage />
        <Trust />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
