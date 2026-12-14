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

  return <figure className={`trudit-figure ${className}`}>
    <a href={asset(src)} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${alt}`}>
      <img src={asset(previewSrc)} alt={alt} width={width} height={height} loading="lazy" />
      <span className="trudit-figure-open">Open full image <ArrowUpRight size={14}/></span>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

const contents = [
  ["context", "The challenge"], ["landscape", "Existing product landscape"], ["challenges", "Product challenges"],
  ["direction", "Product direction"], ["role", "My contribution"], ["scope", "Five product epics"],
  ["architecture", "Information architecture & flows"], ["onboarding", "Onboarding"], ["jobs", "Recruitment"],
  ["network", "Professional network"], ["reputation", "Reputation & referrals"], ["outcomes", "Design outcomes"], ["reflection", "Reflection"]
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

  useAutoScrollCaseStudyToc(activeSection, ".trudit-toc");

  return <main className="trudit-case-study">
    <article>
      <section className="trudit-case-hero">
        <div className="trudit-case-hero-copy">
          <p className="trudit-eyebrow">PRODUCT DESIGN · RECRUITMENT & PROFESSIONAL NETWORKING</p>
          <h1>Designing a more trusted way to recruit and connect</h1>
          <p className="trudit-hero-lede">Trudit is a recruitment and professional networking platform connecting job seekers, professionals and hiring teams through identity verification, referrals and reputation.</p>
          <div className="trudit-meta-grid">
            <div><span>ROLE</span><b>Co-founder & Sole Product Designer</b></div>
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
          <CaseStudyScrollProgress contentSelector=".trudit-case-study" />
        </aside>
        <div className="trudit-story">
          <section id="context" className="trudit-story-section story-intro">
            <p className="trudit-eyebrow">01 / THE CHALLENGE</p>
            <h2>Recruitment has a signal-to-noise problem</h2>
            <p>Traditional job platforms can attract large volumes of applications, leaving hiring teams to spend time sorting through them to find relevant candidates. AI tools have also made it easier to tailor applications to job descriptions, which can make traditional screening less effective.</p>
            <p>The product opportunity was to help hiring teams find credible, relevant candidates with more context, without adding unnecessary effort for job seekers.</p>
          </section>

          <section id="landscape" className="trudit-story-section">
            <p className="trudit-eyebrow">02 / PRODUCT EXPLORATION</p>
            <h2>Existing products raised useful design considerations</h2>
            <p>I personally explored LinkedIn, Jobberman and Indeed to understand how recruitment and professional networking experiences were organised. These were personal product observations, not formal usability research or validated competitor findings.</p>
            <div className="trudit-observation-grid">
              <article><span>LINKEDIN</span><h3>Connect identity, networking and jobs</h3><p>I found LinkedIn offered the strongest overall experience of the three, particularly in how it brings professional identity, networking and job discovery together.</p><small>Design consideration · Recruitment and professional networking can complement each other in one product.</small></article>
              <article><span>JOBBERMAN</span><h3>Make structure easy to understand</h3><p>I found the interface and overall structure difficult to use; the way information and features were organised did not provide a particularly good experience for me.</p><small>Design consideration · Clear information architecture and intuitive navigation matter.</small></article>
              <article><span>INDEED</span><h3>Make listings and progress clearer</h3><p>I found the overall experience reasonably good, but was sometimes unsure how fresh listings were. After applying to several jobs, I also did not receive feedback and was uncertain what happened next.</p><small>Design consideration · Be transparent about job information and application progress.</small></article>
            </div>
          </section>

          <section id="challenges" className="trudit-story-section">
            <p className="trudit-eyebrow">03 / UNDERSTANDING THE PRODUCT PROBLEM</p>
            <h2>Trust, considered applications and relationships beyond hiring</h2>
            <p>These connected challenges shaped the product structure and the five epics.</p>
            <div className="trudit-observation-grid trudit-challenge-grid">
              <article><span>01 / TRUST BEFORE APPLICATION</span><h3>Give hiring teams more context</h3><p>Identity verification and professional referrals provide additional trust signals beyond a polished application. A referral adds professional context; it is not proof that a candidate is qualified.</p></article>
              <article><span>02 / A CONSIDERED PROCESS</span><h3>Make referrals part of the journey</h3><p>Placing a referral request before a completed application is intended to help companies receive candidates with additional professional context.</p></article>
              <article><span>03 / RELATIONSHIPS BEYOND RECRUITMENT</span><h3>Support an ongoing professional network</h3><p>Profiles, connections, messaging and community give professionals ways to build relationships beyond applying for roles.</p></article>
            </div>
          </section>

          <section id="direction" className="trudit-story-section">
            <p className="trudit-eyebrow">04 / PRODUCT DIRECTION</p>
            <h2>Make professional referrals a gateway to applying</h2>
            <p>Trudit's central product idea is to move professional referrals earlier in recruitment, rather than treating them as an optional channel. A candidate requests a referral from a professional before completing an application. The professional can review the request and accept or decline it; after an acceptance, the candidate can return to complete the application.</p>
            <p>A referral brings additional professional context and a trust signal into the process, without representing proof of a candidate's qualifications. The founders' ambition is to make recruitment 10× faster, cheaper and easier. This is a product ambition, not a measured outcome.</p>
            <p>Shared discovery, referrals, reputation and messaging connect individual and company experiences in one product ecosystem.</p>
            <div className="trudit-ecosystem" aria-label="Trudit product areas">
              <div><span>01</span><b>Individuals</b><small>Profile · Verification · Reputation</small></div><i aria-hidden="true">↔</i><div><span>02</span><b>Companies</b><small>Company profile · Jobs · Hiring</small></div>
              <div className="ecosystem-shared"><span>SHARED LAYER</span><b>Referrals · Connections · Feed · Messages</b></div>
            </div>
          </section>

          <section id="role" className="trudit-story-section trudit-role-section">
            <p className="trudit-eyebrow">05 / MY CONTRIBUTION</p>
            <h2>Sole Product Designer &amp; Co-founder</h2>
            <p>As co-founder and sole Product Designer, I was responsible for translating the product direction and PRD into a coherent experience across individual and company journeys. I discussed requirements and direction with the Product Manager and co-founders, then carried the design work through to Figma handoff.</p>
            <ol className="trudit-design-process" aria-label="My design process">
              <li><span>01</span><div><h3>Understand the PRD</h3><p>Review product requirements and clarify open questions.</p></div></li>
              <li><span>02</span><div><h3>Align on product direction</h3><p>Discuss requirements and direction with the Product Manager and co-founders.</p></div></li>
              <li><span>03</span><div><h3>Explore existing products</h3><p>Use recruitment and networking platforms to inform my understanding of the landscape.</p></div></li>
              <li><span>04</span><div><h3>Structure the product</h3><p>Translate the requirements into information architecture across five epics.</p></div></li>
              <li><span>05</span><div><h3>Map the journeys</h3><p>Define user flows across individual and company experiences.</p></div></li>
              <li><span>06</span><div><h3>Design and hand off</h3><p>Create high-fidelity Figma interfaces and prepare designs for developer handoff.</p></div></li>
            </ol>
            <p>The MVP was being developed at a fast pace, which limited opportunities for developer feedback and iterative design refinement.</p>
          </section>

          <section id="scope" className="trudit-story-section trudit-scope-section">
            <p className="trudit-eyebrow">06 / FIVE PRODUCT EPICS</p>
            <h2>Five epics, one connected product</h2>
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
            <p className="trudit-eyebrow">07 / INFORMATION ARCHITECTURE & USER FLOWS</p>
            <h2>Make a broad product legible</h2>
            <p>I structured the information architecture around individual and company experiences, connecting their unique journeys while keeping shared product interactions consistent.</p>
            <Figure src="information-architecture.png" previewSrc="information-architecture.webp" alt="Trudit information architecture showing individual and company product areas" caption="Information architecture I created for Trudit's individual and company areas. Scroll horizontally to inspect; select to open full size." className="trudit-diagram-figure" />
            <p>I created the information architecture and user flows for all five epics. The architecture shows how the individual and company areas connect; the flows map task-level journeys within that structure.</p>
            <Figure src="user-flow-1.png" alt="Trudit user flow diagram showing job details, referral requests, application, job creation and other product journeys" caption="User flows I created across recruitment, referrals and connected product journeys. Scroll horizontally to inspect; select to open full size." className="trudit-diagram-figure" />
          </section>

          <section id="onboarding" className="trudit-story-section">
            <p className="trudit-eyebrow">08 / ONBOARDING</p>
            <h2>Reduce friction without lowering the trust bar</h2>
            <p>People can create an account using email and complete an initial profile with three essential details: their name, professional headline and location. Other professional information, including education, work experience, skills and certifications, is optional and can be added later.</p>
            <p>The PRD specified ID verification and liveness checks to establish user authenticity and help prevent bot activity. I designed these checks to be completed later rather than making them immediate registration requirements.</p>
            <p>Until users complete both checks, they cannot like, comment or apply for jobs. Completing both unlocks these interactions. This reduces the effort required to get started while retaining verification requirements for important product actions.</p>
            <div className="trudit-onboarding-grid">
              <Figure src="account-type.png" alt="Choose an individual or business Trudit account" caption="01 · Choose an account type" />
              <Figure src="identity-verification.png" alt="Trudit identity verification options, not started" caption="02 · Verification can be completed now or later where permitted" />
              <Figure src="profile-required.png" alt="Trudit profile setup screen with name, headline and location fields" caption="03 · Profile setup can be completed progressively" />
              <Figure src="profile-optional.png" alt="Trudit optional profile sections for experience, education, skills, certifications, projects and languages" caption="04 · Add optional professional details" />
            </div>
          </section>

          <section id="jobs" className="trudit-story-section">
            <p className="trudit-eyebrow">09 / RECRUITMENT</p>
            <h2>Bring opportunity and referrals closer</h2>
            <p>The recruitment experience connects job discovery and job details to the referral-led application path. The job detail screen presents the role and company information, then lets a candidate request a referral before continuing.</p>
            <Figure src="jobs-desktop.png" alt="Trudit jobs page with search, filters, job listings and saved-job controls" caption="Job discovery · search, filters and opportunity listings" className="trudit-wide-figure" />
            <Figure src="epic-2-job-details.png" alt="Trudit Product Designer job details page with a request-referral-to-apply action" caption="Epic 2 · Job details and the referral-required application entry point." className="trudit-wide-figure" />
            <h3 className="trudit-subheading">From a job to a referral request</h3>
            <p>The job details page makes <em>Request a referral</em> the entry point to applying. The selection view initially suggests five professionals based on the people a user follows and is connected with, and also lets them search for other professionals.</p>
            <ol className="trudit-referral-steps" aria-label="Referral request sequence">
              <li>Open job details</li><li>Request a referral</li><li>Choose a professional</li><li>Send the request</li><li>Track it in Applications</li>
            </ol>
            <p>After sending, the user sees confirmation that the request has been sent, and can follow its status in Applications.</p>
            <div className="trudit-referral-outcomes">
              <article><h4>Accepted</h4><p>The user receives a notification and can return to complete the application. Acceptance does not submit it automatically.</p></article>
              <article><h4>Declined</h4><p>The user is notified and can ask another professional or choose a different job.</p></article>
              <article><h4>Pending</h4><p>The request stays pending until the professional responds. The user can cancel it while waiting.</p></article>
            </div>
            <h3 className="trudit-subheading">Company job creation</h3>
            <p>On the company side, the job creation form captures the listing, an optional maximum applicant limit and custom applicant questions. Submitted listings go to the Trudit team for manual review and verification before they become visible; verification is not automatic. When the applicant limit is reached, the system stops accepting applications.</p>
            <p>After publication, hiring teams can review applicants and track their progress through the recruitment stages.</p>
            <Figure src="job-creation.png" alt="Trudit company job creation form with job details, applicant limit, custom questions and visibility settings" caption="Company experience · create a listing, set an applicant limit and add custom questions." className="trudit-wide-figure trudit-job-creation-figure" />
          </section>

          <section id="network" className="trudit-story-section">
            <p className="trudit-eyebrow">10 / PROFESSIONAL NETWORK</p>
            <h2>Build connections beyond job applications</h2>
            <p>I designed the professional networking experience to help users discover and connect with other professionals beyond the recruitment process.</p>
            <p>The experience brings together professional profiles, people search, connection requests and messaging. Users can explore profiles, build their network and interact through the professional feed and community.</p>
            <p>The product distinguishes between Audience, Network and Circle relationship tiers. I designed Circle as a closer tier within a user's mutual network, where they can choose which connections to include and share Circle-only updates.</p>
            <p>Together, these features extend Trudit beyond job applications, supporting professional discovery, connections and ongoing interaction.</p>
            <Figure src="home-feed.png" alt="Trudit network and connections home screen showing a professional feed, profile summary, suggested professionals, community links and audience controls including Circle Only" caption="Network & connections · the feed with profile, discovery and community entry points" className="trudit-wide-figure trudit-network-figure" />
            <Figure src="network-circle-desktop.png" alt="Trudit Circle page showing the close-and-mutual connections tier, Circle-only updates explanation, Circle search and member cards" caption="Circle · a closer tier within the mutual network, with Circle-only updates and member connections" className="trudit-wide-figure trudit-network-circle-figure" />
          </section>

          <section id="reputation" className="trudit-story-section">
            <p className="trudit-eyebrow">11 / REPUTATION & REFERRALS</p>
            <h2>Make credibility understandable</h2>
            <p>The PRD defined a referral capacity system based on professional experience and reputation. A user's star level determines their base daily referral limit, while their badge applies a multiplier to that limit.</p>
            <p>I translated these rules into an interface that brings referral capacity and reputation progress together:</p>
            <ul className="trudit-reputation-rules">
              <li><b>Star level</b><span>Sets the base daily limit: Entry-level (1 star) = 1 referral; Mid-level (2 stars) = 2; Senior-level (3 stars) = 3.</span></li>
              <li><b>Badge multiplier</b><span>Adjusts the base limit: Black = 0×, Blue = 1×, Silver = 2×, Gold = 3×.</span></li>
              <li><b>Daily usage</b><span>Shows how many referrals have been used and how many remain. Limits reset daily at 00:00 UTC.</span></li>
              <li><b>Progress</b><span>Only a referred candidate reaching the interview stage counts toward a badge improvement. Progress updates automatically; badges can improve but do not decrease.</span></li>
            </ul>
            <p>Making the star level, badge, daily usage and progress visible helps professionals understand their current referral capacity and how their reputation develops.</p>
            <Figure src="reputation.png" alt="Trudit reputation screen showing star levels, badge multipliers and referral progress" caption="Reputation · star levels, badge multipliers and referral progress." className="trudit-wide-figure" />
          </section>

          <section id="outcomes" className="trudit-story-section">
            <p className="trudit-eyebrow">12 / DESIGN OUTCOMES</p>
            <h2>A connected design foundation for a pre-launch product</h2>
            <p>Trudit is pre-launch, so the work can be assessed as design outputs rather than measured business impact. The completed design work established a product structure and detailed flows ready to inform development.</p>
            <ul className="trudit-outcome-list">
              <li>Information architecture across five connected product epics.</li>
              <li>Defined user journeys for individual and company experiences.</li>
              <li>High-fidelity interfaces for onboarding, identity verification, referrals and applications.</li>
              <li>Professional networking, community and reputation experiences.</li>
              <li>Designs prepared for developer handoff.</li>
            </ul>
            <h3 className="trudit-subheading">Measures to evaluate after launch</h3>
            <p>Potential measures include time to shortlist, the share of verified applicants, referral acceptance and referral-to-interview rates, progression through recruitment stages, candidate feedback and application completion. These are future success measures, not results from this project.</p>
          </section>

          <section id="reflection" className="trudit-story-section trudit-reflection">
            <p className="trudit-eyebrow">13 / REFLECTION</p>
            <h2>Trust is a product decision at every step</h2>
            <p>Looking back, I would have valued having other Product Designers involved in the process. Being the sole Product Designer meant owning the design work across all five epics. While this gave me end-to-end ownership, having other designers to exchange ideas with, challenge assumptions and explore alternative solutions could have brought different perspectives and strengthened the design decisions.</p>
            <p>Trudit remains pre-launch, so this case study documents product design decisions and interface work rather than measured outcomes.</p>
            <BackToSelectedWork />
          </section>
        </div>
      </div>
    </article>
  </main>;
}
