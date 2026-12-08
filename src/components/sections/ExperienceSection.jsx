import React, { useEffect, useRef } from "react";
import { experienceData } from "../../data/experience";
import "./ExperienceSection.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const periodStart = (period) => Date.parse(period.split(/\s[—–-]\s/)[0]) || 0;
const periodEnd = (period) => {
  const parts = period.split(/\s[—–-]\s/);
  return parts.length > 1 ? Date.parse(parts[1]) || periodStart(period) : periodStart(period);
};

const chronologicalExperience = [...experienceData].sort((a, b) => {
  const aIsAutoreg = a.company === "Autoreg Center, Lagos";
  const bIsAutoreg = b.company === "Autoreg Center, Lagos";
  if (aIsAutoreg !== bIsAutoreg) return aIsAutoreg ? 1 : -1;

  const aCurrent = a.period.includes("Present");
  const bCurrent = b.period.includes("Present");
  if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;
  return aCurrent ? periodStart(b.period) - periodStart(a.period) : periodEnd(b.period) - periodEnd(a.period);
});

export default function ExperienceSection({ eyebrow = "04 — EXPERIENCE", title = "Experience" }) {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  useScrollReveal(sectionRef);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;
    const entries = Array.from(list.querySelectorAll(".experience-entry"));
    const reachedEntries = new Set();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      list.style.setProperty("--timeline-progress", "1");
      entries.forEach((entry, index) => { entry.classList.add("is-reached"); reachedEntries.add(index); });
      return undefined;
    }

    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const rect = list.getBoundingClientRect();
        const trigger = window.innerHeight * 0.66;
        const progress = Math.min(Math.max((trigger - rect.top) / rect.height, 0), 1);
        list.style.setProperty("--timeline-progress", String(progress));

        const linePosition = progress * rect.height;
        const reached = entries.reduce((indexes, entry, index) => {
          const markerPosition = entry.offsetTop + (index === 0 ? 48 : 38);
          if (linePosition >= markerPosition) indexes.push(index);
          return indexes;
        }, []);
        reached.forEach(index => {
          if (reachedEntries.has(index)) return;
          entries[index].classList.add("is-reached");
          reachedEntries.add(index);
        });
        frame = 0;
      });
    };

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="experience-editorial-section scroll-mt-12"
      aria-labelledby="experience-title"
    >
      <div className="experience-editorial-inner">
        <header className="experience-editorial-header">
          <p className="experience-editorial-kicker" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>{eyebrow}</p>
          <h2 id="experience-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>{title}</h2>
          <p className="experience-editorial-intro" data-scroll-reveal style={{ "--reveal-delay": "140ms" }}>
            Building, collaborating and contributing across digital products and creative teams.
          </p>
        </header>

        <div className="experience-editorial-list" ref={listRef}>
          <span className="experience-timeline-track" aria-hidden="true" />
          <span
            className="experience-timeline-progress"
            aria-hidden="true"
          />
          {chronologicalExperience.map((item, index) => (
            <article
              className={`experience-entry${index === 0 ? " is-featured" : ""}`}
              key={`${item.company}-${item.role}`}
            >
              <div className="experience-entry-meta">
                <h3>{item.company}</h3>
                <p>{item.period}</p>
              </div>

              <div className="experience-entry-content">
                <h4>{item.role}</h4>
                <p className="experience-entry-description">{item.description}</p>
                {item.highlights?.length > 0 && (
                  <ul>
                    {item.highlights.slice(0, index === 0 ? 3 : 2).map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
