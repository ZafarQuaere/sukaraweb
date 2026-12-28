import { Charities } from "@/components/landing/charities";
import { Clients } from "@/components/landing/clients";
import { Compliance } from "@/components/landing/compliance";
import { Contact } from "@/components/landing/contact";
import { Ethics } from "@/components/landing/ethics";
import { Hero } from "@/components/landing/hero";
import { Profile } from "@/components/landing/profile";
import { Quality } from "@/components/landing/quality";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteHeader } from "@/components/landing/site-header";
import { site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo.png`,
  image: `${site.url}/images/sukara/og.jpg`,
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
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Profile />
        <Clients />
        <Quality />
        <Compliance />
        <Ethics />
        <Charities />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
