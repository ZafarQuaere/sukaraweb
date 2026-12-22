"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/site";

const sectionIds = navItems.map((item) => item.href.slice(1));

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 120) {
        setActiveHref(null);
        return;
      }

      const marker = window.scrollY + window.innerHeight * 0.32;
      let current: string | null = null;
      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  useEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current;
      const link = activeHref ? linkRefs.current[activeHref] : null;
      if (!nav || !link) {
        setIndicator((current) => ({ ...current, opacity: 0 }));
        return;
      }

      const navBox = nav.getBoundingClientRect();
      const linkBox = link.getBoundingClientRect();
      setIndicator({
        left: linkBox.left - navBox.left,
        width: linkBox.width,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeHref]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-white/92 backdrop-blur-md transition-[box-shadow,border-color] duration-200 ${
        scrolled || open
          ? "border-line shadow-[0_10px_30px_rgba(46,38,38,0.06)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="relative z-10 flex items-center" aria-label="Sukara home">
          <Image
            src="/brand/logo.png"
            alt="Sukara, since 1985"
            width={188}
            height={102}
            className="h-11 w-auto sm:h-12"
            priority
          />
        </a>

        <nav
          ref={navRef}
          className="relative hidden items-center gap-8 lg:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              ref={(node) => {
                linkRefs.current[item.href] = node;
              }}
              className={`text-[0.95rem] transition-colors duration-200 hover:text-red ${
                activeHref === item.href ? "text-red" : "text-ink/80"
              }`}
              aria-current={activeHref === item.href ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
          <span
            aria-hidden="true"
            className="nav-thread"
            style={{
              width: indicator.width,
              opacity: indicator.opacity,
              transform: `translateX(${indicator.left}px)`,
            }}
          />
          <a
            href="#contact"
            className="btn-thread inline-flex h-11 items-center rounded-full bg-red px-5 text-[0.95rem] font-medium text-white transition-colors duration-200 hover:bg-red-deep"
          >
            Start a conversation
          </a>
        </nav>

        <button
          type="button"
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden="true">
            <span
              className={`h-px w-full bg-ink transition-transform duration-200 ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
            />
            <span
              className={`h-px w-full bg-ink transition-transform duration-200 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`mobile-nav border-line bg-white lg:hidden ${open ? "is-open border-t" : ""}`}
        inert={!open}
      >
        <div className="mobile-nav-inner">
          <nav className="flex flex-col gap-4 px-5 py-6" aria-label="Mobile">
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className="mobile-nav-link text-lg text-ink"
                style={{ animationDelay: `${40 + index * 40}ms` }}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-nav-cta btn-thread mt-2 inline-flex h-12 items-center justify-center rounded-full bg-red px-5 font-medium text-white"
              style={{ animationDelay: "240ms" }}
              onClick={() => setOpen(false)}
            >
              Start a conversation
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
