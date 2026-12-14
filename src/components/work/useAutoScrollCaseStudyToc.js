import { useEffect } from "react";

export default function useAutoScrollCaseStudyToc(activeSection, selector) {
  useEffect(() => {
    if (!window.matchMedia("(max-width: 680px)").matches) return;

    const toc = document.querySelector(selector);
    const activeLink = toc?.querySelector('a[aria-current="location"]');
    if (!toc || !activeLink) return;

    const tocBounds = toc.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    const linkLeft = toc.scrollLeft + linkBounds.left - tocBounds.left;
    const targetLeft = linkLeft - (toc.clientWidth - linkBounds.width) / 2;
    const maxLeft = Math.max(0, toc.scrollWidth - toc.clientWidth);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    toc.scrollTo({
      left: Math.min(Math.max(targetLeft, 0), maxLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeSection, selector]);
}
