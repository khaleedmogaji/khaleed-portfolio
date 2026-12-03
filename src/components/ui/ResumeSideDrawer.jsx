import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, X, ExternalLink, Download, Copy, Check, Mail, Phone, MapPin, Briefcase, GraduationCap, Wrench } from "lucide-react";
import { experienceData, educationData, resumeMeta } from "../../data/experience";

export default function ResumeSideDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(resumeMeta.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* PERSISTENT FLOATING SIDE BADGE (Visible throughout scrolling down) */}
      <aside aria-label="Resume quick access" className="fixed right-0 top-1/2 -translate-y-1/2 z-40 select-none">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center bg-ink text-background pl-3.5 pr-2 py-4 rounded-l-xl shadow-2xl hover:pl-4 transition-all duration-300 cursor-pointer border-y border-l border-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ink"
          aria-label="Open Khaleed Mogaji Resume"
          aria-expanded={isOpen}
        >
          {/* Subtle glowing beacon */}
          <span className="absolute -left-1.5 top-2 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-statusNeutral opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-statusNeutral"></span>
          </span>

          <div className="flex flex-col items-center gap-2">
            <FileText className="w-4 h-4 text-background/90 group-hover:scale-110 transition-transform duration-200" />
            <span
              className="text-[10px] uppercase font-mono tracking-[0.25em] font-semibold text-background/90 writing-vertical"
              style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
            >
              RESUME
            </span>
          </div>
        </button>
      </aside>

      {/* SLIDE-OVER RESUME DRAWER */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-ink/60 backdrop-blur-xs cursor-pointer"
            />

            {/* Drawer Sheet */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: "0%" }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-paper h-full shadow-2xl flex flex-col justify-between overflow-hidden border-l border-subtle z-10"
            >
              {/* Drawer Sticky Top Header */}
              <div className="flex items-center justify-between p-6 border-b border-subtle bg-paper/95 backdrop-blur-sm z-20">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-1 bg-ink text-background text-[10px] font-mono uppercase tracking-widest2 rounded">
                    Official CV
                  </span>
                  <span className="text-xs text-muted font-mono hidden sm:inline">
                    Updated 2026 Edition
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-subtle hover:border-ink text-xs font-mono text-ink rounded bg-paper transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-text" /> : <Copy className="w-3.5 h-3.5 text-muted" />}
                    <span className="hidden sm:inline">{copied ? "Copied" : "Copy Email"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="flex items-center gap-1.5 px-3 py-1.5 border border-subtle hover:border-ink text-xs font-mono text-ink rounded bg-paper transition-colors cursor-pointer"
                    title="Print or Save PDF"
                  >
                    <Download className="w-3.5 h-3.5 text-muted" />
                    <span className="hidden sm:inline">Print / PDF</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="p-1.5 rounded-full hover:bg-subtle/40 text-ink transition-colors cursor-pointer ml-2"
                    aria-label="Close Resume"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Scrollable Content */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-10 selection:bg-ink selection:text-background">
                
                {/* Header Identity Block */}
                <div className="border-b border-subtle pb-8">
                  <h2 className="font-serif-display text-3xl sm:text-4xl text-ink font-normal uppercase tracking-tight">
                    {resumeMeta.fullName}
                  </h2>
                  <div className="text-sm font-semibold tracking-wider uppercase text-ink mt-1 font-dm-sans">
                    {resumeMeta.title}
                  </div>

                  {/* Contact Badges */}
                  <div className="flex flex-wrap items-center gap-y-2 gap-x-4 mt-4 text-xs font-dm-sans text-muted">
                    <span className="flex items-center gap-1.5 text-ink/80">
                      <MapPin className="w-3.5 h-3.5 text-muted" />
                      {resumeMeta.location}
                    </span>
                    <span>•</span>
                    <a href={`mailto:${resumeMeta.email}`} className="flex items-center gap-1.5 text-ink hover:underline">
                      <Mail className="w-3.5 h-3.5 text-muted" />
                      {resumeMeta.email}
                    </a>
                    <span>•</span>
                    <span className="flex items-center gap-1.5 text-ink/80">
                      <Phone className="w-3.5 h-3.5 text-muted" />
                      {resumeMeta.phone}
                    </span>
                  </div>

                  {/* Links Row */}
                  <div className="flex flex-wrap items-center gap-3 mt-4 pt-3 border-t border-subtle/50 text-xs font-mono">
                    <a
                      href={resumeMeta.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:underline"
                    >
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3 text-muted" />
                    </a>
                    <span>/</span>
                    <a
                      href={resumeMeta.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:underline"
                    >
                      <span>LinkedIn</span>
                      <ExternalLink className="w-3 h-3 text-muted" />
                    </a>
                    <span>/</span>
                    <a
                      href="https://lasucampusnavigator.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-ink hover:underline"
                    >
                      <span>LASU Navigator (Live)</span>
                      <ExternalLink className="w-3 h-3 text-muted" />
                    </a>
                  </div>
                </div>

                {/* Professional Summary */}
                <section>
                  <h3 className="text-xs font-mono uppercase tracking-widest2 text-muted mb-3 flex items-center gap-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Professional Summary</span>
                  </h3>
                  <p className="text-sm sm:text-[15px] font-dm-sans text-ink/85 leading-relaxed bg-subtle/15 p-4 border-l-2 border-ink">
                    {resumeMeta.summary}
                  </p>
                </section>

                {/* Professional Experience */}
                <section className="space-y-6">
                  <h3 className="text-xs font-mono uppercase tracking-widest2 text-muted flex items-center gap-2 border-b border-subtle pb-2">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>Professional Experience</span>
                  </h3>

                  <div className="space-y-8">
                    {experienceData.map((exp, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <h4 className="font-serif-display text-lg text-ink font-normal uppercase">
                            {exp.role} <span className="font-dm-sans font-medium text-muted text-sm">| {exp.company}</span>
                          </h4>
                          <span className="font-mono text-xs text-muted whitespace-nowrap">
                            {exp.period}
                          </span>
                        </div>

                        <p className="text-xs sm:text-sm text-ink/80 leading-relaxed font-dm-sans">
                          {exp.description}
                        </p>

                        {exp.highlights && (
                          <ul className="mt-3 space-y-1.5 list-disc list-inside text-xs sm:text-[13px] text-ink/75 leading-relaxed font-dm-sans pl-1">
                            {exp.highlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                {/* Selected Project */}
                <section className="space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest2 text-muted flex items-center gap-2 border-b border-subtle pb-2">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Selected Project Highlight</span>
                  </h3>

                  <div className="border border-subtle p-5 bg-paper/60 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <h4 className="font-serif-display text-lg text-ink font-normal uppercase">
                        LASU Campus Navigator
                      </h4>
                      <span className="font-mono text-xs text-muted">Final-Year Project</span>
                    </div>

                    <p className="text-xs sm:text-sm text-ink/80 leading-relaxed font-dm-sans">
                      Conceived and delivered a web-based campus navigation system designed to help students and visitors locate facilities and navigate Lagos State University.
                    </p>

                    <ul className="mt-2 space-y-1 list-disc list-inside text-xs text-ink/75 font-dm-sans">
                      <li>Designed the product experience: interactive maps, route navigation, rule-based campus assistant, and voice-guided walking directions.</li>
                      <li>Structured a database of 70+ verified campus landmarks alongside faculty and department information.</li>
                      <li>Translated product requirements and design decisions into a deployed web application using AI-assisted development workflows.</li>
                    </ul>
                  </div>
                </section>

                {/* Skills Taxonomy */}
                <section className="space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest2 text-muted flex items-center gap-2 border-b border-subtle pb-2">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Core Skills & Competencies</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-dm-sans">
                    <div className="border border-subtle p-3.5 bg-paper">
                      <span className="font-semibold text-ink uppercase block mb-1">Product Design</span>
                      <p className="text-muted leading-relaxed">
                        Information Architecture, User Flows, Wireframing, Prototyping, Responsive Web & Mobile Design, MVP Scoping, User-Centred Design.
                      </p>
                    </div>

                    <div className="border border-subtle p-3.5 bg-paper">
                      <span className="font-semibold text-ink uppercase block mb-1">Product Thinking</span>
                      <p className="text-muted leading-relaxed">
                        Product Strategy Thinking, Design Thinking, User Research, Edge Case Resolution.
                      </p>
                    </div>

                    <div className="border border-subtle p-3.5 bg-paper">
                      <span className="font-semibold text-ink uppercase block mb-1">Tools Stack</span>
                      <p className="text-muted leading-relaxed">
                        Figma, FigJam, ChatGPT, Claude, Google Gemini, VS Code.
                      </p>
                    </div>

                    <div className="border border-subtle p-3.5 bg-paper">
                      <span className="font-semibold text-ink uppercase block mb-1">Collaboration & Languages</span>
                      <p className="text-muted leading-relaxed">
                        Cross-functional Team Collaboration, AI-assisted Prototyping. Languages: English, Yoruba.
                      </p>
                    </div>
                  </div>
                </section>

                {/* Education & Certifications */}
                <section className="space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-widest2 text-muted flex items-center gap-2 border-b border-subtle pb-2">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Education, Certifications & Training</span>
                  </h3>

                  <div className="space-y-4">
                    {educationData.map((edu, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                        <div>
                          <span className="font-medium text-ink font-dm-sans block text-sm">
                            {edu.degree}
                          </span>
                          <span className="text-muted font-dm-sans">
                            {edu.institution}
                          </span>
                        </div>
                        <span className="font-mono text-muted text-[11px]">
                          {edu.year}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

              </div>

              {/* Drawer Bottom Bar */}
              <div className="p-4 sm:p-6 border-t border-subtle bg-subtle/10 flex items-center justify-between text-xs font-mono">
                <span className="text-muted">MOGAJI KHALEED KOREDE</span>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="text-ink font-medium hover:underline cursor-pointer"
                >
                  Close Drawer ✕
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
