import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import BackToSelectedWork from "../components/work/BackToSelectedWork";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./TruditCaseStudy.css";

const asset = (name) => `/trudit-case-study/${name}`;
const figureDimensions = {
  "account-type.png": [1440, 1000],
  "home-feed.png": [1440, 2185],
  "epic-2-job-details.png": [1440, 1520],
  "epic-2-request-referral.png": [1440, 1520],
  "job-creation.png": [1440, 3372],
  "identity-verification.png": [1440, 1050],
  "information-architecture.png": [3600, 1385],
  "jobs-desktop.png": [1440, 1360],
  "network-circle-desktop.png": [1440, 1420],
  "profile-optional.png": [1440, 1207],
  "profile-required.png": [1440, 1000],
  "reputation.png": [1440, 1288],
  "user-flow-1.png": [3200, 2291],
};

function Figure({ src, alt, caption, className = "", previewSrc = src }) {
  const [width, height] = figureDimensions[src] || [];

  return <figure className={`trudit-figure ${className}`} data-scroll-reveal>
    <a href={asset(src)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${alt}`}>
      <img src={asset(previewSrc)} alt={alt} width={width} height={height} loading="lazy" />
      <span className="trudit-figure-open">Open full image <ArrowUpRight size={14}/></span>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

const contents = [
  ["overview", "Overview"], ["challenge", "The challenge"], ["direction", "Design direction"],
  ["contribution", "My contribution"], ["architecture", "Information architecture & flows"],
  ["decisions", "Key design decisions"], ["outcomes", "Design outcomes"], ["reflection", "Reflection"]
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

  return <main className="trudit-case-study">
    <article>
      <section id="overview" className="trudit-case-hero">
        <div className="trudit-case-hero-copy" data-scroll-reveal>
          <p className="trudit-eyebrow">01 / OVERVIEW · PRODUCT DESIGN</p>
          <h1>Designing a more trusted way to recruit and connect</h1>
          <p className="trudit-hero-lede">Trudit connects job seekers, professionals and hiring teams through identity verification, referrals and professional reputation.</p>
          <div className="trudit-meta-grid">
            <div><span>ROLE</span><b>Co-founder & Sole Product Designer</b></div>
            <div><span>SCOPE</span><b>Product design across five epics · IA, user flows, UX & UI</b></div>
            <div><span>PLATFORM</span><b>Web product · Individual and company experiences</b></div>
            <div><span>STATUS</span><b>Pre-launch</b></div>
          </div>
        </div>
        <Figure src="account-type.png" alt="Trudit onboarding screen where people choose an individual or business account" caption="A clear entry point into the individual or business experience." className="trudit-hero-figure" />
      </section>

      <div className="trudit-case-body">
        <aside className="trudit-toc">
          <span>ON THIS PAGE</span>
          <nav aria-label="Trudit case study sections">{contents.map(([id,label],i)=><a key={id} href={`#${id}`} aria-current={activeSection===id?"location":undefined} className={activeSection===id?"is-active":""}><small>{String(i+1).padStart(2,"0")}</small>{label}</a>)}</nav>
          <CaseStudyScrollProgress contentSelector=".trudit-case-study" />
        </aside>
        <div className="trudit-story">
          <section id="challenge" className="trudit-story-section story-intro" data-scroll-reveal>
            <p className="trudit-eyebrow">02 / THE CHALLENGE</p>
            <h2>Recruitment has a signal-to-noise problem</h2>
            <p>High application volumes can make it difficult for hiring teams to identify relevant candidates. As applications become easier to tailor, a polished CV alone can offer limited context about a person.</p>
            <p>Trudit set out to give hiring teams more relevant signals and a clearer sense of trust, while keeping the process practical for candidates.</p>
          </section>

          <section id="direction" className="trudit-story-section" data-scroll-reveal>
            <p className="trudit-eyebrow">03 / DESIGN DIRECTION</p>
            <h2>Build trust, relevance and relationships into one product</h2>
            <p>Three challenges shaped the direction: establishing trust beyond a CV, helping hiring teams focus on relevant applicants, and supporting professional relationships beyond a single job search.</p>
            <p>The central product idea was to place a professional referral before an application. It gives a hiring team added context while making the referral an intentional step for candidates and professionals.</p>
            <div className="trudit-observation-grid trudit-challenge-grid">
              <article><span>01 / TRUST</span><h3>Add context to applications</h3><p>Verification and referrals can provide signals alongside a candidate's application.</p></article>
              <article><span>02 / RELEVANCE</span><h3>Make referrals part of applying</h3><p>A referral request connects a candidate to a professional before application.</p></article>
              <article><span>03 / RELATIONSHIPS</span><h3>Support connection beyond hiring</h3><p>Profiles, networking and community give professionals reasons to stay connected.</p></article>
            </div>
            <div className="trudit-ecosystem" aria-label="Trudit product areas">
              <div><span>01</span><b>Individuals</b><small>Profile · Verification · Reputation</small></div><i aria-hidden="true">↔</i><div><span>02</span><b>Companies</b><small>Company profile · Jobs · Hiring</small></div>
              <div className="ecosystem-shared"><span>SHARED LAYER</span><b>Referrals · Connections · Feed · Messages</b></div>
            </div>
          </section>

          <section id="contribution" className="trudit-story-section trudit-role-section" data-scroll-reveal>
            <p className="trudit-eyebrow">04 / MY CONTRIBUTION</p>
            <h2>Co-founder &amp; Sole Product Designer</h2>
            <p>The PRD set the product requirements. I reviewed it and worked with the Product Manager and co-founders to clarify direction, shape the experience and prepare designs for development.</p>
            <ol className="trudit-design-process" aria-label="My design process">
              <li><span>01</span><div><h3>Interpret the PRD</h3><p>Review requirements and clarify open questions.</p></div></li>
              <li><span>02</span><div><h3>Structure the product</h3><p>Create information architecture across five epics.</p></div></li>
              <li><span>03</span><div><h3>Map user journeys</h3><p>Connect individual and company experiences through user flows.</p></div></li>
              <li><span>04</span><div><h3>Design the interfaces</h3><p>Create high-fidelity product screens in Figma.</p></div></li>
              <li><span>05</span><div><h3>Prepare for handoff</h3><p>Organise design files and interaction details for developers.</p></div></li>
            </ol>
          </section>

          <section id="architecture" className="trudit-story-section" data-scroll-reveal>
            <p className="trudit-eyebrow">05 / INFORMATION ARCHITECTURE & USER FLOWS</p>
            <h2>Connect five epics across two audiences</h2>
            <p>I organised the product around individual and company experiences, defining how their pages and shared areas fit together. I then mapped task-level flows within that structure.</p>
            <Figure src="information-architecture.png" previewSrc="information-architecture.webp" alt="Trudit information architecture showing individual and company product areas" caption="Information architecture I created for Trudit's individual and company areas. Scroll horizontally to inspect; select to open full size." className="trudit-diagram-figure" />
            <Figure src="user-flow-1.png" alt="Trudit user flow diagram showing job details, referral requests, application, job creation and other product journeys" caption="User flows I created across recruitment, referrals and connected product journeys. Scroll horizontally to inspect; select to open full size." className="trudit-diagram-figure" />
          </section>

          <section id="decisions" className="trudit-story-section" data-scroll-reveal>
            <p className="trudit-eyebrow">06 / KEY DESIGN DECISIONS</p>
            <h2>Turn product requirements into clear journeys</h2>

            <h3 className="trudit-subheading">A. Onboarding &amp; verification</h3>
            <p>The PRD required ID verification and liveness checks before users could apply, like or comment. I designed account registration and initial profile setup to come first, with both checks available later. This lowered the effort to get started while keeping verification in place before key interactions.</p>
            <div className="trudit-onboarding-grid">
              <Figure src="account-type.png" alt="Trudit onboarding screen where people choose an individual or business account" caption="Choose an individual or company experience." className="trudit-key-visual" />
              <Figure src="identity-verification.png" alt="Trudit identity verification options for completing checks later" caption="Verification remains required before key actions." className="trudit-key-visual" />
            </div>

            <h3 className="trudit-subheading">B. Referral-led recruitment</h3>
            <p>The journey connects job discovery to details, a request to a selected professional, and then an application after the referral is accepted. On the company side, hiring teams can create a job and review applicants. The referral-before-application model is a product assumption that still needs validation.</p>
            <div className="trudit-onboarding-grid">
              <Figure src="jobs-desktop.png" alt="Trudit job discovery page with search, filters and listings" caption="Discover roles and review listings." className="trudit-key-visual" />
              <Figure src="epic-2-job-details.png" alt="Trudit job details screen with a request-referral-to-apply action" caption="Job details introduce the referral step." className="trudit-key-visual" />
              <Figure src="epic-2-request-referral.png" alt="Trudit referral request screen for choosing a professional" caption="Choose a professional and send a referral request." className="trudit-key-visual" />
              <Figure src="job-creation.png" alt="Trudit company job creation form" caption="Company job creation and hiring workflow." className="trudit-key-visual" />
            </div>

            <h3 className="trudit-subheading">C. Professional networking &amp; reputation</h3>
            <p>Profiles, connections, messaging and community extend Trudit beyond recruitment. Audience, Network and Circle distinguish relationship levels; Circle is a closer tier for mutual connections. I designed the reputation interface to make referral capacity and progress understandable without asking users to interpret the underlying calculations.</p>
            <div className="trudit-onboarding-grid">
              <Figure src="home-feed.png" alt="Trudit professional network feed with profile, discovery and community entry points" caption="Professional feed and network discovery." className="trudit-key-visual" />
              <Figure src="network-circle-desktop.png" alt="Trudit Circle page showing a closer tier for mutual connections" caption="Circle · a closer tier for mutual connections." className="trudit-key-visual" />
              <Figure src="reputation.png" alt="Trudit reputation interface showing referral capacity and progress" caption="Reputation and referral capacity at a glance." className="trudit-key-visual" />
            </div>
          </section>

          <section id="outcomes" className="trudit-story-section" data-scroll-reveal>
            <p className="trudit-eyebrow">07 / DESIGN OUTCOMES</p>
            <h2>A product foundation prepared for development</h2>
            <p>These are completed design deliverables; product outcomes have not yet been measured.</p>
            <ul className="trudit-outcome-list">
              <li>Information architecture and user flows across five epics for individual and company experiences.</li>
              <li>High-fidelity Figma interfaces for onboarding, verification, recruitment, referrals, networking and reputation.</li>
              <li>Organised design files and interaction details prepared for developer handoff.</li>
            </ul>
            <h3 className="trudit-subheading">Potential post-launch measures</h3>
            <p>Application completion, referral acceptance, referral-to-interview conversion and time to shortlist could help evaluate the experience.</p>
          </section>

          <section id="reflection" className="trudit-story-section trudit-reflection" data-scroll-reveal>
            <p className="trudit-eyebrow">08 / REFLECTION</p>
            <h2>Trust and friction need to be tested together</h2>
            <p>Designing verification for later in onboarding made the trade-off between trust and effort tangible. The referral-before-application idea also remains an assumption: I would first test whether professionals are willing to accept referrals and how candidates perceive the extra step.</p>
            <p>Working with other Product Designers on critique would help challenge these assumptions and surface alternative approaches.</p>
            <BackToSelectedWork />
          </section>
        </div>
      </div>
    </article>
  </main>;
}
