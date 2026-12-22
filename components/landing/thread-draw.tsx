"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import { observeInView } from "./observe-in-view";

type ThreadDrawProps = {
  children: ReactNode;
  className?: string;
};

export function ThreadDraw({ children, className }: ThreadDrawProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-drawn");
      return;
    }

    node.classList.add("is-armed");

    return observeInView(
      node,
      () => {
        node.classList.add("is-drawn");
      },
      { rootMargin: "0px", topRatio: 0.94 },
    );
  }, []);

  return (
    <div ref={ref} className={`thread-draw${className ? ` ${className}` : ""}`}>
      {children}
    </div>
  );
}
