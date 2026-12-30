export type QuestionCategory = "Identity" | "Services" | "Work" | "Evidence" | "Principles" | "Logs";

export type QuestionState = "current" | "answered" | "related" | "loading" | "disabled";

export type DiscoveryType = "Ask" | "Case" | "Design Log" | "Evidence" | "Explore";

export type ArtifactType =
  | "artifact"
  | "metric"
  | "screenshot"
  | "process note"
  | "prototype"
  | "Figma UI / Timeline behavior"
  | "State map"
  | "Timeline diagram"
  | "Prototype screen"
  | "Design log"
  | "Figma frame"
  | "Decision log"
  | "Rule model"
  | "UX flow"
  | "System map";

export type ArtifactVisual = {
  src: string;
  alt: string;
  stage?: string;
  note?: string;
};

export type SourceReference = {
  label: string;
  detail: string;
  type: ArtifactType;
  href?: string;
  previewImage?: string;
  previewImages?: ArtifactVisual[];
  /** Render this artifact at full gallery width instead of the default half-width card. */
  featured?: boolean;
  /** "contain" preserves the full, uncropped screenshot (for dense/tall UI); default remains "cover". */
  fit?: "cover" | "contain";
};

export type EvidenceItem = {
  title: string;
  detail: string;
  references: SourceReference[];
};

export type PerspectiveLens = {
  audience: "Recruiter" | "Design Director" | "Engineering Manager" | "Potential Client" | "Future Self";
  takeaway: string;
};

export type CaseStudy = {
  title: string;
  summary: string;
  outcome: string;
};

export type DesignLog = {
  title: string;
  version: string;
  date: string;
  status: "Draft" | "Active" | "Resolved";
  decisionSummary: string;
  whyItMatters: string;
  relatedProject: string;
  lens: PerspectiveLens[];
};

export type CareerTimelineEntry = {
  id: string;
  year: string;
  chapterLabel: string;
  headline?: string;
  emphasis?: boolean;
  entries: {
    company: string;
    context?: string;
    narrative: string;
  }[];
  tags?: string[];
  tagGroups?: string[][];
  links?: { label: string; targetQuestion: string }[];
  /** For creativeTrack entries only: id of the primaryTrack entry this should render alongside. */
  alignAfter?: string;
};

export type ServicePhase = {
  step: string;
  title: string;
  description: string;
  deliverables: string[];
  proof: { label: string; targetQuestion: string }[];
  /** Visual shown beside the phase. "specimen" renders a typographic identity specimen instead of a file. */
  media: {
    kind: "video" | "image" | "specimen" | "leeHeemoonSystem";
    src?: string;
    poster?: string;
    alt: string;
    caption: string;
  };
};

export type AnswerBlock =
  | {
      id: string;
      type: "designSystem";
      label: string;
      title: string;
      body: string;
      /** Which bespoke specimen to render. */
      system: "lee-heemoon";
    }
  | {
      id: string;
      type: "processStrip";
      label: string;
      title: string;
      steps: { title: string; detail: string }[];
    }
  | {
      id: string;
      type: "serviceStack";
      label: string;
      title: string;
      phases: ServicePhase[];
    }
  | {
      id: string;
      type: "summary";
      label: string;
      title: string;
      body: string;
      signals?: string[];
      /** "inverted" renders the block as a full-bleed black band. */
      tone?: "inverted";
    }
  | {
      id: string;
      type: "perspectiveLens";
      label: string;
      title: string;
      lenses: PerspectiveLens[];
    }
  | {
      id: string;
      type: "designReasoning";
      label: string;
      title: string;
      steps: string[];
    }
  | {
      id: string;
      type: "careerEvolution";
      label: string;
      title: string;
      introLines: string[];
      primaryTrack: CareerTimelineEntry[];
      creativeTrack: CareerTimelineEntry[];
      mergeHeadline: string;
      mergeFallback: string;
      aiHeadline: string;
      aiLinkLabel: string;
      aiLinkTargetQuestion?: string;
      endingHeadline: string;
    }
  | {
      id: string;
      type: "evidence";
      label: string;
      title: string;
      items: EvidenceItem[];
    }
  | {
      id: string;
      type: "relatedWork";
      label: string;
      title: string;
      cases: CaseStudy[];
    }
  | {
      id: string;
      type: "workShowcase";
      label: string;
      title: string;
    }
  | {
      id: string;
      type: "decisionLog";
      label: string;
      log: DesignLog;
    }
  | {
      id: string;
      type: "nextQuestions";
      label: string;
      title: string;
      questions: string[];
    };

export type DiscoveryCardData = {
  id: string;
  type: DiscoveryType;
  title: string;
  reason: string;
  targetQuestion: string;
};

export type HeroMedia = {
  kind: "image" | "video" | "motion";
  label: string;
  tag: string;
  meta: string;
  src?: string;
  poster?: string;
  alt?: string;
};

export type QuestionNode = {
  id: string;
  question: string;
  intent: string;
  category: QuestionCategory;
  answerTitle: string;
  heroMedia?: HeroMedia;
  answerBlocks: AnswerBlock[];
  relatedCards: DiscoveryCardData[];
  evidenceReferences: SourceReference[];
  followUpQuestions: string[];
};

export const questionCategories: QuestionCategory[] = ["Identity", "Services", "Work", "Evidence", "Principles", "Logs"];

export const starterQuestions: (Pick<QuestionNode, "id" | "question" | "intent" | "category"> & {
  /** Short, one-line version of the description shown on the Work starter-path card. Falls back to `intent`. */
  cardDescription?: string;
  /** Tags shown on Work starter-path cards only. Card shows the first 2 plus a "+N" overflow badge. */
  tags?: string[];
  /** Short project name for the editorial work index on the home screen. */
  title?: string;
  /** Year or project type shown in the work index. */
  year?: string;
  /** Thumbnail image for the work index. Falls back to a typographic tile with `thumbnailLabel`. */
  thumbnail?: string;
  thumbnailLabel?: string;
})[] = [
  {
    id: "saas-admin-redesign",
    question: "Show me the SaaS Admin Redesign case.",
    intent: "A structural case study about turning a growing workplace-management admin surface into one coherent configuration system.",
    cardDescription: "Turning workplace configuration into one coherent system.",
    tags: ["B2B SaaS", "Enterprise UX", "Information Architecture"],
    category: "Work",
    title: "SaaS Admin Redesign",
    year: "2023–26",
    thumbnail: "/case-studies/saas-admin-redesign/hero-poster.jpg",
  },
  {
    id: "meeting-room-redesign",
    question: "Show me the Connected Experience Design case.",
    intent: "Open a case study about a tablet-based room display, real-time availability, and admin-defined room rules.",
    cardDescription: "Real-time room availability on a tablet display.",
    tags: ["Workplace UX", "Tablet interface", "Timeline design"],
    category: "Work",
    title: "Connected Experience",
    year: "2023–26",
    thumbnail: "/artifacts/meeting-room-timeline-meeting-current.png",
  },
  {
    id: "jira-automation",
    question: "Show me the AI Workflow case.",
    intent: 'Turning Design System Changes into Engineering Work Automation — "Figma" → "Jira"',
    cardDescription: "Turning Figma design-system changes into Jira tickets.",
    tags: ["Workflow automation", "Design systems", "Design-to-engineering handoff"],
    category: "Work",
    title: "AI Workflow",
    year: "Hackathon",
    thumbnailLabel: "Figma → Jira",
  },
  {
    id: "lee-heemoon",
    question: "Show me the Artist's Digital Archive case.",
    intent: "Designing and maintaining an evolving digital home for a genre-defying artist.",
    cardDescription: "An evolving digital home — and its design system — for a genre-defying artist.",
    tags: ["UX/UI Design", "Art Direction", "Design System", "Interaction Design"],
    category: "Work",
    title: "Artist's Digital Archive",
    year: "2024–",
    thumbnail: "/case-studies/lee-heemoon/lee-heemoon-360-carousel-poster.jpg",
  },
  {
    id: "coach-finder-filter",
    question: "Show me the Filter-First Matching case.",
    intent: "A concept case study about making filtering the primary interaction for matching people with the right coach, instead of a secondary refinement step.",
    cardDescription: "Making filtering the main way people find the right coach.",
    tags: ["Mobile UX", "Filter Design", "Interaction Design"],
    category: "Work",
    title: "Filter-First Matching",
    year: "Concept",
    thumbnail: "/case-studies/coach-finder-filter/hero.jpg",
  },
  {
    id: "who-are-you",
    question: "Who are you?",
    intent: "Build a first identity map from role, judgment, proof, and next paths.",
    category: "Identity",
  },
  {
    id: "studio-services",
    question: "What can you build for me?",
    intent: "One designer, end to end: brand identity, digital product design, and the working product — built with AI-assisted code.",
    category: "Services",
  },
];

const sharedLens: PerspectiveLens[] = [
  {
    audience: "Recruiter",
    takeaway: "Quickly understands the role fit: product designer, systems thinker, and builder.",
  },
  {
    audience: "Design Director",
    takeaway: "Sees judgment through framing, tradeoffs, information hierarchy, and decision quality.",
  },
  {
    audience: "Engineering Manager",
    takeaway: "Sees collaboration awareness: implementation, constraints, and prototype-shaped thinking.",
  },
  {
    audience: "Potential Client",
    takeaway: "Understands the business value: less ambiguity, faster alignment, and clearer decisions.",
  },
  {
    audience: "Future Self",
    takeaway: "Checks whether the system remains maintainable as cases, logs, and evidence grow.",
  },
];

