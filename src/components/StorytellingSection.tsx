"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  GitBranch,
  Inbox,
  MessageCircle,
  Send,
  UserPlus,
  FileSpreadsheet,
} from "lucide-react";
import { STORY_STAGES } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

const STAGE_ICONS = [
  MessageCircle,
  Inbox,
  GitBranch,
  Bot,
  FileSpreadsheet,
  UserPlus,
  Send,
];

export function StorytellingSection() {
  const [activeStage, setActiveStage] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveStage(idx);
            }
          });
        },
        { rootMargin: "-38% 0px -42% 0px", threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const current = STORY_STAGES[activeStage];
  const ActiveIcon = STAGE_ICONS[activeStage] || MessageCircle;

  return (
    <section id="journey" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            Connected Customer Journey
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            From First Message to <span className="text-wa-gradient">Meaningful Relationship.</span>
          </h2>
          <p className="mt-4 text-base text-[#A6A0BC]">
            Scroll through the seven connected stages that show how WhatsApp communication,
            workflow automation, and AI Agents operate as one unified CRM.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-12 items-start">
          {/* Left: Scroll-Driven Stages */}
          <div className="relative space-y-4 lg:col-span-6">
            {/* Vertical glowing spine */}
            <div
              aria-hidden="true"
              className="absolute left-6 top-6 bottom-6 hidden sm:block w-[2px] bg-gradient-to-b from-[#8B5CF6]/60 via-[#9333EA]/30 to-transparent"
            />

            {STORY_STAGES.map((stage, idx) => {
              const isActive = activeStage === idx;
              const isPassed = activeStage > idx;
              return (
                <div
                  key={stage.stage}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveStage(idx)}
                  className={`relative cursor-pointer rounded-3xl border p-5 sm:pl-16 transition-all duration-300 ${
                    isActive
                      ? "border-[#8B5CF6]/70 bg-gradient-to-r from-[#8B5CF6]/15 via-[#1F1742]/90 to-[#120D24] shadow-[0_0_32px_rgba(139,92,246,0.2)]"
                      : "border-[#8B5CF6]/15 bg-[#120D24]/70 hover:border-[#8B5CF6]/35"
                  }`}
                >
                  <div
                    className={`hidden sm:flex absolute left-3.5 top-6 h-5 w-5 items-center justify-center rounded-full border transition-all ${
                      isActive
                        ? "border-[#8B5CF6] bg-[#8B5CF6] text-[#FFFFFF] shadow-[0_0_16px_#8B5CF6]"
                        : isPassed
                        ? "border-[#8B5CF6]/60 bg-[#1F1742] text-[#C084FC]"
                        : "border-[#8B5CF6]/25 bg-[#090614]"
                    }`}
                  >
                    {isPassed && <CheckCircle2 className="h-3 w-3" />}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                      {stage.label}
                    </span>
                    <span className="rounded-full border border-[#8B5CF6]/25 bg-[#17122F] px-2.5 py-0.5 text-[10px] font-medium text-[#C4B5FD]">
                      {stage.pill}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-white sm:text-xl">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A6A0BC]">
                    {stage.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Pinned Sticky Visual Showcase */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="glass-card relative overflow-hidden rounded-[32px] p-6 sm:p-8 min-h-[430px] flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#8B5CF6]/18 blur-[90px]"
              />

              <div className="flex items-center justify-between border-b border-[#8B5CF6]/15 pb-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                  {current.label} / 07
                </span>
                <div className="flex gap-1.5">
                  {STORY_STAGES.map((s, i) => (
                    <button
                      key={s.stage}
                      type="button"
                      aria-label={`Jump to stage ${s.stage}`}
                      onClick={() => setActiveStage(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        i === activeStage
                          ? "w-7 bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]"
                          : i < activeStage
                          ? "w-2.5 bg-[#8B5CF6]/55"
                          : "w-2.5 bg-[#8B5CF6]/20"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.stage}
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="my-8"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#8B5CF6]/50 bg-gradient-to-br from-[#8B5CF6]/25 to-[#181330] text-[#C084FC] shadow-[0_0_32px_rgba(139,92,246,0.3)]">
                    <ActiveIcon className="h-8 w-8" />
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
                    {current.description}
                  </p>

                  {/* Contextual Stage Mini-Interface */}
                  <div className="mt-6 rounded-2xl border border-[#8B5CF6]/25 bg-[#0E0A1C]/90 p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#C084FC]">{current.pill}</span>
                      <span className="text-[#C4B5FD]/75">{current.metricText}</span>
                    </div>
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#1C153A]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${((activeStage + 1) / 7) * 100}%` }}
                        transition={{ duration: 0.45 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#4C1D95] via-[#8B5CF6] to-[#C4B5FD]"
                      />
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between border-t border-[#8B5CF6]/15 pt-4 text-xs text-[#94A3B8]">
                <span>Unified CRM Execution</span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveStage((s) => Math.max(0, s - 1))}
                    disabled={activeStage === 0}
                    className="rounded-full border border-[#8B5CF6]/25 px-3 py-1 text-[#F3E8FF] disabled:opacity-40 hover:border-[#8B5CF6]"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveStage((s) => Math.min(6, s + 1))}
                    disabled={activeStage === 6}
                    className="rounded-full bg-[#8B5CF6] px-3 py-1 font-semibold text-[#FFFFFF] disabled:opacity-40 hover:bg-[#C084FC]"
                  >
                    Next Stage
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
