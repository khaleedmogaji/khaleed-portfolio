import React, { useEffect, useRef } from "react";
import IdentityNetwork from "./IdentityNetwork";
import DocsTypingHeadline from "./DocsTypingHeadline";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    if (!hero || motionQuery.matches || mobileQuery.matches) return undefined;

    let frame = 0;
    let isInView = !("IntersectionObserver" in window);
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => { isInView = entry.isIntersecting; })
      : null;
    observer?.observe(hero);
    const update = () => {
      if (frame || !isInView) return;
      frame = window.requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const progress = Math.min(Math.max(-rect.top / Math.max(rect.height * .72, 1), 0), 1);
        hero.style.setProperty("--hero-scroll", `${progress * 20}px`);
        hero.style.setProperty("--hero-opacity", String(1 - progress * .22));
        hero.style.setProperty("--hero-visual-opacity", String(1 - progress * .28));
        frame = 0;
      });
    };

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      hero.style.removeProperty("--hero-scroll");
      hero.style.removeProperty("--hero-opacity");
      hero.style.removeProperty("--hero-visual-opacity");
    };
  }, []);

  return <section ref={heroRef} className="portfolio-hero premium-hero">
    <div className="premium-hero-inner">
      <div className="premium-intro">
        <DocsTypingHeadline />
        <p className="premium-description premium-description-desktop">I'm a Product Designer and Computer Science graduate who enjoys exploring ideas, understanding people, and creating intuitive digital experiences that make a difference.</p>
        <p className="premium-description premium-description-mobile">I'm a Product Designer and Computer Science graduate who enjoys exploring ideas, understanding people, and creating intuitive digital experiences that make a difference.</p>
      </div>
      <IdentityNetwork />
    </div>
    <div className="premium-hero-bottom"><span>SELECTED WORK</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}
