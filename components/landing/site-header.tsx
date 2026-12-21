"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/site";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.95rem] text-ink/80 transition-colors duration-200 hover:text-red"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-full bg-red px-5 text-[0.95rem] font-medium text-white transition-colors duration-200 hover:bg-red-deep"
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

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-line bg-white px-5 py-6 lg:hidden"
        >
          <nav className="flex flex-col gap-4" aria-label="Mobile">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-lg text-ink"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="mt-2 inline-flex h-12 items-center justify-center rounded-full bg-red px-5 font-medium text-white"
              onClick={() => setOpen(false)}
            >
              Start a conversation
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
