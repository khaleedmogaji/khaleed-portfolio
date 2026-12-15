import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/layout/Header";
import Hero from "../components/hero/Hero";
import WorkSection from "../components/sections/WorkSection";
import { AboutBiographySection } from "../components/sections/AboutAndToolsSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/layout/Footer";
import { useActiveSection } from "../hooks/useActiveSection";
import ResumeSideDrawer from "../components/ui/ResumeSideDrawer";

export default function HomePage() {
  const location = useLocation();
  const [resumeOpen, setResumeOpen] = useState(false);

  const sectionIds = ["work", "about", "experience", "contact"];

  const activeSection = useActiveSection(sectionIds, 200);

  // Wait for the home route to commit before scrolling to a requested section.
  useEffect(() => {
    if (!location.hash) return undefined;
    const targetId = location.hash.slice(1);
    let frame = 0;
    frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (!target) return;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const headerOffset = window.matchMedia("(max-width: 767px)").matches ? 88 : 96;
      const top = Math.max(0, window.scrollY + target.getBoundingClientRect().top - headerOffset);
      window.scrollTo({ top, behavior: reducedMotion ? "instant" : "smooth" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.key]);

  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      {/* 1. Sticky Header */}
      <Header activeSection={activeSection} onOpenResume={() => setResumeOpen(true)} />

      <main className="flex-1">
        {/* 2. Hero with open to work badge, 2 buttons, and best project preview above the fold */}
        <Hero />

        {/* 3. Selected Work (Trudit, LASU Campus Navigator, Accountable Hour) */}
        <WorkSection />

        {/* 4. About Me */}
        <AboutBiographySection showTools />

        {/* 5. Experience */}
        <ExperienceSection eyebrow="03 — MY EXPERIENCE" title="Where I've Contributed" />

        {/* 6. Contact */}
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Footer */}
      <Footer />
      <ResumeSideDrawer isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
