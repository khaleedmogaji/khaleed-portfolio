import React, { useRef } from "react";
import { ArrowUp } from "lucide-react";
import { resumeMeta } from "../../data/experience";
import "./Footer.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

export default function Footer() {
  const footerRef = useRef(null);
  useScrollReveal(footerRef);
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="portfolio-footer" ref={footerRef}>
      <div className="portfolio-footer-inner" data-scroll-reveal>
        <span>Khaleed Mogaji © 2026</span>
        <nav aria-label="Footer navigation">
          <a href={resumeMeta.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={resumeMeta.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="/Khaleed_Mogaji_Product_Designer_CV.pdf" download>Download Résumé</a>
          <button type="button" onClick={scrollToTop}>
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </button>
        </nav>
      </div>
    </footer>
  );
}
