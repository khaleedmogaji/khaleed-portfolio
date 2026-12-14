import React, { useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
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

export default function ContactSection() {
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
          <p className="contact-editorial-kicker" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>03 — CONTACT</p>
          <h2 id="contact-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Have a project or opportunity in mind?</h2>
          <p data-scroll-reveal style={{ "--reveal-delay": "140ms" }}>
            I'm open to Product Design opportunities, collaborations and conversations about building better digital products. Let's talk.
          </p>
        </header>

        <nav className="contact-direct-options" aria-label="Direct contact options">
          <div className="contact-email-group" data-scroll-reveal style={{ "--reveal-delay": "190ms" }}>
            <a className="contact-direct-option" href={`mailto:${resumeMeta.email}`}>
              <Mail size={20} strokeWidth={1.7} aria-hidden="true" />
              <span className="contact-direct-copy">
                <span className="contact-direct-label">Email</span>
                <span className="contact-direct-value">{resumeMeta.email}</span>
              </span>
            </a>
            <button className="contact-copy-email" type="button" onClick={copyEmail}>
              {copyStatus === "copied" ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              <span>{copyStatus === "copied" ? "Email copied" : "Copy email"}</span>
            </button>
            <span className="contact-copy-status" aria-live="polite">
              {copyStatus === "copied" ? "Email copied to clipboard." : copyStatus === "error" ? "Couldn’t copy. You can select the email above." : ""}
            </span>
          </div>
          <a className="contact-direct-option" href={resumeMeta.linkedin} target="_blank" rel="noopener noreferrer" data-scroll-reveal style={{ "--reveal-delay": "250ms" }}>
            <LinkedInIcon />
            <span className="contact-direct-copy">
              <span className="contact-direct-label">LinkedIn</span>
              <span className="contact-direct-value">View LinkedIn Profile ↗</span>
            </span>
          </a>
        </nav>
      </div>
    </section>
  );
}
