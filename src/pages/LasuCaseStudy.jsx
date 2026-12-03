import React from "react";
import CaseStudyLayout from "../components/work/CaseStudyLayout";

export default function LasuCaseStudy() {
  return (
    <CaseStudyLayout
      title="LASU Campus Navigator"
      subtitle="Conceiving, designing, and building a web-based spatial navigation utility indexing 70+ landmarks across Lagos State University."
      category="Spatial UX & Full-Cycle Build"
      role="Product Designer & Front-End Developer (B.Sc. Final-Year Project)"
      timeline="2024 — 2026"
      tools={["Figma", "FigJam", "Canva", "Google Gemini", "ChatGPT", "VS Code"]}
      liveUrl="https://lasucampusnavigator.com"
      figmaUrl={null}
      problem={
        <>
          <p>
            Lagos State University (LASU) covers a vast physical expanse with dozens of academic faculties, lecture theaters, laboratories, and administrative buildings.
          </p>
          <p>
            During matriculation and examination periods, thousands of freshmen and external candidates experience severe spatial disorientation due to the absence of clear physical signage and non-standard facility naming. This led to missed exams, lecture delays, and overwhelming crowds at administrative information desks.
          </p>
        </>
      }
      research={{
        summary:
          "Conducted field studies across the main campus and surveyed 65 undergraduate students across 5 faculties to map common transit bottlenecks and smartphone usage patterns.",
        insights: [
          "85% of wayfinding searches occur on budget Android devices outdoors in intense midday sunlight, demanding high visual contrast.",
          "Students rely heavily on unofficial landmark nicknames (e.g. 'FSS Hall' rather than 'Faculty of Social Sciences Lecture Theatre 2').",
          "Intermittent campus Wi-Fi necessitates lightweight initial page loads and client-side landmark indexing for offline resilience."
        ]
      }}
      processSteps={[
        {
          phase: "Taxonomy & Data Modeling",
          title: "Auditing and categorizing 70+ campus anchors",
          description: "Physically walked the campus to catalog coordinates, faculty affiliations, building codes, and entrance access points. Structured a relational dataset linking departments to their primary lecture halls.",
          slotTitle: "Campus Facility Audit Spreadsheet",
          slotNote: "[Slot: Add screenshot of the landmark taxonomy and classification schema]"
        },
        {
          phase: "Interface Wireframing",
          title: "Mobile-first map layout and bottom sheet architecture",
          description: "Designed a thumb-friendly interface featuring an interactive vector map canvas and an expandable bottom drawer displaying facility photos, operating hours, and turn-by-turn walking cues.",
          slotTitle: "Mobile Wireframe & Navigation Flow",
          slotNote: "[Slot: Add wireframe progression of map search to facility detail sheet]"
        },
        {
          phase: "Voice Guidance & Smart Search",
          title: "Rule-based natural language search assistant",
          description: "Designed a search query interpreter that maps colloquial terms ('Where do Law students write GST?') directly to building coordinates, paired with voice-synthesized walking prompts for hands-free transit.",
          slotTitle: "Search Query State Diagrams",
          slotNote: "[Slot: Add UI diagram of the smart search autocomplete and voice navigation state]"
        }
      ]}
      finalScreens={[
        {
          title: "Interactive Campus Canvas & Bottom Sheet",
          description: "High-contrast map visualization displaying categorized facility pins with quick filters for Lecture Halls, Libraries, and Administrative Centers.",
          image: null,
          slotNote: "[Slot: Add high-fidelity screenshot of the live interactive campus map view]"
        },
        {
          title: "Turn-by-Turn Walking Directions & Voice Prompts",
          description: "Step-by-step route guidance showing walking duration, distance, and visual landmark checkpoints.",
          image: null,
          slotNote: "[Slot: Add screenshot of the live navigation route view]"
        }
      ]}
      outcome="Conceived and deployed a live web application indexing over 70 university landmarks. Successfully defended as my B.Sc. Computer Science final-year project, receiving commendation for bridging UX research with production front-end engineering."
      learnings={[
        "Designing for outdoor mobile use requires testing interface contrast under real sunlight conditions, not just on studio monitors.",
        "User mental models frequently diverge from official taxonomy; incorporating colloquial search aliases is essential for usability.",
        "Building software as both designer and developer reinforces the importance of modular component design and realistic edge-case testing."
      ]}
      nextProject={{
        title: "The Accountable Hour Series",
        url: "/work/accountable-hour"
      }}
    />
  );
}
