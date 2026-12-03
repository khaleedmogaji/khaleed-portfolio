import React, { useEffect, useRef } from "react";
import { 
  Search, 
  Users, 
  Scale, 
  Lightbulb, 
  PenTool, 
  TrendingUp 
} from "lucide-react";

export default function ProcessSection() {
  const sectionRef = useRef(null);

  const steps = [
    {
      number: "01",
      title: "Understand the problem",
      icon: Search,
      description: "Deconstruct the core friction before jumping into interface layouts. Frame the exact constraint and why existing alternatives fall short.",
      truditExample: "For Trudit, we mapped how traditional hiring platforms waste hundreds of recruiter hours on fraudulent, unverified candidate claims."
    },
    {
      number: "02",
      title: "Research users",
      icon: Users,
      description: "Gather qualitative feedback from real people to understand their daily anxieties, habits, and what builds trust.",
      truditExample: "Interviewed hiring managers and active applicants to discover what specific credentials build confidence before an initial screening call."
    },
    {
      number: "03",
      title: "Balance user and business goals",
      icon: Scale,
      description: "Align user needs with operational realities and monetization requirements without sacrificing usability.",
      truditExample: "Balanced job seeker desire for rapid one-click applications with business needs for fraud-proof identity and work verification."
    },
    {
      number: "04",
      title: "Explore solutions",
      icon: Lightbulb,
      description: "Diverge through low-fidelity sketches and journey maps to test multiple interaction paradigms before committing to visual polish.",
      truditExample: "Tested three onboarding architectures, shifting from upfront identity verification (high drop-off) to a progressive 3-tier trust model."
    },
    {
      number: "05",
      title: "Design with purpose",
      icon: PenTool,
      description: "Produce accessible design systems, structured component libraries, and robust state machines that engineering can build with precision.",
      truditExample: "Built a role-based permissions matrix in Figma distinguishing Admin, Manager, and Recruiter tiers, complete with edge cases and error states."
    },
    {
      number: "06",
      title: "Evaluate and improve",
      icon: TrendingUp,
      description: "Validate the deployed product through usability testing, error rate monitoring, and qualitative feedback loops.",
      truditExample: "Refined verification status wording after early user testing showed confusion around pending badge reviews."
    }
  ];

  // 2 & 4. SECTION REVEAL & STAGGERED 80ms PROCESS HIGHLIGHTS
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // Stagger reveal of step cards and highlight accent
            const cards = entry.target.querySelectorAll(".process-step-card");
            cards.forEach((card, idx) => {
              setTimeout(() => {
                card.classList.add("is-visible");
                card.classList.add("is-active-step");
              }, idx * 80);
            });

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(sectionEl);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-i-work"
      ref={sectionRef}
      className="section-reveal py-16 md:py-24 border-b border-border scroll-mt-12"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 md:mb-16">
          <h2 className="text-h1 font-heading font-bold text-text">
            How I work
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed max-w-prose-editorial">
            A practical, always-visible 6-step process grounded in real execution. Here is how each step directly shaped Trudit.
          </p>
        </div>

        {/* 6-Step Grid (Always visible, staggered 80ms) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="process-step-card stagger-item p-6 rounded-xl border border-border bg-surface flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="step-badge text-sm font-semibold text-accent transition-colors">
                      Step {step.number}
                    </span>
                    <div className="step-icon-box w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-accent transition-all duration-300">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-h3 font-heading font-bold text-text">
                    {step.title}
                  </h3>

                  {/* General process description */}
                  <p className="mt-2.5 text-sm text-muted leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Trudit Example Callout */}
                <div className="mt-6 pt-4 border-t border-border">
                  <span className="text-xs font-semibold text-text uppercase tracking-wider block mb-1">
                    Trudit in practice
                  </span>
                  <p className="text-xs text-muted leading-relaxed">
                    {step.truditExample}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
