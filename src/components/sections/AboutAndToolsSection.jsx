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
  { name: "Google Gemini", icon: GeminiIcon },
  { name: "Visual Studio Code", icon: VSCodeIcon },
  { name: "Codex", icon: CodexIcon, color: true },
];

export default function AboutAndToolsSection() {
  const sectionRef = useRef(null);
  useScrollReveal(sectionRef);

  return (
    <section id="about" ref={sectionRef} className="about-tools-section" aria-labelledby="about-title">
      <div className="about-tools-inner">
        <div className="about-copy-column">
          <p className="about-section-label" data-scroll-reveal style={{ "--reveal-delay": "0ms" }}>ABOUT ME</p>
          <h2 id="about-title" data-scroll-reveal style={{ "--reveal-delay": "70ms" }}>Design meets technology.</h2>
          <div className="about-biography">
            <p data-scroll-reveal style={{ "--reveal-delay": "120ms" }}>
              I’m a Product Designer with a Computer Science degree from Lagos State University (LASU). My technical background shapes how I approach design, helping me think beyond visual interfaces to consider how products function, how users interact with them, and how design decisions translate into real-world experiences.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "190ms" }}>
              I enjoy working at the intersection of design and technology, bringing structure to complex problems and turning ideas into thoughtful, intuitive digital experiences.
            </p>
            <p data-scroll-reveal style={{ "--reveal-delay": "260ms" }}>
              I also incorporate AI tools into my workflow to explore ideas, test different directions, refine UX copy and accelerate prototyping. For me, these tools complement the design process, making room for more exploration and better-informed decisions.
            </p>
          </div>
        </div>

        <aside className="about-tools-column" aria-labelledby="tools-title">
          <h3 id="tools-title" data-scroll-reveal style={{ "--reveal-delay": "320ms" }}>Tools I use daily</h3>
          <p className="about-tools-intro" data-scroll-reveal style={{ "--reveal-delay": "380ms" }}>
            A combination of design software, AI assistants and development tools.
          </p>
          <ul className="about-tools-grid">
            {tools.map(({ name, icon: Icon, darkContrast }, index) => (
              <li className="about-tool" key={name} data-scroll-reveal style={{ "--reveal-delay": `${430 + index * 50}ms` }}>
                <span className={`about-tool-icon${darkContrast ? " is-dark-contrast" : ""}`}>
                  <Icon className="about-tool-logo" />
                </span>
                <span className="about-tool-name">{name}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
