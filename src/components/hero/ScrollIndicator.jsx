import React from "react";
import { ArrowDown } from "lucide-react";
import { useScrollToSection } from "../../hooks/useScrollToSection";

export default function ScrollIndicator() {
  const scrollTo = useScrollToSection();

  return (
    <div className="flex flex-col items-center justify-center pt-8 md:pt-12 pb-4">
      <button
        type="button"
        onClick={() => scrollTo("about")}
        className="group inline-flex flex-col items-center gap-2 text-muted hover:text-ink transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-ink p-2"
        aria-label="Scroll to portfolio content"
      >
        <span className="text-[10px] uppercase tracking-widest3 font-medium">
          Explore Work & Thinking
        </span>
        <ArrowDown className="w-3.5 h-3.5 text-muted group-hover:text-ink transition-transform duration-300 group-hover:translate-y-0.5" />
      </button>
    </div>
  );
}
