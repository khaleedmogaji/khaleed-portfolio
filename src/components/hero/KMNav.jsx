import React from "react";
import { useScrollToSection } from "../../hooks/useScrollToSection";

export function KMNavK({ activeSection }) {
  const scrollTo = useScrollToSection();

  const kItems = [
    { id: "about", label: "About Me" },
    { id: "approach", label: "My Approach" },
    { id: "work", label: "Selected Work" },
  ];

  return (
    <nav aria-label="Product Design Navigation" className="flex flex-col space-y-2 mt-4 text-left">
      <div className="text-[10px] uppercase tracking-widest3 font-medium text-muted mb-1 pb-1 border-b border-subtle inline-block w-max">
        Product Design
      </div>
      <ul className="space-y-1.5 list-none p-0 m-0">
        {kItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`group flex items-center text-xs md:text-sm tracking-wide transition-all duration-200 text-left cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ink ${
                  isActive
                    ? "font-semibold text-ink translate-x-1"
                    : "text-ink/75 hover:text-ink hover:translate-x-1"
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`inline-block mr-2 text-xs transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                >
                  —
                </span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function KMNavM({ activeSection }) {
  const scrollTo = useScrollToSection();

  const mItems = [
    { id: "cs", label: "Technical Background" },
    { id: "cs-projects", label: "Technical Projects" },
    { id: "tools", label: "Tools & Technologies" },
    { id: "ai-dev", label: "AI-assisted Development" },
    { id: "experience", label: "Experience" },
  ];

  return (
    <nav aria-label="Computer Science Navigation" className="flex flex-col space-y-2 mt-4 text-left md:text-right">
      <div className="text-[10px] uppercase tracking-widest3 font-medium text-muted mb-1 pb-1 border-b border-subtle inline-block w-max self-start md:self-end">
        Computer Science
      </div>
      <ul className="space-y-1.5 list-none p-0 m-0 flex flex-col items-start md:items-end">
        {mItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`group flex items-center md:flex-row-reverse text-xs md:text-sm tracking-wide transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ink ${
                  isActive
                    ? "font-semibold text-ink -translate-x-0 md:-translate-x-1"
                    : "text-ink/75 hover:text-ink hover:-translate-x-0 md:hover:-translate-x-1"
                }`}
                aria-current={isActive ? "true" : undefined}
              >
                <span
                  className={`inline-block mx-2 text-xs transition-opacity duration-200 ${
                    isActive ? "opacity-100" : "opacity-0 group-hover:opacity-60"
                  }`}
                >
                  —
                </span>
                {item.label}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
