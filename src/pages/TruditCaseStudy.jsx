import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import BackToSelectedWork from "../components/work/BackToSelectedWork";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./TruditCaseStudy.css";

const asset = (name) => `/trudit-case-study/${name}`;
const figureDimensions = {
  "account-type.png": [1440, 1000],
  "epic-2-job-details.png": [1440, 1520],
  "epic-2-request-referral.png": [1440, 1520],
  "identity-verification.png": [1440, 1050],
  "information-architecture.png": [3600, 1385],
  "network-circle-desktop.png": [1440, 1420],
  "user-flow-1.png": [3200, 2291],
};

function Figure({ src, alt, caption, className = "", previewSrc = src }) {
  const [width, height] = figureDimensions[src] || [];

  return (
    <figure className={`trudit-figure ${className}`} data-scroll-reveal>
      <a href={asset(src)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${alt}`}>
        <img src={asset(previewSrc)} alt={alt} width={width} height={height} loading="lazy" />
        <span className="trudit-figure-open">Open full image <ArrowUpRight size={14} aria-hidden="true" /></span>
      </a>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const contents = [
  ["overview", "Overview"],
  ["challenge", "Problem & direction"],
  ["contribution", "My role & approach"],
  ["decisions", "Key design decisions"],
  ["outcome", "Outcome & reflection"],
];

export default function TruditCaseStudy() {
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: "-20% 0px -60% 0px" });

    contents.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useAutoScrollCaseStudyToc(activeSection, ".trudit-toc");

  return (
    <main className="trudit-case-study">
      <article>
        <section id="overview" className="trudit-case-hero" aria-labelledby="trudit-title">
          <div className="trudit-case-hero-copy" data-scroll-reveal>
            <p className="trudit-eyebrow">01 / OVERVIEW · PRODUCT DESIGN</p>
            <h1 id="trudit-title">Designing a more trusted way to recruit and connect</h1>
            <p className="trudit-hero-lede">Trudit is a recruitment and professional networking platform for discovering opportunities, building professional relationships and bringing referrals into hiring.</p>
            <p className="trudit-overview-note">My contribution: product structure, user journeys, interaction decisions and high-fidelity wireframes. The product is pre-launch.</p>
            </div>
          <dl className="trudit-meta-grid" data-scroll-reveal>
              <div><dt>ROLE</dt><dd>Co-founder &amp; Sole Product Designer</dd></div>
              <div><dt>SCOPE</dt><dd>Product design across five epics</dd></div>
              <div><dt>FOCUS</dt><dd>Information architecture, user flows, UX and high-fidelity wireframes</dd></div>
              <div><dt>PLATFORM</dt><dd>Web application</dd></div>
              <div><dt>PRODUCT</dt><dd>Individual and business experiences</dd></div>
              <div><dt>STATUS</dt><dd>Pre-launch</dd></div>
            </dl>
          <Figure
            src="account-type.png"
            alt="Trudit account selection wireframe offering separate Individual and Business paths"
            caption="The first step separates individual and business journeys."
            className="trudit-hero-figure"
          />
        </section>

        <div className="trudit-case-body">
          <aside className="trudit-toc">
            <span>ON THIS PAGE</span>
            <nav aria-label="Trudit case study sections">
              {contents.map(([id, label], index) => (
                <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className={activeSection === id ? "is-active" : ""}>
                  <small>{String(index + 1).padStart(2, "0")}</small>{label}
                </a>
              ))}
            </nav>
            <CaseStudyScrollProgress contentSelector=".trudit-case-study" />
          </aside>

          <div className="trudit-story">
            <section id="challenge" className="trudit-story-section" data-scroll-reveal>
              <p className="trudit-eyebrow">02 / THE PROBLEM &amp; DESIGN DIRECTION</p>
              <h2>Recruitment needs more context than a CV alone.</h2>
              <p>High application volumes can make it difficult for hiring teams to identify relevant candidates and understand the people behind each application.</p>
              <p>Trudit explores a more relationship-led approach: combine applications with professional referrals, identity checks and reputation signals. These are product hypotheses for a pre-launch service, not measured hiring outcomes.</p>
            </section>

            <section id="contribution" className="trudit-story-section trudit-role-section" data-scroll-reveal>
              <p className="trudit-eyebrow">03 / MY ROLE &amp; APPROACH</p>
              <h2>Co-founder &amp; Sole Product Designer</h2>
              <p>I reviewed the PRD and worked with the Product Manager and co-founders to clarify requirements, structure the product, map journeys and prepare high-fidelity wireframes for developer handoff.</p>
              <ol className="trudit-epic-list" aria-label="Five product epics covered by my design work">
                <li><span>01</span>Onboarding</li>
                <li><span>02</span>Job management &amp; applications</li>
                <li><span>03</span>Referral engine</li>
                <li><span>04</span>Applicant screening &amp; pipeline</li>
                <li><span>05</span>Networking &amp; community</li>
              </ol>
              <div className="trudit-diagram-stack">
                <Figure
                  src="information-architecture.png"
                  previewSrc="information-architecture.webp"
                  alt="Trudit information architecture diagram branching into Individual and Company product areas"
                  caption="Information architecture connects individual and company areas. Scroll horizontally to inspect the original diagram."
                  className="trudit-diagram-figure"
                />
                <Figure
                  src="user-flow-1.png"
                  alt="Trudit user-flow diagrams for referrals, applications, job creation, networking and reporting"
                  caption="User flows map the key journeys across both product experiences. Scroll to inspect; open the original for detail."
                  className="trudit-diagram-figure"
                />
              </div>
            </section>

            <section id="decisions" className="trudit-story-section" data-scroll-reveal>
              <p className="trudit-eyebrow">04 / KEY DESIGN DECISIONS</p>
              <h2>Make trust part of the journey, not a claim about results.</h2>

              <div className="trudit-design-decision">
                <div>
                  <h3 className="trudit-subheading">01 · Stage verification</h3>
                  <p>I separated account setup from identity checks. People can begin a profile and return to verification later, while checks remain required before restricted actions such as applying, liking or commenting. This balances an easier start with the product’s trust requirements; the approach still needs validation.</p>
                </div>
                <Figure
                  src="identity-verification.png"
                  alt="Trudit high-fidelity wireframe showing liveness and ID checks with an option to complete verification later"
                  caption="Verification is visible, with an option to return to it later."
                  className="trudit-decision-figure"
                />
              </div>

              <div className="trudit-design-decision">
                <div>
                  <h3 className="trudit-subheading">02 · Put a referral before applying</h3>
                  <p>The intended path moves from job details to choosing a professional, requesting a referral, receiving a response and then continuing to the application. It adds professional context before an application reaches a hiring team, but the extra step must feel worthwhile to both people.</p>
                </div>
                <div className="trudit-onboarding-grid">
                  <Figure src="epic-2-job-details.png" alt="Trudit high-fidelity wireframe for a job detail page with a request-referral-to-apply action" caption="Job details make the referral step explicit." className="trudit-key-visual" />
                  <Figure src="epic-2-request-referral.png" alt="Trudit high-fidelity wireframe for choosing a professional to request a referral from" caption="The candidate chooses a professional before sending a request." className="trudit-key-visual" />
                </div>
              </div>

              <div className="trudit-design-decision">
                <div>
                  <h3 className="trudit-subheading">03 · Keep professional relationships beyond hiring</h3>
                  <p>I included Circle as a closer tier for mutual connections. Alongside profiles, networking and community, it gives the product a relationship layer beyond a single job search. I chose this example because it shows how Trudit could support connections between hiring moments, rather than focusing only on applicant review.</p>
                </div>
                <Figure
                  src="network-circle-desktop.png"
                  alt="Trudit Circle wireframe showing mutual professional connections, search and messaging"
                  caption="Circle presents a closer network for mutual connections."
                  className="trudit-decision-figure"
                />
              </div>
            </section>

            <section id="outcome" className="trudit-story-section trudit-reflection" data-scroll-reveal>
              <p className="trudit-eyebrow">05 / OUTCOME &amp; REFLECTION</p>
              <h2>A product foundation prepared for development.</h2>
              <p>I delivered information architecture, user flows, interaction and workflow definitions, and high-fidelity wireframes across five epics. Trudit remains pre-launch, so adoption, conversion and hiring outcomes have not been measured.</p>
              <p>After launch, referral acceptance, application completion, referral-to-interview conversion and time to shortlist could help evaluate the experience. The first design assumption I would test is whether candidates and professionals find the referral step useful enough to complete.</p>
              <BackToSelectedWork />
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
