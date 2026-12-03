import React, { useState } from "react";
import { ArrowDown, Layers, Cpu, Sparkles } from "lucide-react";
import { useScrollToSection } from "../../hooks/useScrollToSection";

export default function CentralIntroduction() {
  const scrollTo = useScrollToSection();
  const [isHovered, setIsHovered] = useState(false);

  const capabilities = [
    { icon: <Layers className="w-3.5 h-3.5" />, label: "Product & Systems UX" },
    { icon: <Cpu className="w-3.5 h-3.5" />, label: "Computer Science Rooted" },
    { icon: <Sparkles className="w-3.5 h-3.5" />, label: "AI-Assisted Craft" },
  ];

  return (
    <div className="flex flex-col items-center text-center justify-center py-6 sm:py-10 max-w-4xl mx-auto px-4 select-none">
      
      {/* 1. "Open to Work" / Kicker Badge: Fades in after headline per orchestrated sequence */}
      <div className="mb-6 opacity-0 animate-badge-fade">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-subtle bg-paper shadow-2xs hover:border-ink transition-colors">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-statusNeutral opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-statusNeutral"></span>
          </span>
          <span className="font-dm-sans text-xs sm:text-[13px] uppercase tracking-[0.25em] text-ink font-semibold">
            HELLO, I&apos;M KHALEED • OPEN TO WORK
          </span>
        </div>
      </div>

      {/* 2. Main Headline: Appears line-by-line, each line slides up 24px and fades in, staggered 80ms over 600ms */}
      <div
        className="my-2 cursor-default"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <h1 className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 md:gap-x-5 text-4xl sm:text-6xl md:text-7xl lg:text-[5rem] xl:text-[5.5rem] font-serif-display font-normal text-ink leading-[1.08] tracking-tight">
          
          {/* Line 1 (0ms delay) */}
          <span className="inline-block opacity-0 animate-line-1 font-light text-ink/80 will-change-transform">
            I&apos;m a
          </span>

          {/* Line 2 (80ms delay) */}
          <span className="inline-block opacity-0 animate-line-2 italic font-normal text-ink will-change-transform">
            Product Designer
          </span>

          {/* Line 3 (160ms delay) */}
          <span className="inline-block opacity-0 animate-line-3 font-serif-display not-italic font-normal text-ink/90 text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] will-change-transform">
            (UI/UX)<span className="text-ink not-italic">.</span>
          </span>

        </h1>

        {/* Hairline Accent */}
        <div
          className="h-[2px] bg-gradient-to-r from-transparent via-ink/40 to-transparent w-4/5 mx-auto mt-3 origin-center transition-transform duration-300 ease-out"
          style={{ transform: isHovered ? "scaleX(1.05)" : "scaleX(1)" }}
        />
      </div>

      {/* 3. Intro Text: Fades and slides in after the headline */}
      <div className="mt-6 sm:mt-8 max-w-xl opacity-0 animate-intro-text">
        <p className="font-dm-sans text-base sm:text-lg md:text-xl text-ink/75 leading-relaxed font-normal">
          I turn ideas and complex problems into thoughtful digital experiences.
        </p>
      </div>

      {/* 4. Interactive Capability Badges */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 opacity-0 animate-intro-text">
        {capabilities.map((item, idx) => (
          <div
            key={idx}
            className="btn-primary group flex items-center gap-2 px-3.5 py-1.5 border border-subtle hover:border-ink bg-paper text-xs font-dm-sans text-ink/80 hover:text-ink cursor-default rounded-md shadow-2xs"
          >
            <span className="text-muted group-hover:text-ink transition-colors">
              {item.icon}
            </span>
            <span className="font-medium tracking-wide">{item.label}</span>
          </div>
        ))}
      </div>

      {/* 5. Scroll Indicator with primary button motion */}
      <div className="mt-12 sm:mt-16 opacity-0 animate-badge-fade">
        <button
          type="button"
          onClick={() => scrollTo("about")}
          className="btn-primary group flex flex-col items-center gap-2.5 cursor-pointer focus:outline-none p-2"
          aria-label="Scroll to explore portfolio content"
        >
          <span className="font-dm-sans text-[11px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-muted group-hover:text-ink transition-colors duration-200">
            SCROLL TO EXPLORE
          </span>

          <div className="w-5 h-8 rounded-full border border-ink/30 group-hover:border-ink transition-colors flex justify-center p-1">
            <span className="w-1.5 h-1.5 rounded-full bg-ink animate-pulse" />
          </div>

          <ArrowDown className="w-3.5 h-3.5 text-muted group-hover:text-ink transition-transform duration-200 group-hover:translate-y-0.5" />
        </button>
      </div>

    </div>
  );
}
