"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { EditorialHome, Topbar, type HomeSectionId } from "@/components/editorial-home";
import { AnswerBlockRenderer, HeroMediaBlock, Pills } from "@/components/knowledge-blocks";
import {
  resolveQuestion,
  starterQuestions,
  type QuestionNode,
} from "@/data/portfolio-response";

type ComposerState = "idle" | "disabled";
type TreeNode = QuestionNode & {
  instanceId: string;
  state: "current" | "answered";
};

const AUTO_COLLAPSE_MS = 10000;

export function ConversationWorkspace() {
  const [activeQuestion, setActiveQuestion] = useState<QuestionNode | null>(null);
  const [history, setHistory] = useState<TreeNode[]>([]);
  const [isTreeOpen, setIsTreeOpen] = useState(false);
  const [composerState, setComposerState] = useState<ComposerState>("idle");
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const answerTopRef = useRef<HTMLDivElement | null>(null);
  const hasConversation = activeQuestion !== null;

  const knowledgeMapGroups = useMemo(() => {
    const workCases = starterQuestions.filter((starter) => starter.category === "Work");

    return [
      {
        label: "Start",
        items: [{ id: "start", label: "Design philosophy", question: null as string | null }],
      },
      {
        label: "Identity",
        items: [{ id: "who-are-you", label: "Who are you", question: "Who are you?" as string | null }],
      },
      {
        label: "Services",
        items: [
          { id: "studio-services", label: "What I can build for you", question: "What can you build for me?" as string | null },
        ],
      },
      {
        label: "Works",
        items: workCases.map((starter) => ({
          id: starter.id,
          label: starter.question,
          question: starter.question as string | null,
        })),
      },
    ];
  }, []);

  useEffect(() => {
    if (!isTreeOpen || history.length === 0) return;
    if (collapseTimer.current) clearTimeout(collapseTimer.current);

    collapseTimer.current = setTimeout(() => {
      setIsTreeOpen(false);
    }, AUTO_COLLAPSE_MS);

    return () => {
      if (collapseTimer.current) clearTimeout(collapseTimer.current);
    };
  }, [isTreeOpen, history.length, activeQuestion?.id]);

  useEffect(() => {
    if (!activeQuestion || !answerTopRef.current) return;

    answerTopRef.current.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [activeQuestion]);

  function goHome() {
    setActiveQuestion(null);
    setComposerState("idle");
    setIsTreeOpen(false);
    window.scrollTo({ top: 0 });
  }

  function navigateToSection(section: HomeSectionId) {
    const scroll = () => document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });

    if (!hasConversation) {
      scroll();
      return;
    }

    goHome();
    requestAnimationFrame(() => requestAnimationFrame(scroll));
  }

  function activateQuestion(questionText: string) {
    const trimmed = questionText.trim();
    if (!trimmed || composerState === "disabled") return;

    const activeElement = document.activeElement as HTMLElement | null;
    activeElement?.blur();

    const resolved = resolveQuestion(trimmed);
    setIsTreeOpen(true);
    setComposerState("disabled");
    setActiveQuestion(resolved);
    setHistory((current) => {
      const answered = current.map((node) => ({ ...node, state: "answered" as const }));
      return [
        ...answered,
        {
          ...resolved,
          question: trimmed,
          instanceId: `${resolved.id}-${Date.now()}`,
          state: "current",
        },
      ];
    });
  }

  function handlePresentationComplete() {
    if (!answerTopRef.current) {
      setComposerState("idle");
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        answerTopRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        setComposerState("idle");
      });
    });
  }

  return (
    <main className="min-h-screen bg-paper text-ink">
      {hasConversation ? <div ref={answerTopRef} className="answer-top-anchor" /> : null}
      <Topbar onNavigate={navigateToSection} onHome={goHome} isHome={!hasConversation} />

      {hasConversation ? (
        <FloatingQuestionTree
          groups={knowledgeMapGroups}
          activeQuestionId={activeQuestion?.id ?? null}
          isHome={false}
          isOpen={isTreeOpen}
          onSelectQuestion={activateQuestion}
          onGoHome={goHome}
          onToggle={() => setIsTreeOpen((current) => !current)}
        />
      ) : null}

      {hasConversation ? (
        <section className="main-content min-h-screen min-w-0 px-5 pt-2 md:px-8 lg:px-10">
          <AnswerWorkspace
            key={activeQuestion.id}
            question={activeQuestion}
            onPresentationComplete={handlePresentationComplete}
            onSelectQuestion={activateQuestion}
          />
        </section>
      ) : (
        <EditorialHome onSelectQuestion={activateQuestion} />
      )}
    </main>
  );
}

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: EDITORIAL_EASE, delay },
  };
}

function HeroLine({ index, delay, children }: { index: string; delay: number; children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.04em]">
      <motion.span
        initial={{ y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE, delay }}
        className="flex items-start gap-[0.12em]"
      >
        <span className="mt-[0.5em] font-sans text-[11px] font-semibold tracking-normal md:mt-[0.4em] md:text-sm">{index}</span>
        <span>{children}</span>
      </motion.span>
    </span>
  );
}

