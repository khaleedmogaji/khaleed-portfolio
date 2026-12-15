import React, { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./CampusNavigatorCaseStudy.css";

const liveUrl = "https://lasu-campus-navigator.vercel.app";
const documentationUrl = "https://docs.google.com/document/d/1MhomFhvQDchIUR488ZmPKJzmkcN7d4CO7P7xxabQbq0/edit?usp=sharing";
const sections = [
  ["opportunity", "The opportunity"],
  ["problem", "Understanding the problem"],
  ["decisions", "Product decisions"],
  ["design", "Navigation experience"],
  ["implementation", "Design & technical implementation"],
  ["evaluation", "Evaluating the experience"],
  ["outcomes", "Outcomes & impact"],
  ["reflection", "Reflection & next steps"],
];

function ProjectFigure() {
  return (
    <figure className="campus-hero-image" data-scroll-reveal>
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
      <figcaption>The application homepage and campus wayfinding interface.</figcaption>
    </figure>
  );
}

export default function CampusNavigatorCaseStudy() {
  const [activeSection, setActiveSection] = useState("opportunity");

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
        <section className="campus-case-hero">
          <div className="campus-hero-copy" data-scroll-reveal>
            <p className="campus-eyebrow">LASU CAMPUS NAVIGATOR <i aria-hidden="true" /> PRODUCT DESIGN · WEB APPLICATION · ACADEMIC PROJECT</p>
            <h1>Designing a better way to navigate Lagos State University</h1>
            <p className="campus-lede">Finding your way around an unfamiliar university campus can be challenging. General map services do not always provide the campus-specific information people need to locate buildings, facilities and pedestrian pathways.</p>
            <p className="campus-intro">I identified an opportunity to make campus navigation more accessible at Lagos State University (LASU), Ojo campus. I independently designed and developed a web application that brings campus discovery, interactive mapping, pedestrian directions and university information into one experience.</p>
            <p className="campus-intro">The result is a working campus navigation application that helps students, staff and visitors explore the campus and find their destinations.</p>
            <dl className="campus-meta">
              <div><dt>PROJECT TYPE</dt><dd>Individual Academic Project</dd></div>
              <div><dt>ROLE</dt><dd>Sole Product Designer &amp; Developer</dd></div>
              <div><dt>INSTITUTION</dt><dd>Lagos State University</dd></div>
              <div><dt>SCOPE</dt><dd>Problem identification, product planning, UX, UI design, development and usability testing.</dd></div>
              <div><dt>PLATFORM</dt><dd>Responsive Web Application</dd></div>
              <div><dt>PROJECT STATUS</dt><dd>Completed Academic Project</dd></div>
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
            <section id="opportunity" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>01</span> THE OPPORTUNITY</p>
              <div className="campus-story-copy">
                <h2>Make campus navigation easier and more accessible.</h2>
                <p>Navigating an unfamiliar university campus takes more than knowing a destination's name. People also need to understand where a building is, identify available pathways and work out how to reach it.</p>
                <p>At Lagos State University, students, staff and visitors may need to locate lecture halls, faculties, departments, laboratories, administrative offices and other facilities. General-purpose map services may not provide the campus-specific detail these journeys need.</p>
                <p>I saw an opportunity to create a dedicated digital campus guide that brings location discovery and navigation assistance together.</p>
                <h3>What I wanted the product to achieve</h3>
                <ul className="campus-opportunity-list">
                  <li>Discover important campus locations and facilities.</li>
                  <li>Find specific buildings without browsing the entire map.</li>
                  <li>Understand how to reach selected destinations.</li>
                  <li>Access useful information about the university environment.</li>
                  <li>Navigate without depending entirely on asking others for directions.</li>
                </ul>
                <h3>How I would measure success</h3>
                <p>For this individual academic project, I identified possible evaluation indicators. These are intended measures, not quantified results from the completed project.</p>
                <div className="campus-success-table-wrap" data-scroll-reveal role="region" aria-label="Potential campus navigation success measures" tabIndex="0">
                  <table className="campus-success-table"><thead><tr><th>Success indicator</th><th>What it would help measure</th></tr></thead><tbody>
                    <tr><td>Destination search success</td><td>Whether users can find their intended locations.</td></tr>
                    <tr><td>Navigation task completion</td><td>Whether users can complete a journey to a selected destination.</td></tr>
                    <tr><td>Time to find a destination</td><td>How efficiently users can locate places.</td></tr>
                    <tr><td>Route completion</td><td>Whether users can understand and follow suggested directions.</td></tr>
                    <tr><td>User satisfaction</td><td>Whether the experience feels understandable and useful.</td></tr>
                  </tbody></table>
                </div>
              </div>
            </section>

            <section id="problem" className="campus-story campus-approach" data-scroll-reveal>
              <p className="campus-story-index"><span>02</span> UNDERSTANDING THE PROBLEM</p>
              <div className="campus-story-copy">
                <h2>Start with the experience of navigating an unfamiliar campus.</h2>
                <p>My understanding came from personal observation of the campus navigation experience and the difficulty of locating specific places in a large university environment. I considered what someone unfamiliar with LASU would need to do to reach a destination.</p>
                <h3>Three wayfinding challenges</h3>
                <div className="campus-need-list">
                  <article><span>01</span><div><h3>Discover the right location</h3><p>Users need a straightforward way to identify buildings, faculties, departments and other campus facilities.</p></div></article>
                  <article><span>02</span><div><h3>Understand how to get there</h3><p>Finding a destination on a map does not necessarily explain which pedestrian pathways lead to it.</p></div></article>
                  <article><span>03</span><div><h3>Access useful campus information</h3><p>People may need information about university facilities and departments beyond their geographical location.</p></div></article>
                </div>
                <h3>What this meant for the product</h3>
                <p>I framed the opportunity around three connected needs: discovery, navigation and information. These became the foundation for the product structure and feature priorities.</p>
                <p className="campus-research-note">This was an observation-led academic project rather than a formal user research study. I did not conduct structured interviews or a survey study before designing the application.</p>
              </div>
            </section>

            <section id="decisions" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>03</span> FROM USER NEEDS TO PRODUCT DECISIONS</p>
              <div className="campus-story-copy">
                <h2>Connect the navigation challenges to useful product features.</h2>
                <p>I approached the application as a connected navigation journey rather than a collection of independent features.</p>
                <div className="campus-success-table-wrap" data-scroll-reveal role="region" aria-label="User needs and product decisions" tabIndex="0">
                  <table className="campus-success-table"><thead><tr><th>Identified need</th><th>Product decision</th></tr></thead><tbody>
                    <tr><td>Find specific campus locations</td><td>Search and location filtering</td></tr>
                    <tr><td>Understand where places are situated</td><td>Interactive campus map</td></tr>
                    <tr><td>Know how to reach a destination</td><td>Pedestrian route guidance</td></tr>
                    <tr><td>Understand position in relation to a destination</td><td>Location-based navigation</td></tr>
                    <tr><td>Access university-related information</td><td>Campus information assistant</td></tr>
                    <tr><td>Receive guidance while navigating</td><td>Voice navigation support</td></tr>
                  </tbody></table>
                </div>
                <h3>Prioritising the experience</h3>
                <ol className="campus-simple-steps"><li>Discover or search for a destination.</li><li>Identify it on the campus map.</li><li>Select a location and access its navigation information.</li><li>Understand the suggested pedestrian route.</li><li>Access additional campus information when needed.</li></ol>
                <p>This shaped the application's purpose: helping people move from wanting to find a place to understanding how to get there. As sole Product Designer and Developer, I translated these requirements into the experience and implemented its functionality.</p>
              </div>
            </section>

            <section id="design" className="campus-story campus-features" data-scroll-reveal>
              <p className="campus-story-index"><span>04</span> DESIGNING THE NAVIGATION EXPERIENCE</p>
              <div className="campus-story-copy">
                <h2>Bring campus discovery, route guidance and information together.</h2>
                <p>I designed and developed a responsive web application around the user's primary goal: finding and reaching a destination.</p>
                <div className="campus-capability-list">
                  <article><span>01</span><div><h3>Interactive campus map</h3><p><b>The challenge:</b> Users need to understand where important buildings and facilities are located.</p><p><b>My decision:</b> Provide an interactive map to explore the LASU campus and identify mapped locations.</p></div></article>
                  <article><span>02</span><div><h3>Location search and filtering</h3><p><b>The challenge:</b> Browsing the entire map to find a destination can be inconvenient.</p><p><b>My decision:</b> Add location search and category filtering to narrow down available destinations.</p></div></article>
                  <article><span>03</span><div><h3>Pedestrian route guidance</h3><p><b>The challenge:</b> Knowing where a building is does not explain how to reach it.</p><p><b>My decision:</b> Integrate pedestrian routing between selected campus locations.</p></div></article>
                  <article><span>04</span><div><h3>Location-based navigation</h3><p><b>The challenge:</b> Users need to understand their position in relation to their destination.</p><p><b>My decision:</b> Use device location to show the user's position alongside estimated distance and travel time.</p></div></article>
                  <article><span>05</span><div><h3>Campus information assistant</h3><p><b>The challenge:</b> People may need information about facilities, departments and the campus environment.</p><p><b>My decision:</b> Include an assistant that provides information about the university using available campus-related information.</p></div></article>
                  <article><span>06</span><div><h3>Voice navigation support</h3><p><b>The challenge:</b> Users may benefit from guidance without continuously reading on-screen instructions.</p><p><b>My decision:</b> Include voice navigation and text-to-speech functionality for audio guidance.</p></div></article>
                </div>
                <p className="campus-asset-note">The available project image shows the application homepage; separate screenshots for the map, route guidance and assistant are not included here. You can explore these features in the <a href={liveUrl} target="_blank" rel="noopener noreferrer">live application</a>.</p>
              </div>
            </section>

            <section id="implementation" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>05</span> DESIGN &amp; TECHNICAL IMPLEMENTATION</p>
              <div className="campus-story-copy">
                <h2>Turn the designed experience into a working product.</h2>
                <p>As the sole Product Designer and Developer, I worked across the experience and technical implementation. I designed the interface, structured the application around its main navigation tasks and implemented features for campus discovery and wayfinding.</p>
                <p>The responsive web application can be accessed through modern browsers on phones, tablets and desktop computers without installing a separate app.</p>
                <h3>Technology stack</h3>
                <ul className="campus-tech-list">
                  {["React and TypeScript", "Vite", "Firebase", "Leaflet", "OpenStreetMap", "Google Maps"].map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
                <p>The routing implementation was based on the Dijkstra shortest-path algorithm, as documented in the project.</p>
                <h3>Working within technical constraints</h3>
                <p>The project focuses on outdoor navigation across the LASU Ojo campus, using available mapping and location services to support mapped campus locations and pedestrian pathways.</p>
                <p>The application does not currently provide indoor navigation to individual rooms, offices or building floors. I kept the scope focused on outdoor wayfinding and predefined walkways.</p>
                <p>I completed product planning, design, development and evaluation independently within an academic project timeline.</p>
              </div>
            </section>

            <section id="evaluation" className="campus-story campus-approach" data-scroll-reveal>
              <p className="campus-story-index"><span>06</span> EVALUATING THE EXPERIENCE</p>
              <div className="campus-story-copy">
                <h2>Test whether people could understand and use the navigation experience.</h2>
                <p>After implementation, I conducted task-based usability testing with 4–5 participants to observe how people used the application to find places around LASU.</p>
                <h3>How I evaluated the experience</h3>
                <p>I asked participants to find specific campus locations and explore the navigation functionality. I observed their interactions and listened to their feedback rather than relying only on my own understanding of the interface.</p>
                <h3>What I observed</h3>
                <p>Participants generally found the application easy to use and interactive during the navigation tasks. This was positive qualitative feedback about the understandability of the experience.</p>
                <h3>What remains unmeasured</h3>
                <p>The evaluation fit within the academic project timeline. I did not establish a numerical usability score, quantify navigation-time improvements or measure statistically significant increases in successful navigation. A larger and more diverse group of campus users would be needed to evaluate those outcomes further.</p>
              </div>
            </section>

            <section id="outcomes" className="campus-story" data-scroll-reveal>
              <p className="campus-story-index"><span>07</span> OUTCOMES &amp; IMPACT</p>
              <div className="campus-story-copy">
                <h2>From an identified navigation problem to a working campus solution.</h2>
                <p>The project resulted in a functioning web-based campus navigation application for Lagos State University's Ojo campus, bringing these capabilities into one responsive platform:</p>
                <ul className="campus-opportunity-list">
                  <li>Interactive campus mapping.</li><li>Campus location discovery and search.</li><li>Pedestrian route guidance.</li>
                  <li>Location-based navigation.</li><li>University information assistance.</li><li>Voice navigation support.</li>
                </ul>
                <h3>What I achieved</h3>
                <p>I independently took the project from problem identification and product planning through UX/UI design, development and usability evaluation. The integrated experience connects location discovery, directions and university information, and initial task-based testing provided positive qualitative feedback.</p>
                <h3>The impact still to be measured</h3>
                <p>The application's effect on navigation efficiency has not been quantified. Future evaluation could measure destination discovery time, navigation task completion, route understanding and user confidence. The project delivered a working solution and initial usability feedback; its broader effectiveness remains to be validated.</p>
              </div>
            </section>

            <section id="reflection" className="campus-story campus-reflection" data-scroll-reveal>
              <p className="campus-story-index"><span>08</span> REFLECTION &amp; NEXT STEPS</p>
              <div className="campus-story-copy">
                <h2>Designing a product means thinking beyond the interface.</h2>
                <p>This project strengthened my understanding of how product design connects user needs, institutional objectives and technical implementation.</p>
                <p>Solving a navigation problem required more than displaying locations on a map. People needed a connected experience to discover places, understand their surroundings and make informed decisions about where to go. Taking responsibility for both design and development also showed me how technical constraints shape product decisions.</p>
                <h3>What I would improve next</h3>
                <ul className="campus-opportunity-list"><li>Conduct structured research with students, staff and first-time campus visitors.</li><li>Expand usability testing to a larger and more diverse participant group.</li><li>Measure navigation task completion and time to destination.</li><li>Improve campus location data and route coverage.</li><li>Explore additional accessibility improvements and navigation assistance.</li></ul>
                <h3>Final takeaway</h3>
                <p>LASU Campus Navigator gave me the opportunity to turn a real-world university problem into a working digital product. It reinforced my approach to Product Design: understand the problem, identify what people need, make deliberate design decisions and evaluate whether the experience works.</p>
                <p><strong>The goal isn't simply to design an interface. It's to create a useful product that helps people accomplish something.</strong></p>
              </div>
            </section>
          </div>
        </div>

        <section className="campus-explore" aria-labelledby="campus-explore-title" data-scroll-reveal>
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
