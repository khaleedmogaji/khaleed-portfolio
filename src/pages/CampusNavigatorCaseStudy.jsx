import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import "./CampusNavigatorCaseStudy.css";

const liveUrl = "https://lasu-campus-navigator.vercel.app";
const documentationUrl = "https://docs.google.com/document/d/1MhomFhvQDchIUR488ZmPKJzmkcN7d4CO7P7xxabQbq0/edit?usp=sharing";

const capabilities = [
  ["01", "Interactive campus map", "Explore campus locations and facilities in a spatial view."],
  ["02", "Location search", "Find faculties, departments, buildings and points of interest."],
  ["03", "Route guidance", "Get directions to a selected campus destination."],
  ["04", "Location-based navigation", "See your position, estimated distance and travel time."],
  ["05", "Search and filtering", "Narrow down places with search and location categories."],
  ["06", "Campus information assistant", "Get useful information about the university environment."],
  ["07", "Voice navigation support", "Use audio guidance while finding your way around campus."]
];

export default function CampusNavigatorCaseStudy() {
  const [activeSection, setActiveSection] = useState("problem");
  useEffect(() => {
    const ids = ["problem", "approach", "capabilities", "learning"];
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    }), { rootMargin: "-20% 0px -60% 0px" });
    ids.forEach(id => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);

  return <main className="campus-case">
    <article>
      <section className="campus-case-hero">
        <div className="campus-hero-copy">
          <p className="campus-eyebrow"><span>ACADEMIC PROJECT</span><i/> WEB APPLICATION</p>
          <h1>LASU Campus Navigator</h1>
          <h2>Making campus navigation easier for students, staff, and visitors.</h2>
          <p className="campus-lede">A web-based campus navigation application designed to help people find locations across Lagos State University through interactive maps, route guidance, and location-based information.</p>
          <div className="campus-meta">
            <div><span>PROJECT TYPE</span><b>Academic Project / Web Application</b></div>
            <div><span>ROLE</span><b>Product Designer & Developer</b></div>
            <div><span>INSTITUTION</span><b>Lagos State University</b></div>
            <div><span>FOCUS</span><b>Product Design, Problem Solving, Web Development</b></div>
          </div>
        </div>
        <figure className="campus-hero-image">
          <a href="/lasu-campus-navigator-home.png" target="_blank" rel="noreferrer" aria-label="Open the Campus Navigator screenshot at full size"><img src="/lasu-campus-navigator-home.png" alt="LASU Navigator homepage showing campus wayfinding, building search and navigation actions" width={899} height={487} fetchPriority="high"/><span>OPEN FULL IMAGE <ArrowUpRight size={13}/></span></a>
          <figcaption>Campus Navigator · application homepage</figcaption>
        </figure>
      </section>

      <div className="campus-case-content">
        <aside className="campus-case-toc">
          <span>ON THIS PAGE</span>
          <nav aria-label="Campus Navigator case study sections">
            {[["problem","The problem"],["approach","My approach"],["capabilities","Key features"],["learning","What I learned"]].map(([id,label],index)=><a key={id} href={`#${id}`} aria-current={activeSection===id?"location":undefined} className={activeSection===id?"is-active":""}><small>0{index+1}</small>{label}</a>)}
          </nav>
          <CaseStudyScrollProgress contentSelector=".campus-case" />
        </aside>
        <div className="campus-case-sections">
          <section id="problem" className="campus-story">
            <div className="campus-story-copy"><h2>A large campus can be hard to read when it’s new to you.</h2><p>Students and visitors may need to find faculties, departments, lecture halls, administrative offices and other facilities across Lagos State University. When the place is unfamiliar, reaching a destination can depend on asking someone nearby.</p><p>I wanted to make finding a destination around LASU more accessible and straightforward through a digital campus guide.</p></div>
          </section>
          <section id="approach" className="campus-story campus-approach">
            <div className="campus-story-copy"><h2>Begin with the task people came to do.</h2><p>I focused on how someone could search for a place, understand where it is, and get guidance to reach it. That framing helped connect the user need to the product structure: campus locations, search, navigation and useful place information brought together in one application.</p><p>As both designer and developer on this academic project, I carried that problem-solving approach through interface design and implementation.</p></div>
          </section>
          <section id="capabilities" className="campus-capabilities">
            <div className="campus-capabilities-heading"><h2>Designed around finding your way.</h2><p>The project brings campus discovery and navigation tasks into one web application.</p></div>
            <div className="campus-capability-list">{capabilities.map(([number,title,copy])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
            <p className="campus-asset-note">The supplied screenshot shows the application homepage. Separate screenshots of the map, route guidance, and assistant were not available for this case study. However, you can explore these features directly through the <a href={liveUrl} target="_blank" rel="noreferrer">live application below</a>.</p>
          </section>
          <section id="learning" className="campus-story campus-learning">
            <div className="campus-story-copy"><h2>Design and development work best when they stay close to the problem.</h2><p>This project strengthened how I connect product design with implementation: understand the need, think through how people will use the solution, then build an experience that brings those pieces together.</p><p>It reinforced my interest in creating practical digital products that address everyday problems.</p></div>
          </section>
        </div>
      </div>

      <section className="campus-explore">
        <div><p className="campus-eyebrow">CONTINUE EXPLORING</p><h2>Explore the project.</h2><p>Open the application or read the full project documentation.</p></div>
        <div className="campus-explore-links"><a href={liveUrl} target="_blank" rel="noreferrer">View Live Application <ExternalLink size={16}/></a><a href={documentationUrl} target="_blank" rel="noreferrer">Read Full Project Documentation <ExternalLink size={16}/></a></div>
      </section>
      <footer className="campus-case-footer"><Link to="/#work"><ArrowLeft size={15}/> Back to Selected Work</Link><span>LASU CAMPUS NAVIGATOR · ACADEMIC PROJECT</span></footer>
    </article>
  </main>;
}
