"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { observeInView } from "./observe-in-view";

type ThreadDrawProps = {
  children: ReactNode;
  className?: string;
};

/** Decorative wrapper that adds `is-drawn` once its thread scrolls into view. */
export function ThreadDraw({ children, className }: ThreadDrawProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    node.classList.add("is-armed");

    let frame = 0;
    const stop = observeInView(
      node,
      () => {
        // Let the armed state paint first so the thread visibly draws.
        frame = requestAnimationFrame(() => {
          frame = requestAnimationFrame(() => node.classList.add("is-drawn"));
        });
      },
      { rootMargin: "0px", topRatio: 0.9 },
    );

    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
