import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "../components/layout/Header";
import Hero from "../components/hero/Hero";
import WorkSection from "../components/sections/WorkSection";
import AboutAndToolsSection from "../components/sections/AboutAndToolsSection";
import ExperienceSection from "../components/sections/ExperienceSection";
import ContactSection from "../components/sections/ContactSection";
import Footer from "../components/layout/Footer";
import { useActiveSection } from "../hooks/useActiveSection";

export default function HomePage() {
  const location = useLocation();

  const sectionIds = [
    "work",
    "about",
    "experience",
    "contact",
  ];

  const activeSection = useActiveSection(sectionIds, 200);

  // Smooth scroll to section if hash exists in URL
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 120);
      }
    }
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      {/* 1. Sticky Header */}
      <Header activeSection={activeSection} />

      <main className="flex-1">
        {/* 2. Hero with open to work badge, 2 buttons, and best project preview above the fold */}
        <Hero />

        {/* 3. Selected Work (Trudit, LASU Campus Navigator, Accountable Hour) */}
        <WorkSection />

        {/* 4. About and Tools (CS background, AI note as strength, simple row of logos) */}
        <AboutAndToolsSection />

        {/* 5. Experience and Education (Clean timeline & degrees) */}
        <ExperienceSection />

        {/* 6. Contact (Have a product worth thinking about?, email, LinkedIn, GitHub) */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
