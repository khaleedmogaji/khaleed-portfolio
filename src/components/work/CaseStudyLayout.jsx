import React from "react";
import { ExternalLink, Image as ImageIcon } from "lucide-react";

export default function CaseStudyLayout({
  title,
  subtitle,
  role,
  timeline,
  category,
  tools,
  liveUrl,
  figmaUrl,
  problem,
  research,
  processSteps,
  finalScreens,
  outcome,
  learnings,
}) {
  return (
    <div className="min-h-screen bg-background text-text flex flex-col">
      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          
          {/* Project Title & Overview */}
          <div className="mb-12">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider mb-2 block">
              Case study • {category}
            </span>
            <h1 className="text-[36px] sm:text-[48px] md:text-[56px] font-heading font-bold text-text tracking-tightest leading-tight">
              {title}
            </h1>
            <p className="mt-4 text-base md:text-[20px] text-muted leading-relaxed">
              {subtitle}
            </p>
          </div>

          {/* Meta Info Grid */}
          <div className="p-6 rounded-xl border border-border bg-surface grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16 text-sm">
            <div>
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                My role
              </span>
              <span className="font-medium text-text">{role}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                Timeline
              </span>
              <span className="font-medium text-text">{timeline}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                Core tools
              </span>
              <span className="font-medium text-text">{tools.join(", ")}</span>
            </div>
            <div>
              <span className="text-xs font-semibold text-muted uppercase tracking-wider block mb-1">
                Links
              </span>
              <div className="flex flex-col gap-1">
                {liveUrl && (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    <span>Live app</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {figmaUrl && (
                  <a
                    href={figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline inline-flex items-center gap-1 font-medium"
                  >
                    <span>Figma file</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {!liveUrl && !figmaUrl && (
                  <span className="text-muted">Internal project</span>
                )}
              </div>
            </div>
          </div>

          {/* 1. The Problem */}
          <section className="mb-16">
            <h2 className="text-h2 font-heading font-bold text-text mb-4">
              The problem
            </h2>
            <div className="text-base text-text leading-relaxed max-w-prose-editorial space-y-4">
              {problem}
            </div>
          </section>

          {/* 2. Research & User Insights */}
          <section className="mb-16">
            <h2 className="text-h2 font-heading font-bold text-text mb-4">
              Research & user insights
            </h2>
            <div className="text-base text-text leading-relaxed max-w-prose-editorial space-y-4 mb-6">
              {research.summary}
            </div>

            {research.insights && research.insights.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {research.insights.map((insight, idx) => (
                  <div key={idx} className="p-5 rounded-lg border border-border bg-surface">
                    <span className="text-xs font-semibold text-accent block mb-2">
                      Insight 0{idx + 1}
                    </span>
                    <p className="text-base text-text leading-relaxed">
                      {insight}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 3. Process (Sketches, Wireframes, Iterations) */}
          <section className="mb-16">
            <h2 className="text-h2 font-heading font-bold text-text mb-4">
              Process & iterations
            </h2>
            <div className="space-y-6">
              {processSteps.map((step, idx) => (
                <div key={idx} className="p-6 rounded-xl border border-border bg-surface">
                  <span className="text-xs font-semibold text-accent uppercase tracking-wider block mb-1">
                    Phase {idx + 1} • {step.phase}
                  </span>
                  <h3 className="text-h3 font-heading font-bold text-text mb-2">
                    {step.title}
                  </h3>
                  <p className="text-base text-muted leading-relaxed mb-4">
                    {step.description}
                  </p>
                  {step.image ? (
                    <div className="mt-4 rounded-lg border border-border overflow-hidden bg-background">
                      <img
                        src={step.image}
                        alt={step.slotTitle || step.title}
                        loading="lazy"
                        className="w-full h-auto object-contain cursor-zoom-in"
                        onClick={() => window.open(step.image, "_blank")}
                      />
                      {step.slotTitle && (
                        <div className="px-4 py-2 border-t border-border bg-surface text-xs text-muted flex items-center justify-between">
                          <span>{step.slotTitle}</span>
                          <span className="text-xs text-muted">Click image to expand ↗</span>
                        </div>
                      )}
                    </div>
                  ) : step.slotNote ? (
                    <div className="w-full aspect-[21/9] rounded-lg border border-dashed border-border bg-background flex flex-col items-center justify-center p-4 text-center">
                      <ImageIcon className="w-6 h-6 text-muted mb-2" />
                      <span className="text-xs font-medium text-text">{step.slotTitle || "Process visual"}</span>
                      <span className="text-sm text-muted">{step.slotNote}</span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </section>

          {/* 4. Final Screens */}
          <section className="mb-16">
            <h2 className="text-h2 font-heading font-bold text-text mb-4">
              Final interface & key screens
            </h2>
            <div className="space-y-8">
              {finalScreens.map((screen, idx) => (
                <div key={idx} className="rounded-xl border border-border bg-surface overflow-hidden">
                  {screen.image ? (
                    <img
                      src={screen.image}
                      alt={screen.title}
                      loading="lazy"
                      className="w-full h-auto object-cover border-b border-border"
                    />
                  ) : (
                    <div className="w-full aspect-[16/9] border-b border-border bg-background flex flex-col items-center justify-center p-6 text-center">
                      <ImageIcon className="w-8 h-8 text-muted mb-3" />
                      <span className="text-sm font-medium text-text mb-1">{screen.title}</span>
                      <span className="text-sm text-muted max-w-sm">{screen.slotNote}</span>
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-h3 font-heading font-bold text-text mb-2">
                      {screen.title}
                    </h3>
                    <p className="text-base text-muted leading-relaxed">
                      {screen.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5. Outcome & What I Learned */}
          <section className="mb-20">
            <h2 className="text-h2 font-heading font-bold text-text mb-4">
              Outcome and what I learned
            </h2>
            <div className="p-6 md:p-8 rounded-xl border border-border bg-surface space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-text uppercase tracking-wider mb-2">
                  Outcome & measurable impact
                </h3>
                <p className="text-base text-muted leading-relaxed">
                  {outcome}
                </p>
              </div>

              <div className="pt-6 border-t border-border">
                <h3 className="text-sm font-semibold text-text uppercase tracking-wider mb-2">
                  Key takeaways
                </h3>
                <ul className="space-y-2">
                  {learnings.map((item, i) => (
                    <li key={i} className="text-base text-muted leading-relaxed flex items-start gap-2">
                      <span className="text-accent mt-0.5">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

        </div>
      </main>
    </div>
  );
}
