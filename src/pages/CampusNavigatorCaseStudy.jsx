import React, { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./CampusNavigatorCaseStudy.css";

const liveUrl = "https://lasu-campus-navigator.vercel.app";
const sections = [
  ["overview", "Overview"],
  ["problem", "The problem"],
  ["solution", "Designing the solution"],
  ["implementation", "Implementation & evaluation"],
  ["outcome", "Outcome & reflection"],
];

function ProjectFigure() {
  return (
    <figure className="campus-hero-image" data-scroll-reveal>
      <a href="/lasu-campus-navigator-home.png" target="_blank" rel="noopener noreferrer" aria-label="Open the LASU Campus Navigator homepage screenshot at full size">
        <img src="/lasu-campus-navigator-home.png" alt="LASU Campus Navigator homepage showing campus search, location discovery and navigation actions" width="899" height="487" fetchPriority="high" />
        <span>OPEN FULL IMAGE <ArrowUpRight size={13} aria-hidden="true" /></span>
      </a>
      <figcaption>The application homepage brings campus search and wayfinding into one starting point.</figcaption>
    </figure>
  );
}

function LiveFeatureLink({ children }) {
  return <a className="campus-inline-link" href={liveUrl} target="_blank" rel="noopener noreferrer">{children} <ExternalLink size={14} aria-hidden="true" /></a>;
}

export default function CampusNavigatorCaseStudy() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-20% 0px -60% 0px" });
    sections.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useAutoScrollCaseStudyToc(activeSection, ".campus-case-toc");

  return (
    <main className="campus-case">
      <article>
        <section id="overview" className="campus-case-hero" aria-labelledby="campus-title">
          <div className="campus-hero-copy" data-scroll-reveal>
            <p className="campus-eyebrow">01 — OVERVIEW <i aria-hidden="true" /> LASU CAMPUS NAVIGATOR · PRODUCT DESIGN · ACADEMIC PROJECT</p>
            <h1 id="campus-title">Making campus navigation easier at Lagos State University.</h1>
            <p className="campus-lede">LASU Campus Navigator is a responsive web application that helps students, staff and visitors discover campus locations and understand how to reach them.</p>
            <p className="campus-intro">I independently planned, designed and developed the product, bringing campus search, interactive mapping, pedestrian directions and university information into one experience.</p>
          </div>
          <dl className="campus-meta" data-scroll-reveal>
              <div><dt>PROJECT</dt><dd>LASU Campus Navigator</dd></div>
              <div><dt>PROJECT TYPE</dt><dd>Individual Academic Project</dd></div>
              <div><dt>ROLE</dt><dd>Product Designer &amp; Developer</dd></div>
              <div><dt>INSTITUTION</dt><dd>Lagos State University</dd></div>
              <div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div>
              <div><dt>STATUS</dt><dd>Completed Academic Project</dd></div>
              <div className="campus-meta-scope"><dt>SCOPE</dt><dd>Problem identification, product planning, UX/UI design, development and usability testing.</dd></div>
          </dl>
          <ProjectFigure />
        </section>

        <div className="campus-case-content">
          <aside className="campus-case-toc">
            <span>ON THIS PAGE</span>
            <nav aria-label="LASU Campus Navigator case study sections">
              {sections.map(([id, label], index) => (
                <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className={activeSection === id ? "is-active" : ""}>
                  <small>{String(index + 1).padStart(2, "0")}</small>{label}
                </a>
              ))}
            </nav>
            <CaseStudyScrollProgress contentSelector=".campus-case" />
          </aside>

          <div className="campus-case-sections">
            <section id="problem" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>02</span> THE PROBLEM</p>
              <div className="campus-story-copy">
                <h2>Finding your way around an unfamiliar campus.</h2>
                <p>Finding a place on campus involves more than knowing its name. Visitors need to locate it, understand how to walk there and find relevant campus information.</p>
                <div className="campus-need-list">
                  <article><span>01</span><div><h3>Discover a location</h3><p>Find a specific building, department or campus facility.</p></div></article>
                  <article><span>02</span><div><h3>Understand the route</h3><p>See how pedestrian pathways connect to a chosen destination.</p></div></article>
                  <article><span>03</span><div><h3>Get campus information</h3><p>Access useful details about locations and the university environment.</p></div></article>
                </div>
                <p>I saw an opportunity to connect these tasks in one guide for people unfamiliar with the LASU Ojo campus.</p>
                <p className="campus-research-note">This opportunity came from personal observation, not structured interviews or surveys.</p>
              </div>
            </section>

            <section id="solution" className="campus-story campus-features" data-scroll-reveal>
              <p className="campus-story-index"><span>03</span> DESIGNING THE SOLUTION</p>
              <div className="campus-story-copy">
                <h2>Bringing campus discovery and navigation together.</h2>
                <p>I brought location discovery, pedestrian directions and campus information into one responsive experience.</p>
                <div className="campus-capability-list">
                  <article><span>01</span><div><h3>Explore the campus map</h3><p>Mapped landmarks give visitors a spatial starting point. The live map currently shows an “API KEY REQUIRED” watermark on its tiles.</p></div></article>
                  <article><span>02</span><div><h3>Search and filter destinations</h3><p>Search by place name or category. A live search for “Library” returned library locations and related results.</p></div></article>
                  <article><span>03</span><div><h3>Plan a walking route</h3><p>Place details lead into a route view with walking distance, estimated time and step-by-step directions.</p></div></article>
                  <article><span>04</span><div><h3>Check your position</h3><p>A location control supports comparing a visitor’s position with nearby destinations. Device location and accuracy were not tested.</p></div></article>
                  <article><span>05</span><div><h3>Ask the campus assistant</h3><p>The assistant can answer questions about campus places. A question about Computer Science returned faculty and nearby landmark information.</p></div></article>
                  <article><span>06</span><div><h3>Listen to directions</h3><p>Voice guidance controls are present in the route interface. Audio playback was not independently verified.</p></div></article>
                </div>
                <p>Explore the map, location search, route guidance and assistant in the <LiveFeatureLink>live application</LiveFeatureLink>.</p>
              </div>
            </section>

            <section id="implementation" className="campus-story campus-approach" data-scroll-reveal>
              <p className="campus-story-index"><span>04</span> IMPLEMENTATION &amp; EVALUATION</p>
              <div className="campus-story-copy">
                <h2>From design to a working application.</h2>
                <p>I independently designed and developed the responsive app using React, TypeScript, Vite, Firebase, Leaflet and OpenStreetMap. Google Maps is also listed in the project documentation. The implementation documents Dijkstra’s algorithm for shortest-path routing.</p>
                <h3>AI-assisted development</h3>
                <p>I used an AI-assisted, vibe-coding workflow to bring the product to life. Rather than writing the code entirely from scratch, I worked with AI tools to translate design decisions into functional features, build and refine the application, and resolve implementation issues.</p>
                <p>This allowed me to move from product design to a working application while continuously reviewing and refining the experience.</p>
                <p>Navigation focuses on outdoor routes; indoor, room-level guidance is outside the current scope.</p>
                <h3>Usability evaluation</h3>
                <p>I tested location-finding tasks with 4–5 participants. Feedback was generally positive about ease of use and interactivity.</p>
                <p className="campus-research-note">The evaluation was small and qualitative, with no usability score or measured navigation-time improvement.</p>
              </div>
            </section>

            <section id="outcome" className="campus-story campus-reflection" data-scroll-reveal>
              <p className="campus-story-index"><span>05</span> OUTCOME &amp; REFLECTION</p>
              <div className="campus-story-copy">
                <h2>Turning a campus navigation problem into a working product.</h2>
                <p>I delivered a working campus navigation web application with mapping, location discovery, route guidance, campus information and voice-guidance controls. Building it strengthened how I connect visitor needs, university context and technical constraints.</p>
                <h3>What I would improve next</h3>
                <ul className="campus-opportunity-list">
                  <li>Conduct structured research and broader usability testing.</li>
                  <li>Measure destination discovery, task completion and route understanding.</li>
                  <li>Expand location and route coverage, and improve accessibility.</li>
                </ul>
                <p><LiveFeatureLink>Explore LASU Campus Navigator</LiveFeatureLink></p>
              </div>
            </section>
          </div>
        </div>

        <section className="campus-explore" aria-labelledby="campus-explore-title" data-scroll-reveal>
          <div>
            <p className="campus-eyebrow">EXPLORE THE APPLICATION</p>
            <h2 id="campus-explore-title">LASU Campus Navigator</h2>
            <p>Try the live campus navigation experience and explore the project implementation.</p>
          </div>
          <div className="campus-explore-links">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">View Live Application <ExternalLink size={16} aria-hidden="true" /></a>
            <a href="https://github.com/khaleedmogaji/LASU-Campus-Navigator" target="_blank" rel="noopener noreferrer">View Source Code on GitHub <ExternalLink size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </article>
    </main>
  );
}
