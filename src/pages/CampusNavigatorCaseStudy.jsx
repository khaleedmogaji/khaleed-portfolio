import React, { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./CampusNavigatorCaseStudy.css";

const liveUrl = "https://lasu-campus-navigator.vercel.app";
const sourceUrl = "https://github.com/khaleedmogaji/LASU-Campus-Navigator";
const evidencePath = "/lasu-case-study/";
const sections = [
  ["overview", "The result"],
  ["decisions", "The decisions"],
  ["ownership", "My ownership"],
  ["proof", "The proof"],
  ["reflection", "Reflection"],
];
const walkthrough = [
  ["decision-map", "Campus map", "map-openstreetmap.png"],
  ["decision-search", "Search and details", "search-panel.jpg"],
  ["decision-route", "Walking directions", "route.jpg"],
  ["decision-assistant", "Campus assistant", "assistant-question-panel.jpg"],
];

function EvidenceFigure({ src, fullSrc = src, alt, caption, width, height, eager = false }) {
  return (
    <figure className="campus-evidence">
      <a href={fullSrc} target="_blank" rel="noopener noreferrer" aria-label={"Open full screenshot: " + caption}>
        <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} />
        <span className="campus-image-open">OPEN FULL IMAGE <ArrowUpRight size={13} aria-hidden="true" /></span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function LiveLink({ children, href = liveUrl, prominent = false }) {
  return (
    <a className={"campus-inline-link" + (prominent ? " is-prominent" : "")} href={href} target="_blank" rel="noopener noreferrer">
      {children} <ExternalLink size={16} aria-hidden="true" />
    </a>
  );
}

export default function CampusNavigatorCaseStudy() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return undefined;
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
            <p className="campus-eyebrow">LASU CAMPUS NAVIGATOR · PRODUCT DESIGN · INDIVIDUAL PROJECT</p>
            <h1 id="campus-title">Helping people find their way around Lagos State University.</h1>
            <p className="campus-lede">LASU Campus Navigator is a responsive web application designed to help students, staff and visitors discover campus locations, understand pedestrian routes and access useful university information.</p>
            <p className="campus-intro">I independently took the project from problem identification and product planning through UX/UI design, development and informal user feedback.</p>
          </div>
          <dl className="campus-meta" data-scroll-reveal>
            <div><dt>PROJECT</dt><dd>LASU Campus Navigator</dd></div>
            <div><dt>TYPE</dt><dd>Individual Academic Project</dd></div>
            <div><dt>ROLE</dt><dd>Sole Product Designer &amp; Developer</dd></div>
            <div><dt>INSTITUTION</dt><dd>Lagos State University</dd></div>
            <div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div>
            <div className="campus-meta-scope"><dt>SCOPE</dt><dd>Problem identification, product planning, UX/UI design, development and informal evaluation.</dd></div>
          </dl>
          <div data-scroll-reveal>
            <EvidenceFigure
              src="/lasu-campus-navigator-home.png"
              alt="LASU Campus Navigator homepage with campus search and navigation actions"
              caption="LASU Campus Navigator · application homepage"
              width={899} height={487} eager
            />
          </div>
        </section>

        <div className="campus-case-content">
          <aside className="campus-case-toc">
            <span>ON THIS PAGE</span>
            <nav aria-label="LASU Campus Navigator case study sections">
              {sections.map(([id, label], index) => (
                <a key={id} href={"#" + id} aria-current={activeSection === id ? "location" : undefined} className={activeSection === id ? "is-active" : ""}>
                  <small>{String(index + 1).padStart(2, "0")}</small>{label}
                </a>
              ))}
            </nav>
            <CaseStudyScrollProgress contentSelector=".campus-case" />
          </aside>

          <div className="campus-case-sections">
            <section id="decisions" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>02</span> THE DECISIONS</p>
              <div className="campus-story-copy">
                <h2>Designing around how people find places.</h2>
                <p>The opportunity came from my personal experience navigating LASU and observing freshers and visitors asking other students or security personnel for directions.</p>
                <p>I recognised that finding a destination involved more than knowing its name. People needed to identify buildings, understand where they were located and figure out how to reach them.</p>
                <p className="campus-research-note">This opportunity came from personal observation. I did not conduct structured interviews or surveys.</p>

                <div id="decision-map" className="campus-decision">
                  <p className="campus-eyebrow">DECISION 01</p>
                  <h3>Make campus locations visual</h3>
                  <p>I used Google Maps as a reference for creating an interactive navigation experience. I wanted users to explore the campus visually rather than depend entirely on a static list of buildings and directions.</p>
                  <EvidenceFigure src={evidencePath + "map-openstreetmap.png"} alt="OpenStreetMap view of LASU campus with the Student Arcade selected" caption="Interactive map · OpenStreetMap view and landmark details" width={1916} height={825} />
                  <p className="campus-note">The OpenStreetMap view is shown here. The CARTO view in the live application has displayed an “API KEY REQUIRED” watermark.</p>
                </div>

                <div id="decision-search" className="campus-decision">
                  <p className="campus-eyebrow">DECISION 02</p>
                  <h3>Make destinations easier to discover</h3>
                  <p>I included location search, category filtering and selectable landmarks with additional information so users could find specific campus destinations.</p>
                  <div className="campus-evidence-pair">
                    <EvidenceFigure src={evidencePath + "search-panel.jpg"} fullSrc={evidencePath + "search.jpg"} alt="Library search results and category filters in the application" caption="Search · library results and category filters" width={385} height={445} />
                    <EvidenceFigure src={evidencePath + "landmark-panel.jpg"} fullSrc={evidencePath + "landmark.jpg"} alt="Science Library landmark details in the map sidebar" caption="Landmark details · Science Library" width={320} height={180} />
                  </div>
                </div>

                <div id="decision-route" className="campus-decision">
                  <p className="campus-eyebrow">DECISION 03</p>
                  <h3>Connect discovery to walking directions</h3>
                  <p>Users can select a destination and access walking directions, including distance, estimated travel time and step-by-step guidance.</p>
                  <EvidenceFigure src={evidencePath + "route.jpg"} alt="Route planner showing a walking route to Science Library and estimated travel details" caption="Route planner · walking route to Science Library" width={1280} height={720} />
                  <p className="campus-note">Device-location accuracy and audio playback have not been independently verified. The route interface includes voice controls.</p>
                </div>

                <div id="decision-assistant" className="campus-decision">
                  <p className="campus-eyebrow">DECISION 04</p>
                  <h3>Fill information gaps with a campus assistant</h3>
                  <p>The map could identify landmarks such as the Faculty of Computing and Information Technology, but it did not always explicitly identify the departments within those faculties.</p>
                  <p>I initially wanted to build an AI-powered assistant. API costs were beyond my available budget, so I implemented a rule-based campus assistant using information gathered from the official LASU website.</p>
                  <p>It lets users ask about departments and campus locations not directly labelled on the map. For example, “Where is Computer Science?” returns the faculty location and nearby landmarks.</p>
                  <div className="campus-evidence-pair">
                    <EvidenceFigure src={evidencePath + "assistant-question-panel.jpg"} fullSrc={evidencePath + "assistant.jpg"} alt="Campus assistant showing the Computer Science question and faculty location" caption="Campus assistant · Computer Science question and location" width={388} height={483} />
                    <EvidenceFigure src={evidencePath + "assistant-answer-panel.jpg"} fullSrc={evidencePath + "assistant-answer.jpg"} alt="Continuation of the assistant response with nearby landmarks and navigation option" caption="Response continued · nearby landmarks and navigation option" width={388} height={483} />
                  </div>
                </div>
              </div>
            </section>

            <section id="ownership" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>03</span> MY OWNERSHIP</p>
              <div className="campus-story-copy">
                <h2>Taking the idea from planning to implementation.</h2>
                <h3>Product planning and UX/UI design</h3>
                <p>I independently identified the opportunity, planned the product features and user flows, and designed the experience around campus discovery, location search, walking directions and access to university information.</p>
                <h3>Location accuracy and implementation</h3>
                <p>One of the challenges was ensuring that campus locations were accurately represented. I physically visited campus locations and collected GPS coordinates to position landmarks on the map.</p>
                <p>I independently developed the responsive application using React, TypeScript, Vite, Firebase, Leaflet and OpenStreetMap. The map also uses CARTO tiles. Project documentation references Google Maps and Dijkstra’s algorithm for shortest-path routing.</p>
                <h3>AI-assisted development</h3>
                <p>I used AI-assisted development tools to translate design decisions into functional features, build and refine the application, and resolve implementation issues.</p>
                <p>I reviewed and refined the resulting experience as I moved from product design to a working application.</p>
              </div>
            </section>

            <section id="proof" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>04</span> THE PROOF</p>
              <div className="campus-story-copy">
                <h2>A working product, reviewed by real people.</h2>
                <p>I shared the application with approximately 4–5 participants and received generally positive informal feedback about its ease of use and interactivity.</p>
                <p>The campus assistant particularly stood out. Participants were impressed that they could ask questions about campus locations.</p>
                <p className="campus-research-note">This was informal feedback, not a structured usability study. No quantitative outcomes are reported here.</p>
                <p><LiveLink prominent>View the live application</LiveLink></p>
                <p><LiveLink href={sourceUrl}>View project source</LiveLink></p>
                <h3>Explore the application</h3>
                <p>Follow the walkthrough to inspect the main features and the decisions behind them.</p>
                <div className="campus-walkthrough" aria-label="Application walkthrough">
                  {walkthrough.map(([id, label, image]) => (
                    <a href={"#" + id} key={id}>
                      <img src={evidencePath + image} alt="" loading="lazy" />
                      <span>{label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <section id="reflection" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>05</span> REFLECTION</p>
              <div className="campus-story-copy">
                <h2>What I would improve next.</h2>
                <p>If I were to continue developing LASU Campus Navigator, I would:</p>
                <ol className="campus-opportunity-list">
                  <li>Explore integrating an AI API to make the campus assistant more flexible and capable of handling natural questions.</li>
                  <li>Refine the interface and overall visual experience.</li>
                  <li>Add images and videos to individual landmarks to help users recognise destinations before visiting them.</li>
                  <li>Conduct more structured usability testing with a broader range of students and visitors.</li>
                </ol>
                <p>This project strengthened my understanding of connecting user needs, business and technical constraints, and product decisions.</p>
              </div>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}

