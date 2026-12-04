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
          <p className="trudit-hero-lede">Trudit brings trusted referrals, professional credibility and hiring into one platform. The product direction starts from a simple idea: people who know a candidate can help employers make a more informed first pass.</p>
          <div className="trudit-meta-grid">
            <div><span>ROLE</span><b>Co-founder & Product Designer | Sole Product Designer</b></div>
            <div><span>SCOPE</span><b>Product design across five epics · IA, user flows, UX & UI</b></div>
            <div><span>PLATFORM</span><b>Web product · Individual and company experiences</b></div>
            <div><span>STATUS</span><b>Product design / Pre-launch</b></div>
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
            <p>Recruitment can bring in more applications than a team can meaningfully assess. Polished applications alone do not always make a candidate’s competence or professional history easier to verify. At the same time, job seekers need credible ways to stand out and find relevant opportunities.</p>
            <p>Trudit’s product premise is to make trusted professional referrals part of that first-pass signal, supported by identity verification and a reputation model.</p>
          </section>

          <section id="direction" className="trudit-story-section">
            <p className="trudit-eyebrow">02 / PRODUCT DIRECTION</p>
            <h2>One ecosystem, two sides of hiring.</h2>
            <p>The product connects individual professionals and job seekers with companies and hiring teams. Around those profiles sit discovery, referrals, reputation and communication—so recruiting and professional networking can share context.</p>
            <div className="trudit-ecosystem" aria-label="Trudit product areas">
              <div><span>01</span><b>Individuals</b><small>Profile · Verification · Reputation</small></div><i aria-hidden="true">↔</i><div><span>02</span><b>Companies</b><small>Company profile · Jobs · Hiring</small></div>
              <div className="ecosystem-shared"><span>SHARED LAYER</span><b>Referrals · Connections · Feed · Messages</b></div>
            </div>
          </section>

          <section id="role" className="trudit-story-section trudit-role-section">
            <p className="trudit-eyebrow">03 / MY CONTRIBUTION</p>
            <h2>Sole Product Designer & Co-founder.</h2>
            <p>As the sole Product Designer on Trudit, I led the product design across all five epics, translating product requirements and direction into information architecture, user flows, product logic and high-fidelity interfaces.</p>
            <p>My work covered the complete product experience, from onboarding and identity verification to job management, applicant screening, professional networking and the referral engine.</p>
            <p>I worked closely with the co-founders to understand product requirements, define user journeys, make product decisions and shape the MVP experience.</p>
            <h3 className="trudit-responsibility-heading">Areas of responsibility</h3>
            <ul className="trudit-role-list" aria-label="Areas of design responsibility">
              <li>Product design & UX strategy</li><li>Information architecture</li><li>User flows & journey mapping</li>
              <li>Onboarding & verification</li><li>Recruitment & application workflows</li><li>Applicant screening & pipeline management</li>
              <li>Networking & community experiences</li><li>Referral & reputation systems</li><li>UI design & prototyping</li>
            </ul>
          </section>

          <section id="scope" className="trudit-story-section trudit-scope-section">
            <p className="trudit-eyebrow">04 / PRODUCT SCOPE</p>
            <h2>Five epics, one connected product.</h2>
            <p>The design work spans the product’s five core epics, linking individual and company needs across one recruitment and professional networking ecosystem.</p>
            <div className="trudit-epics-grid">
              <article><span>EPIC 01</span><h3>Onboarding & identity verification</h3><p>Account creation, identity verification, liveness checks and profile setup.</p></article>
              <article><span>EPIC 02</span><h3>Job management & application</h3><p>Job discovery, job management and application experiences.</p></article>
              <article><span>EPIC 03</span><h3>Referral engine</h3><p>Referral requests, referral workflows and reputation-based referral mechanisms.</p></article>
              <article><span>EPIC 04</span><h3>Applicant screening & pipeline management</h3><p>Recruitment workflows, applicant progression and configurable hiring stages.</p></article>
              <article><span>EPIC 05</span><h3>Networking & community</h3><p>Professional profiles, connections, discovery, home feed and community interactions.</p></article>
            </div>
          </section>

          <section id="architecture" className="trudit-story-section">
            <p className="trudit-eyebrow">05 / STRUCTURE & FLOWS</p>
            <h2>Make a broad product legible.</h2>
            <p>The information architecture separates individual and company experiences while keeping their shared interactions visible. User journeys connect entry and profile setup to the product areas each account type needs.</p>
            <Figure src="information-architecture.png" previewSrc="information-architecture.webp" alt="Trudit information architecture showing individual and company product areas" caption="Information architecture · individual and company product areas" className="trudit-diagram-figure" />
            <Figure src="user-flow-1.png" alt="Trudit user flow diagram supplied as a FigJam export" caption="User flow · supplied project flow export" className="trudit-diagram-figure" />
          </section>

          <section id="onboarding" className="trudit-story-section">
            <p className="trudit-eyebrow">06 / ONBOARDING</p>
            <h2>Reduce friction without lowering the trust bar.</h2>
            <p>Rather than treating verification as a barrier to account creation, I approached it as a progressive requirement tied to access and user actions.</p>
            <p>Users can enter Trudit with their email address, explore the platform and complete their profile at their own pace. Profile setup is optional at initial registration, and users can defer both identity document verification and liveness verification if they are not ready to complete them.</p>
            <p>This approach was designed to reduce onboarding abandonment while preserving the trust requirements behind Trudit’s recruitment experience.</p>
            <ol className="trudit-onboarding-steps" aria-label="Trudit onboarding and verification stages">
              <li><span>01</span><div><h3>Email registration</h3><p>Create an account using an email address and gain initial access to Trudit.</p></div></li>
              <li><span>02</span><div><h3>Progressive profile setup</h3><p>Continue without completing every profile section; add details later at your own pace.</p><small>OPTIONAL AT REGISTRATION</small></div></li>
              <li><span>03</span><div><h3>Deferred verification</h3><p>Identity document and liveness checks can be postponed rather than forced during registration.</p><small>BOTH CHECKS ARE REQUIRED FOR FULL ACCESS</small></div></li>
              <li><span>04</span><div><h3>Restricted access</h3><p>Until both checks are complete, users can explore the platform but cannot like, comment or apply for jobs.</p></div></li>
              <li><span>05</span><div><h3>Full access</h3><p>Successfully complete both identity document verification and liveness verification to lift those restrictions.</p></div></li>
            </ol>
            <div className="trudit-access-flow" aria-label="Email registration leads to initial access. Completing both verification checks lifts restrictions.">
              <span>Email registration</span><i aria-hidden="true">→</i><span>Initial platform access</span><i aria-hidden="true">→</i><span>Both verification checks complete</span><i aria-hidden="true">→</i><span>Restrictions lifted</span>
            </div>
            <div className="trudit-onboarding-grid">
              <Figure src="account-type.png" alt="Choose an individual or business Trudit account" caption="01 · Choose an account type" />
              <Figure src="identity-verification.png" alt="Trudit identity verification options, not started" caption="02 · Verification can be completed now or later where permitted" />
              <Figure src="profile-required.png" alt="Trudit required profile setup with name, headline and location fields" caption="03 · Complete the required profile details" />
              <Figure src="profile-optional.png" alt="Trudit optional profile sections for experience, education, skills, certifications, projects and languages" caption="04 · Add optional professional details" />
            </div>
          </section>

          <section id="jobs" className="trudit-story-section">
            <p className="trudit-eyebrow">07 / RECRUITMENT</p>
            <h2>Bring opportunity and referrals closer.</h2>
            <p>The jobs experience supports finding roles through search and filters, then connects job discovery to the platform’s referral-first direction. The supplied design shows job cards, application counts, closing dates, saved jobs and filters for job type, location and industry.</p>
            <Figure src="jobs-desktop.png" alt="Trudit jobs page with search, filters, job listings and saved-job controls" caption="Jobs · search, filters and opportunity listings" className="trudit-wide-figure" />
          </section>

          <section id="network" className="trudit-story-section">
            <p className="trudit-eyebrow">08 / PROFESSIONAL NETWORK</p>
            <h2>More than a place to apply.</h2>
            <p>The individual home experience pairs a professional feed with profile context, connections and suggested people. It extends the product beyond job search into professional relationships and shared knowledge.</p>
            <Figure src="home-feed.png" alt="Trudit individual home and professional feed with posts, profile, connections and suggested professionals" caption="Individual home & feed · professional connections and posts" className="trudit-wide-figure" />
          </section>

          <section id="reputation" className="trudit-story-section">
            <p className="trudit-eyebrow">09 / REPUTATION & REFERRALS</p>
            <h2>Make credibility understandable.</h2>
            <p>The reputation screen explains how professional experience levels and referral badges relate to daily referral limits. The interface exposes the rules and current progress so reputation has visible context, rather than appearing as an unexplained score.</p>
            <Figure src="reputation.png" alt="Trudit reputation screen showing star levels, badge multipliers and referral progress" caption="Reputation · level, badge multiplier and referral progress" className="trudit-wide-figure" />
          </section>

          <section id="reflection" className="trudit-story-section trudit-reflection">
            <p className="trudit-eyebrow">10 / REFLECTION</p>
            <h2>Trust is a product decision at every step.</h2>
            <p>Working on Trudit has meant thinking about how verification, recruitment and professional relationships fit together without making the experience feel like a sequence of barriers. The design work keeps returning to clarity: explain why information is requested, distinguish required from optional steps, and make reputation rules visible.</p>
            <p>This case study documents design direction and interface work, not measured product outcomes. The next learning comes from taking these flows into implementation and evaluating them with the people who use them.</p>
            <Link to="/#work" className="trudit-return-link">Back to Selected Work <ArrowUpRight size={16}/></Link>
          </section>
        </div>
      </div>
    </article>
  </main>;
}
