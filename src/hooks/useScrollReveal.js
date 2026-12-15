import { useEffect } from "react";

export function useScrollReveal(rootRef, selector = "[data-scroll-reveal]", refreshKey = null) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = [...root.querySelectorAll(selector)];
    if (!targets.length) return undefined;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const revealAll = () => targets.forEach((target) => target.classList.add("is-revealed"));
    let observer;

    if (motionPreference.matches || !("IntersectionObserver" in window)) {
      revealAll();
    } else {
      observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
      }, { threshold: 0, rootMargin: "0px 0px -6% 0px" });

      targets.forEach((target) => observer.observe(target));
    }

    const handleMotionPreference = (event) => {
      if (!event.matches) return;
      revealAll();
      observer?.disconnect();
    };
    motionPreference.addEventListener?.("change", handleMotionPreference);

    return () => {
      observer?.disconnect();
      motionPreference.removeEventListener?.("change", handleMotionPreference);
    };
  }, [rootRef, selector, refreshKey]);
}
