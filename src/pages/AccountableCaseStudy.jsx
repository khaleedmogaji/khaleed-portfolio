import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import BackToSelectedWork from "../components/work/BackToSelectedWork";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./AccountableCaseStudy.css";

const contents = [
  ["challenge", "The challenge"],
  ["contribution", "My contribution"],
  ["research", "UX research"],
  ["structure", "Information architecture & user flows"],
  ["pages", "Designing the key pages"],
  ["decisions", "Design decisions"],
  ["outcome", "Outcome"],
  ["reflection", "Reflection"],
];

const findings = [
  { label: "Had never used a professional mentorship or networking platform", count: "13 of 16", value: 81.3 },
  { label: "Preferred finding mentors by expertise", count: "12 of 16", value: 75 },
  { label: "Preferred booking a session through calendar selection", count: "11 of 16", value: 68.8 },
  { label: "Wanted email notifications about new mentors or events", count: "15 of 16", value: 93.8 },
];

const journeys = [
  ["01", "Mentorship Booking", "The journey for visitors seeking professional guidance and mentorship.", "user-flow-mentorship.webp"],
  ["02", "Event Registration & Ticketing", "The journey from discovering an event to completing registration and accessing ticketing.", "user-flow-events.webp"],
  ["03", "Community / Discussion Board", "The journey for visitors accessing the community and participating in discussions.", "user-flow-community.webp"],
  ["04", "Contact & Partnerships", "The journey for visitors, prospective partners and other stakeholders looking to connect with the organisation.", "user-flow-contact.webp"],
];

const decisions = [
  ["Discover relevant events", "Calendar navigation, categories and event listings."],
  ["Understand event details", "Featured event presentation and structured information."],
  ["Contact the organisation", "Enquiry form and separate Book a Call option."],
  ["Find answers before enquiring", "Expandable Quick Answers section."],
];

function Figure({ src, href = src, alt, caption, width = 1920, height }) {
  return <figure className="ahs-figure" data-scroll-reveal>
    <a href={href} target="_blank" rel="noreferrer" aria-label={`Open full-size item: ${caption}`}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" />
      <span className="ahs-figure-open">Open full image <ArrowUpRight size={14} aria-hidden="true" /></span>
    </a>
    <figcaption>{caption}</figcaption>
  </figure>;
}

function FlowFigure({ number, title, description, src, width, height }) {
  const caption = `User flow ${number} · ${title}`;
  return <div className="ahs-flow-item" data-scroll-reveal>
    <div className="ahs-flow-copy">
      <span>{number}</span>
      <div><h4>{title}</h4><p>{description}</p></div>
    </div>
    <figure className="ahs-figure ahs-flow-figure">
      <div className="ahs-flow-pan" role="region" tabIndex="0" aria-label={`${caption}. Scroll horizontally to inspect the full diagram.`}>
        <a href="/accountable-hour/case-study/accountable-hour-user-flow.pdf" target="_blank" rel="noreferrer" aria-label={`Open the original PDF for ${caption}`}>
          <img src={`/accountable-hour/case-study/${src}`} alt={`${title} flow diagram`} width={width} height={height} loading="lazy" />
          <span className="ahs-figure-open">Open source PDF <ArrowUpRight size={14} aria-hidden="true" /></span>
        </a>
      </div>
      <figcaption>{caption} · Scroll sideways to inspect, or open the original PDF.</figcaption>
    </figure>
  </div>;
}

function InformationArchitectureFigure() {
  return <figure className="ahs-figure ahs-ia-figure" data-scroll-reveal>
    <div className="ahs-ia-pan" role="region" tabIndex="0" aria-label="Information architecture diagram. Scroll horizontally to inspect the full hierarchy.">
      <a href="/accountable-hour/case-study/information-architecture.pdf" target="_blank" rel="noreferrer" aria-label="Open the original information architecture PDF">
        <img src="/accountable-hour/case-study/information-architecture-preview.webp" alt="Original Accountable Hour Series information architecture diagram showing Home, About Us, Events, Services, Gallery, Community, Mentorship, Contact and supporting pages" width="3150" height="3130" loading="lazy" />
        <span className="ahs-figure-open">Open source PDF <ArrowUpRight size={14} aria-hidden="true" /></span>
      </a>
    </div>
    <figcaption>Information architecture · site sections and page hierarchy · Scroll to inspect, or open the original PDF.</figcaption>
  </figure>;
}

