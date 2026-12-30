"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageCircle, GitBranch, Bot, Globe } from "lucide-react";
import { FAQ_ITEMS } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

export function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Clear Answers, <span className="text-wa-gradient">No Guesswork.</span>
          </h2>
        </Reveal>

        <div className="mt-12 space-y-3">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`glass-card overflow-hidden rounded-2xl transition-colors ${
                  isOpen ? "border-[#8B5CF6]/45" : ""
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#8B5CF6] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#8B5CF6]/12 px-6 pb-5 pt-4 text-sm leading-relaxed text-[#B5B0C9]">
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function AboutAndFAQ() {
  return (
    <>
      {/* About Us */}
      <section id="about" className="relative py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card overflow-hidden rounded-[34px] p-6 sm:p-10 lg:p-14">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
                  About Us
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
                  Connecting Businesses with{" "}
                  <span className="text-wa-gradient">Better Customer Experiences.</span>
                </h2>
                <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">
                  At AutomatezSI, we believe customer engagement should be simple, intelligent and
                  meaningful. Our platform brings conversations, automation and AI-powered
                  assistance together, helping businesses focus on building stronger customer
                  relationships.
                </p>
                <p className="mt-4 text-base leading-relaxed text-[#A6A0BC]">
                  Our vision is to make intelligent customer engagement more accessible to
                  businesses of every size.
                </p>
              </Reveal>

              {/* Animated Connected Network Visual */}
              <Reveal delay={0.12} className="lg:col-span-6">
                <div className="relative flex h-[320px] items-center justify-center rounded-3xl border border-[#8B5CF6]/20 bg-[#0E0A1C]/90 overflow-hidden">
                  {/* Concentric pulsing rings */}
                  <span className="absolute h-64 w-64 rounded-full border border-[#8B5CF6]/15" />
                  <span className="absolute h-44 w-44 rounded-full border border-[#8B5CF6]/25" />
                  <span className="absolute h-28 w-28 rounded-full border border-[#8B5CF6]/40 animate-pulse-ring" />

                  {/* SVG Connectors */}
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 400 320"
                    fill="none"
                  >
                    <line
                      x1="200"
                      y1="160"
                      x2="92"
                      y2="78"
                      stroke="#8B5CF6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="200"
                      y1="160"
                      x2="312"
                      y2="82"
                      stroke="#8B5CF6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="200"
                      y1="160"
                      x2="108"
                      y2="246"
                      stroke="#8B5CF6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-dash-flow"
                    />
                    <line
                      x1="200"
                      y1="160"
                      x2="305"
                      y2="240"
                      stroke="#8B5CF6"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                      className="animate-dash-flow"
                    />
                  </svg>

                  {/* Center Hub */}
                  <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border border-[#8B5CF6]/60 bg-gradient-to-br from-[#8B5CF6]/25 via-[#1F1742] to-[#080512] p-3 shadow-[0_0_40px_rgba(139,92,246,0.45)]">
                    <Image
                      src="/images/logo-icon.png"
                      alt="AutomatezSI"
                      width={512}
                      height={512}
                      unoptimized
                      className="h-full w-full object-contain"
                    />
                  </div>

                  {/* Orbiting Capability Nodes */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-8 left-6 sm:left-10 flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#181330]/95 px-3.5 py-2 text-xs font-medium text-[#F3E8FF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#8B5CF6]" /> WhatsApp
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-10 right-6 sm:right-10 flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#181330]/95 px-3.5 py-2 text-xs font-medium text-[#F3E8FF]"
                  >
                    <GitBranch className="h-3.5 w-3.5 text-[#8B5CF6]" /> Workflows
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-9 left-8 sm:left-12 flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#181330]/95 px-3.5 py-2 text-xs font-medium text-[#F3E8FF]"
                  >
                    <Bot className="h-3.5 w-3.5 text-[#8B5CF6]" /> AI Agents
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-10 right-6 sm:right-10 flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#181330]/95 px-3.5 py-2 text-xs font-medium text-[#F3E8FF]"
                  >
                    <Globe className="h-3.5 w-3.5 text-[#8B5CF6]" /> Relationships
                  </motion.div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <FAQSection />
    </>
  );
}
