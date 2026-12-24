import React, { useRef } from "react";
import { ArrowUp } from "lucide-react";
import "./Footer.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import { useCookieSettings } from "../CookieConsent";

export default function Footer() {
  const footerRef = useRef(null);
  useScrollReveal(footerRef);
  const openCookieSettings = useCookieSettings();
  const scrollToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <footer className="portfolio-footer" ref={footerRef}>
      <div className="portfolio-footer-inner" data-scroll-reveal>
        <div className="portfolio-footer-bottom">
          <span>Khaleed Mogaji © 2026</span>
          <span className="portfolio-footer-signoff">Curious by nature. From Lagos.</span>
          <button type="button" onClick={openCookieSettings}>Change cookie settings</button>
          <button type="button" onClick={scrollToTop}>
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