export default function AccountableCaseStudy() {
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

  useAutoScrollCaseStudyToc(activeSection, ".ahs-toc");

  return <main className="ahs-case-study">
    <article>
      <section id="overview" className="ahs-hero">
        <div className="ahs-hero-copy" data-scroll-reveal>
          <p className="ahs-eyebrow">COLLABORATIVE PRODUCT DESIGN · KENPACT</p>
          <h1>Connecting learning with the world of work</h1>
          <p className="ahs-lede">The Accountable Hour Series brings students and young professionals closer to practical learning, mentorship, industry insights and professional opportunities.</p>
          <p className="ahs-lede">I contributed to the design of its website as part of a three-person design team, helping organise the wider experience through UX research, information architecture and user-flow planning. My primary UI contribution was designing the Events and Contact pages.</p>
        </div>
        <div className="ahs-meta-grid" aria-label="Project information" data-scroll-reveal>
          <div><span>PROJECT</span><b>Accountable Hour Series Website</b></div>
          <div><span>ORGANISATION</span><b>Kenpact</b></div>
          <div><span>ROLE</span><b>UI/UX Designer</b></div>
          <div><span>TEAM</span><b>Three UI/UX Designers</b></div>
          <div><span>MY CONTRIBUTION</span><b>UX research, information architecture, user flows, and UI design for the Events and Contact pages.</b></div>
          <div><span>FOCUS PAGES</span><b>Events and Contact</b></div>
          <div><span>DOCUMENTATION</span><b>December 2025</b></div>
        </div>
      </section>

      <div className="ahs-body">
        <aside className="ahs-toc">
          <span>ON THIS PAGE</span>
          <nav aria-label="Accountable Hour Series case study sections">
            {contents.map(([id, label], i) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? "location" : undefined} className={activeSection === id ? "is-active" : ""}><small>{String(i + 1).padStart(2, "0")}</small>{label}</a>)}
          </nav>
          <CaseStudyScrollProgress contentSelector=".ahs-case-study" />
        </aside>

        <div className="ahs-story">
          <section id="challenge" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">01 / THE CHALLENGE</p>
            <h2>Making opportunities easier to discover and access.</h2>
            <p>The initiative needed a central online destination where students, graduates and young professionals could understand its offerings, discover programmes and events, and connect with the organisation.</p>
            <p>Without a unified website experience, information about opportunities, activities and ways to get in touch could be difficult to find.</p>
            <p>The challenge was to organise these different offerings into a clear and accessible experience.</p>
          </section>

          <section id="contribution" className="ahs-section ahs-role-section" data-scroll-reveal>
            <p className="ahs-eyebrow">02 / MY ROLE & CONTRIBUTION</p>
            <h2>Researching, structuring and designing key parts of the experience.</h2>
            <p>I worked as one of three UI/UX designers. The work was collaborative, with designers contributing to different pages and parts of the shared website experience.</p>
            <ul className="ahs-contribution-bullets">
              <li>Conducting exploratory UX research through a Google Forms questionnaire.</li>
              <li>Contributing to the website's information architecture.</li>
              <li>Mapping key user journeys across four areas.</li>
              <li>Designing the Events and Contact pages.</li>
            </ul>
          </section>

          <section id="research" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">03 / UX RESEARCH</p>
            <h2>Learning what people expect from professional development platforms.</h2>
            <p>I created and conducted an exploratory questionnaire with 16 respondents, including students, graduates and early-career professionals in accounting, finance and related fields. The questionnaire explored expectations around mentorship, professional development, networking and communication.</p>
            <p className="ahs-sample-note"><strong>16 respondents</strong><span>Small exploratory survey; these results describe this sample, not the entire target audience.</span></p>
            <div className="ahs-findings" aria-label="Exploratory survey results from 16 respondents">
              {findings.map((finding) => <div className="ahs-finding" key={finding.label}>
                <div className="ahs-finding-copy"><span>{finding.label}</span><b>{finding.value}% <small>({finding.count})</small></b></div>
                <div className="ahs-bar" aria-hidden="true"><span style={{ width: `${finding.value}%` }} /></div>
              </div>)}
            </div>
            <p>These responses offered an initial understanding of the audience's expectations. They informed the wider product-planning discussions, rather than serving as direct validation of the two pages I designed.</p>
          </section>

          <section id="structure" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">04 / STRUCTURING THE EXPERIENCE</p>
            <h2>Turning a broad offering into clear journeys.</h2>
            <h3 className="ahs-subheading">Information architecture</h3>
            <p>I contributed to organising the website's information architecture, covering areas such as Events, Services, Gallery, Community, Mentorship and Contact.</p>
            <InformationArchitectureFigure />
            <p className="ahs-section-bridge">The information architecture established how the website's content was organised, while the user flows mapped how visitors could navigate important tasks.</p>
            <h3 className="ahs-subheading ahs-subheading-spaced">User flow planning</h3>
            <p>I also mapped four key user journeys: Mentorship Booking, Event Registration &amp; Ticketing, Community / Discussion Board, and Contact &amp; Partnerships. Together, the architecture and flows provided a structural foundation for the team's design work.</p>
            <div className="ahs-flow-list">
              {journeys.map(([number, title, description, src]) => <FlowFigure key={number} number={number} title={title} description={description} src={src} width={src === "user-flow-mentorship.webp" ? 4026 : src === "user-flow-events.webp" ? 3679 : src === "user-flow-community.webp" ? 2188 : 1822} height={src === "user-flow-mentorship.webp" ? 904 : src === "user-flow-events.webp" ? 897 : src === "user-flow-community.webp" ? 907 : 614} />)}
            </div>
          </section>

          <section id="pages" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">05 / DESIGNING THE KEY PAGES</p>
            <h2>Two pages focused on discovery and connection.</h2>
            <h3 className="ahs-subheading">Events — Making opportunities easier to explore</h3>
            <p>The Events page brings upcoming and past events into one organised experience.</p>
            <p>I designed a layout featuring calendar navigation, event categories, a featured event and structured listings. Important details such as dates, locations, pricing and speakers are presented alongside clear registration calls to action.</p>
            <p>The intention was to help visitors discover relevant opportunities and understand the information needed to take the next step.</p>
            <Figure src="/accountable-hour/case-study/events-page.png" width={1920} height={2302} alt="Full-page Accountable Hour Series events page design showing event categories, calendar, featured event and event listings" caption="Events page · calendar navigation, featured event and structured listings" />
            <h3 className="ahs-subheading ahs-subheading-spaced">Contact — Making communication straightforward</h3>
            <p>The Contact page provides visitors, prospective partners and other stakeholders with clear ways to connect.</p>
            <p>I designed two primary routes: Send Message and Book a Call. The page also includes a structured enquiry form, direct contact information and an expandable Quick Answers section.</p>
            <p>This gives visitors different ways to make enquiries or find information before reaching out.</p>
            <Figure src="/accountable-hour/case-study/contact-page.png" width={1920} height={2261} alt="Full-page Accountable Hour Series contact page design showing message form, contact details and expandable quick answers" caption="Contact page · enquiry form, direct contact details and Quick Answers" />
          </section>

          <section id="decisions" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">06 / KEY DESIGN DECISIONS</p>
            <h2>Structure information around what visitors need</h2>
            <div className="ahs-table-wrap" data-scroll-reveal role="region" aria-label="Design challenges, decisions and rationales" tabIndex="0">
              <table className="ahs-decisions-table">
                <thead><tr><th>User need</th><th>Design decision</th></tr></thead>
                <tbody>{decisions.map(([need, decision]) => <tr key={need}><th scope="row">{need}</th><td>{decision}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <section id="outcome" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">07 / OUTCOME</p>
            <h2>A more structured digital experience for discovery and connection.</h2>
            <p>My contribution brought together exploratory research, information architecture, user-flow planning and interface design for the wider website.</p>
            <p>The Events and Contact pages translated two important parts of the initiative's offering into clear website experiences: discovering opportunities and connecting with the organisation.</p>
            <p>The intended impact was to make these activities easier to navigate. No verified post-launch metrics or usability testing results were available to quantify that impact.</p>
          </section>

          <section id="reflection" className="ahs-section ahs-reflection" data-scroll-reveal>
            <p className="ahs-eyebrow">08 / REFLECTION</p>
            <h2>Designing individual pages within a shared experience.</h2>
            <p>This project reinforced the importance of looking beyond individual screens. Research and user-flow planning helped me understand how different parts of a website connect, while the collaborative process highlighted the need for consistency across independently designed pages.</p>
            <p>It also reminded me that a successful interface is not simply about presenting information. It is about helping people understand what is available and what they can do next.</p>
            <BackToSelectedWork />
          </section>
        </div>
      </div>
    </article>
  </main>;
}
