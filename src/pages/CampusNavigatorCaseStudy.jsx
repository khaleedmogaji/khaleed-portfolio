import React, { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import "./CampusNavigatorCaseStudy.css";

const liveUrl = "https://lasu-campus-navigator.vercel.app";
const documentationUrl = "https://docs.google.com/document/d/1MhomFhvQDchIUR488ZmPKJzmkcN7d4CO7P7xxabQbq0/edit?usp=sharing";
const sections = [
  ["problem", "The problem"],
  ["approach", "My approach"],
  ["solution", "The solution"],
  ["implementation", "Design & implementation"],
  ["testing", "Usability testing"],
  ["outcome", "Outcome"],
  ["reflection", "Reflection"],
];

const capabilities = [
  ["Interactive campus map", "Allows users to explore the LASU campus and view mapped locations and facilities."],
  ["Location search", "Helps users find faculties, departments, buildings and other points of interest without browsing the entire map manually."],
  ["Route guidance", "Provides pedestrian directions to selected destinations within the campus."],
  ["Location-based navigation", "Uses device location to show the user's position, estimated distance and travel time to a selected destination."],
  ["Search and filtering", "Helps users narrow down campus locations using search and location categories."],
  ["Campus information assistant", "Provides information about the university environment, including faculties, departments, offices and campus facilities."],
  ["Voice navigation support", "Provides audio guidance through voice navigation and text-to-speech functionality."],
];

const process = [
  ["Problem definition", "Identifying the navigation challenges experienced by students, staff and visitors, particularly those unfamiliar with the campus."],
  ["Product planning", "Defining the application's scope, core features and structure around campus discovery and navigation."],
  ["UX and UI design", "Planning how users would search for destinations, explore the map and access navigation assistance, then designing the application interface."],
  ["Development and implementation", "Building the web application and integrating its mapping, routing, location and information features."],
  ["Usability evaluation", "Asking participants to perform navigation tasks using the application and observing their experience."],
];

function ProjectFigure() {
  return (
    <figure className="campus-hero-image">
      <a href="/lasu-campus-navigator-home.png" target="_blank" rel="noopener noreferrer" aria-label="Open the LASU Campus Navigator homepage screenshot at full size">
        <img
          src="/lasu-campus-navigator-home.png"
          alt="LASU Campus Navigator homepage showing its campus wayfinding interface"
          width="899"
          height="487"
          fetchPriority="high"
        />
        <span>OPEN FULL IMAGE <ArrowUpRight size={13} aria-hidden="true" /></span>
      </a>
      <figcaption>Available project visual · application homepage</figcaption>
    </figure>
  );
}

export default function CampusNavigatorCaseStudy() {
  const [activeSection, setActiveSection] = useState("problem");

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

  return (
    <main className="campus-case">
      <article>
        <section className="campus-case-hero">
          <div className="campus-hero-copy">
            <p className="campus-eyebrow">LASU CAMPUS NAVIGATOR <i aria-hidden="true" /> PRODUCT DESIGN · WEB APPLICATION · ACADEMIC PROJECT</p>
            <h1>Designing a better way to navigate Lagos State University</h1>
            <p className="campus-lede">Finding your way around an unfamiliar university campus can be challenging. General map services do not always provide the campus-specific information people need to locate buildings, facilities and pedestrian pathways.</p>
            <p className="campus-intro">LASU Campus Navigator is a web-based application I independently designed and developed to help students, staff and visitors discover campus locations and navigate the Lagos State University, Ojo campus through interactive maps, route guidance and location-based information.</p>
            <dl className="campus-meta">
              <div><dt>PROJECT TYPE</dt><dd>Individual Academic Project</dd></div>
              <div><dt>ROLE</dt><dd>Sole Product Designer &amp; Developer</dd></div>
              <div><dt>INSTITUTION</dt><dd>Lagos State University</dd></div>
              <div><dt>SCOPE</dt><dd>Problem definition, product planning, UX, UI design, development and usability testing.</dd></div>
              <div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div>
            </dl>
          </div>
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
            <section id="problem" className="campus-story">
              <p className="campus-story-index"><span>01</span> THE PROBLEM</p>
              <div className="campus-story-copy">
                <h2>Finding a place on campus shouldn't depend on asking someone.</h2>
                <p>A large university campus can be difficult to navigate, particularly for new students and first-time visitors.</p>
                <p>At Lagos State University, people may need to locate lecture halls, faculties, departments, laboratories, administrative offices and other facilities. However, general-purpose map services may not provide sufficiently detailed campus pathways and building information.</p>
                <p>When people cannot easily identify where a destination is or how to get there, they may rely on trial and error or repeatedly ask others for directions. This can lead to wasted time, confusion and unnecessary stress.</p>
                <h3>The opportunity</h3>
                <p>I identified an opportunity to create a dedicated digital campus guide that brings campus discovery and navigation into one accessible platform.</p>
                <ul className="campus-opportunity-list">
                  <li>Discover important locations across the campus.</li>
                  <li>Find specific buildings and facilities.</li>
                  <li>Understand how to reach selected destinations.</li>
                  <li>Access useful information about the university environment.</li>
                </ul>
              </div>
            </section>

            <section id="approach" className="campus-story campus-approach">
              <p className="campus-story-index"><span>02</span> MY APPROACH</p>
              <div className="campus-story-copy">
                <h2>Start with the task, then build around it.</h2>
                <p>Rather than treating the project as simply a mapping application, I approached it from the perspective of someone trying to find a destination on campus.</p>
                <p>I considered the key steps involved: discovering a place, understanding its location, selecting a destination and getting guidance to reach it. This informed the structure of the application and the features I prioritised.</p>
                <p>As the sole Product Designer and Developer, I independently handled the project from problem definition and product planning through interface design and implementation.</p>
                <ol className="campus-process-list">
                  {process.map(([title, description], index) => (
                    <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{description}</p></div></li>
                  ))}
                </ol>
              </div>
            </section>

            <section id="solution" className="campus-story campus-features">
              <p className="campus-story-index"><span>03</span> THE SOLUTION</p>
              <div className="campus-story-copy">
                <h2>Campus discovery and navigation in one application.</h2>
                <p>I designed and developed a web application that combines interactive campus mapping, location discovery and navigation assistance.</p>
                <div className="campus-capability-list">
                  {capabilities.map(([title, description], index) => (
                    <article key={title}>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <div><h3>{title}</h3><p>{description}</p></div>
                    </article>
                  ))}
                </div>
                <p className="campus-asset-note">The available project visual shows the application homepage. Separate screenshots of the map, route guidance and assistant are not included here. You can explore these features in the <a href={liveUrl} target="_blank" rel="noopener noreferrer">live application</a>.</p>
              </div>
            </section>

            <section id="implementation" className="campus-story">
              <p className="campus-story-index"><span>04</span> DESIGN &amp; IMPLEMENTATION</p>
              <div className="campus-story-copy">
                <h2>Connect the interface to real-world navigation.</h2>
                <p>The application was developed as a responsive web experience, allowing users to access it through modern browsers on smartphones, tablets and desktop computers without installing a separate application.</p>
                <p>I worked across the interface and technical implementation, integrating the mapping and location services required to support the navigation experience.</p>
                <h3>Core technologies and services</h3>
                <ul className="campus-tech-list">
                  {["React and TypeScript", "Vite", "Firebase", "Leaflet", "OpenStreetMap", "Google Maps"].map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <p>The routing implementation was based on the Dijkstra shortest-path algorithm, as documented in the project.</p>
                <p>The system focuses on outdoor campus pathways and predefined walkways. It does not provide indoor navigation to individual rooms, offices or building floors.</p>
              </div>
            </section>

            <section id="testing" className="campus-story campus-approach">
              <p className="campus-story-index"><span>05</span> USABILITY TESTING</p>
              <div className="campus-story-copy">
                <h2>Evaluate the experience through real navigation tasks.</h2>
                <p>After developing the application, I conducted task-based usability testing with participants.</p>
                <p>Rather than relying only on a demonstration, I asked participants to use the application to find specific locations around the LASU campus. I observed how they interacted with the interface and used the navigation features.</p>
                <h3>What I observed</h3>
                <p>Participants generally found the application easy to use and interactive during the navigation tasks. This provided qualitative feedback that the application offered an understandable way to explore campus locations and access navigation guidance.</p>
                <p>The evaluation was conducted within the available timeline for the academic project. I did not establish a quantified improvement in navigation time or a numerical usability score, so I have not presented those as measured outcomes.</p>
              </div>
            </section>

            <section id="outcome" className="campus-story">
              <p className="campus-story-index"><span>06</span> OUTCOME</p>
              <div className="campus-story-copy">
                <h2>From a campus navigation problem to a working digital solution.</h2>
                <p>The project resulted in a working web-based campus navigation application for Lagos State University's Ojo campus.</p>
                <p>It brings campus mapping, location search, pedestrian route guidance, location-based assistance and university information together in one platform.</p>
                <p>Usability testing also provided positive qualitative feedback, with participants finding the application easy to use and interactive.</p>
                <p>Beyond the completed application, the project gave me practical experience in independently taking a digital product from problem definition and design through development and evaluation.</p>
              </div>
            </section>

            <section id="reflection" className="campus-story campus-reflection">
              <p className="campus-story-index"><span>07</span> REFLECTION</p>
              <div className="campus-story-copy">
                <h2>Designing a product means thinking beyond the interface.</h2>
                <p>This project strengthened my understanding of how product design connects user needs with technical implementation.</p>
                <p>I learned to consider not only what an interface should look like, but also what users are trying to accomplish, what information they need and how the underlying technology can support that experience.</p>
                <p>It also reinforced the importance of evaluating a product through actual user tasks rather than relying entirely on design assumptions.</p>
                <p>The experience strengthened my interest in building practical digital products that solve everyday problems.</p>
              </div>
            </section>
          </div>
        </div>

        <section className="campus-explore" aria-labelledby="campus-explore-title">
          <div>
            <p className="campus-eyebrow">EXPLORE THE APPLICATION</p>
            <h2 id="campus-explore-title">LASU Campus Navigator</h2>
            <p>The application is available as a live web experience, with full project documentation available to explore.</p>
          </div>
          <div className="campus-explore-links">
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">View Live Application <ExternalLink size={16} aria-hidden="true" /></a>
            <a href={documentationUrl} target="_blank" rel="noopener noreferrer">View Full Documentation <ExternalLink size={16} aria-hidden="true" /></a>
          </div>
        </section>
      </article>
    </main>
  );
}
