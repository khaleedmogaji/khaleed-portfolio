import React, { useRef } from "react";
import {
  FigmaIcon,
  FigJamIcon,
  ClaudeIcon,
  ChatGPTIcon,
  CodexIcon,
  GeminiIcon,
  VSCodeIcon,
} from "../ui/ToolIcons";
import "./AboutAndToolsSection.css";
import { useScrollReveal } from "../../hooks/useScrollReveal";

const tools = [
  { name: "Figma", icon: FigmaIcon },
  { name: "FigJam", icon: FigJamIcon },
  { name: "Claude", icon: ClaudeIcon },
  { name: "ChatGPT", icon: ChatGPTIcon, darkContrast: true },
  { name: "Gemini", icon: GeminiIcon },
  { name: "Codex", icon: CodexIcon, color: true },
  { name: "VS Code", icon: VSCodeIcon },
  { name: "Notion", src: "/notion-logo.svg", darkContrast: true },
];

const capabilities = [
  ["Human-centred design", "Understanding user needs, behaviours and pain points to inform thoughtful design decisions."],
  ["Business & product thinking", "Understanding business goals, product objectives and constraints when making design decisions."],
  ["Product structure", "Information architecture, user flows and organising complex product experiences."],
  ["UI design", "Wireframing and designing high-fidelity interfaces for web and mobile products."],
  ["Prototyping & interaction", "Creating interactive prototypes to communicate user journeys and interface behaviour."],
  ["Design systems & components", "Creating and organising reusable Figma components and maintaining consistent interface patterns."],
  ["AI-assisted design", "Using AI tools to explore ideas, refine UX copy, explore design directions and accelerate prototyping."],
];

export function AboutBiographySection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="about-tools-section about-page-section" aria-labelledby="about-title">
      <div className="about-page-inner">
        <div className="about-copy-column">
          <p className="about-section-label" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>01 — ABOUT ME</p>
          <h1 id="about-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Design meets technology</h1>
          <div className="about-biography">
            <p data-scroll-reveal style={{ "--reveal-delay": "120ms" }}>
              I'm a Product Designer with a Computer Science degree from Lagos State University (LASU). Studying Computer Science has shaped how I approach design, helping me look beyond visual interfaces to understand how products work, how people interact with them, and how design decisions shape real-world experiences.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "190ms" }}>
              I enjoy working at the intersection of design and technology, exploring ideas and translating them into thoughtful, intuitive digital experiences.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "260ms" }}>
              I also incorporate AI tools into my workflow to explore ideas, test different directions, refine UX copy, and accelerate prototyping. I see these tools as complements to the design process, creating more room for exploration, iteration, and better-informed decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ToolsCapabilitiesSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="tools" ref={sectionRef} className="about-tools-section about-page-tools-section" aria-labelledby="tools-title">
      <div className="about-page-inner about-page-tools-inner">
        <p className="about-section-label" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>03 — DESIGN PRACTICE</p>
        <h2 id="tools-title" className="about-page-section-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Tools &amp; capabilities</h2>

        <div className="about-tools-column">
          <div className="about-capabilities-block" aria-labelledby="capabilities-title">
            <h3 id="capabilities-title" className="about-capabilities-heading">What I Do</h3>
            <ul className="about-capabilities-list">
              {capabilities.map(([name, description], index) => (
                <li className="about-capability" key={name} data-scroll-reveal style={{ "--reveal-delay": `${120 + index * 45}ms` }}>
                  <span className="about-capability-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  <div className="about-capability-copy">
                    <h4>{name}</h4>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-tools-use" aria-labelledby="tools-use-title">
            <h3 id="tools-use-title" className="about-tools-use-heading">Tools I use</h3>
            <ul className="about-tools-grid">
              {tools.map(({ name, icon: Icon, src, darkContrast }, index) => (
                <li className="about-tool" key={name} data-scroll-reveal style={{ "--reveal-delay": `${480 + index * 35}ms` }}>
                  <span className={`about-tool-icon${darkContrast ? " is-dark-contrast" : ""}`}>
                    {src ? <img className="about-tool-logo" src={src} alt="" loading="lazy" /> : <Icon className="about-tool-logo" />}
                  </span>
                  <span className="about-tool-name">{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function AboutAndToolsSection() {
  return <><AboutBiographySection /><ToolsCapabilitiesSection /></>;
}
