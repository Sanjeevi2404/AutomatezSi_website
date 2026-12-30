"use client";

import React, { useState } from "react";
import {
  motion,
} from "framer-motion";
import {
  BookOpen,
  Bot,
  Briefcase,
  Building,
  Factory,
  GitBranch,
  GraduationCap,
  Headphones,
  Inbox,
  Layers,
  MessageCircle,
  Repeat,
  ShoppingBag,
  Users,
  Workflow,
} from "lucide-react";
import { INDUSTRY_USE_CASES } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

type IndustryItem = (typeof INDUSTRY_USE_CASES)[number];

const BENEFITS = [
  {
    title: "Organised Customer Conversations",
    description:
      "Keep every WhatsApp thread structured by account with clear visibility into customer history.",
    icon: Inbox,
    span: "lg:col-span-2",
  },
  {
    title: "Simplified Lead Management",
    description:
      "Capture enquiries cleanly and track each prospective customer from initial message to follow-up.",
    icon: Users,
    span: "lg:col-span-1",
  },
  {
    title: "Reduced Repetitive Work",
    description:
      "Automate routine greetings, detail collection, and contact updates so teams focus on meaningful conversations.",
    icon: Repeat,
    span: "lg:col-span-1",
  },
  {
    title: "Responsive Customer Assistance",
    description:
      "Provide attentive, relevant AI-assisted responses that help customers feel heard promptly.",
    icon: Bot,
    span: "lg:col-span-2",
  },
  {
    title: "Connected Business Processes",
    description:
      "Link WhatsApp communication, workflows, and contact records together inside one cohesive CRM.",
    icon: Workflow,
    span: "lg:col-span-1",
  },
  {
    title: "Improved Team Productivity",
    description:
      "Give teams shared clarity on customer context without switching between disconnected spreadsheets or phones.",
    icon: Layers,
    span: "lg:col-span-2",
  },
];

const INDUSTRY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  retail: ShoppingBag,
  realestate: Building,
  education: GraduationCap,
  manufacturing: Factory,
  professional: Briefcase,
  support: Headphones,
};

