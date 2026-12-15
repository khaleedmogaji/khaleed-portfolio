import React, { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import CaseStudyScrollProgress from "../components/work/CaseStudyScrollProgress";
import BackToSelectedWork from "../components/work/BackToSelectedWork";
import useAutoScrollCaseStudyToc from "../components/work/useAutoScrollCaseStudyToc";
import "./AccountableCaseStudy.css";

const contents = [
  ["overview", "Project overview"],
  ["challenge", "The challenge"],
  ["contribution", "My contribution"],
  ["research", "UX research"],
  ["journeys", "Information architecture & user flows"],
  ["direction", "Research to design"],
  ["events", "Events page"],
  ["contact", "Contact page"],
  ["decisions", "Design decisions"],
  ["outcome", "Outcome"],
  ["reflection", "Reflection"],
];

const findings = [
  { label: "Had never used a professional mentorship or networking platform", count: "13 of 16", value: 81.3 },
  { label: "Preferred finding mentors by expertise", count: "12 of 16", value: 75 },
  { label: "Preferred booking a session through calendar selection", count: "11 of 16", value: 68.8 },
  { label: "Wanted a simple discussion forum for questions and answers", count: "16 of 16", value: 100 },
  { label: "Wanted email notifications about new mentors or events", count: "15 of 16", value: 93.8 },
];

const journeys = [
  ["01", "Mentorship Booking", "The journey for visitors seeking professional guidance and mentorship.", "user-flow-mentorship.webp"],
  ["02", "Event Registration & Ticketing", "The journey from discovering an event to completing registration and accessing ticketing.", "user-flow-events.webp"],
  ["03", "Community / Discussion Board", "The journey for visitors accessing the community and participating in discussions.", "user-flow-community.webp"],
  ["04", "Contact & Partnerships", "The journey for visitors, prospective partners and other stakeholders looking to connect with the organisation.", "user-flow-contact.webp"],
];

const decisions = [
  ["Discovering relevant events", "Organised event information with calendar navigation, event categories and listings.", "Give visitors a few clear ways to browse opportunities."],
  ["Scanning event information", "Used a featured event area and structured event listings.", "Make key details easier to find and compare."],
  ["Starting a conversation", "Designed a structured enquiry form alongside a separate Book a Call option.", "Offer distinct, easy-to-understand ways to connect."],
  ["Getting answers before enquiring", "Included an expandable Quick Answers section.", "Let visitors find common information without starting an enquiry."],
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
          <p className="ahs-lede">The Accountable Hour Series supports students and young professionals in accounting, finance, business and economics with practical learning, mentorship, industry insight and opportunities to connect.</p>
          <p className="ahs-lede">The website was planned as a central place to understand the initiative, discover programmes and events, explore opportunities and contact the team.</p>
        </div>
        <div className="ahs-meta-grid" aria-label="Project information" data-scroll-reveal>
          <div><span>PROJECT</span><b>Accountable Hour Series Website</b></div>
          <div><span>ORGANISATION</span><b>Kenpact</b></div>
          <div><span>ROLE</span><b>UI/UX Designer</b></div>
          <div><span>TEAM</span><b>Three UI/UX Designers</b></div>
          <div><span>MY CONTRIBUTION</span><b>UX research, information architecture, user flows, and UI design for the Events and Contact pages.</b></div>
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
            <h2>A central place to find the next opportunity.</h2>
            <p>Before the website, there was no single online destination for people to understand the Accountable Hour Series, discover its programmes and events, find registration information, explore its impact or make an enquiry.</p>
            <p>The project context included limited visibility into the organisation, difficulty finding event opportunities, no central place to communicate programmes and achievements, and unclear ways to contact the team or explore a partnership.</p>
          </section>

          <section id="contribution" className="ahs-section ahs-role-section" data-scroll-reveal>
            <p className="ahs-eyebrow">02 / MY ROLE & CONTRIBUTION</p>
            <h2>Research, planning and two key pages</h2>
            <p>I worked as one of three UI/UX designers. The work was collaborative, with designers contributing to different pages and parts of the shared website experience.</p>
            <div className="ahs-contribution-list">
              <div><span>01</span><b>UX research</b><p>Designed and conducted an exploratory questionnaire using Google Forms.</p></div>
              <div><span>02</span><b>UX planning</b><p>Organised the information architecture and mapped user flows for key user journeys across the application.</p></div>
              <div><span>03</span><b>UI design</b><p>Designed the Events and Contact pages shown in this study.</p></div>
            </div>
          </section>

          <section id="research" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">03 / UX RESEARCH</p>
            <h2>Learning what early-career professionals need</h2>
            <p>I used a Google Forms questionnaire to understand the needs, expectations and preferences of students, graduates and early-career professionals in accounting, finance and related fields. It explored professional development, mentorship, prior platform use, mentor discovery, ways to connect, session booking, desired features and communication preferences.</p>
            <p className="ahs-sample-note"><strong>16 respondents</strong><span>Small exploratory survey; these results describe this sample, not the entire target audience.</span></p>
            <div className="ahs-findings" aria-label="Exploratory survey results from 16 respondents">
              {findings.map((finding) => <div className="ahs-finding" key={finding.label}>
                <div className="ahs-finding-copy"><span>{finding.label}</span><b>{finding.value}% <small>({finding.count})</small></b></div>
                <div className="ahs-bar" aria-hidden="true"><span style={{ width: `${finding.value}%` }} /></div>
              </div>)}
            </div>
            <p>The responses helped me understand expectations around professional development, mentor discoverability, communication and access to opportunities. The questionnaire also explored needs such as mentorship and networking that are broader than the specific pages I designed; the results do not imply that every requested feature was implemented.</p>
          </section>

          <section id="journeys" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">04 / INFORMATION ARCHITECTURE & USER FLOW PLANNING</p>
            <h2>Information Architecture & User Flow Planning</h2>
            <h3 className="ahs-subheading">Information architecture</h3>
            <p>I contributed to organising the website’s pages, sections and content hierarchy. This helped establish how the different areas of the platform would relate to one another and gave the team a clearer structural foundation for the design. The architecture covered the organisation’s key offerings, including events, mentorship, services, community and contact information.</p>
            <InformationArchitectureFigure />
            <p className="ahs-section-bridge">While the information architecture established how the website’s content and pages were organised, the user flows focused on how visitors would navigate those structures to complete specific tasks. Together, they helped guide the design of the website’s key pages and interactions.</p>
            <h3 className="ahs-subheading ahs-subheading-spaced">User flow planning</h3>
            <p>With the overall website structure established, I mapped four key user journeys to define how visitors would move through important tasks. These flows helped clarify the steps involved in accessing mentorship, discovering and registering for events, participating in community discussions, and contacting the organisation. They also provided a reference for translating the planned experience into the website’s interface.</p>
            <div className="ahs-flow-list">
              {journeys.map(([number, title, description, src]) => <FlowFigure key={number} number={number} title={title} description={description} src={src} width={src === "user-flow-mentorship.webp" ? 4026 : src === "user-flow-events.webp" ? 3679 : src === "user-flow-community.webp" ? 2188 : 1822} height={src === "user-flow-mentorship.webp" ? 904 : src === "user-flow-events.webp" ? 897 : src === "user-flow-community.webp" ? 907 : 614} />)}
            </div>
          </section>

          <section id="direction" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">05 / FROM RESEARCH TO DESIGN</p>
            <h2>Design the pages as part of a wider experience.</h2>
            <p>The questionnaire and journey planning gave me context for the pages I designed. Rather than treating them as isolated screens, I considered what visitors might need to discover, understand and do across the website.</p>
            <p>The Events page focuses on browsing opportunities and understanding the details needed to proceed. The Contact page gives visitors, potential partners and other stakeholders clear ways to reach the organisation.</p>
          </section>

          <section id="events" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">06 / DESIGNING THE EVENTS PAGE</p>
            <h2>Make opportunities easier to browse.</h2>
            <p>The page brings upcoming and past events, a calendar, a featured event and individual listings into one view. Date, location, pricing and speaker details sit alongside Reserve Your Seat calls to action, giving visitors a clear path from discovery to the next step.</p>
            <Figure src="/accountable-hour/case-study/events-page.png" width={1920} height={2302} alt="Full-page Accountable Hour Series events page design showing event categories, calendar, featured event and event listings" caption="Events page · calendar navigation, featured event and structured listings" />
          </section>

          <section id="ahs-contact" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">07 / DESIGNING THE CONTACT PAGE</p>
            <h2>Offer clear ways to get in touch</h2>
            <p>The Contact page gives visitors two primary routes: Send Message and Book a Call. The form groups the fields needed to make an enquiry, while email, telephone, address and social links provide direct contact context. An expandable Quick Answers section surfaces common information alongside those paths.</p>
            <Figure src="/accountable-hour/case-study/contact-page.png" width={1920} height={2261} alt="Full-page Accountable Hour Series contact page design showing message form, contact details and expandable quick answers" caption="Contact page · enquiry form, direct contact details and Quick Answers" />
          </section>

          <section id="decisions" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">08 / DESIGN DECISIONS</p>
            <h2>Structure information around what visitors need</h2>
            <div className="ahs-table-wrap" data-scroll-reveal role="region" aria-label="Design challenges, decisions and rationales" tabIndex="0">
              <table className="ahs-decisions-table">
                <thead><tr><th>Challenge</th><th>Design decision</th><th>Rationale</th></tr></thead>
                <tbody>{decisions.map(([challenge, decision, rationale]) => <tr key={challenge}><th scope="row">{challenge}</th><td>{decision}</td><td>{rationale}</td></tr>)}</tbody>
              </table>
            </div>
          </section>

          <section id="outcome" className="ahs-section" data-scroll-reveal>
            <p className="ahs-eyebrow">09 / OUTCOME</p>
            <h2>Research and design in service of a clearer experience.</h2>
            <p>The project brought research, user-flow planning and interface design together to support a more organised digital experience for the Accountable Hour Series. My contribution focused on helping visitors discover events, understand event information and find straightforward ways to contact the organisation.</p>
            <p>This describes the intended contribution of the design. No verified post-launch metrics or testing results were provided.</p>
          </section>

          <section id="reflection" className="ahs-section ahs-reflection" data-scroll-reveal>
            <p className="ahs-eyebrow">10 / REFLECTION</p>
            <h2>Let the journeys inform the interface</h2>
            <p>This project reinforced the value of understanding people’s needs before shaping individual screens. The survey gave me a clearer view of expectations around mentorship, discovery and communication, while the user flows helped connect those expectations to broader journeys.</p>
            <p>I also saw how much information hierarchy matters on practical pages such as Events and Contact. Working with two other designers made consistency a shared responsibility: individual page decisions needed to fit the same website and organisation.</p>
            <BackToSelectedWork />
          </section>
        </div>
      </div>
    </article>
  </main>;
}
