"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.19, 1, 0.22, 1] as const;
const MAIL = "send@jinwh.com";

export const HOME_SECTIONS = [
  { id: "work", label: "Work" },
  { id: "practice", label: "Practice" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]["id"];

type EditorialCase = {
  id: string;
  /** Opens the case page; cases without one render without a link. */
  question?: string;
  meta: string[];
  title: string;
  accent: string;
  description: string;
  tags: string[];
  visual: ReactNode;
};

const MARQUEE_ITEMS = [
  "B2B SaaS",
  "Design Systems",
  "Admin Interfaces",
  "Brand Identity",
  "AI Workflows",
  "Design Engineering",
  "Editorial Design",
];

const CASES: EditorialCase[] = [
  {
    id: "saas-admin-redesign",
    question: "Show me the SaaS Admin Redesign case.",
    meta: ["2023–2026", "Lead Product Designer (Admin)"],
    title: "LIZ Smart Office:",
    accent: "SaaS admin redesign",
    description:
      "Complex admin interfaces and a design system for a B2B SaaS platform. Structure first, decoration last, so dense data stays calm to work with.",
    tags: ["B2B SaaS", "Design system", "Admin UX"],
    visual: (
      <img
        src="/case-studies/saas-admin-redesign/hero-poster.jpg"
        alt="LIZ Smart Office floorplan and resource-management interface"
        className="h-full w-full object-cover"
      />
    ),
  },
  {
    id: "meeting-room-redesign",
    question: "Show me the Connected Experience Design case.",
    meta: ["2023–2026", "Product Design"],
    title: "Connected",
    accent: "Experience",
    description:
      "A tablet room display turned into a live coordination interface: real-time availability, booking buffers and admin-defined rules, readable from across the hallway.",
    tags: ["Workplace UX", "Tablet interface", "Timeline design"],
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-[#dfe3ec] p-[8%]">
        <img
          src="/artifacts/meeting-room-timeline-meeting-current.png"
          alt="Meeting Room App timeline showing an active meeting as not bookable"
          className="max-h-full w-full rounded-[6px] object-contain shadow-[0_24px_60px_rgba(20,30,60,0.18)]"
        />
      </div>
    ),
  },
  {
    id: "jira-automation",
    question: "Show me the AI Workflow case.",
    meta: ["AI Workflow", "Hackathon prototype"],
    title: "Figma → Jira,",
    accent: "with AI",
    description:
      "A prototype workflow that turns design-system changes in Figma into structured, ready-to-build Jira tickets: handoff without the copy-paste.",
    tags: ["AI workflow", "Design ops", "Automation"],
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-[#ece5d8]">
        <div className="flex w-[82%] items-center gap-3.5">
          {["Figma", "Jira"].map((tool, index) => (
            <div key={tool} className="contents">
              {index === 1 ? <span className="flex-none text-[34px] text-accent">→</span> : null}
              <div className="flex-1 rounded-xl bg-[#fbfaf6] p-[18px] shadow-[0_18px_44px_rgba(60,45,20,0.14)]">
                <small className="mb-2.5 block text-[11px] uppercase tracking-[0.14em] text-[#8a7c5f]">{tool}</small>
                <i className={`mb-2 block h-[9px] rounded-[5px] ${index === 0 ? "w-[78%] bg-accent" : "bg-[#e3dac7]"}`} />
                <i className={`mb-2 block h-[9px] rounded-[5px] ${index === 1 ? "w-[78%] bg-accent" : "bg-[#e3dac7]"}`} />
                <i className="mb-2 block h-[9px] w-[60%] rounded-[5px] bg-[#e3dac7]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "lee-heemoon",
    question: "Show me the Artist's Digital Archive case.",
    meta: ["2020–Present", "Live since 2024"],
    title: "Lee Heemoon:",
    accent: "artist's digital archive",
    description:
      "A living archive for a Korean artist, built to grow: new work, new stages, one place to hold them, and now its own design system.",
    tags: ["Art direction", "Design system", "Web"],
    visual: (
      <video
        className="h-full w-full object-cover"
        src="/case-studies/lee-heemoon/lee-heemoon-360-carousel.mp4"
        poster="/case-studies/lee-heemoon/lee-heemoon-360-carousel-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        aria-label="The Lee Heemoon website's 360-degree Projects carousel"
      />
    ),
  },
  {
    id: "coach-finder-filter",
    question: "Show me the Filter-First Matching case.",
    meta: ["Concept"],
    title: "Filter-First",
    accent: "Matching",
    description: "A matching concept that starts with filters, not feeds. Intent before browsing: fewer options, better ones.",
    tags: ["Concept", "Mobile UX", "Filter design"],
    visual: (
      <div className="flex h-full w-full items-center justify-center bg-[#e7ded6] p-[6%]">
        <img
          src="/case-studies/coach-finder-filter/hero.jpg"
          alt="Coach-finder app home screen with filter pills"
          className="max-h-full w-auto rounded-[18px] object-contain shadow-[0_24px_60px_rgba(70,50,35,0.18)]"
        />
      </div>
    ),
  },
  {
    id: "manon",
    meta: ["2024–Present", "Berlin"],
    title: "Manon Brasserie:",
    accent: "QR lunch-menu operations",
    description:
      "A French brasserie in Berlin: website, identity details, and a QR lunch menu the team can swap weekly without touching the code.",
    tags: ["Hospitality", "Web", "Operations"],
    visual: (
      <div className="flex h-full w-full items-center justify-center gap-[clamp(20px,4vw,44px)] bg-[#f1ead9]">
        <div>
          <div className="font-title text-[clamp(34px,4.2vw,54px)] leading-none text-[#26332a]">MANON</div>
          <div className="mt-3 text-[11px] uppercase tracking-[0.32em] text-[#7d7460]">Brasserie Nouvelle · Berlin</div>
        </div>
        <div aria-hidden="true" className="grid grid-cols-5 gap-1 rounded-lg bg-[#fbf8ef] p-3.5 shadow-[0_16px_40px_rgba(60,50,25,0.14)]">
          {"1101110101011001001111010".split("").map((cell, index) => (
            <i key={index} className={`size-3.5 ${cell === "1" ? "bg-[#26332a]" : ""}`} />
          ))}
        </div>
      </div>
    ),
  },
];

const PRACTICE = [
  {
    idx: "i.",
    title: "Identity",
    body: "How a product looks and speaks before anyone clicks anything.",
    items: ["Brand identity", "Art direction", "Editorial design"],
  },
  {
    idx: "ii.",
    title: "Product",
    body: "Complex B2B interfaces made legible: structure, hierarchy, calm.",
    items: ["B2B SaaS & admin UX", "Design systems", "Dashboards & data"],
  },
  {
    idx: "iii.",
    title: "Code",
    body: "Design that survives contact with production: built, not just drawn.",
    items: ["Design engineering", "AI-assisted builds", "Prototypes that ship"],
  },
];

const TIMELINE = [
  {
    when: "2027 →",
    where: "Independent",
    what: "Freelance product & identity design, 2–4 days a week, based in Berlin, working remotely worldwide.",
  },
  {
    when: "2023–2026",
    where: "LIZ Smart Office",
    what: "Lead Product Designer (Admin): SaaS platform, admin interfaces, design system.",
  },
  {
    when: "5 years",
    where: "Pyrexx",
    what: "Started freelance with the website and quotation-portal redesign, then joined in-house for product design.",
  },
];

const label = "text-[13px] uppercase tracking-[0.1em] text-muted";

/** Shared top bar: on the home page the links scroll to sections, elsewhere they lead back to them. */
export function Topbar({
  onNavigate,
  onHome,
  isHome,
}: {
  onNavigate: (section: HomeSectionId) => void;
  onHome: () => void;
  isHome: boolean;
}) {
  return (
    <header className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-line px-5 pb-2.5 pt-[18px] text-[13px] uppercase tracking-[0.08em] md:flex-nowrap md:px-[clamp(20px,5vw,72px)] md:py-[22px]">
      <button type="button" onClick={onHome} className="font-title text-[19px] uppercase tracking-[0.06em] text-ink" aria-label="Home">
        Woohyung Jin
      </button>
      <nav aria-label="Sections" className="order-3 flex w-full justify-between md:order-none md:w-auto md:gap-1.5">
        {!isHome ? (
          <button type="button" onClick={onHome} className="inline-flex min-h-9 items-center px-1 py-2.5 text-ink md:px-3">
            ← Index
          </button>
        ) : null}
        {HOME_SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigate(section.id)}
            className="inline-flex min-h-9 items-center px-1 py-2.5 uppercase text-muted transition-colors hover:text-ink md:px-3"
          >
            {section.label}
          </button>
        ))}
      </nav>
      <span className="hidden items-center gap-2 text-muted md:inline-flex">
        <span className="availability-dot size-2 flex-none rounded-full bg-[#2e9e5b]" />
        Available Jan 2027
      </span>
    </header>
  );
}

function Reveal({ children, className = "", as = "div" }: { children: ReactNode; className?: string; as?: "div" | "article" }) {
  const reduced = useReducedMotion();
  const Component = as === "article" ? motion.article : motion.div;

  return (
    <Component
      className={className}
      initial={reduced ? false : { opacity: 0.15, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px 22% 0px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      {children}
    </Component>
  );
}

function SectionHead({ title, accent, aside }: { title: string; accent: string; aside: string }) {
  return (
    <Reveal className="mb-[clamp(40px,7vh,80px)] flex flex-wrap items-baseline justify-between gap-5">
      <h2 className="m-0 font-title text-[clamp(46px,7vw,88px)] uppercase leading-[0.98] text-ink">
        {title} <span className="text-accent">{accent}</span>
      </h2>
      <span className="text-sm uppercase tracking-[0.12em] text-muted">{aside}</span>
    </Reveal>
  );
}

function MailLink({ big = false }: { big?: boolean }) {
  if (big) {
    return (
      <a
        href={`mailto:${MAIL}`}
        className="inline-flex min-h-14 items-center gap-3.5 bg-[linear-gradient(currentColor,currentColor)] bg-[length:100%_2px] bg-[position:0_100%] bg-no-repeat font-title text-[clamp(30px,5.4vw,68px)] uppercase text-ink no-underline transition-[color,background-size] duration-500 [transition-timing-function:cubic-bezier(.19,1,.22,1)] hover:bg-[length:0%_2px] hover:text-accent"
      >
        {MAIL} <span aria-hidden="true">↗</span>
      </a>
    );
  }

  return (
    <a
      href={`mailto:${MAIL}`}
      className="group mt-3.5 inline-flex min-h-11 items-center gap-2.5 border-b border-ink pb-0.5 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink no-underline transition-colors hover:border-accent hover:text-accent"
    >
      {MAIL}
      <span className="transition-transform duration-300 group-hover:-translate-y-[3px] group-hover:translate-x-[3px]">↗</span>
    </a>
  );
}

function CaseRow({ item, index, onOpen }: { item: EditorialCase; index: number; onOpen: (question: string) => void }) {
  const flip = index % 2 === 1;
  const visualClass = `group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] text-left ${flip ? "md:order-2" : ""}`;
  const visualInner = (
    <>
      <span className="absolute inset-0 block transition-transform duration-700 [transition-timing-function:cubic-bezier(.19,1,.22,1)] group-hover:scale-[1.035]">
        {item.visual}
      </span>
      {item.question ? (
        <span className="absolute bottom-[18px] right-[18px] flex size-11 items-center justify-center rounded-full bg-ink text-lg text-[var(--bg)] transition duration-300 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          ↗
        </span>
      ) : null}
    </>
  );

  return (
    <Reveal
      as="article"
      className="grid items-center gap-[26px] border-t border-line py-[clamp(36px,6vh,64px)] last:border-b md:grid-cols-[7fr_5fr] md:gap-[clamp(28px,5vw,80px)]"
    >
      {item.question ? (
        <button type="button" className={visualClass} onClick={() => onOpen(item.question!)} aria-label={`Open the ${item.title} ${item.accent} case`}>
          {visualInner}
        </button>
      ) : (
        <div className={visualClass}>{visualInner}</div>
      )}
      <div>
        <div className="mb-[18px] flex flex-wrap gap-3.5 text-[13px] uppercase tracking-[0.1em] text-muted">
          <span className="font-semibold text-accent">{String(index + 1).padStart(2, "0")}</span>
          {item.meta.map((entry) => (
            <span key={entry}>{entry}</span>
          ))}
        </div>
        <h3 className="mb-4 font-title text-[clamp(34px,4vw,54px)] uppercase leading-[1.04] text-ink">
          {item.question ? (
            <button type="button" onClick={() => onOpen(item.question!)} className="text-left uppercase">
              {item.title} <span className="text-accent">{item.accent}</span>
            </button>
          ) : (
            <>
              {item.title} <span className="text-accent">{item.accent}</span>
            </>
          )}
        </h3>
        <p className="mb-[22px] max-w-[42ch] text-[15px] leading-[1.65] text-muted">{item.description}</p>
        <ul className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li key={tag} className="rounded-full border border-line px-3.5 py-1.5 text-xs uppercase tracking-[0.07em] text-muted">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

export function EditorialHome({ onSelectQuestion }: { onSelectQuestion: (question: string) => void }) {
  const reduced = useReducedMotion();
  const marquee = MARQUEE_ITEMS.map((item) => (
    <span key={item} className="whitespace-nowrap px-7 font-title text-[22px] uppercase tracking-[0.05em] text-ink">
      {item} <i className="not-italic text-[15px] text-accent">✳</i>
    </span>
  ));

  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-[clamp(20px,5vw,72px)]">
      <div className="pb-[clamp(48px,8vh,96px)] pt-[clamp(56px,10vh,120px)]">
        <div className={`mb-[clamp(28px,5vh,56px)] flex flex-wrap justify-between gap-4 ${label}`}>
          <span>Independent Product &amp; Identity Designer</span>
          <span>Berlin, Studio of One</span>
        </div>
        <h1 className="m-0 font-title text-[clamp(64px,13vw,192px)] uppercase leading-[0.98] text-ink">
          {[
            <>
              Identity <span className="align-[0.1em] font-sans text-[0.68em] font-medium text-accent">→</span>
            </>,
            <>
              Product <span className="align-[0.1em] font-sans text-[0.68em] font-medium text-accent">→</span>
            </>,
            <span className="text-accent">Code.</span>,
          ].map((line, index) => (
            <span key={index} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <motion.span
                className="block"
                initial={reduced ? false : { y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1, ease: EASE, delay: index * 0.12 }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>
        <div className="mt-[clamp(40px,7vh,72px)] grid items-start gap-8 md:grid-cols-[1.2fr_0.8fr]">
          <p className="m-0 max-w-[36ch] text-[clamp(17px,1.9vw,22px)] font-medium leading-[1.5] text-ink">
            I design <span className="text-accent">complex products</span> people can actually use: B2B SaaS, design systems and
            admin interfaces, from first identity to shipped code.
          </p>
          <div className="grid justify-items-start gap-1.5 text-[13px] uppercase leading-[1.7] tracking-[0.07em] text-muted">
            <span className="font-medium text-ink">Freelance from January 2027</span>
            <span>2–4 days / week · Based in Berlin, working remotely worldwide</span>
            <span>Working in English &amp; German · Korean native</span>
            <MailLink />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="-mx-5 overflow-hidden border-y border-line py-[18px] md:mx-0">
        <div className="marquee-track flex w-max">
          {marquee}
          {marquee}
        </div>
      </div>

      <section id="work" className="scroll-mt-6 pt-[clamp(72px,12vh,140px)]">
        <SectionHead title="Selected" accent="work" aside={`( ${String(CASES.length).padStart(2, "0")} ) · 2020 → 2026`} />
        {CASES.map((item, index) => (
          <CaseRow key={item.id} item={item} index={index} onOpen={onSelectQuestion} />
        ))}
      </section>

      <section id="practice" className="scroll-mt-6 pt-[clamp(72px,12vh,140px)]">
        <SectionHead title="One practice," accent="three moves" aside="Identity → Product → Code" />
        <Reveal className="grid border-t border-line md:grid-cols-3">
          {PRACTICE.map((move, index) => (
            <article
              key={move.title}
              className={`border-b border-line pb-[clamp(36px,5vh,56px)] pr-[clamp(20px,3vw,40px)] pt-[clamp(28px,4vh,44px)] ${
                index > 0 ? "md:border-l md:pl-[clamp(20px,3vw,40px)]" : ""
              }`}
            >
              <span className="font-title text-xl tracking-[0.04em] text-accent">{move.idx}</span>
              <h3 className="mb-3 mt-3.5 font-title text-[clamp(32px,3.4vw,44px)] uppercase text-ink">{move.title}</h3>
              <p className="mb-5 max-w-[32ch] text-[15px] leading-[1.65] text-muted">{move.body}</p>
              <ul className="grid gap-[9px] text-[13px] uppercase tracking-[0.06em] text-ink">
                {move.items.map((entry) => (
                  <li key={entry}>
                    <span className="text-muted">– </span>
                    {entry}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
        <Reveal className="mt-8">
          <button
            type="button"
            onClick={() => onSelectQuestion("What can you build for me?")}
            className="group inline-flex items-center gap-2.5 border-b border-ink pb-0.5 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            How a project runs <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </Reveal>
      </section>

      <section id="about" className="scroll-mt-6 pt-[clamp(72px,12vh,140px)]">
        <SectionHead title="So" accent="far" aside="Berlin, Europe" />
        <Reveal className="border-t border-line">
          {TIMELINE.map((row) => (
            <div key={row.where} className="grid items-baseline gap-1 border-b border-line py-[26px] md:grid-cols-[180px_1fr_1.4fr] md:gap-6">
              <span className="font-title text-xl uppercase tracking-[0.04em] text-muted">{row.when}</span>
              <span className="font-title text-2xl uppercase tracking-[0.03em] text-ink">{row.where}</span>
              <span className="text-[15px] leading-[1.65] text-muted">{row.what}</span>
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-8">
          <button
            type="button"
            onClick={() => onSelectQuestion("Who are you?")}
            className="group inline-flex items-center gap-2.5 border-b border-ink pb-0.5 text-[15px] font-semibold uppercase tracking-[0.08em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            The full story <span className="transition-transform group-hover:translate-x-1">→</span>
          </button>
        </Reveal>
      </section>

      <section id="contact" className="scroll-mt-6 pb-[clamp(56px,9vh,100px)] pt-[clamp(90px,14vh,170px)]">
        <Reveal>
          <p className="mb-[22px] mt-0 text-sm uppercase tracking-[0.12em] text-muted">Next project: January 2027</p>
        </Reveal>
        <Reveal>
          <h2 className="mb-9 mt-0 max-w-[13ch] font-title text-[clamp(48px,8vw,116px)] uppercase leading-none text-ink">
            Have a product that needs <span className="text-accent">structure?</span>
          </h2>
        </Reveal>
        <Reveal>
          <MailLink big />
        </Reveal>
        <Reveal className="mt-[34px] flex flex-wrap gap-x-7 gap-y-2.5 text-[13px] uppercase tracking-[0.07em] text-muted">
          <span>2–4 days / week</span>
          <span>Based in Berlin, working remotely worldwide (CET)</span>
          <span>English &amp; German · Korean native</span>
        </Reveal>
      </section>

      <footer className="flex flex-wrap justify-between gap-4 border-t border-line pb-10 pt-[26px] text-xs uppercase tracking-[0.08em] text-muted">
        <span>© {new Date().getFullYear()} Woohyung Jin, Berlin</span>
        <span>Identity → Product → Code</span>
      </footer>
    </div>
  );
}
