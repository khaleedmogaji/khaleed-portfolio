import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./SelectedWork.css";

const projects = [
  {
    title: "Trudit",
    year: "2026 — PRESENT",
    category: "Product Design / Recruitment & Professional Networking",
    role: "Co-founder & Sole Product Designer",
    description: "A recruitment and professional networking platform designed to make hiring more trustworthy through professional referrals, professional credibility and applicant screening.",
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
    role: "Final-year project · Product design & development",
    description: "A web-based campus navigation system designed to help students and visitors find locations and navigate Lagos State University.",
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
    role: "UI/UX Designer · one of three designers",
    description: "A professional development initiative connecting students and early-career professionals with practical learning, mentorship, industry insight and opportunities to connect.",
    image: "/accountable-hour/selected-work-home.png",
    imageAlt: "The Accountable Hour Series homepage design with mentor and event sections",
    imageWidth: 1928,
    imageHeight: 1171,
    href: "/work/accountable-hour",
    imageStyle: "long",
  },
];

function ProjectPanel({ project, index, count, panelRef }) {
  return (
    <li className={`selected-work-panel${project.imageStyle ? ` is-${project.imageStyle}` : ""}`} ref={panelRef}>
      <Link className="selected-work-card" to={project.href} aria-label={`View ${project.title} case study`}>
        <div className="selected-work-card-copy">
          <div className="selected-work-card-meta">
            <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <span>{project.year}</span>
          </div>
          <p className="selected-work-category">{project.category}</p>
          <h3>{project.title}</h3>
          <p className="selected-work-role"><span>Role</span>{project.role}</p>
          <p className="selected-work-description">{project.description}</p>
          <span className="selected-work-link">View Case Study <ArrowUpRight size={17} aria-hidden="true" /></span>
        </div>

        <div className="selected-work-visual" aria-hidden="true">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading={index === 0 ? "eager" : "lazy"}
            fetchPriority={index === 0 ? "high" : "auto"}
          />
          <span className="selected-work-visual-index">{String(index + 1).padStart(2, "0")}</span>
        </div>
      </Link>
    </li>
  );
}

export default function WorkSection() {
  const panelsRef = useRef([]);
  const introRef = useRef(null);

  useEffect(() => {
    const visiblePanels = panelsRef.current.filter(Boolean);
    const revealTargets = [introRef.current, ...visiblePanels].filter(Boolean);
    if (!("IntersectionObserver" in window)) {
      revealTargets.forEach(target => target.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08, rootMargin: "0px 0px -6% 0px" });
    revealTargets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="work" className="selected-work-editorial" aria-labelledby="selected-work-title">
      <div className="selected-work-inner">
        <header className="selected-work-intro" ref={introRef}>
          <span className="selected-work-kicker">A SELECTION OF MY WORK</span>
          <div className="selected-work-heading">
            <h2 id="selected-work-title">Ideas into Experiences.</h2>
            <p>Ideas, problems and experiences brought to life through design and technology.</p>
          </div>
          <div className="selected-work-intro-footer">
            <span>01–{String(projects.length).padStart(2, "0")} PROJECTS</span>
            <span className="selected-work-scroll-cue">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></span>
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
