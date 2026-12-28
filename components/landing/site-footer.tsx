import Image from "next/image";
import { contactLink, navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="on-ink bg-ink py-14 text-white lg:py-20">
      <div className="shell">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src="/brand/mark.png"
                alt=""
                width={48}
                height={48}
                className="h-12 w-12 rounded-full bg-white object-contain p-1"
              />
              <p className="font-display text-4xl tracking-[-0.03em]">Sukara</p>
            </div>
            <p className="mt-5 max-w-[34ch] text-white/75">
              Manufacturing and exporting woven and knitted garments since {site.founded}.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-1">
              {[...navItems, contactLink].map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-block py-2 text-white/80 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="small-copy mt-12 flex flex-col gap-2 border-t border-white/15 pt-6 text-white/70 sm:flex-row sm:justify-between">
          <p>© 2026 Sukara</p>
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-white">
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
