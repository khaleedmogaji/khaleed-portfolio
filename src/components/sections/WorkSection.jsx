import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./SelectedWork.css";

const projects = [
  {
    title: "LASU Campus Navigator",
    year: "2024 — 2026",
    category: "Final-year project · Product design & development",
    role: "Product Designer & Developer",
    description: "An interactive campus navigation web app that helps students, staff and visitors find locations, explore the Lagos State University Ojo campus and get walking directions.",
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
    description: "A recruitment and professional networking platform designed to help companies discover qualified candidates through trusted referrals and professional connections.",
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
    role: "UI/UX Designer · One of three designers",
    description: "A professional development platform connecting students and early-career professionals with events, mentorship and industry opportunities. I contributed to the website's UX planning and designed the Events and Contact pages.",
    image: "/accountable-hour/selected-work-upload.png",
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
          </div>
          <h3>{project.title}</h3>
          {project.role && <p className="selected-work-role"><span>Role</span>{project.role}</p>}
          <p className="selected-work-description">{project.description}</p>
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
            <h2 id="selected-work-title">Ideas into Design</h2>
            <p>A selection of digital products I've shaped through problem-solving, design and technology.</p>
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
