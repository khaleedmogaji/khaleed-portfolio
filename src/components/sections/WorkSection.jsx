import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import "./SelectedWork.css";

const projects = [
  {
    title: "Trudit",
    year: "2026 — PRESENT",
    category: "Product Design / Recruitment & Professional Networking",
    description: "Rethinking recruitment and professional networking through trust and referrals.",
    image: "/trudit-account-type-selection.png",
    imageAlt: "Trudit onboarding screen for choosing an individual or business account",
    imageWidth: 1440,
    imageHeight: 1000,
    href: "/work/trudit",
  },
  {
    title: "LASU Campus Navigator",
    year: "2024 — 2026",
    category: "Product Design / Web Application",
    description: "Making campus navigation easier for students and visitors.",
    image: "/lasu-campus-navigator-home.png",
    imageAlt: "LASU Navigator homepage with campus wayfinding and building search",
    imageWidth: 899,
    imageHeight: 487,
    href: "/work/campus-navigator",
  },
  {
    title: "Accountable Hour Series",
    year: "2025 — 2026",
    category: "Digital Experience / Collaboration",
    description: "Connecting young professionals and students with mentorship and industry insights.",
    image: "/accountable-hour/selected-work-home.webp",
    imageAlt: "The Accountable Hour Series homepage design with mentor and event sections",
    imageWidth: 800,
    imageHeight: 3484,
    href: "/work/accountable-hour",
    imageStyle: "long",
  },
];

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function ProjectPanel({ project, index, count, panelRef }) {
  return (
    <li
      className={`selected-work-panel${project.imageStyle ? ` is-${project.imageStyle}` : ""}`}
      style={{ "--panel-index": index, "--panel-offset": `${index * 12}px`, "--mobile-panel-offset": `${index * 8}px` }}
      ref={panelRef}
    >
      <article className="selected-work-card">
        <div className="selected-work-card-copy">
          <div className="selected-work-card-meta">
            <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <span>{project.year}</span>
          </div>
          <p className="selected-work-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="selected-work-description">{project.description}</p>
          <Link className="selected-work-link" to={project.href}>
            View case study <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>

        <Link
          className="selected-work-visual"
          to={project.href}
          aria-label={`View ${project.title} case study`}
          tabIndex={-1}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
          <span className="selected-work-visual-index" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </Link>
      </article>
    </li>
  );
}

export default function WorkSection() {
  const panelsRef = useRef([]);
  const introRef = useRef(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktopQuery = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const mobileStackQuery = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const visiblePanels = panelsRef.current.filter(Boolean);
    const revealTargets = [introRef.current, ...visiblePanels].filter(Boolean);
    let revealObserver;
    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      }), { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
      revealTargets.forEach(target => revealObserver.observe(target));
    } else {
      revealTargets.forEach(target => target.classList.add("is-visible"));
    }

    const updateStack = () => {
      if ((!desktopQuery.matches && !mobileStackQuery.matches) || motionQuery.matches) {
        visiblePanels.forEach(panel => {
          panel.style.removeProperty("--recede-scale");
          panel.style.removeProperty("--recede-y");
        });
        return;
      }

      const viewportHeight = window.innerHeight;
      const isMobileStack = mobileStackQuery.matches;
      const panelTops = visiblePanels.map(panel => panel.getBoundingClientRect().top);
      visiblePanels.forEach((panel, index) => {
        const incomingTop = panelTops[index + 1];
        if (incomingTop === undefined) return;
        const stickyTop = isMobileStack ? 72 + (index + 1) * 8 : 82 + (index + 1) * 12;
        const progress = clamp((viewportHeight - incomingTop) / (viewportHeight - stickyTop), 0, 1);
        panel.style.setProperty("--recede-scale", String(1 - progress * (isMobileStack ? 0.015 : 0.03)));
        panel.style.setProperty("--recede-y", `${progress * (isMobileStack ? -4 : -8)}px`);
      });
    };

    window.addEventListener("scroll", updateStack, { passive: true });
    window.addEventListener("resize", updateStack, { passive: true });
    motionQuery.addEventListener?.("change", updateStack);
    desktopQuery.addEventListener?.("change", updateStack);
    mobileStackQuery.addEventListener?.("change", updateStack);
    updateStack();

    return () => {
      revealObserver?.disconnect();
      window.removeEventListener("scroll", updateStack);
      window.removeEventListener("resize", updateStack);
      motionQuery.removeEventListener?.("change", updateStack);
      desktopQuery.removeEventListener?.("change", updateStack);
      mobileStackQuery.removeEventListener?.("change", updateStack);
    };
  }, []);

  return (
    <section id="work" className="selected-work-editorial selected-work-pinned" aria-labelledby="selected-work-title">
      <div className="selected-work-inner">
        <header className="selected-work-intro" ref={introRef}>
          <span className="selected-work-kicker">A SELECTION OF MY WORK</span>
          <div className="selected-work-heading">
            <h2 id="selected-work-title">Ideas into Experiences.</h2>
            <p>Ideas, problems and experiences brought to life through design and technology.</p>
          </div>
          <div className="selected-work-intro-footer">
            <span>01–{String(projects.length).padStart(2, "0")} PROJECTS</span>
            <span className="selected-work-scroll-cue">SCROLL TO EXPLORE <ArrowDown size={13} aria-hidden="true" /></span>
          </div>
        </header>

        <ol className="selected-work-panels" aria-label="Selected projects">
          {projects.map((project, index) => (
            <ProjectPanel
              key={project.title}
              project={project}
              index={index}
              count={projects.length}
              panelRef={element => { panelsRef.current[index] = element; }}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
