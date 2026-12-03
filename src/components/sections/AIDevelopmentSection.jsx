import React from "react";
import SectionLabel from "../ui/SectionLabel";
import { Sparkles, ArrowRight } from "lucide-react";

export default function AIDevelopmentSection() {
  const steps = [
    {
      num: "01",
      title: "Deconstruct Ideas into Rigorous Requirements",
      desc: "Translating ambiguous product concepts into explicit user flows, state diagrams, data contracts, and component hierarchies."
    },
    {
      num: "02",
      title: "Guide Implementation via Prompt Architecture",
      desc: "Directing modern LLMs (Claude, ChatGPT, Gemini) with structured prompts, context boundaries, and architectural patterns."
    },
    {
      num: "03",
      title: "Critically Review & Refine Output",
      desc: "Auditing generated code for security, UI adherence, component hygiene, accessibility, and edge-case behavior."
    },
    {
      num: "04",
      title: "Iterate & Ship Working Solutions",
      desc: "Merging product design thinking with rapid software realization to produce testable web applications and interactive prototypes."
    }
  ];

  return (
    <section id="ai-dev" className="py-16 md:py-24 border-b border-subtle scroll-mt-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16">
        <SectionLabel
          initial="M"
          category="Computer Science"
          number="06"
          title="AI-Assisted Development"
        />

        {/* Editorial Statement: Honest Vibe Coding Framing */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-16 items-start mb-16">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 border border-subtle text-xs font-mono uppercase tracking-widest2 text-muted mb-4">
              <Sparkles className="w-3.5 h-3.5 text-ink" />
              <span>Modern Workflow Reality</span>
            </div>
            
            <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-light leading-snug tracking-tight text-ink">
              Building software through structured intent, rigorous specification, and AI-assisted implementation.
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-4 text-sm sm:text-base text-ink/80 leading-relaxed">
            <p>
              I do not claim to be an independent commercial software engineer writing lines of production code from scratch. Instead, I leverage my Computer Science foundation alongside modern AI systems to turn product ideas into working software — an approach widely recognized as <em>vibe coding</em>.
            </p>
            <p>
              By combining system design principles with intelligent prompt direction, I define specifications, direct implementation models, inspect the generated output, and iterate on solutions. This allows me to prototype fully functional interfaces, validate technical feasibility, and bridge product imagination directly into tangible digital reality.
            </p>
          </div>
        </div>

        {/* 4-Step Process Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="border border-subtle p-6 bg-paper/60 flex flex-col justify-between hover:border-ink transition-colors"
            >
              <div>
                <span className="font-mono text-xs text-muted block mb-4">
                  STEP // {step.num}
                </span>
                <h4 className="font-display text-lg font-normal text-ink uppercase tracking-tight mb-2">
                  {step.title}
                </h4>
                <p className="text-xs text-ink/75 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-subtle/50 flex items-center gap-2 text-[10px] uppercase tracking-widest2 text-muted">
                <span>Discipline</span>
                <ArrowRight className="w-3 h-3 text-ink/50" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
