import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import "./TruditCaseStudy.css";

const asset = (name) => `/trudit-case-study/${name}`;
const figureDimensions = {
  "account-type.png": [1440, 1000],
  "home-feed.png": [1440, 2185],
  "identity-verification.png": [1440, 1050],
  "information-architecture.png": [16800, 6464],
  "jobs-desktop.png": [1440, 1360],
  "profile-optional.png": [1440, 1207],
  "profile-required.png": [1440, 1000],
  "reputation.png": [1440, 1288],
  "user-flow-1.png": [3200, 2291],
};

function Figure({ src, alt, caption, className = "", previewSrc = src }) {
  const [width, height] = figureDimensions[src] || [];

  return <figure className={`trudit-figure ${className}`}>
    <a href={asset(src)} target="_blank" rel="noreferrer" aria-label={`Open full size: ${caption}`}>
      <img src={asset(previewSrc)} alt={alt} width={width} height={height} loading="lazy" />
      <span className="trudit-figure-open">Open full image <ArrowUpRight size={14}/></span>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

const contents = [
  ["context", "The challenge"], ["direction", "Product direction"], ["role", "My contribution"],
  ["scope", "Five product epics"], ["architecture", "Structure & flows"], ["onboarding", "Onboarding"], ["jobs", "Recruitment"],
  ["network", "Professional network"], ["reputation", "Reputation & referrals"], ["reflection", "Reflection"]
];

export default function TruditCaseStudy() {
  const [activeSection, setActiveSection] = useState("context");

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

  return <main className="trudit-case-study">
    <article>
      <section className="trudit-case-hero">
        <div className="trudit-case-hero-copy">
          <p className="trudit-eyebrow">PRODUCT DESIGN · RECRUITMENT & PROFESSIONAL NETWORKING</p>
          <h1>Designing a more trusted way to recruit and connect.</h1>
          <p className="trudit-hero-lede">Trudit connects professionals and hiring teams through referrals, identity verification and reputation—bringing trusted context to recruitment and networking.</p>
          <div className="trudit-meta-grid">
            <div><span>ROLE</span><b>Co-founder & Product Designer | Sole Product Designer</b></div>
            <div><span>SCOPE</span><b>Product design across five epics · IA, user flows, UX & UI</b></div>
            <div><span>PLATFORM</span><b>Web product · Individual and company experiences</b></div>
            <div><span>STATUS</span><b>Product design / <span className="trudit-meta-nowrap">Pre-launch</span></b></div>
          </div>
        </div>
        <Figure src="account-type.png" alt="Trudit onboarding screen where people choose an individual or business account" caption="A clear entry point into the individual or business experience." className="trudit-hero-figure" />
      </section>

      <div className="trudit-case-body">
        <aside className="trudit-toc">
          <span>ON THIS PAGE</span>
          <nav aria-label="Trudit case study sections">{contents.map(([id,label],i)=><a key={id} href={`#${id}`} aria-current={activeSection===id?"location":undefined} className={activeSection===id?"is-active":""}><small>{String(i+1).padStart(2,"0")}</small>{label}</a>)}</nav>
        </aside>
        <div className="trudit-story">
          <section id="context" className="trudit-story-section story-intro">
            <p className="trudit-eyebrow">01 / THE CHALLENGE</p>
            <h2>Hiring has a signal problem.</h2>
            <p>Hiring teams can receive more applications than they can meaningfully assess, while polished applications do not always make a candidate’s credibility easy to verify.</p>
            <p>Trudit addresses this signal gap with trusted referrals, identity verification and a reputation model.</p>
          </section>

          <section id="direction" className="trudit-story-section">
            <p className="trudit-eyebrow">02 / PRODUCT DIRECTION</p>
            <h2>One ecosystem, two sides of hiring.</h2>
            <p>Trudit connects individuals, professionals and job seekers with companies and hiring teams. Shared discovery, referrals, reputation and messaging bring recruitment and professional networking into one ecosystem.</p>
            <div className="trudit-ecosystem" aria-label="Trudit product areas">
              <div><span>01</span><b>Individuals</b><small>Profile · Verification · Reputation</small></div><i aria-hidden="true">↔</i><div><span>02</span><b>Companies</b><small>Company profile · Jobs · Hiring</small></div>
              <div className="ecosystem-shared"><span>SHARED LAYER</span><b>Referrals · Connections · Feed · Messages</b></div>
            </div>
          </section>

          <section id="role" className="trudit-story-section trudit-role-section">
            <p className="trudit-eyebrow">03 / MY CONTRIBUTION</p>
            <h2>Sole Product Designer & Co-founder.</h2>
            <p>I led product design across all five epics, covering information architecture, user flows, product logic, UX and high-fidelity UI.</p>
            <p>I worked closely with the co-founders to translate product requirements into connected experiences for individuals, professionals and companies.</p>
          </section>

          <section id="scope" className="trudit-story-section trudit-scope-section">
            <p className="trudit-eyebrow">04 / FIVE PRODUCT EPICS</p>
            <h2>Five epics, one connected product.</h2>
            <p>The five epics connect individual and company needs across recruitment and professional networking.</p>
            <div className="trudit-epics-grid">
              <article><span>EPIC 01</span><h3>Onboarding & identity verification</h3><p>Account creation, profile setup, ID verification and liveness checks.</p></article>
              <article><span>EPIC 02</span><h3>Job management & application</h3><p>Job discovery, management and application workflows.</p></article>
              <article><span>EPIC 03</span><h3>Referral engine</h3><p>Referral requests, workflows and reputation-based mechanisms.</p></article>
              <article><span>EPIC 04</span><h3>Applicant screening & pipeline management</h3><p>Applicant review, progression and hiring stages.</p></article>
              <article><span>EPIC 05</span><h3>Networking & community</h3><p>Professional profiles, connections, discovery, feed and community interactions.</p></article>
            </div>
          </section>

          <section id="architecture" className="trudit-story-section">
            <p className="trudit-eyebrow">05 / STRUCTURE & FLOWS</p>
            <h2>Make a broad product legible.</h2>
            <p>I structured the information architecture around individual and company experiences, connecting their unique journeys while keeping shared product interactions consistent.</p>
            <Figure src="information-architecture.png" previewSrc="information-architecture.webp" alt="Trudit information architecture showing individual and company product areas" caption="Information architecture · individual and company product areas" className="trudit-diagram-figure" />
            <Figure src="user-flow-1.png" alt="Trudit user flow diagram supplied as a FigJam export" caption="User flow · supplied project flow export" className="trudit-diagram-figure" />
          </section>

          <section id="onboarding" className="trudit-story-section">
            <p className="trudit-eyebrow">06 / ONBOARDING</p>
            <h2>Reduce friction without lowering the trust bar.</h2>
            <p>I designed onboarding so people can register by email and enter Trudit with restricted access before completing every profile detail or verification step.</p>
            <p>Profile setup is optional during initial onboarding, and both identity document and liveness verification can be deferred.</p>
            <p>Users cannot like, comment or apply for jobs until both checks are complete; completing both lifts those restrictions. This progressive approach reduces registration pressure while preserving Trudit’s verification requirements.</p>
            <ol className="trudit-onboarding-steps" aria-label="Trudit onboarding and verification stages">
              <li><span>01</span><div><h3>Email registration</h3><p>Create an account and enter with restricted access.</p></div></li>
              <li><span>02</span><div><h3>Progressive profile setup</h3><p>Optional at registration; return to complete it later.</p><small>OPTIONAL AT REGISTRATION</small></div></li>
              <li><span>03</span><div><h3>Deferred verification</h3><p>ID document and liveness checks can both wait.</p><small>BOTH CHECKS ARE REQUIRED FOR FULL ACCESS</small></div></li>
              <li><span>04</span><div><h3>Restricted access</h3><p>Likes, comments and job applications stay locked until both checks are complete.</p></div></li>
              <li><span>05</span><div><h3>Full access</h3><p>Complete both checks to lift the restrictions.</p></div></li>
            </ol>
            <div className="trudit-onboarding-grid">
              <Figure src="account-type.png" alt="Choose an individual or business Trudit account" caption="01 · Choose an account type" />
              <Figure src="identity-verification.png" alt="Trudit identity verification options, not started" caption="02 · Verification can be completed now or later where permitted" />
              <Figure src="profile-required.png" alt="Trudit profile setup screen with name, headline and location fields" caption="03 · Profile setup can be completed progressively" />
              <Figure src="profile-optional.png" alt="Trudit optional profile sections for experience, education, skills, certifications, projects and languages" caption="04 · Add optional professional details" />
            </div>
          </section>

          <section id="jobs" className="trudit-story-section">
            <p className="trudit-eyebrow">07 / RECRUITMENT</p>
            <h2>Bring opportunity and referrals closer.</h2>
            <p>The jobs experience brings role discovery, search and filters together. Job listings connect applications to Trudit’s referral-led recruitment direction.</p>
            <Figure src="jobs-desktop.png" alt="Trudit jobs page with search, filters, job listings and saved-job controls" caption="Jobs · search, filters and opportunity listings" className="trudit-wide-figure" />
          </section>

          <section id="network" className="trudit-story-section">
            <p className="trudit-eyebrow">08 / PROFESSIONAL NETWORK</p>
            <h2>More than a place to apply.</h2>
            <p>The feed brings together professional profiles, connections and suggested people, supporting discovery and exchange beyond job applications.</p>
            <Figure src="home-feed.png" alt="Trudit individual home and professional feed with posts, profile, connections and suggested professionals" caption="Individual home & feed · professional connections and posts" className="trudit-wide-figure" />
          </section>

          <section id="reputation" className="trudit-story-section">
            <p className="trudit-eyebrow">09 / REPUTATION & REFERRALS</p>
            <h2>Make credibility understandable.</h2>
            <p>The interface connects experience levels, referral badges and multipliers to referral limits, making credibility and progress easier to understand.</p>
            <Figure src="reputation.png" alt="Trudit reputation screen showing star levels, badge multipliers and referral progress" caption="Reputation · level, badge multiplier and referral progress" className="trudit-wide-figure" />
          </section>

          <section id="reflection" className="trudit-story-section trudit-reflection">
            <p className="trudit-eyebrow">10 / REFLECTION</p>
            <h2>Trust is a product decision at every step.</h2>
            <p>Designing Trudit taught me to make trust signals clear and connect verification to meaningful product actions. Progressive onboarding balances access with the platform’s requirements for trust.</p>
            <p>Trudit remains pre-launch, so this case study documents product design decisions and interface work rather than measured outcomes.</p>
            <Link to="/#work" className="trudit-return-link">Back to Selected Work <ArrowUpRight size={16}/></Link>
          </section>
        </div>
      </div>
    </article>
  </main>;
}
