export const projects = [
  {
    id: "trudit",
    slug: "trudit",
    title: "Trudit",
    subtitle: "A recruitment and professional networking platform connecting companies and candidates through trust-first verification.",
    category: "Product Design & Co-founding",
    timeline: "2026 — Present",
    role: "Co-founder & Lead Product Designer",
    problemSentence: "Online hiring is broken by unverified credentials, candidate impersonation, and fraudulent company listings that waste hundreds of recruiter hours.",
    outcomeSentence: "Designed a 3-tier trust verification architecture, progressive candidate onboarding, and role-based permissions matrix for Admin, Manager, and Recruiter tiers.",
    image: null,
    imagePlaceholderNote: "[Slot: Add Trudit dashboard & verification workflow screenshot here]",
    caseStudyUrl: "/work/trudit",
    liveUrl: null,
    figmaUrl: null,
    metrics: [
      { label: "Account models", value: "2 (Individual & Business)" },
      { label: "Verification tiers", value: "3 progressive stages" },
      { label: "Role permissions", value: "Admin, Manager, Recruiter" }
    ],
    overview: "Trudit is a trust-first recruitment platform built to solve the epidemic of unverified resumes and ghost listings in emerging markets. As co-founder and lead designer, I led product design from problem definition through information architecture, verification state machines, and high-fidelity interface design.",
    problemDetails: "Hiring teams spend up to 40% of their screening time vetting fabricated work history, while qualified applicants struggle to distinguish themselves from bot spam. Existing professional networks treat badges as monetization features rather than cryptographic or proof-backed credentials.",
    researchInsights: [
      "Hiring managers care most about verifying tenure and direct manager endorsements before scheduling an interview.",
      "Job seekers are reluctant to complete intensive identity verification before seeing relevant job matches.",
      "Small companies need lightweight team collaboration permissions without enterprise complexity."
    ],
    designDecisions: [
      {
        title: "Progressive verification gates",
        description: "Instead of blocking users with KYC upfront, we introduced a 3-tier model: email verification for browsing, identity verification for applying, and business registry verification for posting jobs."
      },
      {
        title: "Role-based hiring workspace",
        description: "Built distinct views for Admins (billing, user seats), Hiring Managers (pipeline reviews), and Recruiters (applicant screening) to prevent unauthorized access."
      },
      {
        title: "Proof-backed referral badges",
        description: "Designed verified peer and manager endorsement badges tied to authenticated work email domains."
      }
    ]
  },
  {
    id: "lasu-campus-navigator",
    slug: "lasu-campus-navigator",
    title: "LASU Campus Navigator",
    subtitle: "A web-based spatial navigation and wayfinding system for Lagos State University students, faculty, and visitors.",
    category: "Product Design & Front-End Development",
    timeline: "2024 — 2026",
    role: "Product Designer & Front-End Developer (B.Sc. Final-Year Project)",
    problemSentence: "Freshmen and external examination candidates frequently suffer spatial disorientation across 70+ dispersed facilities due to absent physical signage and non-indexed campus venues.",
    outcomeSentence: "Built and deployed a responsive campus navigation utility indexing 70+ verified facilities with voice-guided walking cues and interactive route search.",
    image: null,
    imagePlaceholderNote: "[Slot: Add LASU Campus Navigator interactive map & directions screenshot here]",
    caseStudyUrl: "/work/lasu-campus-navigator",
    liveUrl: "https://lasucampusnavigator.com",
    githubUrl: "https://github.com/khaleedmogaji/lasu-campus-navigator",
    metrics: [
      { label: "Verified landmarks", value: "70+ indexed facilities" },
      { label: "Wayfinding features", value: "Voice guidance & assistant" },
      { label: "Implementation", value: "Concept to live deployment" }
    ],
    overview: "Conceived, designed, and deployed a responsive campus navigation system for Lagos State University (LASU) as my computer science final-year project. Designed the complete user journey from interactive venue search to step-by-step turn guidance on mobile devices.",
    problemDetails: "The main university campus encompasses dozens of lecture theaters, faculty offices, and examination centers spread over extensive acreage. During registration and matriculation periods, thousands of new students struggle to find exam venues on time, resulting in missed tests and administrative bottlenecks.",
    researchInsights: [
      "Over 85% of campus wayfinding queries happen on low-to-mid tier smartphones under bright sunlight.",
      "Students prefer searching by course code or faculty shorthand (e.g. 'FSS Hall') rather than official building names.",
      "Unstable mobile network connectivity on campus requires lightweight data payloads and offline landmark caching."
    ],
    designDecisions: [
      {
        title: "High-contrast mobile map canvas",
        description: "Designed vector landmark markers with clear iconography and strong outdoor contrast for students walking between lectures."
      },
      {
        title: "Conversational landmark assistant",
        description: "Created a quick-prompt search interface allowing students to type questions like 'Where is MBA hall?' and get immediate walking cues."
      },
      {
        title: "Audio-assisted walking guidance",
        description: "Implemented voice-guided direction prompts so students do not need to keep their eyes glued to the screen while navigating crowded paths."
      }
    ]
  },
  {
    id: "accountable-hour",
    slug: "accountable-hour",
    title: "The Accountable Hour Series",
    subtitle: "A collaborative career acceleration and mentorship platform for finance, accounting, and business students.",
    category: "Collaborative Product Design / UI/UX Design",
    timeline: "2025 — 2026",
    role: "Collaborative Product Designer (Survey Review & UX Strategy)",
    problemSentence: "Early-career accounting and business graduates struggle to transition into competitive corporate roles due to limited access to senior mentors and practical industry expectations.",
    outcomeSentence: "Reviewed and restructured the platform feedback survey to capture user session availability, communication channel preferences, and homepage feature hierarchy.",
    image: "/accountable-hour/selected-work-upload.png",
    imagePlaceholderNote: "Live screenshot from collaborative Figma desktop homepage design",
    caseStudyUrl: "/work/accountable-hour",
    liveUrl: null,
    figmaUrl: "https://www.figma.com/design/KK3AClP7XexRXffBF5ZEEl/Accountable-Hour-Series?m=auto&t=iqC2DiPbC68IpDgF-6",
    metrics: [
      { label: "Target sectors", value: "Accounting, Finance, Economics" },
      { label: "Core pillars", value: "Mentorship, Masterclasses, Community" },
      { label: "Contribution", value: "Collaborative UX & survey optimization" }
    ],
    overview: "The Accountable Hour Series is a collaborative initiative created to empower young professionals and students in business, accounting, and finance. Working collaboratively with the design team, I contributed to survey review, question wording optimization, communication channel analysis, and information architecture decisions.",
    problemDetails: "Academic curricula teach theoretical accounting standards and economic formulas, but rarely prepare students for modern corporate hiring expectations, technical interview rounds, or industry networking.",
    researchInsights: [
      "Survey feedback revealed students strongly prioritize quick access to upcoming live masterclasses and mentor discovery on the homepage.",
      "Most attendees prefer WhatsApp and LinkedIn notifications over standard email newsletters for time-sensitive event announcements.",
      "Session timing is polarized between weekday evening webinars (7 PM – 9 PM) and weekend morning workshops, with heavy demand for session recordings."
    ],
    designDecisions: [
      {
        title: "Homepage hierarchy grounded in survey data",
        description: "Positioned 'Upcoming Events' and 'Featured Mentors' directly below the value proposition based on participant feedback."
      },
      {
        title: "Structured survey question design",
        description: "Rephrased vague open-ended prompts into specific multiple-choice questions to capture actionable attendee preferences."
      },
      {
        title: "Dual light and dark event card patterns",
        description: "Designed distinct visual treatments for daytime masterclasses and evening speaker panels."
      }
    ]
  }
];
