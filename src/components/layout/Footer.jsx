import React, { useRef } from "react";
import { ArrowUp } from "lucide-react";
import "./Footer.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export default function Footer() {
  const footerRef = useRef(null);
  useScrollReveal(footerRef);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="portfolio-footer" ref={footerRef}>
      <div className="portfolio-footer-inner" data-scroll-reveal>
        <div className="portfolio-footer-bottom">
          <span>Khaleed Mogaji © 2026</span>
          <span className="portfolio-footer-signoff">Curious by nature. From Lagos.</span>
          <button type="button" onClick={scrollToTop}>
            Back to top <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
