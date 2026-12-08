import React, { useEffect } from "react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ExperienceSection from "../components/sections/ExperienceSection";
import { AboutBiographySection, ToolsCapabilitiesSection } from "../components/sections/AboutAndToolsSection";
import { useActiveSection } from "../hooks/useActiveSection";

export default function AboutMePage() {
  const activeSection = useActiveSection(["about", "experience", "tools"], 200);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      <Header activeSection={activeSection} />
      <main className="flex-1">
        <AboutBiographySection />
        <ExperienceSection eyebrow="02 — MY EXPERIENCE" title="Where I've Contributed" />
        <ToolsCapabilitiesSection />
      </main>
      <Footer />
    </div>
  );
}