const coreEvidence: EvidenceItem[] = [
  {
    title: "Case documentation",
    detail: "Projects are recorded as problem frames, constraints, decisions, tradeoffs, and outcomes.",
    references: [
      {
        label: "Case archive",
        detail: "Structured case records for product and workflow redesign work.",
        type: "artifact",
      },
    ],
  },
  {
    title: "Design logs",
    detail: "Process is captured as durable reasoning, not only final screens.",
    references: [
      {
        label: "Decision Log #12",
        detail: "Why Portfolio OS treats answers as structured knowledge blocks.",
        type: "process note",
      },
    ],
  },
  {
    title: "Prototype evidence",
    detail: "Ideas are tested in product-shaped prototypes before they become polished artifacts.",
    references: [
      {
        label: "Interactive prototype",
        detail: "Conversation workspace with generated knowledge blocks and contextual discovery.",
        type: "prototype",
      },
    ],
  },
];

const decisionLog12: DesignLog = {
  title: "Decision Log #12",
  version: "v0.1",
  date: "2026-07-07",
  status: "Active",
  decisionSummary: "Answers should render as structured knowledge blocks instead of chat paragraphs.",
  whyItMatters:
    "The portfolio becomes inspectable: people can evaluate claims, evidence, reasoning, and next paths without scanning a long chat transcript.",
  relatedProject: "Portfolio OS",
  lens: sharedLens,
};

