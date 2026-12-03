import React from "react";

export default function SectionLabel({ initial = "K", category = "Product Design", number = "02", title }) {
  return (
    <div className="border-b border-subtle pb-4 mb-8 md:mb-12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
      <div className="flex items-center gap-3">
        <span className="font-display font-light text-2xl md:text-3xl text-ink">
          {initial}
        </span>
        <span className="text-[11px] uppercase tracking-widest3 text-muted">
          / {category}
        </span>
      </div>
      <div className="flex items-baseline gap-4 text-xs md:text-sm">
        <span className="text-muted font-mono">{number}</span>
        <h2 className="font-display text-xl md:text-2xl font-normal tracking-tight text-ink uppercase">
          {title}
        </h2>
      </div>
    </div>
  );
}
