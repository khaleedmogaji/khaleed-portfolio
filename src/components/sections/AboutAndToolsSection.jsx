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

export function AboutBiographySection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="about-tools-section about-page-section" aria-labelledby="about-title">
      <div className="about-page-inner">
        <div className="about-copy-column">
          <p className="about-section-label" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>01 — ABOUT ME</p>
          <h1 id="about-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>A journey shaped by problem-solving</h1>
          <div className="about-biography">
            <p data-scroll-reveal style={{ "--reveal-delay": "120ms" }}>
              Hi, I'm Khaleed, a Product Designer and Computer Science graduate who enjoys understanding people, solving problems and making everyday experiences better.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "190ms" }}>
              My interest in problem-solving started long before university. Growing up, people in my neighbourhood would often come to me for help with their devices, whether they needed help navigating something or figuring out how to fix an issue. I enjoyed helping them find solutions, and those experiences shaped how I approach problems and understand the people behind them.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "260ms" }}>
              Over time, I found a way to turn that interest into something I could pursue through design and technology. One example is LASU Campus Navigator, a web application I independently designed and developed to help students, staff and visitors navigate Lagos State University more easily.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "330ms" }}>
              I enjoy looking beyond what people do to understand why they do it, the challenges they face and what would genuinely make a difference in their lives. I bring that understanding together with business goals and technology to create thoughtful digital products that solve meaningful problems.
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
        <p className="about-section-label" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>03 — TOOLS</p>
        <h2 id="tools-title" className="about-page-section-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Tools I work with</h2>

        <div className="about-tools-column">
          <div className="about-tools-use">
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