export const questionBank: QuestionNode[] = [
  {
    id: "studio-services",
    question: "What can you build for me?",
    intent: "One designer, end to end: brand identity, digital product design, and the working product — built with AI-assisted code.",
    category: "Services",
    answerTitle: "Studio of one",
    answerBlocks: [
      {
        id: "services-summary",
        type: "summary",
        label: "Studio Summary",
        title: "Identity, product, and code — by one person.",
        body:
          "One point of contact and one line of reasoning, from the first mark to the shipped product. You end up with something that works, not a deck. Available for freelance projects from January 2027, 2\u20134 days per week, Based in Berlin, working remotely worldwide. I work in English and German — send@jinwh.com.",
        signals: ["Corporate identity", "Digital product design", "Vibe coding", "Launch & maintenance"],
      },
      {
        id: "services-stack",
        type: "serviceStack",
        label: "What I Offer",
        title: "Three layers, one practice",
        phases: [
          {
            step: "01",
            title: "Brand identity",
            description: "Who you are, visually and verbally, before a single screen exists.",
            deliverables: ["Logo & mark", "Colour & type", "Brand guidelines", "Art direction"],
            proof: [
              { label: "Artist's Digital Archive — design system", targetQuestion: "Show me the Artist's Digital Archive case." },
              { label: "Career — CI for ZyseME & Pyrexx", targetQuestion: "Who are you?" },
            ],
            media: {
              kind: "leeHeemoonSystem",
              alt: "Lee Heemoon design system: the brand blue, a Korean title chip and icon-font arrow buttons",
              caption: "Lee Heemoon — visual system, documented from the live site",
            },
          },
          {
            step: "02",
            title: "Product design",
            description: "Structure, flows, interface, and a design system that keeps scaling.",
            deliverables: ["UX framing", "Information architecture", "UI & interaction", "Design system"],
            proof: [
              { label: "SaaS Admin Redesign", targetQuestion: "Show me the SaaS Admin Redesign case." },
              { label: "Connected Experience Design", targetQuestion: "Show me the Connected Experience Design case." },
              { label: "Filter-First Matching", targetQuestion: "Show me the Filter-First Matching case." },
            ],
            media: {
              kind: "video",
              src: "/case-studies/saas-admin-redesign/hero.mp4",
              poster: "/case-studies/saas-admin-redesign/hero-poster.jpg",
              alt: "Recording of the LIZ Smart Office floorplan and resource-management interface",
              caption: "SaaS Admin Redesign — floorplan & resources",
            },
          },
          {
            step: "03",
            title: "Build with code",
            description: "The design shipped as a working product, built with AI-assisted development.",
            deliverables: ["Websites", "Web app MVPs", "Interactive prototypes", "Ongoing care"],
            proof: [
              { label: "Artist's Digital Archive — built & maintained", targetQuestion: "Show me the Artist's Digital Archive case." },
              { label: "AI Workflow prototype", targetQuestion: "Show me the AI Workflow case." },
            ],
            media: {
              kind: "video",
              src: "/case-studies/lee-heemoon/lee-heemoon-360-carousel.mp4",
              poster: "/case-studies/lee-heemoon/lee-heemoon-360-carousel-poster.jpg",
              alt: "The Lee Heemoon website's 360-degree Projects carousel rotating between project cards",
              caption: "Artist's Digital Archive — live since 2024",
            },
          },
        ],
      },
      {
        id: "services-process",
        type: "processStrip",
        label: "How A Project Runs",
        title: "From first question to live product",
        steps: [
          { title: "Frame", detail: "The real problem, the audience, what success means." },
          { title: "Identify", detail: "Name, mark, colour, type, tone." },
          { title: "Design", detail: "Flows, structure, interface, components." },
          { title: "Build", detail: "Working code, AI-assisted, designer-reviewed." },
          { title: "Evolve", detail: "Launch, then keep improving it." },
        ],
      },
      {
        id: "services-why",
        type: "summary",
        tone: "inverted",
        label: "Why One Person",
        title: "No handoff, no translation loss.",
        body:
          "The same intent carries from brand to build. Founders, small teams, and creative practices get a coherent identity and a working product without assembling an agency — or book any single layer on its own.",
        signals: ["Founders & startups", "Small businesses", "Artists & creative practices", "In-house teams needing extra hands"],
      },
      {
        id: "services-proof",
        type: "summary",
        label: "Proof In Plain Sight",
        title: "This site is an example.",
        body: "Concept, interface system, and code — produced by one designer working with AI coding tools.",
      },
      {
        id: "services-related-work",
        type: "workShowcase",
        label: "Selected Work",
        title: "See the layers in real projects",
      },
    ],
    relatedCards: [],
    evidenceReferences: [],
    followUpQuestions: ["Who are you?", "Show me the Artist's Digital Archive case."],
  },
  {
    id: "who-are-you",
    question: "Who are you?",
    intent: "Explain identity through role, values, operating model, and proof.",
    category: "Identity",
    answerTitle: "Identity map",
    answerBlocks: [
      {
        id: "identity-summary",
        type: "summary",
        label: "Identity Summary",
        title: "A one-person studio — from brand identity to a working product.",
        body:
          "I am an independent designer running a studio of one. I take a product from its corporate identity, through digital product design, all the way to a working build — developed with AI-assisted code (vibe coding). My work is less about presenting finished screens and more about finding the right problem, making better decisions, and turning ambiguity into something people can actually use.",
        signals: ["Brand identity (CI)", "Digital product design", "Design systems", "AI-assisted development"],
      },
      {
        id: "what-i-design-for",
        type: "summary",
        label: "What I Design For",
        title: "Clarity before polish.",
        body:
          "I design for decision quality: the moment when a team understands what matters, what can be ignored, and what should happen next.",
      },
      {
        id: "identity-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How different readers should evaluate this answer",
        lenses: sharedLens,
      },
      {
        id: "how-i-think",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "How I think",
        steps: [
          "Start from the question someone is really asking.",
          "Separate claims, context, examples, evidence, and next paths.",
          "Shape the response as an object someone can inspect.",
          "Use motion to reveal structure in the order understanding forms.",
        ],
      },
      {
        id: "career-evolution",
        type: "careerEvolution",
        label: "The Evolution",
        title: "Career evolution",
        introLines: ["I didn't start as a product designer.", "I became one."],
        primaryTrack: [
          {
            id: "shoop",
            year: "2013",
            chapterLabel: "Visual \u2192 Digital",
            entries: [
              {
                company: "Shoop",
                context: "Germany's cashback online portal",
                narrative:
                  "Brand identity, interface design and digital product began to converge \u2014 the start of a shift from visual design toward digital product design.\n\nI actually started out making marketing and sales design assets. It was a platform redesign project that changed that \u2014 working with the customer team to research real user feedback and translate it into design decisions. That's where I first felt the pull of UX/UI.",
              },
            ],
          },
          {
            id: "zyseme",
            year: "2016",
            chapterLabel: "Interaction",
            entries: [
              {
                company: "ZyseME",
                context: "Digital measurement software",
                narrative:
                  "I led the corporate identity for ZyseME itself, a startup brand at the time.\n\nData became part of the experience. Worked with a data analyst on a survey-based custom shirt sizing tool, and designed plugin-style software for e-commerce integration.",
              },
            ],
          },
          {
            id: "product-2018",
            year: "2018",
            chapterLabel: "Product",
            headline: "Interfaces became journeys.",
            entries: [
              {
                company: "Simplesurance",
                context: "Short-term freelance engagement",
                narrative: "Insurance comparison experiences and animation-driven interactions.",
              },
              {
                company: "Prodigy A.I / Luna Card",
                narrative: "A mobile-native app pairing digital loan UX with physical card design.",
              },
            ],
          },
          {
            id: "pyrexx",
            year: "2018\u20132023",
            chapterLabel: "Complexity",
            headline: "Analog processes became digital systems.",
            emphasis: true,
            entries: [
              {
                company: "Pyrexx",
                narrative:
                  "Started as a freelancer for the first year — redesigning the company homepage and the quotation portal with the marketing team, and building out design guidelines. That work turned into a full-time role, where I began building the SaaS admin product \u2014 the transition from interface design toward complex product systems.",
              },
            ],
            tags: ["SaaS", "Admin Interfaces", "Dashboards", "Data Management", "Design Systems"],
          },
          {
            id: "liz-smart-office",
            year: "2023\u20132026",
            chapterLabel: "Systems",
            emphasis: true,
            entries: [
              {
                company: "Liz Smart Office",
                context: "B2B SaaS workplace management platform",
                narrative: "Designing systems behind workplace experiences.",
              },
            ],
            tagGroups: [
              ["Desk", "Room", "Parking", "Resources"],
              ["B2B SaaS", "Product UX", "Admin Interfaces", "Design Systems", "Physical \u00d7 Digital"],
            ],
            links: [
              { label: "Explore the Design System \u2192", targetQuestion: "How has your design philosophy changed?" },
              { label: "Explore the Meeting Room Experience \u2192", targetQuestion: "Show me the Meeting Room App Redesign case." },
            ],
          },
        ],
        creativeTrack: [
          {
            id: "lee-heemoon-career",
            year: "2020\u2013Present",
            chapterLabel: "Creative Practice",
            alignAfter: "pyrexx",
            entries: [
              {
                company: "Lee Heemoon",
                context: "Artist archive",
                narrative:
                  "Designed and developed the artist's personal archive, evolving the visual direction over multiple years \u2014 the continuing creative side of the practice.",
              },
            ],
          },
          {
            id: "manon",
            year: "2025",
            chapterLabel: "Creative Practice",
            alignAfter: "liz-smart-office",
            entries: [
              {
                company: "Manon Brasserie",
                context: "Digital creative direction",
                narrative: "Website structure, layout and seasonal visual direction — plus a QR lunch-menu operations page, updated weekly for guests.",
              },
            ],
          },
        ],
        mergeHeadline: "Product \u00d7 Systems \u00d7 Craft",
        mergeFallback: "Two paths, one practice.",
        aiHeadline: "Product \u00d7 Systems \u00d7 Craft + AI",
        aiLinkLabel: "See how \u2192 AI Lab",
        aiLinkTargetQuestion: "Show me the AI Workflow case.",
        endingHeadline: "I design products by understanding the system behind the interface.",
      },
      {
        id: "related-identity-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [],
    evidenceReferences: coreEvidence.flatMap((item) => item.references),
    followUpQuestions: ["What can you build for me?", "How has your design philosophy changed?"],
  },
  {
    id: "design-philosophy",
    question: "How has your design philosophy changed?",
    intent: "Explain the shift from presentation to problem finding and decision quality.",
    category: "Principles",
    answerTitle: "Design philosophy",
    answerBlocks: [
      {
        id: "philosophy-summary",
        type: "summary",
        label: "Summary",
        title: "Design became less about presentation and more about finding the right solution.",
        body:
          "Earlier in my career, design often meant making the interface clearer or more polished. Now I treat design as the work of discovering the right problem, making tradeoffs visible, and helping teams decide with more confidence.",
        signals: ["Problem framing", "Decision quality", "Systems thinking"],
      },
      {
        id: "philosophy-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "The operating shift",
        steps: [
          "Move upstream from screens to questions.",
          "Make constraints visible before committing to form.",
          "Use prototypes as thinking tools, not only validation tools.",
          "Document decisions so the system can improve over time.",
        ],
      },
      {
        id: "philosophy-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "Who benefits from this philosophy",
        lenses: sharedLens,
      },
      {
        id: "philosophy-log",
        type: "decisionLog",
        label: "Decision Log",
        log: decisionLog12,
      },
    ],
    relatedCards: [
      {
        id: "philosophy-explore-card",
        type: "Explore",
        title: "AI workflow",
        reason: "Explore how structured thinking becomes an AI-assisted workflow.",
        targetQuestion: "How do you use AI in your workflow?",
      },
    ],
    evidenceReferences: [decisionLog12].flatMap((log) => [
      {
        label: log.title,
        detail: log.decisionSummary,
        type: "process note" as const,
      },
    ]),
    followUpQuestions: [],
  },
  {
    id: "meeting-room-redesign",
    question: "Show me the Connected Experience Design case.",
    intent: "Open a case study about a tablet-based room display, real-time availability, and admin-defined room rules.",
    category: "Work",
    answerTitle: "Connected Experience Design",
    heroMedia: {
      kind: "image",
      label: "Cover image placeholder · 1920 × 1080 recommended",
      tag: "Evidence · Cover Image",
      meta: "16:9 · edge-to-edge · caption optional",
    },
    answerBlocks: [
      {
        id: "room-summary",
        type: "summary",
        label: "Case Summary",
        title: "A tablet-based room display redesigned into a live coordination interface.",
        body:
          "Meeting Room App is installed outside company meeting rooms so employees can instantly understand whether a room is available, unavailable, or currently booked. The redesign evolved the product from a simple red/green room signal into a timeline-based interface that could explain bookings, available slots, buffer time, and admin-defined unavailable periods.",
        signals: ["Workplace UX", "Tablet interface", "Room state logic", "Timeline design"],
      },
      {
        id: "room-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "Case logic",
        steps: [
          "Design room availability as a visible workplace signal, not only as booking data.",
          "Make status readable from a distance through strong color and screen-state feedback.",
          "Separate meeting bookings from admin-defined unavailable time.",
          "Use the timeline to explain what is happening now, what happens next, and why a room may be unavailable.",
          "Keep instant reservation lightweight so people can make quick hallway decisions.",
        ],
      },
      {
        id: "room-evidence",
        type: "evidence",
        label: "Evidence",
        title: "Artifacts and signals",
        items: [
          {
            title: "Room State System",
            detail: "A room-state model defining available, occupied, booked, blocked, buffer, and admin-controlled unavailable periods.",
            references: [{ label: "State taxonomy", detail: "Availability states separated by meeting data and operational rules.", type: "artifact" }],
          },
          {
            title: "Timeline Logic",
            detail: "A timeline structure showing meetings, available slots, blocked time, and rule-based unavailable periods.",
            references: [{ label: "Timeline model", detail: "Structure for showing current state, next events, buffers, and blocked periods.", type: "artifact" }],
          },
          {
            title: "Hardware-Aware Status Design",
            detail: "A visual system designed for both screen UI and physical tablet-frame lighting.",
            references: [{ label: "Status display", detail: "Screen and frame-light behavior for distance-readable availability.", type: "prototype" }],
          },
          {
            title: "Admin Rule Handling",
            detail: "Design logic for showing unavailable periods created by admin settings rather than actual meetings.",
            references: [{ label: "Admin rules", detail: "Examples include blocking the last 10 minutes of every hour or full room blocks for operations.", type: "process note" }],
          },
          {
            title: "Current Time Timeline State",
            detail:
              "Introduced after first-version customer feedback that users needed to identify the current time slot more accurately.",
            references: [
              {
                label: "Current Time Timeline State",
                detail:
                  "Admin-defined booking buffers make the room temporarily not bookable. A highlighted timeline frame helps users identify the current time slot.",
                type: "Figma UI / Timeline behavior",
                href: "/artifacts/meeting-room-current-time-timeline-state",
                previewImage: "/artifacts/meeting-room-timeline-booking-buffer-current.png",
                previewImages: [
                  {
                    src: "/artifacts/meeting-room-timeline-booking-buffer-current.png",
                    alt: "Meeting Room App timeline showing the current booking buffer state before a meeting",
                    stage: "Booking buffer",
                    note: "Current slot is blocked by buffer logic before the scheduled meeting.",
                  },
                  {
                    src: "/artifacts/meeting-room-timeline-meeting-current.png",
                    alt: "Meeting Room App timeline showing an active meeting as not bookable",
                    stage: "Meeting in progress",
                    note: "Current meeting is highlighted while the room remains not bookable.",
                  },
                  {
                    src: "/artifacts/meeting-room-timeline-available-current.png",
                    alt: "Meeting Room App timeline showing the current available slot",
                    stage: "Available slot",
                    note: "Current available period is highlighted and supports instant reservation.",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "room-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How the case reads by audience",
        lenses: [
          {
            audience: "Recruiter",
            takeaway: "Shows the ability to explain a real workplace UX problem clearly and turn complex product logic into understandable user flows.",
          },
          {
            audience: "Design Director",
            takeaway: "Demonstrates system thinking, information hierarchy, state design, and judgment around visibility, ambiguity, and interaction cost.",
          },
          {
            audience: "Engineering Manager",
            takeaway: "Clarifies edge cases such as admin-blocked time, configurable colors, timeline states, and distinction between booking data and availability rules.",
          },
          {
            audience: "Potential Client",
            takeaway: "Communicates business value: fewer room conflicts, faster decisions, clearer room usage, and less coordination friction in shared workplaces.",
          },
          {
            audience: "Future Self",
            takeaway: "Keeps the case scalable by separating hardware behavior, room state logic, admin rules, and user-facing timeline design.",
          },
        ],
      },
      {
        id: "room-related-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [
      {
        id: "room-ask-thinking",
        type: "Ask",
        title: "How I think",
        reason: "Connect this case back to the reusable thinking model.",
        targetQuestion: "Who are you?",
      },
      {
        id: "room-case-saas",
        type: "Case",
        title: "SaaS Admin Redesign",
        reason: "Compare with another structural, responsibility-driven redesign.",
        targetQuestion: "Show me the SaaS Admin Redesign case.",
      },
      {
        id: "room-case-heemoon",
        type: "Case",
        title: "Artist's Digital Archive",
        reason: "See a content-and-identity system alongside this state-driven one.",
        targetQuestion: "Show me the Artist's Digital Archive case.",
      },
    ],
    evidenceReferences: [
      { label: "State taxonomy", detail: "Availability states separated by meeting data and operational rules.", type: "artifact" },
      { label: "Timeline model", detail: "Structure for showing current state, next events, buffers, and blocked periods.", type: "artifact" },
      { label: "Status display", detail: "Screen and frame-light behavior for distance-readable availability.", type: "prototype" },
      { label: "Admin rules", detail: "Examples include blocking the last 10 minutes of every hour or full room blocks for operations.", type: "process note" },
      {
        label: "Current Time Timeline State",
        detail:
          "Admin-defined booking buffers make the room temporarily not bookable. A highlighted timeline frame helps users identify the current time slot.",
        type: "Figma UI / Timeline behavior",
        href: "/artifacts/meeting-room-current-time-timeline-state",
        previewImage: "/artifacts/meeting-room-timeline-booking-buffer-current.png",
        previewImages: [
          {
            src: "/artifacts/meeting-room-timeline-booking-buffer-current.png",
            alt: "Meeting Room App timeline showing the current booking buffer state before a meeting",
            stage: "Booking buffer",
            note: "Current slot is blocked by buffer logic before the scheduled meeting.",
          },
          {
            src: "/artifacts/meeting-room-timeline-meeting-current.png",
            alt: "Meeting Room App timeline showing an active meeting as not bookable",
            stage: "Meeting in progress",
            note: "Current meeting is highlighted while the room remains not bookable.",
          },
          {
            src: "/artifacts/meeting-room-timeline-available-current.png",
            alt: "Meeting Room App timeline showing the current available slot",
            stage: "Available slot",
            note: "Current available period is highlighted and supports instant reservation.",
          },
        ],
      },
    ],
    followUpQuestions: ["How has your design philosophy changed?"],
  },
  {
    id: "saas-admin-redesign",
    question: "Show me the SaaS Admin Redesign case.",
    intent: "A structural case study about turning a growing workplace-management admin surface into one coherent configuration system.",
    category: "Work",
    answerTitle: "SaaS Admin Redesign",
    heroMedia: {
      kind: "video",
      src: "/case-studies/saas-admin-redesign/hero.mp4",
      poster: "/case-studies/saas-admin-redesign/hero-poster.jpg",
      label: "Floorplan and resource-management — interaction recording",
      tag: "Evidence · Floorplan & Resource Management",
      meta: "loop · muted · autoplay",
      alt: "Recording of the LIZ Smart Office floorplan and resource-management experience: placing, moving, and inspecting resources directly on the office layout",
    },
    answerBlocks: [
      {
        id: "saas-summary",
        type: "summary",
        label: "Case Summary",
        title: "The problem wasn't the screens. It was the structure behind them.",
        body:
          "I redesigned the administration experience of LIZ Smart Office, a workplace-management platform, to make complex configuration easier to understand, manage, and scale. As the product grew, new resource types and settings were added over time, and the interface stopped communicating the underlying structure clearly. Rather than redesigning individual screens, I focused on the system itself — how administrators understand workplace structure, configure physical spaces, manage resources, and define booking behaviour.",
        signals: ["B2B SaaS", "Enterprise UX", "Admin UX", "Information Architecture", "Design Systems", "Complex Workflows"],
      },
      {
        id: "saas-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "Structural decisions",
        steps: [
          "Make the workplace hierarchy — building, floor, resource — visible as one navigable structure instead of scattering it across separate screens.",
          "Treat the floorplan as an operational interface, not a static diagram, so resources can be located, selected, and edited in physical context.",
          "Move floorplan configuration into direct manipulation: define the usable area and place resources directly on it.",
          "Establish one shared configuration grammar — enable, booking range, booking period — across every resource type, layering in resource-specific behaviour only where it applies.",
          "Keep common configuration immediate and push advanced controls, like timeslot details, behind progressive disclosure.",
          "Replace numeric booking forms with a visual timeslot editor driven by editable presets rather than static filters.",
          "Document component behaviour — selected vs. configured states, pill states, system feedback — as reusable interaction rules, not one-off UI.",
        ],
      },
      {
        id: "saas-evidence-structure",
        type: "evidence",
        label: "Decision 01",
        title: "Make the system structure visible",
        items: [
          {
            title: "Building → Floor → Resource",
            detail:
              "Before designing screens, I needed to clarify the mental model: buildings contain floors, floors contain resources, and resources carry their own capabilities and configuration rules. Instead of distributing these relationships across separate administration screens, I introduced a hierarchical Structure view that administrators can expand in place. The goal wasn't to reduce clicks — it was to make the relationship between objects visible, so administrators can predict where information lives before interacting with the interface.",
            references: [
              {
                label: "Structure view",
                detail: "A hierarchical view connects buildings, floors and resources while surfacing key capacity and sensor information directly in context.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/structure.png", alt: "Structure screen showing a nested list of buildings, floors, and resources with capacity and sensor counts." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-evidence-floorplan-connection",
        type: "evidence",
        label: "Decision 02",
        title: "Connect data structure with physical space",
        items: [
          {
            title: "Structural and spatial models, held together",
            detail:
              "A workplace isn't only a database — administrators also think spatially. A desk belongs to a floor in the system (Building → Floor → Resource), but it also occupies a position in the physical office (Floorplan → Position → Resource). Instead of forcing administrators to choose one model, the floorplan became an operational interface: resources can be located, selected, moved, edited and reset directly on the floorplan while staying connected to the resource list.",
            references: [
              {
                label: "Overview screen",
                detail: "Resource list and floorplan operate as two representations of the same underlying workplace data.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/overview.png", alt: "Resource list beside a floorplan, with a desk selected and a contextual menu showing move, edit and reset options." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-evidence-direct-manipulation",
        type: "evidence",
        label: "Decision 03",
        title: "Turn floorplan setup into direct manipulation",
        items: [
          {
            title: "Configuring the space where it exists",
            detail:
              "Configuring a floorplan previously required translating between abstract settings and the physical office. I moved the interaction closer to the object being configured: the administrator defines the usable floorplan area and places resources directly within it. This closes the gap between \"where is this resource stored in the system?\" and \"where is this resource actually located?\" — bringing the interface closer to the administrator's real-world mental model.",
            references: [
              {
                label: "Floorplan editing",
                detail: "Direct spatial configuration reduces the distance between system configuration and the physical workplace it represents.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/floorplan-editing.png", alt: "Floorplan editing mode with a drawable area outlined in dashed blue, a desk context menu open, and an upload floorplan control." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-evidence-configuration-model",
        type: "evidence",
        label: "Decision 04",
        title: "Create one configuration model for different resource types",
        items: [
          {
            title: "Desk, Flexdesk, Meeting room, Parking, Phone booth, Sickday",
            detail:
              "The platform supports multiple workplace resources that behave differently, but share many configuration concepts. Instead of designing every resource independently, I looked for the common grammar: enable the resource, define its booking range, define its booking period, then layer in resource-specific behaviour — meeting rooms, for example, can additionally support recurring bookings, web meeting integration, and timeslot configuration. The same resources settings screen applies that grammar across every type, with resource-specific options appearing only when relevant.",
            references: [
              {
                label: "Resource configuration",
                detail: "The Resources settings screen applies the same configuration grammar across every resource type.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/resource-configuration.png", alt: "Organisation settings resources tab showing booking configuration for Desk, Flexdesk, Meeting room, Parking, Phone booth and Sickday." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-progressive-complexity",
        type: "summary",
        label: "Decision 05",
        title: "Progressive complexity instead of permanent complexity",
        body:
          "Enterprise administrators need powerful configuration, but that doesn't mean every option should be visible at once. Basic configuration stays directly accessible, while advanced controls such as Timeslot details — visible as a link on the resources screen above — reveal deeper configuration only when required. Common decisions stay immediate; advanced decisions stay available without dominating the interface.",
      },
      {
        id: "saas-evidence-booking-rules",
        type: "evidence",
        label: "Decision 06",
        title: "Make booking rules tangible",
        items: [
          {
            title: "Presets are accelerators, not filters",
            detail:
              "Booking configuration becomes difficult when administrators have to reason about time in the abstract. Instead of forms and numeric inputs, I designed a visual timeslot editor: administrators start from a preset (whole day, morning, afternoon, or a fixed duration) and then modify individual generated slots. Selecting a preset doesn't merely filter the interface — it generates an editable configuration model, combining speed for common cases with control for exceptions.",
            references: [
              {
                label: "Timeslot configuration",
                detail: "Presets generate an editable booking structure, combining speed for common configurations with control for exceptional cases.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/timeslot-configuration.png", alt: "Meeting room timeslot configuration with preset buttons and a generated grid of editable 60-minute booking slots." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-evidence-behaviour",
        type: "evidence",
        label: "Decision 07",
        title: "Design behaviour, not just components",
        items: [
          {
            title: "Selected vs. configured — two states, one control",
            detail:
              "The redesign also required reusable interaction rules, not just visual components. In the weekday selector, only one weekday represents the current editing context, but configuration exists independently for every weekday — a small indicator shows that a weekday already holds configured access even when it isn't currently selected. The system defines default, hover, active and disabled states for controls, plus feedback for destructive actions, unavailable configurations, successful changes, and warnings.",
            references: [
              {
                label: "Component behaviour specification",
                detail: "Interaction states were defined as reusable behavioural rules rather than isolated visual components.",
                type: "Rule model",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/saas-admin-redesign/component-behaviour-spec.png", alt: "Design specification sheet documenting timeslot preset and weekday selector behaviour, pill states, and system feedback messages." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "saas-outcome",
        type: "summary",
        tone: "inverted",
        label: "System Outcome",
        title: "From individual settings to a configuration system",
        body:
          "Structure shows how the workplace is organised. The floorplan shows where resources exist physically. Resources define what can be booked. Booking rules define how it can be booked. Interaction patterns keep those behaviours consistent across the product. The result isn't simply a collection of redesigned screens — it is a shared configuration language for the workplace platform.",
        signals: ["Structure", "Floorplan", "Resources", "Booking Rules", "Interaction Patterns"],
      },
      {
        id: "saas-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How the case reads by audience",
        lenses: [
          {
            audience: "Recruiter",
            takeaway: "Shows the ability to bring order to a genuinely complex enterprise admin surface by treating navigation, spatial configuration and booking rules as one system.",
          },
          {
            audience: "Design Director",
            takeaway: "Demonstrates systems thinking and judgment: finding a shared configuration grammar across resource types instead of solving each screen in isolation.",
          },
          {
            audience: "Engineering Manager",
            takeaway: "Shows interaction states — selected vs. configured, presets vs. generated data, progressive disclosure — documented as reusable behavioural rules rather than one-off UI.",
          },
          {
            audience: "Potential Client",
            takeaway: "Communicates that meaningful enterprise redesign can come from clarifying structure, not just adding features — which lowers delivery risk.",
          },
          {
            audience: "Future Self",
            takeaway: "Keeps the case honest by documenting only what the real screens show: no invented metrics, no unverified adoption or efficiency claims.",
          },
        ],
      },
      {
        id: "saas-next",
        type: "nextQuestions",
        label: "Next Questions",
        title: "Continue exploring",
        questions: ["Show me the Connected Experience Design case.", "Show me the AI Workflow case.", "What can you build for me?"],
      },
      {
        id: "saas-related-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [
      {
        id: "saas-ask-thinking",
        type: "Ask",
        title: "How I think",
        reason: "Connect this case back to the reusable thinking model.",
        targetQuestion: "Who are you?",
      },
      {
        id: "saas-case-room",
        type: "Case",
        title: "Connected Experience Design",
        reason: "Compare with another structural, state-driven redesign.",
        targetQuestion: "Show me the Connected Experience Design case.",
      },
      {
        id: "saas-case-jira",
        type: "Case",
        title: "AI Workflow",
        reason: "See a workflow-shaped case alongside this interface-shaped one.",
        targetQuestion: "Show me the AI Workflow case.",
      },
      {
        id: "saas-case-heemoon",
        type: "Case",
        title: "Artist's Digital Archive",
        reason: "See a content-and-identity system alongside this admin-interface case.",
        targetQuestion: "Show me the Artist's Digital Archive case.",
      },
    ],
    evidenceReferences: [
      { label: "Structure view", detail: "A hierarchical view connects buildings, floors and resources with capacity and sensor information.", type: "screenshot" },
      { label: "Overview screen", detail: "Resource list and floorplan operate as two representations of the same workplace data.", type: "screenshot" },
      { label: "Floorplan editing", detail: "Direct spatial configuration for placing and adjusting resources on the office layout.", type: "screenshot" },
      { label: "Resource configuration", detail: "One configuration grammar applied across every resource type.", type: "screenshot" },
      { label: "Timeslot configuration", detail: "Editable booking slots generated from presets.", type: "screenshot" },
      { label: "Component behaviour specification", detail: "Reusable interaction rules for selectors, pills, and system feedback.", type: "Rule model" },
    ],
    followUpQuestions: ["Show me the Connected Experience Design case.", "Show me the AI Workflow case."],
  },
  {
    id: "coach-finder-filter",
    question: "Show me the Filter-First Matching case.",
    intent: "A concept case study about making filtering the primary interaction for matching people with the right coach, instead of a secondary refinement step.",
    category: "Work",
    answerTitle: "Filter-First Matching",
    heroMedia: {
      kind: "video",
      src: "/case-studies/coach-finder-filter/hero.mp4",
      poster: "/case-studies/coach-finder-filter/hero.jpg",
      label: "Coach-finder result screen — final prototype",
      tag: "Evidence · Filter-Driven Matching",
      meta: "concept prototype",
      alt: "Coach-finder app home screen showing a matched-coach count and filter pills for skills, location, interest and availability.",
    },
    answerBlocks: [
      {
        id: "coach-summary",
        type: "summary",
        label: "Case Summary",
        title: "The filter isn't a refinement tool here. It's the main thing being designed.",
        body:
          "This is a concept case for a Find Coach app: a user is matched with coaches based on skills, interests, location, availability and price, set up once during onboarding. The obvious approach is to design a search experience and let filtering sit underneath it as a secondary control. A short user interview said otherwise — the actual repeat behaviour was narrowing and re-narrowing a list, not searching for something specific. So I treated filter as the main design component: the category structure behind it, the way it's grouped on screen, and the components and prototype built around it.",
          signals: ["Mobile UX", "Filter Design", "Interaction Design", "User Research", "Design Systems"],
      },
      {
        id: "coach-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "Structural decisions",
        steps: [
          "Start from a short user interview rather than an assumption about search vs. filter.",
          "Read the interview as a user story and flow, to see which action actually closes the loop for the user.",
          "Break the filter into a category architecture — Skills, Location, Interest, Availability — so the model matches how someone actually describes a coach.",
          "Audit filter UX in existing apps for what breaks in real use, and turn each problem into a concrete design rule.",
          "Sketch the fix as grouped, colour-coded filter pills before touching visual design.",
          "Carry that grouped model directly into the home screen, as part of the page's main structure, not a hidden panel.",
          "Define one small component and colour system shared by filter pills, profile chips and coach cards.",
          "Prototype the full loop — select, adjust, apply — so the result count updates as part of one continuous interaction.",
        ],
      },
      {
        id: "coach-evidence-interview",
        type: "evidence",
        label: "Decision 01",
        title: "Ground the design in a real interview, not an assumption",
        items: [
          {
            title: "What a user actually does after the first match list",
            detail:
              "Asked what someone expects on opening the app, the answer was simple: a list of coaches who matched with them. Told there were 100 matches, the reaction was immediate — \"that many? I wouldn't see them all.\" Narrowed to a top 10, the next step was to check the first photo, then compare price, language, and personality if possible. And asked what happens after finding a coach, then wanting a different one later for different skills, the answer was: \"edit my preference and see results.\" That one line reframed the whole app — editing filter preferences, not browsing or searching, is the action the user actually repeats.",
            references: [
              {
                label: "User interview",
                detail: "A short Q&A surfaces filtering, not searching or browsing, as the behaviour that actually repeats.",
                type: "process note",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/user-interview.png", alt: "User interview transcript about expectations when opening the app, narrowing 100 coaches to a top 10, and editing preferences to see new results." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-flow",
        type: "evidence",
        label: "Decision 02",
        title: "Read the story as a flow, not a feature list",
        items: [
          {
            title: "Searching → Filtering → See result",
            detail:
              "A concrete user story made the same point from a different angle: someone found a yoga coach months ago, developed running and yoga skills with them, and now wants a new coach who can also teach meditation — while worrying about language and wanting a slightly lower price. At the end of that journey, there are two possible actions: search or filter. Search isn't the right fit, because the user doesn't have enough information to write a specific query. Filtering is the only option that lets them adjust wishes and see other results — which is why filter, not search, became the app's main design component.",
            references: [
              {
                label: "User story & flow chart",
                detail: "Mapping the user's own words onto Searching → Filtering → See result shows why filtering, not search, carries the actual journey.",
                type: "UX flow",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/user-story-flow.png", alt: "User story about switching coaches, next to a flow chart showing Searching, Filtering and See result, with each coach branching through skills, interests, location and availability." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-categories",
        type: "evidence",
        label: "Decision 03",
        title: "Give the filter a category architecture",
        items: [
          {
            title: "One filter, four branching categories",
            detail:
              "Instead of one long, flat list of filter values, the filter got its own small information architecture: Skills branches into Power, Speed, Agility, Coordination, Balance and Reaction Time; Location branches into distance bands plus indoor/outdoor; Interest branches into activity types like Running, Yoga, Pilates and Cross fit; Availability branches into frequency and time slot. Level, Age and Price sit alongside as standalone filters. Designing this structure before any screen meant the filter UI could later be generated from the model, not the other way around.",
            references: [
              {
                label: "Category architecture for matching",
                detail: "A branching model — Skills, Location, Interest, Availability — mirrors how a person actually describes the coach they want.",
                type: "System map",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/category-architecture.png", alt: "Category architecture diagram branching Skills, Location, Interest and Availability into concrete filter values, plus standalone Level, Age and Price filters." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-research",
        type: "evidence",
        label: "Decision 04",
        title: "Learn from where filter UX already breaks",
        items: [
          {
            title: "Five problems, five corresponding rules",
            detail:
              "Before designing a solution, I looked at how filtering already fails in shipped products — a travel-booking flow and a fashion e-commerce app — and named the recurring issues: parent and child categories aren't sorted clearly, checkbox-heavy panels overwhelm, the interaction is generally complicated, nothing is remembered between visits, and some filter panels simply look messy. Each problem became a rule: filters should be easy to reach on screen, manageable without any guidance, split by category group, treated as a primary layout component rather than a hidden panel, and always visible to the user rather than disappearing once applied.",
            references: [
              {
                label: "Problem & solution research",
                detail: "Five recurring filter-UX problems, observed in existing apps, turned into five concrete design rules.",
                type: "process note",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/problem-solution-research.png", alt: "List of five filter-usage problems and five corresponding solutions, illustrated with filter-panel screenshots from a travel-booking app and a fashion e-commerce app." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-wireframe-groups",
        type: "evidence",
        label: "Decision 05",
        title: "Sketch the grouped structure before touching visuals",
        items: [
          {
            title: "From one filter row to group A / B / C",
            detail:
              "The fix started as a low-fidelity sketch, not a UI pass: a single undifferentiated filter row split into three colour-coded groups, annotated directly on the board with the rules driving the split — easy to access on the screen, intuitively managed, organised per group with a show-all option. Settling the grouping logic here, on paper, made every later UI decision close to mechanical.",
            references: [
              {
                label: "Wireframe — filter groups",
                detail: "A flat filter row is re-sorted into three annotated groups before any visual design begins.",
                type: "process note",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/wireframe-filter-groups.png", alt: "Wireframe sketch splitting Filter A-1 through C-1 into colour-coded group A, group B and group C boxes, annotated with the reasoning behind the split." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-wireframe-screen",
        type: "evidence",
        label: "Decision 06",
        title: "Carry the model into the actual screen",
        items: [
          {
            title: "Filter groups become the home screen's top strip",
            detail:
              "The grouped filters moved directly onto the coach-finder home screen, sitting above the matched-coach count and the \"Meet top coaches\" and \"Recommendation for you\" rows. Filtering reads as part of the page's main structure from the first screen a user sees, rather than living behind a separate settings or search screen.",
            references: [
              {
                label: "Low-fidelity home screen",
                detail: "Grouped filter pills sit directly above the matched-coach count, as part of the home screen's primary layout.",
                type: "screenshot",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/wireframe-home-screen.png", alt: "Low-fidelity mobile wireframe showing a Welcome header, a row of skill/location/interest/availability filter pills, and rows of matched coach cards." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-components",
        type: "evidence",
        label: "Decision 07",
        title: "Define one component system for the whole flow",
        items: [
          {
            title: "Shared components, one small colour system",
            detail:
              "Before building the prototype, I defined the recurring pieces as named components — Welcome, Language, Message, Filter, Tops, Recommends — against a small five-colour system: a saturated pink and a saturated green as the two accent colours, a near-black primary CTA, and two near-white backgrounds for surfaces and sections. Filter pills, language flags, and coach cards all draw from the same small system, so the interface reads as one product rather than a set of separately designed screens.",
            references: [
              {
                label: "Components & colour palette",
                detail: "Named, reusable components and a five-colour system shared across filters, profile elements and coach cards.",
                type: "Design log",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/components-and-palette.png", alt: "UI component sheet showing Welcome, Language, Message, Filter and Recommends components alongside a five-colour palette with accent, CTA, background and section colours." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-evidence-prototype",
        type: "evidence",
        label: "Decision 08",
        title: "Prototype the loop the interview described",
        items: [
          {
            title: "Select → adjust → apply, without leaving the result",
            detail:
              "The final prototype builds the exact interaction the first interview implied: select a filter element, adjust it in a bottom sheet — Adjust Price, in this flow — and apply it, with the matched-coach count updating in the header as the filter set changes. That closes the loop from Decision 01: editing a preference and seeing new results immediately, in one continuous motion, instead of a separate search step in between.",
            references: [
              {
                label: "Prototype — apply filter flow",
                detail: "A three-step select, adjust, apply flow updates the matched-coach count live, closing the loop the interview described.",
                type: "prototype",
                featured: true,
                fit: "contain",
                previewImages: [
                  { src: "/case-studies/coach-finder-filter/prototype-apply-flow.png", alt: "Three mobile screens showing a filter element selected, a price adjusted in a bottom sheet, and the resulting screen with an updated matched-coach count." },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "coach-outcome",
        type: "summary",
        tone: "inverted",
        label: "System Outcome",
        title: "From a search screen to a filter-first product",
        body:
          "Interview, story and category structure explain why filter matters here. The grouped sketch and the home-screen wireframe show where it lives. The component system and colour palette give it one consistent surface. The prototype closes the loop the interview described in the first place. The result isn't a decorated filter panel bolted onto a search app — it's a coach-finder concept where filtering is the main thing being designed, because that's what the person using it actually does.",
        signals: ["User Interview", "Category Model", "Component System", "Prototype"],
      },
      {
        id: "coach-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How the case reads by audience",
        lenses: [
          {
            audience: "Recruiter",
            takeaway: "Shows the instinct to test an assumption — search vs. filter — against a short, real interview before committing a product's whole structure to it.",
          },
          {
            audience: "Design Director",
            takeaway: "Demonstrates a complete method — interview, user story, category modelling, competitive research, sketch, component system, prototype — applied to one disciplined design bet.",
          },
          {
            audience: "Engineering Manager",
            takeaway: "Shows a filter category model — parent/child groups plus standalone filters — documented clearly enough to translate directly into a data structure.",
          },
          {
            audience: "Potential Client",
            takeaway: "Communicates that a small, well-reasoned interaction decision can reshape a product's entire information architecture, not just one screen.",
          },
          {
            audience: "Future Self",
            takeaway: "Keeps the case honest: this is a concept exploration and proof-of-concept prototype, not a shipped product with adoption data.",
          },
        ],
      },
      {
        id: "coach-next",
        type: "nextQuestions",
        label: "Next Questions",
        title: "Continue exploring",
        questions: ["Show me the SaaS Admin Redesign case.", "Show me the Artist's Digital Archive case.", "What can you build for me?"],
      },
      {
        id: "coach-related-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [
      {
        id: "coach-ask-thinking",
        type: "Ask",
        title: "How I think",
        reason: "Connect this case back to the reusable thinking model.",
        targetQuestion: "Who are you?",
      },
      {
        id: "coach-case-saas",
        type: "Case",
        title: "SaaS Admin Redesign",
        reason: "Compare this interaction-first case with a structure-first enterprise redesign.",
        targetQuestion: "Show me the SaaS Admin Redesign case.",
      },
      {
        id: "coach-case-room",
        type: "Case",
        title: "Connected Experience Design",
        reason: "See another state-driven redesign built from a small set of clear rules.",
        targetQuestion: "Show me the Connected Experience Design case.",
      },
      {
        id: "coach-case-heemoon",
        type: "Case",
        title: "Artist's Digital Archive",
        reason: "See a content-and-identity system alongside this interaction-first case.",
        targetQuestion: "Show me the Artist's Digital Archive case.",
      },
    ],
    evidenceReferences: [
      { label: "User interview", detail: "A short Q&A surfaces filtering, not searching, as the behaviour that actually repeats.", type: "process note" },
      { label: "User story & flow chart", detail: "Searching, Filtering and See result mapped against a real user story.", type: "UX flow" },
      { label: "Category architecture for matching", detail: "Skills, Location, Interest and Availability broken into a branching filter model.", type: "System map" },
      { label: "Problem & solution research", detail: "Five filter-usage problems from existing apps, turned into five design rules.", type: "process note" },
      { label: "Wireframe — filter groups", detail: "A flat filter row re-sorted into three annotated, colour-coded groups.", type: "process note" },
      { label: "Low-fidelity home screen", detail: "Grouped filter pills placed above the matched-coach count on the home screen.", type: "screenshot" },
      { label: "Components & colour palette", detail: "Named components and a five-colour system shared across the flow.", type: "Design log" },
      { label: "Prototype — apply filter flow", detail: "A select, adjust, apply loop that updates the matched-coach count live.", type: "prototype" },
    ],
    followUpQuestions: ["Show me the SaaS Admin Redesign case.", "Show me the Artist's Digital Archive case."],
  },
  {
    id: "jira-automation",
    question: "Show me the AI Workflow case.",
    intent: 'Turning Design System Changes into Engineering Work Automation — "Figma" → "Jira"',
    category: "Work",
    answerTitle: "AI Workflow",
    heroMedia: {
      kind: "image",
      label: "Cover image placeholder · 1920 × 1080 recommended",
      tag: "Evidence · Cover Image",
      meta: "16:9 · edge-to-edge · caption optional",
    },
    answerBlocks: [
      {
        id: "jira-summary",
        type: "summary",
        label: "Case Summary",
        title: "What if a change in the design system could initiate the development workflow itself?",
        body:
          "Design systems evolve continuously, but the engineering workflow around them stays manual: a designer updates a component, and someone still has to notice, explain, and create a Jira ticket by hand. During a hackathon I prototyped a workflow connecting Figma design-system updates directly to structured Jira tickets, treating the design system as a source of product events rather than an endpoint.",
        signals: ["Workflow automation", "Design systems", "Design-to-engineering handoff", "Hackathon prototype"],
      },
      {
        id: "jira-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "From design change to development task",
        steps: [
          "Reframe the Figma design system as a source of product events, not just where components are designed.",
          "Distinguish design activity from implementation-ready change, so experimentation doesn't create ticket noise.",
          "Translate a qualifying change into structured implementation context: what changed, why, where, what needs implementation, and what's affected.",
          "Generate a Jira ticket that preserves that context and a direct reference back to the Figma source.",
          "Keep automation scoped to coordination, not decision-making — priority and implementation strategy stay human calls.",
        ],
      },
      {
        id: "jira-evidence",
        type: "evidence",
        label: "Evidence",
        title: "Workflow architecture",
        items: [
          {
            title: "Trigger Design",
            detail: "Not every Figma change should create a ticket. The workflow needed a clear signal distinguishing in-progress design activity from an implementation-ready change.",
            references: [{ label: "Trigger logic", detail: "Conceptual gate between design iteration and engineering-ready change.", type: "process note" }],
          },
          {
            title: "Information Contract",
            detail: "A useful ticket had to answer what changed, why, where in Figma, what needs implementation, and what else is affected — designed as a structured handoff rather than a free-text note.",
            references: [{ label: "Ticket context model", detail: "Structured fields connecting design rationale to engineering scope.", type: "process note" }],
          },
          {
            title: "Hackathon Scope",
            detail: "Built to test the critical path — Figma change to structured Jira issue — rather than production-ready infrastructure.",
            references: [{ label: "Critical-path prototype", detail: "Tested the highest-risk assumption: can a design-system action become a useful engineering task without a manual handoff.", type: "prototype" }],
          },
        ],
      },
      {
        id: "jira-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How the case reads by audience",
        lenses: [
          {
            audience: "Design Director",
            takeaway: "Shows systems thinking about where design intent leaks at tool boundaries, not just interface craft.",
          },
          {
            audience: "Engineering Manager",
            takeaway: "Demonstrates designing an information contract that gives engineering structured context instead of fragmented handoffs.",
          },
          {
            audience: "Potential Client",
            takeaway: "Signals a bias toward reducing coordination overhead between disciplines, not just producing more screens.",
          },
          {
            audience: "Recruiter",
            takeaway: "A concise hackathon story that reads clearly even without deep workflow-tooling background.",
          },
          {
            audience: "Future Self",
            takeaway: "Marked explicitly as a hackathon prototype — conceptual scope and open evidence gaps are stated rather than implied as shipped.",
          },
        ],
      },
      {
        id: "jira-next",
        type: "nextQuestions",
        label: "Next Questions",
        title: "Continue exploring",
        questions: ["Show me the SaaS Admin Redesign case.", "Show me the Connected Experience Design case.", "What can you build for me?"],
      },
      {
        id: "jira-related-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [
      {
        id: "jira-ask-thinking",
        type: "Ask",
        title: "How I think",
        reason: "Connect this case back to the reusable thinking model.",
        targetQuestion: "Who are you?",
      },
      {
        id: "jira-case-saas",
        type: "Case",
        title: "SaaS Admin Redesign",
        reason: "Compare with another systems-level, structure-first case.",
        targetQuestion: "Show me the SaaS Admin Redesign case.",
      },
      {
        id: "jira-case-room",
        type: "Case",
        title: "Connected Experience Design",
        reason: "See a product-shaped case alongside this workflow-shaped one.",
        targetQuestion: "Show me the Connected Experience Design case.",
      },
      {
        id: "jira-case-heemoon",
        type: "Case",
        title: "Artist's Digital Archive",
        reason: "See ongoing product ownership alongside this hackathon prototype.",
        targetQuestion: "Show me the Artist's Digital Archive case.",
      },
    ],
    evidenceReferences: [
      { label: "Trigger logic", detail: "Conceptual gate between design iteration and engineering-ready change.", type: "process note" },
      { label: "Ticket context model", detail: "Structured fields connecting design rationale to engineering scope.", type: "process note" },
      { label: "Critical-path prototype", detail: "Tested whether a design-system action could become a useful engineering task without a manual handoff.", type: "prototype" },
    ],
    followUpQuestions: ["Show me the SaaS Admin Redesign case.", "Show me the Connected Experience Design case."],
  },
  {
    id: "lee-heemoon",
    question: "Show me the Artist's Digital Archive case.",
    intent: "Designing and maintaining an evolving digital home for a genre-defying artist.",
    category: "Work",
    answerTitle: "Design for an Artist",
    heroMedia: {
      kind: "video",
      src: "/case-studies/lee-heemoon/lee-heemoon-360-carousel.mp4",
      poster: "/case-studies/lee-heemoon/lee-heemoon-360-carousel-poster.jpg",
      label: "360° Projects carousel — interaction recording",
      tag: "Evidence · 360° Projects Carousel",
      meta: "loop · muted · autoplay",
      alt: "The Lee Heemoon website's 360-degree Projects carousel rotating between project cards",
    },
    answerBlocks: [
      {
        id: "heemoon-summary",
        type: "summary",
        label: "Case Summary",
        title: "One artist. Many identities. One evolving digital system.",
        body:
          "Lee Heemoon's practice moves between Korean traditional music, contemporary performance, pop culture, fashion, and collaborations — often building an entirely new identity from one project to the next. The challenge wasn't to design an artist website; it was to create a digital system that could hold many different artistic identities without reducing them to conventional genre categories. Designed and built directly in Webflow with Ewon Art Company since 2024, and still in active use.",
        signals: ["UX/UI Design", "Art Direction", "Information Architecture", "Interaction Design", "Design System", "Webflow Development", "Ongoing Ownership"],
      },
      {
        id: "heemoon-reasoning",
        type: "designReasoning",
        label: "Design Reasoning",
        title: "No genres. Just projects.",
        steps: [
          "Make Project — not genre, medium, or format — the primary organizing unit of the system.",
          "Let a single Project contain a performance, an album, a collaboration, or several of these at once, so different bodies of work can coexist without a fixed hierarchy.",
          "Treat the 360° carousel as navigation and artist metaphor at the same time: different directions, different identities, one artist at the center.",
          "Let the newest project take the primary carousel position for promotional visibility, while every earlier project stays reachable in the same continuous structure.",
          "Design Project as a flexible content container — OBSG holds Concerts and Albums together — so future projects can mix content types without rebuilding the architecture.",
        ],
      },
      {
        id: "heemoon-evidence-carousel",
        type: "evidence",
        label: "Evidence",
        title: "Why 360°?",
        items: [
          {
            title: "Navigation as artist metaphor",
            detail: "Lee Heemoon continuously moves between genres, characters, and artistic identities. Individual projects can look radically different from one another, yet all originate from — and return to — the same artist. The 360° movement turns that idea into interaction, functioning as navigation and artist metaphor simultaneously.",
            references: [
              {
                label: "360° Projects carousel",
                detail: "Circular carousel with the active project centered and surrounding projects in perspective; persistent navigation stays available underneath.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/projects-360-carousel.jpg", alt: "Lee Heemoon website Projects page showing the 360-degree carousel with OBSG centered" },
                ],
              },
            ],
          },
          {
            title: "Latest first ≠ everything else hidden",
            detail: "Ewon Art needed the site to support an ongoing promotional cycle: whenever a new project launches, it should be the first thing visitors encounter. The newest project becomes the carousel's initial focal point, while previous projects remain fully accessible within the same continuous structure — business priority and artist structure coexisting rather than competing.",
            references: [
              {
                label: "Business requirement",
                detail: "Promotional priority incorporated without changing the underlying information architecture.",
                type: "process note",
              },
            ],
          },
        ],
      },
      {
        id: "heemoon-evidence-project",
        type: "evidence",
        label: "Evidence",
        title: "Project as an expandable content system",
        items: [
          {
            title: "OBSG — one Project, multiple content types",
            detail: "Once inside a project, the system adapts to the content rather than forcing every project into the same template. For OBSG, live performances (Concerts) and releases (Albums) coexist within the same project space, and each album can expand into its own detailed experience. Project functions as a flexible content container, not a fixed page template.",
            references: [
              {
                label: "OBSG project overview",
                detail: "Project description, Concerts, and Albums living inside one Project, with persistent navigation.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/obsg-project-overview.jpg", alt: "OBSG project overview page listing Concerts and Albums" },
                ],
              },
              {
                label: "Live Webflow implementation",
                detail: "The actual production build in a desktop browser, confirming the structure ships as designed.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/obsg-desktop-browser.jpg", alt: "OBSG project structure rendered live in a desktop browser" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "heemoon-evidence-discovery",
        type: "evidence",
        label: "Evidence",
        title: "Connected discovery: Project → Album → Related → Listen",
        items: [
          {
            title: "Album detail as part of a connected ecosystem",
            detail: "Individual album pages were designed as part of a connected content ecosystem rather than isolated destinations — album identity, editorial description, and a direct path to streaming platforms.",
            references: [
              {
                label: "DOHWA album detail",
                detail: "Album identity, editorial description, and streaming links (Spotify, Apple Music, Genie, Bugs, Melon, VIBE).",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/dohwa-album-detail.jpg", alt: "DOHWA album detail page with editorial description and streaming platform links" },
                ],
              },
              {
                label: "Related works",
                detail: "Adjacent OBSG releases surfaced below the album, giving visitors another path into the artist's work instead of ending the experience at the bottom of the page.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/dohwa-related-works.jpg", alt: "Related Works section showing adjacent OBSG album releases" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "heemoon-evidence-homepage",
        type: "evidence",
        label: "Evidence",
        title: "What's New: current activity first",
        items: [
          {
            title: "Homepage as a changing entry point",
            detail: "Rather than a static introduction to the artist, the homepage functions as a What's New space: current performances, releases, and media take over most of the screen while persistent navigation stays available. This pairs with the carousel's \"latest first\" logic — current activity leads, the archive stays one step away.",
            references: [
              {
                label: "What's New / Homepage",
                detail: "Featured current media taking over the screen with persistent navigation intact.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/whats-new-homepage.jpg", alt: "What's New homepage with featured current media and persistent navigation" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "heemoon-evidence-system",
        type: "evidence",
        label: "Evidence",
        title: "System continuity: different worlds, one navigation",
        items: [
          {
            title: "Persistent navigation across different visual worlds",
            detail: "Projects can use dramatically different artwork, imagery, and visual identity — OBSG's saturated blue, DOHWA's editorial monochrome. The persistent navigation and contact system provide a stable layer across those different worlds, so projects can change while the system stays recognizable.",
            references: [
              {
                label: "Contact",
                detail: "Minimal contact experience with the same persistent navigation and visual system.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/contact-persistent-nav.jpg", alt: "Contact page with persistent navigation and a single email call-to-action" },
                ],
              },
              {
                label: "About",
                detail: "Artist biography and press interview, sharing the same navigation and visual system as every other project world.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/about-artist-bio.jpg", alt: "About page with artist biography and a Chosun Daily interview link" },
                ],
              },
            ],
          },
          {
            title: "Responsive design: desktop ↔ mobile",
            detail: "Mobile was part of the original design scope, not an automatic Webflow reflow. The same project hierarchy, navigation, and content relationships carry over to mobile: OBSG's quote, description, Concerts, and Albums sections stack into a single scrolling column instead of desktop's side-by-side rows; DOHWA's album detail keeps its editorial description and streaming links, and Related Works becomes a swipeable single-column sequence instead of a four-across grid. The persistent navigation collapses into a compact bottom bar that stays available throughout.",
            references: [
              {
                label: "OBSG — mobile",
                detail: "Quote and description, Concerts, and Albums stacked into one scrolling column.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/obsg-mobile-overview.jpg", alt: "OBSG project page on mobile showing the quote, description, and start of Concerts", stage: "Overview" },
                  { src: "/case-studies/lee-heemoon/obsg-mobile-concerts-albums.jpg", alt: "OBSG project page on mobile scrolled to Concerts and the start of Albums", stage: "Concerts → Albums" },
                  { src: "/case-studies/lee-heemoon/obsg-mobile-concert-gallery.jpg", alt: "OBSG concert photo gallery on mobile", stage: "Concert gallery" },
                ],
              },
              {
                label: "DOHWA — mobile",
                detail: "Artist portrait, album detail, and Related Works as a single-column sequence.",
                type: "screenshot",
                previewImages: [
                  { src: "/case-studies/lee-heemoon/dohwa-mobile-artist-portrait.jpg", alt: "DOHWA project page on mobile showing the artist portrait transitioning into album detail", stage: "Artist portrait" },
                  { src: "/case-studies/lee-heemoon/dohwa-mobile-album-detail.jpg", alt: "DOHWA album detail description on mobile", stage: "Album detail" },
                  { src: "/case-studies/lee-heemoon/dohwa-mobile-related-works.jpg", alt: "DOHWA Related Works section on mobile as a single-column sequence", stage: "Related Works" },
                ],
              },
            ],
          },
        ],
      },
      {
        id: "heemoon-design-system",
        type: "designSystem",
        label: "Evidence",
        title: "From a live site to a design system",
        body:
          "After two years of new projects, teasers and pages, I extracted the site's visual rules directly from its production code into a design system: one brand colour, square blue blocks for text against round cards for images, Poppins and NanumSquareRound with a custom icon font for arrows and language labels, and eight components documented from the live pages.",
        system: "lee-heemoon",
      },
      {
        id: "heemoon-ownership",
        type: "summary",
        tone: "inverted",
        label: "Ownership",
        title: "Designed, built, and maintained",
        body:
          "I designed and built the website directly in Webflow and have continued managing it in collaboration with Ewon Art since 2024. New projects, performances, albums, and promotional priorities continue to enter the system — the website functions as an evolving publishing platform rather than a finished, one-off deliverable. In 2026 its visual rules became a documented design system, extracted from the live code.",
        signals: ["2024 — Present", "Ewon Art Company, Korea", "Design → Build → Launch → Maintain → Systematize"],
      },
      {
        id: "heemoon-lens",
        type: "perspectiveLens",
        label: "Perspective Lens",
        title: "How the case reads by audience",
        lenses: [
          {
            audience: "Recruiter",
            takeaway: "Shows more than visual website design: UX thinking, information architecture, responsive design, stakeholder collaboration, implementation, and ongoing ownership in one project.",
          },
          {
            audience: "Design Director",
            takeaway: "The strongest evidence is the connection between concept and interaction — the artist's multiple identities becoming a project-based taxonomy, then a 360° spatial navigation.",
          },
          {
            audience: "Engineering Manager",
            takeaway: "Demonstrates that the designer also implemented and maintains the production system in Webflow, without overstating engineering complexity beyond what the evidence supports.",
          },
          {
            audience: "Potential Client",
            takeaway: "Translates brand identity, content complexity, and a real business requirement (promotional priority) into a maintainable production website.",
          },
          {
            audience: "Future Self",
            takeaway: "The architecture stays scalable — new projects can be added without inventing new top-level categories or restructuring the site.",
          },
        ],
      },
      {
        id: "heemoon-next",
        type: "nextQuestions",
        label: "Next Questions",
        title: "Continue exploring",
        questions: ["Show me the SaaS Admin Redesign case.", "Show me the AI Workflow case.", "Who are you?", "What can you build for me?"],
      },
      {
        id: "heemoon-related-work",
        type: "workShowcase",
        label: "Related Work",
        title: "Where this shows up",
      },
    ],
    relatedCards: [
      {
        id: "heemoon-ask-thinking",
        type: "Ask",
        title: "How I think",
        reason: "Connect this case back to the reusable thinking model.",
        targetQuestion: "Who are you?",
      },
      {
        id: "heemoon-case-saas",
        type: "Case",
        title: "SaaS Admin Redesign",
        reason: "Compare with a structure-first, information-architecture case.",
        targetQuestion: "Show me the SaaS Admin Redesign case.",
      },
      {
        id: "heemoon-case-jira",
        type: "Case",
        title: "AI Workflow",
        reason: "See a workflow-automation case alongside this product-ownership one.",
        targetQuestion: "Show me the AI Workflow case.",
      },
    ],
    evidenceReferences: [
      { label: "360° Projects carousel", detail: "Circular carousel with the active project centered; persistent navigation stays available underneath.", type: "screenshot" },
      { label: "OBSG project overview", detail: "Project description, Concerts, and Albums living inside one Project.", type: "screenshot" },
      { label: "DOHWA album detail", detail: "Album identity, editorial description, and streaming platform links.", type: "screenshot" },
      { label: "Related works", detail: "Adjacent OBSG releases surfaced below the album.", type: "screenshot" },
      { label: "What's New / Homepage", detail: "Featured current media with persistent navigation.", type: "screenshot" },
      { label: "Contact", detail: "Minimal contact experience with the same persistent navigation system.", type: "screenshot" },
    ],
    followUpQuestions: ["Show me the SaaS Admin Redesign case.", "Show me the AI Workflow case.", "Who are you?"],
  },
];

export const fallbackQuestion: QuestionNode = {
  id: "custom-exploration",
  question: "Custom exploration",
  intent: "Answer an open question with the available static knowledge model.",
  category: "Principles",
  answerTitle: "Custom exploration",
  answerBlocks: [
    {
      id: "custom-summary",
      type: "summary",
      label: "Summary",
      title: "This prototype can route custom questions into a structured answer shell.",
      body:
        "A real AI layer would retrieve the relevant cases, logs, and evidence. In this static v0.1, custom prompts demonstrate the same presentation model with a generic but inspectable response.",
      signals: ["Static mock", "Structured response", "Future retrieval layer"],
    },
    {
      id: "custom-lens",
      type: "perspectiveLens",
      label: "Perspective Lens",
      title: "How to evaluate this response shell",
      lenses: sharedLens,
    },
    {
      id: "custom-next",
      type: "nextQuestions",
      label: "Next Questions",
      title: "More grounded paths",
      questions: ["Who are you?", "What can you build for me?", "Show me the SaaS Admin Redesign case."],
    },
  ],
  relatedCards: [
    {
      id: "custom-identity",
      type: "Ask",
      title: "Who are you?",
      reason: "Return to the strongest static identity response.",
      targetQuestion: "Who are you?",
    },
  ],
  evidenceReferences: [],
  followUpQuestions: ["Who are you?"],
};

export function resolveQuestion(input: string): QuestionNode {
  const normalized = input.trim().toLowerCase();
  const exact = questionBank.find((node) => node.question.toLowerCase() === normalized);
  if (exact) return exact;

  const starter = starterQuestions.find((node) => node.question.toLowerCase() === normalized);
  if (starter) {
    return questionBank.find((node) => node.id === starter.id) ?? fallbackQuestion;
  }

  if (
    ["service", "offer", "hire", "build for me", "work together", "studio", "freelance", "vibe"].some((keyword) =>
      normalized.includes(keyword),
    )
  ) {
    return questionBank.find((node) => node.id === "studio-services") ?? fallbackQuestion;
  }
  if (normalized.includes("who") || normalized.includes("identity")) {
    return questionBank.find((node) => node.id === "who-are-you") ?? fallbackQuestion;
  }
  if (normalized.includes("philosophy") || normalized.includes("principle")) {
    return questionBank.find((node) => node.id === "design-philosophy") ?? fallbackQuestion;
  }
  if (normalized.includes("meeting") || normalized.includes("case")) {
    return questionBank.find((node) => node.id === "meeting-room-redesign") ?? fallbackQuestion;
  }
  if (normalized.includes("saas") || normalized.includes("admin") || normalized.includes("workspace manager")) {
    return questionBank.find((node) => node.id === "saas-admin-redesign") ?? fallbackQuestion;
  }
  if (normalized.includes("jira") || normalized.includes("automation") || normalized.includes("hackathon")) {
    return questionBank.find((node) => node.id === "jira-automation") ?? fallbackQuestion;
  }
  if (normalized.includes("heemoon") || normalized.includes("hee-moon") || normalized.includes("webflow") || normalized.includes("ewon")) {
    return questionBank.find((node) => node.id === "lee-heemoon") ?? fallbackQuestion;
  }

  return {
    ...fallbackQuestion,
    id: `custom-${normalized.replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "question"}`,
    question: input.trim(),
  };
}
