import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./SelectedWork.css";

const projects = [
  {
    title: "LASU Campus Navigator",
    year: "2024 — 2026",
    category: "Final-year project · Product design & development",
    description: "A web-based campus navigation system helping students and visitors discover locations and navigate the Lagos State University campus.",
    image: "/lasu-campus-navigator-home.png",
    imageAlt: "LASU Campus Navigator interface with building search and campus navigation actions",
    imageWidth: 899,
    imageHeight: 487,
    href: "/work/campus-navigator",
    imageStyle: "campus",
  },
  {
    title: "Trudit",
    year: "2026 — PRESENT",
    category: "Product Design · Recruitment & Professional Networking",
    role: "Co-founder & Sole Product Designer",
    description: "Designing a recruitment and professional networking platform connecting companies, candidates and professionals.",
    image: "/trudit-case-study/selected-work-entry.webp",
    imageAlt: "Trudit onboarding screen for choosing an individual or business account",
    imageWidth: 1344,
    imageHeight: 806,
    href: "/work/trudit",
    imageStyle: "trudit",
  },
  {
    title: "Accountable Hour Series",
    year: "2025 — 2026",
    category: "UI/UX Design · Collaborative project",
    role: "UI/UX Designer · one of three designers",
    description: "A professional development initiative helping students and early-career professionals access practical learning, mentorship, industry insights and networking opportunities.",
    image: "/accountable-hour/selected-work-home.png",
    imageAlt: "Accountable Hour Series homepage introducing its professional development initiative",
    imageWidth: 1928,
    imageHeight: 1171,
    href: "/work/accountable-hour",
    imageStyle: "accountable",
  },
];

function ProjectPanel({ project, index, count }) {
  return (
    <li className={`selected-work-panel${project.imageStyle ? ` is-${project.imageStyle}` : ""}`} data-scroll-reveal style={{ "--reveal-delay": `${index * 55}ms` }}>
      <Link className="selected-work-card" to={project.href} aria-label={`View ${project.title} case study`}>
        <div className="selected-work-card-copy">
          <div className="selected-work-card-meta">
            <span>{String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
            <span>{project.year}</span>
          </div>
          <p className="selected-work-category">{project.category}</p>
          <h3>{project.title}</h3>
          {project.role && <p className="selected-work-role"><span>Role</span>{project.role}</p>}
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
        </div>
      </Link>
    </li>
  );
}

export default function WorkSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="work" ref={sectionRef} className="selected-work-editorial" aria-labelledby="selected-work-title">
      <div className="selected-work-inner">
        <header className="selected-work-intro" data-scroll-reveal>
          <span className="selected-work-kicker">01 — SELECTED WORK</span>
          <div className="selected-work-heading">
            <h2 id="selected-work-title">From Ideas to Experiences</h2>
            <p>A selection of digital products I've shaped through problem-solving, design and technology.</p>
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
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
