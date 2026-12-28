"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeInView } from "./observe-in-view";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: "rise" | "clip";
  delay?: number;
};

export function Reveal({ children, className = "", variant = "rise", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    node.classList.add("is-armed");
    return observeInView(node, () => node.classList.add("is-visible"));
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      style={delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined}
      className={`reveal ${className}`}
    >
      {children}
    </div>
  );
}
