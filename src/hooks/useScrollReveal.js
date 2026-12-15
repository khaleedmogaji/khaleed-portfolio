import { useEffect } from "react";

export function useScrollReveal(rootRef, selector = "[data-scroll-reveal]", refreshKey = null) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = [...root.querySelectorAll(selector)];
    if (!targets.length) return undefined;

    const revealAll = () => targets.forEach((target) => target.classList.add("is-revealed"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealAll();
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [rootRef, selector, refreshKey]);
}
