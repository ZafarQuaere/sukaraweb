type ObserveInViewOptions = {
  rootMargin?: string;
  topRatio?: number;
};

export function observeInView(
  node: Element,
  onVisible: () => void,
  { rootMargin = "0px 0px -6% 0px", topRatio = 0.96 }: ObserveInViewOptions = {},
) {
  const shouldShow = () => {
    const rect = node.getBoundingClientRect();
    return rect.bottom <= 0 || rect.top < window.innerHeight * topRatio;
  };

  if (shouldShow()) {
    onVisible();
    return () => {};
  }

  let done = false;

  const cleanup = () => {
    if (done) return;
    done = true;
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("hashchange", onScroll);
  };

  const onScroll = () => {
    if (shouldShow()) {
      onVisible();
      cleanup();
    }
  };

  const observer = new IntersectionObserver(
    () => {
      onScroll();
    },
    { threshold: 0, rootMargin },
  );

  observer.observe(node);
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("hashchange", onScroll);

  return cleanup;
}
