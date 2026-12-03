import React, { useState } from "react";
import SectionLabel from "../ui/SectionLabel";
import { Code, Database, Cpu, Terminal, GitBranch, Eye, Layers } from "lucide-react";

export default function CSSection() {
  const [activeLens, setActiveLens] = useState("designer"); // "designer" | "engineer"

  const technicalAreas = [
    {
      icon: <Database className="w-5 h-5" />,
      title: "Data Models & State Transitions",
      designerPerspective: "Designing user journeys that map to logical state progressions without dead-ends, confusing loading loops, or unhandled null states.",
      engineerPerspective: "Modeling relational schemas, foreign-key dependencies, and idempotent API requests. Handling asynchronous webhook status updates (Pending → Processing → Complete)."
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: "Modular Design Token Systems",
      designerPerspective: "Creating atomic typography scales, semantic color variables, and reusable Figma components with consistent auto-layout behavior.",
      engineerPerspective: "Mapping Figma tokens 1:1 to Tailwind / CSS custom properties and React component props, eliminating guesswork and translation drift during handoff."
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: "Latency, Caching & Performance",
      designerPerspective: "Crafting skeleton loaders, optimistic UI updates, and progressive image displays to make the application feel instantaneous to the user.",
      engineerPerspective: "Accounting for computational complexity, network round-trips, and client-side caching limits. Specifying pagination strategies for massive datasets."
    },
    {
      icon: <Terminal className="w-5 h-5" />,
      title: "Technical Collaboration & Systems Alignment",
      designerPerspective: "Speaking the shared dialect of pull requests, edge case triage, and sprint scoping with cross-functional engineering partners.",
      engineerPerspective: "Auditing frontend bundle sizes, semantic HTML hierarchy, and accessibility standards (ARIA attributes, keyboard focus trap management)."
    }
  ];

  return (
    <section id="cs" className="py-16 md:py-24 border-b border-subtle scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <SectionLabel
          initial="M"
          category="Computer Science"
          number="05"
          title="Technical Background"
        />

        {/* Section Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start mb-12">
          <div className="lg:col-span-5">
            <h3 className="font-serif-display text-2xl sm:text-3xl md:text-4xl font-normal leading-snug tracking-tight text-ink uppercase">
              Computer Science is the analytical backbone that makes my design work technically resilient.
            </h3>
            <div className="mt-4 pt-3 border-t border-subtle text-xs uppercase tracking-widest2 text-muted font-mono">
              <span>B.Sc. Computer Science • Lagos State University (LASU)</span>
            </div>
          </div>

          <div className="lg:col-span-7 text-xs sm:text-sm text-ink/80 leading-relaxed space-y-4 font-dm-sans">
            <p>
              My computer science degree grounded me in computational theory, state machines, and algorithmic complexity. Rather than viewing an interface as a static graphic canvas, I perceive it as a dynamic system responding to asynchronous events, network latency, and discrete data models.
            </p>
            <p>
              This technical foundation eliminates developer handoff friction: I anticipate edge cases before code reviews, design tokens that map directly to code variables, and structure components with strict prop boundaries.
            </p>
          </div>
        </div>

        {/* INTERACTIVE LENS TOGGLE (Designer vs Engineer) */}
        <div className="mb-10 p-4 sm:p-5 border border-subtle bg-paper/90 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest2 text-muted block mb-1">
              Interactive Perspective Switcher
            </span>
            <p className="text-xs text-ink/80 font-dm-sans">
              Switch lenses below to explore how I evaluate product challenges from both disciplines:
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-subtle p-1 bg-subtle/20 self-start sm:self-auto font-mono text-xs">
            <button
              type="button"
              onClick={() => setActiveLens("designer")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                activeLens === "designer"
                  ? "bg-ink text-background shadow-sm font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Designer&apos;s Lens</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveLens("engineer")}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md transition-all cursor-pointer ${
                activeLens === "engineer"
                  ? "bg-ink text-background shadow-sm font-semibold"
                  : "text-muted hover:text-ink"
              }`}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Engineer&apos;s Lens</span>
            </button>
          </div>
        </div>

        {/* Technical Principles Grid */}
        <div id="cs-projects" className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 scroll-mt-16">
          {technicalAreas.map((area, index) => (
            <div
              key={area.title}
              className="border border-subtle p-6 sm:p-8 hover:border-ink transition-all duration-300 bg-paper/70 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-lg border border-subtle text-ink bg-paper group-hover:border-ink/50 transition-colors">
                    {area.icon}
                  </div>
                  <span className="font-mono text-xs text-muted">0{index + 1}</span>
                </div>

                <h4 className="font-serif-display text-xl sm:text-2xl font-normal text-ink uppercase tracking-tight mb-3">
                  {area.title}
                </h4>

                <div className="mt-3 p-3.5 rounded bg-subtle/20 border-l-2 border-ink space-y-1.5 transition-all">
                  <span className="text-[10px] font-mono uppercase tracking-widest2 text-ink font-semibold flex items-center gap-1.5">
                    {activeLens === "designer" ? <Layers className="w-3 h-3" /> : <Code className="w-3 h-3" />}
                    <span>{activeLens === "designer" ? "UX & Visual Architecture:" : "Systems & Code Reality:"}</span>
                  </span>
                  <p className="text-xs sm:text-[13px] text-ink/80 leading-relaxed font-dm-sans">
                    {activeLens === "designer" ? area.designerPerspective : area.engineerPerspective}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-subtle/50 flex items-center justify-between text-[10px] uppercase tracking-widest2 text-muted font-mono">
                <span>Core Discipline</span>
                <span className="text-ink font-medium">B.Sc. Foundation</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
