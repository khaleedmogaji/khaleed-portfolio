import React, { useRef, useState } from "react";
import { Check, Copy, FileText, Phone } from "lucide-react";
import { resumeMeta } from "../../data/experience";
import "./ContactSection.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7.25v.01M12 17v-4a3 3 0 0 1 6 0v4M12 10v7" />
    </svg>
  );
}

export default function ContactSection({ onOpenResume }) {
  const sectionRef = useRef(null);
  const [copyStatus, setCopyStatus] = useState("idle");
  useScrollReveal(sectionRef);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(resumeMeta.email);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact-editorial-section" aria-labelledby="contact-title">
      <div className="contact-editorial-inner">
        <header className="contact-editorial-header">
          <p className="contact-editorial-kicker" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>04 — CONTACT</p>
          <h2 id="contact-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Have a project or opportunity in mind?</h2>
          <p data-scroll-reveal style={{ "--reveal-delay": "140ms" }}>
            I'm open to Product Design opportunities, collaborations and conversations about building better digital products. Let's talk.
          </p>
        </header>

        <div className="contact-showcase">
          <div className="contact-email-group">
            <a className="contact-email-address" href={`mailto:${resumeMeta.email}`}>
              {resumeMeta.email}
            </a>
            <button className="contact-copy-email" type="button" onClick={copyEmail}>
              {copyStatus === "copied" ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              <span>{copyStatus === "copied" ? "Email copied" : "Copy email"}</span>
            </button>
            <span className="contact-copy-status" aria-live="polite">
              {copyStatus === "error" ? "Couldn’t copy. You can select the email above." : ""}
            </span>
          </div>
          <nav className="contact-professional-links" aria-label="Professional links">
            <a href={resumeMeta.linkedin} target="_blank" rel="noopener noreferrer">
              <span>LinkedIn</span><LinkedInIcon />
            </a>
            <a href={resumeMeta.github} target="_blank" rel="noopener noreferrer">
              <span>GitHub</span>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" />
              </svg>
            </a>
            <button type="button" onClick={onOpenResume} aria-haspopup="dialog">
              <span>Résumé</span><FileText size={19} strokeWidth={1.7} aria-hidden="true" />
            </button>
            <a href={`tel:${resumeMeta.phone}`}>
              <span>Phone</span><Phone size={19} strokeWidth={1.7} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </section>
  );
}
