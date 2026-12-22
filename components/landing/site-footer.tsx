import Image from "next/image";
import { navItems, site } from "@/lib/site";
import { Reveal } from "./reveal";

export function SiteFooter() {
  return (
    <footer className="bg-ink px-5 py-12 text-white sm:px-8">
      <Reveal>
        <div className="mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/brand/mark.png"
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full bg-white object-contain p-1"
              />
              <p className="font-display text-3xl tracking-[-0.03em]">Sukara</p>
            </div>
            <p className="mt-4 max-w-sm text-[0.95rem] leading-6 text-white/70">
              Clothing manufacturer since {site.founded}. Babywear, childrenswear,
              ladieswear, and sportswear.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[0.95rem] text-white/75 transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </Reveal>
      <div className="mx-auto mt-10 flex max-w-7xl flex-col gap-3 border-t border-white/10 pt-6 text-[0.95rem] text-white/55 sm:flex-row sm:items-start sm:justify-between">
        <p>© 2026 Sukara</p>
        <div className="flex flex-col gap-1 sm:items-end">
          {site.emails.map((email) => (
            <a key={email} href={`mailto:${email}`} className="hover:text-white">
              {email}
            </a>
          ))}
          <a href={site.phones[0].href} className="hover:text-white">
            {site.phones[0].display}
          </a>
        </div>
      </div>
    </footer>
  );
}
