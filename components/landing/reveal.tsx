"use client";

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { observeInView } from "./observe-in-view";

type RevealVariant = "rise" | "clip" | "stitch";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  slow?: boolean;
};

export function Reveal({
  children,
  className,
  variant = "rise",
  delay = 0,
  slow = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-visible");
      return;
    }

    node.classList.add("is-armed");

    return observeInView(node, () => {
      node.classList.add("is-visible");
    });
  }, []);

  return (
    <div
      ref={ref}
      data-variant={variant}
      data-slow={slow ? "true" : undefined}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
      className={`reveal${className ? ` ${className}` : ""}`}
    >
      {children}
    </div>
  );
}