/* ---------- Book Cover (Right Panel Before Opening) ---------- */
function BookFrontCover({ onOpen }: { onOpen: () => void }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-3xl rounded-l-md border border-[#8B5CF6]/50 bg-gradient-to-br from-[#2E2060] via-[#17122F] to-[#080512] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.9),0_0_55px_rgba(139,92,246,0.28)]">
      {/* Spine crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-[#8B5CF6]/25 bg-gradient-to-r from-black/75 via-[#1F1742]/50 to-transparent"
      />
      {/* Stacked paper edge sheen on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-3 right-0 w-1.5 rounded-r bg-gradient-to-b from-[#8B5CF6]/50 via-[#DDD6FE]/35 to-[#8B5CF6]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#A855F7]/25 blur-[95px]"
      />

      <div className="relative z-10 flex items-center justify-between pl-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/45 bg-[#15102B]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C084FC]">
          <BookOpen className="h-3.5 w-3.5" /> Industry Playbook
        </span>
        <span className="text-[11px] font-medium text-[#C4B5FD]/80">
          {INDUSTRY_USE_CASES.length} Sectors
        </span>
      </div>

      <div className="relative z-10 my-auto pl-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#A855F7]/55 bg-gradient-to-br from-[#7A39EB] to-[#9333EA] shadow-[0_0_35px_rgba(139,92,246,0.45)]">
          <span className="font-display text-3xl font-bold text-white">A</span>
        </div>
        <h3 className="mt-7 font-display text-3xl font-bold leading-tight text-white lg:text-4xl">
          Meaningful Solutions for{" "}
          <span className="text-violet-gradient">Different Businesses.</span>
        </h3>
        <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B2ACC7]">
          Click to open the playbook and explore how each sector unites
          WhatsApp CRM, Workflow Automation, and AI Agents.
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#8B5CF6]/20 pl-4 pt-4">
        <span className="font-display text-xs uppercase tracking-[0.22em] text-[#C084FC]">
          AutomatezSI CRM
        </span>
        <span className="inline-flex items-center gap-2 text-xs font-medium text-[#F3E8FF]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#A855F7]" />
          Click to Open
        </span>
      </div>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onOpen();
        }}
        aria-label="Open industry playbook"
        className="absolute inset-0 z-20 cursor-pointer"
      />
    </div>
  );
}

/* ---------- Left Page (Industry Intro) ---------- */
function IndustryLeftPage({ item, chapter }: { item: IndustryItem; chapter: number }) {
  const Icon = INDUSTRY_ICONS[item.id] || Briefcase;

  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-3xl border border-r-0 border-[#8B5CF6]/28 bg-gradient-to-br from-[#1A1436] via-[#120D24] to-[#080512] p-7 lg:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/65 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 h-56 w-56 rounded-full bg-[#8B5CF6]/18 blur-[80px]"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
          Chapter 0{chapter}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-widest text-[#C4B5FD]/65">
          Use Case
        </span>
      </div>

      <div className="relative z-10 my-auto py-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/28 to-[#181330] text-[#C084FC] shadow-[0_0_28px_rgba(139,92,246,0.32)]">
          <Icon className="h-7 w-7" />
        </div>
        <h3 className="mt-6 font-display text-3xl font-bold tracking-tight text-white">
          {item.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-[#B5B0C9] lg:text-base">
          {item.summary}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#8B5CF6]/18 pt-4 text-[11px] text-[#C4B5FD]/70">
        <span>{chapter === 1 ? "Click Page 1 to close" : "AutomatezSI CRM Playbook"}</span>
        <span>Page {chapter * 2 - 1}</span>
      </div>
    </div>
  );
}

/* ---------- Right Page (WhatsApp, Workflows & AI) ---------- */
function IndustryRightPage({ item, chapter }: { item: IndustryItem; chapter: number }) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-3xl border border-l-0 border-[#8B5CF6]/28 bg-gradient-to-bl from-[#1F1742] via-[#130E26] to-[#090614] p-7 lg:p-9">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/65 to-transparent"
      />

      <div className="relative z-10 flex items-center justify-between">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
          Unified Capabilities
        </span>
        <span className="rounded-full border border-[#8B5CF6]/30 bg-[#15102B] px-2.5 py-0.5 text-[10px] font-medium text-[#DDD6FE]">
          {item.title}
        </span>
      </div>

      <div className="relative z-10 my-auto space-y-3.5 py-3">
        <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#140F28]/90 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#A855F7]">
            <MessageCircle className="h-4 w-4" />
            WhatsApp CRM
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#E6E1F5] lg:text-sm">
            {item.whatsapp}
          </p>
        </div>

        <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#140F28]/90 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C084FC]">
            <GitBranch className="h-4 w-4" />
            Workflows
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#E6E1F5] lg:text-sm">
            {item.workflow}
          </p>
        </div>

        <div className="rounded-2xl border border-[#8B5CF6]/25 bg-[#140F28]/90 p-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#DDD6FE]">
            <Bot className="h-4 w-4" />
            AI Agent
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[#E6E1F5] lg:text-sm">
            {item.ai}
          </p>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#8B5CF6]/18 pt-4 text-[11px] text-[#C4B5FD]/70">
        <span>Click to turn page</span>
        <span>Page {chapter * 2}</span>
      </div>
    </div>
  );
}

/* ---------- 3D Turning Page Leaf (Opens from Right Side) ---------- */
function BookLeaf({
  progress,
  leafIndex,
  totalLeaves,
  front,
  back,
}: {
  progress: number;
  leafIndex: number;
  totalLeaves: number;
  front: React.ReactNode;
  back: React.ReactNode;
}) {
  const rotateY = progress ? -180 : 0;
  const zIndex = rotateY === 0 ? totalLeaves - leafIndex + 20 : leafIndex + 1;
  const foldShadow = progress ? 0 : 0;

  return (
    <motion.div
      animate={{ rotateY }}
      transition={{ type: "spring", stiffness: 90, damping: 18 }}
      style={{
        zIndex,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
      className="absolute inset-y-0 right-0 w-1/2 will-change-transform"
    >
      <div
        style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        className="absolute inset-0 h-full w-full"
      >
        {front}
        <motion.div
          animate={{ opacity: foldShadow }}
          className="pointer-events-none absolute inset-0 rounded-r-3xl bg-gradient-to-l from-black/70 via-black/20 to-transparent"
        />
      </div>

      <div
        style={{
          transform: "rotateY(180deg)",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
        className="absolute inset-0 h-full w-full"
      >
        {back}
        <motion.div
          animate={{ opacity: foldShadow }}
          className="pointer-events-none absolute inset-0 rounded-l-3xl bg-gradient-to-r from-black/70 via-black/20 to-transparent"
        />
      </div>
    </motion.div>
  );
}

/* ---------- Click-Opened 3D Industry Book ---------- */
function IndustryBookShowcase() {
  const [isOpen, setIsOpen] = useState(false);
  const [page, setPage] = useState(0);

  const totalLeaves = INDUSTRY_USE_CASES.length;

  const leaves = [
    {
      key: "cover",
      front: (
        <BookFrontCover
          onOpen={() => {
            setIsOpen(true);
            setPage(1);
          }}
        />
      ),
      back: <IndustryLeftPage item={INDUSTRY_USE_CASES[0]} chapter={1} />,
    },
    ...INDUSTRY_USE_CASES.slice(0, -1).map((item, idx) => ({
      key: item.id,
      front: <IndustryRightPage item={item} chapter={idx + 1} />,
      back: <IndustryLeftPage item={INDUSTRY_USE_CASES[idx + 1]} chapter={idx + 2} />,
    })),
  ];

  const lastIndustry = INDUSTRY_USE_CASES[INDUSTRY_USE_CASES.length - 1];

  return (
    <section id="industries" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            Potential Use Cases
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Meaningful Solutions for <span className="text-violet-gradient">Different Businesses.</span>
          </h2>
          <p className="mt-4 text-base text-[#A6A0BC]">
            Illustrative examples of how teams across sectors can bring WhatsApp CRM, Workflow
            Automation, and AI Agents together.
          </p>
        </Reveal>
      </div>

      {/* DESKTOP: Click-Opened 3D Book */}
      <div className="relative mt-10 hidden md:block">
        <div className="flex min-h-[640px] flex-col items-center justify-center px-6">
          <div
            style={{ perspective: "2300px" }}
            className="relative flex w-full max-w-5xl items-center justify-center"
          >
            <motion.div
              animate={{ x: isOpen ? 0 : "-25%" }}
              transition={{ type: "spring", stiffness: 90, damping: 18 }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={(event) => {
                if (!isOpen) return;

                const bounds = event.currentTarget.getBoundingClientRect();
                const clickedLeft = event.clientX < bounds.left + bounds.width / 2;

                if (clickedLeft) {
                  if (page <= 1) {
                    setPage(0);
                    setIsOpen(false);
                  } else {
                    setPage((current) => Math.max(0, current - 1));
                  }
                } else {
                  setPage((current) => Math.min(totalLeaves, current + 1));
                }
              }}
              className={`relative h-[520px] w-full ${
                isOpen ? "cursor-pointer" : ""
              }`}
            >
              <div className="absolute inset-y-0 right-0 z-0 w-1/2">
                <IndustryRightPage item={lastIndustry} chapter={INDUSTRY_USE_CASES.length} />
              </div>

              {leaves.map((leaf, idx) => (
                <BookLeaf
                  key={leaf.key}
                  progress={page > idx ? 1 : 0}
                  leafIndex={idx}
                  totalLeaves={totalLeaves}
                  front={leaf.front}
                  back={leaf.back}
                />
              ))}

              <motion.div
                animate={{ opacity: isOpen ? 1 : 0 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-1/2 z-[60] w-[2px] -translate-x-1/2 bg-gradient-to-b from-transparent via-[#A855F7]/80 to-transparent shadow-[0_0_18px_rgba(168,85,247,0.9)]"
              />
            </motion.div>
          </div>

          <div className="mt-8 w-full max-w-md">
            <div className="flex items-center justify-between text-[11px] font-medium text-[#C4B5FD]/80">
              <span>
                {isOpen
                  ? page === 1
                    ? "Click Page 1 to close · Click right to turn"
                    : "Click left to go back · Click right to turn"
                  : "Click the cover to open"}
              </span>
              <span>{isOpen ? `${page} / ${INDUSTRY_USE_CASES.length}` : `${INDUSTRY_USE_CASES.length} Chapters`}</span>
            </div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#1C153A]">
              <motion.div
                animate={{ width: isOpen ? `${(page / INDUSTRY_USE_CASES.length) * 100}%` : "0%" }}
                className="h-full rounded-full bg-gradient-to-r from-[#6D28D9] via-[#8B5CF6] to-[#EE6FFA] shadow-[0_0_14px_#A855F7]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE: Right-Side Book-Fold Reveal Cards */}
      <div
        style={{ perspective: "1200px" }}
        className="mx-auto mt-10 grid max-w-xl gap-5 px-4 md:hidden"
      >
        {INDUSTRY_USE_CASES.map((ind, idx) => {
          const Icon = INDUSTRY_ICONS[ind.id] || Briefcase;
          return (
            <motion.div
              key={ind.id}
              initial={{ opacity: 0, rotateY: -38, x: 28 }}
              whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: "right center" }}
              className="glass-card glass-card-hover rounded-3xl p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/14 text-[#C084FC]">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-[#C4B5FD]/75">
                  Chapter 0{idx + 1}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-bold text-white">{ind.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A6A0BC]">{ind.summary}</p>
              <div className="mt-5 space-y-2 border-t border-[#8B5CF6]/18 pt-4 text-xs text-[#CBD5E1]">
                <p>
                  <strong className="text-[#C084FC]">WhatsApp CRM:</strong> {ind.whatsapp}
                </p>
                <p>
                  <strong className="text-[#C084FC]">Workflows:</strong> {ind.workflow}
                </p>
                <p>
                  <strong className="text-[#C084FC]">AI Agents:</strong> {ind.ai}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export function BenefitsAndIndustries() {
  return (
    <>
      <section className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/12 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
              Business Value
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Designed Around <span className="text-violet-gradient">Your Business.</span>
            </h2>
            <p className="mt-4 text-base text-[#A6A0BC]">
              Thoughtful structure and purposeful automation built to support calmer, clearer daily
              operations.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05} className={item.span}>
                  <div
                    className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-3xl p-6"
                  >
                    <div>
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/15 text-[#C084FC]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#A6A0BC]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 rounded-2xl border border-[#8B5CF6]/18 bg-[#0E0A1C]/90 p-3">
                      <div className="flex items-center justify-between text-[11px] text-[#C4B5FD]/85">
                        <span className="inline-flex items-center gap-2">
                          <span className="h-2 w-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                          Unified Workspace Active
                        </span>
                        <span className="font-medium text-[#C084FC]">Synced</span>
                      </div>
                      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#1C153A]">
                        <motion.div
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{
                            duration: 2.8 + idx * 0.3,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                          className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-[#A855F7] to-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <IndustryBookShowcase />
    </>
  );
}
