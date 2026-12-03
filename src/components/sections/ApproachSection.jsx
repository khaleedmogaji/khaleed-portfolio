import React, { useState } from "react";
import SectionLabel from "../ui/SectionLabel";
import { approachSteps } from "../../data/approach";
import { ChevronDown, Sparkles } from "lucide-react";

export default function ApproachSection() {
  const [expandedIndex, setExpandedIndex] = useState(0);

  const realExamples = [
    {
      project: "Trudit",
      detail: "Deconstructed the hiring trust paradox: identified that requiring comprehensive verification upfront caused 60%+ signup abandonment. Solved by decoupling email access from job-application biometric verification."
    },
    {
      project: "LASU Campus Navigator",
      detail: "Interviewed 100-level freshmen and faculty visitors to document that traditional static 2D campus maps were unusable during rush hour. Wayfinding needed directional landmark anchoring rather than raw geographic coordinates."
    },
    {
      project: "Trudit",
      detail: "Balanced candidate anonymity rights with enterprise compliance needs by designing role-based permissions matrix for Admins, Managers, and Recruiters with granular access control."
    },
    {
      project: "LASU Campus Navigator",
      detail: "Explored 4 distinct routing algorithms and UI flows in FigJam before selecting a hybrid approach: audio turn-by-turn prompts combined with an indexed landmark search catalog of 70+ facilities."
    },
    {
      project: "Trudit",
      detail: "Every interface component adheres to an accessible monochrome token system. Verification badge states (Verified, Pending, Flagged) are accompanied by unambiguous textual action triggers."
    },
    {
      project: "LASU Campus Navigator",
      detail: "Tested GPS latency under weak campus cell coverage; integrated local caching so students can continue navigating without active 4G data."
    }
  ];

  return (
    <section id="approach" className="py-16 md:py-24 border-b border-subtle scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <SectionLabel
          initial="K"
          category="Product Design"
          number="03"
          title="My Approach"
        />

        <div className="max-w-3xl mb-12">
          <p className="font-display text-xl sm:text-2xl text-ink leading-relaxed">
            Design thinking is only as reliable as the discipline behind it. My workflow moves systematically from problem deconstruction to validated execution.
          </p>
          <p className="text-xs font-mono uppercase tracking-widest2 text-muted mt-2">
            Click any phase below to inspect real case evidence from Trudit &amp; LASU Navigator
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {approachSteps.map((step, idx) => {
            const isExpanded = expandedIndex === idx;
            const example = realExamples[idx];

            return (
              <div
                key={step.number}
                onClick={() => setExpandedIndex(isExpanded ? -1 : idx)}
                className={`group border p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  isExpanded
                    ? "border-ink bg-paper shadow-md scale-[1.01]"
                    : "border-subtle hover:border-ink/70 bg-paper/60 hover:bg-paper"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-xs text-muted group-hover:text-ink transition-colors font-semibold">
                      PHASE // {step.number}
                    </span>
                    <span className={`p-1 rounded-full border border-subtle transition-transform duration-200 ${isExpanded ? "rotate-180 bg-ink text-background" : "text-muted"}`}>
                      <ChevronDown className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  <h3 className="font-serif-display text-2xl font-normal text-ink uppercase tracking-tight mb-3">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink/75 leading-relaxed font-dm-sans">
                    {step.description}
                  </p>

                  {/* Expandable Real Case Evidence Drawer */}
                  {isExpanded && example && (
                    <div className="mt-5 pt-4 border-t border-subtle/80 space-y-2 animate-fadeIn">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-ink font-semibold">
                        <Sparkles className="w-3 h-3 text-muted" />
                        <span>Case Application @ {example.project}</span>
                      </div>
                      <p className="text-xs text-ink/80 leading-relaxed font-dm-sans bg-subtle/20 p-3 rounded border-l-2 border-ink">
                        {example.detail}
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-subtle/60 flex items-center justify-between text-[10px] uppercase tracking-widest2 text-muted font-mono">
                  <span>{isExpanded ? "Active Inspection" : "Inspect Example"}</span>
                  <span className="text-ink font-medium">Click to {isExpanded ? "Collapse" : "Reveal"}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