function AnswerWorkspace({
  onPresentationComplete,
  question,
  onSelectQuestion,
}: {
  onPresentationComplete: () => void;
  question: QuestionNode;
  onSelectQuestion: (question: string) => void;
}) {
  const answerBlocks = useMemo(
    () => question.answerBlocks.filter((block) => block.type !== "perspectiveLens"),
    [question.answerBlocks],
  );

  useEffect(() => {
    onPresentationComplete();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id]);

  const starter = starterQuestions.find((item) => item.id === question.id);
  const workCases = starterQuestions.filter((item) => item.category === "Work");
  const caseIndex = workCases.findIndex((item) => item.id === question.id);
  const caseLabel = caseIndex >= 0 ? `Case ${String(caseIndex + 1).padStart(2, "0")}` : question.category;
  const fullWidthBlocks = new Set(["serviceStack", "designSystem", "evidence", "designReasoning", "workShowcase", "nextQuestions", "processStrip", "careerEvolution"]);

  return (
    <div className="mx-auto max-w-[1280px] pb-20">
      <motion.div
        {...fadeUp(0.05)}
        className="mt-8 flex items-end justify-between gap-6 border-b-2 border-black pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-black md:mt-10"
      >
        <span>
          {caseIndex >= 0 ? `${question.category} — ${caseLabel}` : question.category}
        </span>
        <span className="hidden min-w-0 truncate md:inline">Q: {question.question}</span>
        <span>{starter?.year ?? "Vol. 2026"}</span>
      </motion.div>

      <h1 className="mt-6 font-title text-[clamp(44px,9.5vw,152px)] font-semibold uppercase leading-[0.88] tracking-[-0.045em] text-black">
        <HeroLine index={caseIndex >= 0 ? String(caseIndex + 1).padStart(2, "0") : "—"} delay={0.1}>
          {question.answerTitle}
        </HeroLine>
      </h1>

      <div className="mt-8 grid gap-6 border-t border-black pt-6 md:grid-cols-12">
        <motion.p {...fadeUp(0.35)} className="font-serif text-2xl italic leading-[1.12] text-black md:col-span-7 md:text-4xl">
          {question.intent}
        </motion.p>
        {starter?.tags ? (
          <motion.div {...fadeUp(0.5)} className="md:col-span-4 md:col-start-9">
            <Pills items={starter.tags} />
          </motion.div>
        ) : null}
      </div>

      {question.heroMedia ? <HeroMediaBlock
          media={question.heroMedia}
          fallbackTitle={starter?.thumbnailLabel ?? question.answerTitle}
          fallbackImage={starter?.thumbnail}
        /> : null}

      <div className="mt-20 space-y-20 md:space-y-28">
        {answerBlocks.map((block) => (
          <div
            key={block.id}
            className={fullWidthBlocks.has(block.type) || (block.type === "summary" && block.tone === "inverted") ? "" : "max-w-5xl"}
          >
            <AnswerBlockRenderer block={block} delay={0.18} onQuestionSelect={onSelectQuestion} currentQuestionId={question.id} />
          </div>
        ))}
      </div>
    </div>
  );
}

function FloatingQuestionTree({
  groups,
  activeQuestionId,
  isHome,
  isOpen,
  onSelectQuestion,
  onGoHome,
  onToggle,
}: {
  groups: { label: string; items: { id: string; label: string; question: string | null }[] }[];
  activeQuestionId: string | null;
  isHome: boolean;
  isOpen: boolean;
  onSelectQuestion: (question: string) => void;
  onGoHome: () => void;
  onToggle: () => void;
}) {
  return (
    <div className="fixed bottom-4 right-4 z-30 md:bottom-7 md:right-7">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.aside
            key="question-tree-panel"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="max-h-[calc(100vh-32px)] w-[min(340px,calc(100vw-32px))] overflow-y-auto rounded-[26px] bg-white/78 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-black">Knowledge Map</div>
                <p className="mt-2 text-xs leading-5 text-zinc-500">Explore any part of Portfolio OS.</p>
              </div>
              <button
                onClick={onToggle}
                className="rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-200"
                type="button"
              >
                Hide
              </button>
            </div>

            <nav className="mt-6 space-y-5" aria-label="Site navigation">
              {groups.map((group) => (
                <div key={group.label}>
                  <div className="flex items-center gap-2 px-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-400">{group.label}</div>
                    <div className="h-px flex-1 bg-zinc-200/80" />
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {group.items.map((item) => {
                      const isCurrent = item.question === null ? isHome : item.id === activeQuestionId;

                      return (
                        <button
                          key={item.id}
                          onClick={() => (item.question === null ? onGoHome() : onSelectQuestion(item.question))}
                          className={`group block w-full rounded-[18px] px-3 py-2.5 text-left text-sm transition ${
                            isCurrent ? "bg-black text-white" : "bg-white/55 text-zinc-700 hover:bg-zinc-100"
                          }`}
                          type="button"
                          data-state={isCurrent ? "current" : "default"}
                        >
                          <span className="flex items-start gap-2">
                            <span
                              className={`mt-1.5 size-2 rounded-full ${
                                isCurrent ? "bg-white" : "bg-zinc-300 group-hover:bg-zinc-500"
                              }`}
                            />
                            <span>
                              <span className="block leading-5">{item.label}</span>
                              {isCurrent ? <span className="mt-1 block text-[11px] text-white/60">You are here</span> : null}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>
          </motion.aside>
        ) : (
          <motion.button
            key="question-tree-handle"
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={onToggle}
            className="rounded-full bg-black px-5 py-3 text-sm font-medium text-white shadow-[0_12px_35px_rgba(0,0,0,0.16)]"
            type="button"
          >
            Knowledge Map
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
