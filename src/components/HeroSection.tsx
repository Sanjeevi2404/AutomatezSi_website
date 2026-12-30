"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  GitBranch,
  Layers,
  MessageCircle,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { HeroParticleCanvas, MagneticButton } from "./EffectsAndUI";

const SEQUENCE_STEPS = [
  {
    id: 0,
    badge: "01 · Incoming WhatsApp",
    title: "Customer Message Received",
    detail: "New enquiry arrives on Sales Desk (+44 20 7946 0118)",
  },
  {
    id: 1,
    badge: "02 · Workflow Triggered",
    title: "Automated Journey Activated",
    detail: "Intent classification & contact enrichment workflow started",
  },
  {
    id: 2,
    badge: "03 · AI Agent Response",
    title: "Personalised Reply Sent",
    detail: "AI Agent replies with relevant business guidance & captures details",
  },
  {
    id: 3,
    badge: "04 · Lead Created",
    title: "Qualified Lead Logged in CRM",
    detail: "Contact profile updated and ready for your team's follow-up",
  },
];

const MARQUEE_ITEMS = [
  "Unified WhatsApp Inbox",
  "Multi-Number Business Accounts",
  "Intelligent Workflow Automation",
  "Conversational AI Agent",
  "Automated Contact Profiles",
  "Structured Lead Management",
  "Business Knowledge Responses",
  "Connected Customer Journeys",
];

export function HeroSection() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [spinDeg, setSpinDeg] = useState(0);
  const dashboardRef = useRef<HTMLDivElement | null>(null);
  const SLAB_HALF_DEPTH = 9;
  const isBackVisible = Math.round(spinDeg / 180) % 2 !== 0;

  // Scroll up/down 3D pitch & swivel
  const { scrollYProgress } = useScroll({
    target: dashboardRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 22,
    mass: 0.4,
  });
  const scrollRotateX = useTransform(smoothScroll, [0, 0.5, 1], [22, 0, -22]);
  const scrollRotateY = useTransform(smoothScroll, [0, 0.5, 1], [-18, 0, 18]);
  const scrollLiftY = useTransform(smoothScroll, [0, 0.5, 1], [24, 0, -24]);

  const handleTurnAround = () => setSpinDeg((prev) => prev + 180);

  useEffect(() => {
    if (!playing) return;
    const interval = setInterval(() => {
      setStep((prev) => (prev + 1) % 4);
    }, 2900);
    return () => clearInterval(interval);
  }, [playing]);

  const handleBoardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 8, ry: x * 10 });
  };

  const headlineWords = [
    "Manage",
    "Multiple",
    "WhatsApp",
    "Numbers,",
    "AI Agents",
    "& Sales Pipelines",
    "in One CRM",
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-x-clip pt-28 pb-16 sm:pt-32 lg:pt-36"    >
      <HeroParticleCanvas />

      {/* Center glowing WhatsApp-green radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 left-1/2 -z-0 h-[440px] w-[780px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.14] blur-[140px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Hero Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#1C153A]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C084FC] shadow-[0_0_24px_rgba(139,92,246,0.2)]"
          >
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]" />
            Official WhatsApp Cloud API CRM
          </motion.div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[68px] lg:leading-[1.06]">
            {headlineWords.map((word, idx) => (
              <motion.span
                key={word + idx}
                initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.55,
                  delay: 0.12 + idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block mr-3 ${
                  idx >= 2 && idx <= 3
                    ? "text-wa-gradient"
                    : idx >= 4
                    ? "text-[#C084FC]"
                    : "text-white"
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#B5B0C9] sm:text-lg"
          >
            Official WhatsApp Cloud API CRM for Sales &amp; Support teams — shared Inbox,
            automated Flows, smart AI replies grounded in your knowledge base, broadcasts,
            and deal tracking.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.7 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <MagneticButton
              href="https://crm.automatez.si/login"
              variant="primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </motion.div>
        </div>

        {/* Interactive Floating 3D CRM Dashboard */}
        <motion.div
          ref={dashboardRef}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.8 }}
          className="relative mt-14 lg:mt-16 select-none"
          style={{ perspective: "1800px" }}
        >
          {/* Radiant Orchid-Violet Horizon Glow behind Dashboard */}
          <div
            aria-hidden="true"
            className="hero-horizon-glow pointer-events-none absolute -top-20 left-1/2 -z-10 h-52 w-[88%] max-w-4xl -translate-x-1/2 blur-[48px]"
          />

          {/* Layer 1: Scroll up/down 3D rotation */}
          <motion.div
            style={{
              rotateX: scrollRotateX,
              rotateY: scrollRotateY,
              y: scrollLiftY,
              transformStyle: "preserve-3d",
            }}
            className="mx-auto w-full will-change-transform"
          >
            {/* Layer 2: Click-to-turn-around 180° flip */}
            <motion.div
              animate={{ rotateY: spinDeg }}
              transition={{ type: "spring", stiffness: 115, damping: 18, mass: 0.9 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative cursor-pointer"
              onClick={handleTurnAround}
              onMouseMove={handleBoardMouseMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
              title="Click to turn around in 3D"
            >
              {/* Layer 3: Mouse-responsive 3D hover tilt */}
              <motion.div
                animate={{
                  rotateX: tilt.rx,
                  rotateY: isBackVisible ? -tilt.ry : tilt.ry,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative"
              >
                {/* 3D Slab Thickness Slices + Side Walls */}
                {[4, 0, -4].map((z) => (
                  <div
                    key={z}
                    aria-hidden="true"
                    style={{ transform: `translateZ(${z}px)` }}
                    className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#8B5CF6]/45 bg-[#120B26]"
                  />
                ))}
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateZ(${SLAB_HALF_DEPTH}px) rotateX(-90deg)`,
                    transformOrigin: "top center",
                  }}
                  className="pointer-events-none absolute top-0 left-7 right-7 h-[18px] bg-gradient-to-r from-[#4C1D95] via-[#A855F7] to-[#4C1D95] opacity-85"
                />
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateZ(${SLAB_HALF_DEPTH}px) rotateX(90deg)`,
                    transformOrigin: "bottom center",
                  }}
                  className="pointer-events-none absolute bottom-0 left-7 right-7 h-[18px] bg-gradient-to-r from-[#1A1033] via-[#7A39EB] to-[#1A1033] opacity-90"
                />
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateZ(${SLAB_HALF_DEPTH}px) rotateY(-90deg)`,
                    transformOrigin: "right center",
                  }}
                  className="pointer-events-none absolute top-7 bottom-7 right-0 w-[18px] bg-gradient-to-b from-[#A855F7] via-[#4C1D95] to-[#1A1033] opacity-85"
                />
                <div
                  aria-hidden="true"
                  style={{
                    transform: `translateZ(${SLAB_HALF_DEPTH}px) rotateY(90deg)`,
                    transformOrigin: "left center",
                  }}
                  className="pointer-events-none absolute top-7 bottom-7 left-0 w-[18px] bg-gradient-to-b from-[#A855F7] via-[#4C1D95] to-[#1A1033] opacity-85"
                />

                {/* FRONT 3D FACE */}
                <div
                  style={{
                    transform: `translateZ(${SLAB_HALF_DEPTH}px)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transformStyle: "preserve-3d",
                  }}
                  className={`glass-card relative rounded-[28px] border-2 border-[#8B5CF6]/45 p-4 sm:p-6 shadow-[0_32px_95px_-20px_rgba(0,0,0,0.95),0_-12px_65px_-12px_rgba(168,85,247,0.45)] ${
                    isBackVisible ? "pointer-events-none" : ""
                  }`}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleTurnAround();
                    }}
                    className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7A39EB] to-[#9333EA] px-3.5 py-1.5 text-xs font-semibold text-white shadow-[0_0_18px_rgba(139,92,246,0.45)] transition hover:shadow-[0_0_26px_rgba(192,132,252,0.65)]"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Turn 3D
                  </button>

                  {/* Top Bar + Sequence Controls */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/15 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6]/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#9333EA]/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4C1D95]/80" />
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-[#17122F] px-3 py-1 text-[11px] font-medium text-[#C4B5FD]">
                  <Image
                    src="/images/logo-icon.png"
                    alt="AutomatezSI"
                    width={512}
                    height={512}
                    unoptimized
                    className="h-4 w-4 object-contain"
                  />
                  AutomatezSI Unified Workspace · Live Product Simulation
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/25 bg-[#181330] px-3 py-1.5 text-xs font-medium text-[#F3E8FF] hover:border-[#8B5CF6]/60 transition"
                >
                  {playing ? <Pause className="h-3.5 w-3.5 text-[#8B5CF6]" /> : <Play className="h-3.5 w-3.5 text-[#8B5CF6]" />}
                  {playing ? "Pause" : "Play"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setStep(0);
                    setPlaying(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/25 bg-[#181330] px-3 py-1.5 text-xs font-medium text-[#F3E8FF] hover:border-[#8B5CF6]/60 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  Replay
                </button>
              </div>
            </div>

            {/* Interactive Step Indicator Pills */}
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {SEQUENCE_STEPS.map((item) => {
                const active = step === item.id;
                const completed = step > item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setStep(item.id);
                      setPlaying(false);
                    }}
                    className={`rounded-2xl border p-3 text-left transition-all duration-300 ${
                      active
                        ? "border-[#8B5CF6] bg-[#8B5CF6]/15 shadow-[0_0_25px_rgba(139,92,246,0.22)]"
                        : completed
                        ? "border-[#8B5CF6]/35 bg-[#1F1742]/70"
                        : "border-[#8B5CF6]/10 bg-[#0E0A1C]/70 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                      {item.badge}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-white">{item.title}</p>
                  </button>
                );
              })}
            </div>

            {/* 3-Column Unified CRM Interface */}
            <div className="relative mt-5 grid gap-4 lg:grid-cols-12">
              {/* Column 1: WhatsApp Conversation */}
              <div
                className={`lg:col-span-5 rounded-2xl border p-4 transition-all duration-500 ${
                  step === 0 || step === 2
                    ? "border-[#8B5CF6]/60 bg-[#191333]/90 shadow-[0_0_32px_rgba(139,92,246,0.18)]"
                    : "border-[#8B5CF6]/15 bg-[#120D24]/80"
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#8B5CF6]/15 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B5CF6]/20 text-xs font-bold text-[#C084FC] border border-[#8B5CF6]/40">
                      LM
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Liam Mercer (Demo)</p>
                      <p className="flex items-center gap-1.5 text-[11px] text-[#C084FC]">
                        <MessageCircle className="h-3 w-3" /> WhatsApp Business · Sales Desk
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#8B5CF6]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#C084FC]">
                    Active
                  </span>
                </div>

                <div className="mt-4 space-y-3 min-h-[185px]">
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#8B5CF6]/20 bg-[#241B4D] p-3 text-xs leading-relaxed text-[#F8F5FF]"
                  >
                    Hello! We want to unify our WhatsApp business enquiries and automate initial
                    lead qualification.
                    <span className="mt-1 block text-[10px] text-[#C4B5FD]/60">10:21 AM</span>
                  </motion.div>

                  <AnimatePresence mode="wait">
                    {step >= 2 ? (
                      <motion.div
                        key="ai-reply"
                        initial={{ opacity: 0, y: 12, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/25 to-[#2F2161] p-3 text-xs leading-relaxed text-white shadow-[0_0_24px_rgba(139,92,246,0.16)]"
                      >
                        <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#C084FC]">
                          <Bot className="h-3 w-3" /> AutomatezSI AI Agent
                        </span>
                        <p>
                          Hello Liam! AutomatezSI brings your WhatsApp conversations, workflows, and
                          AI Agent into one workspace. May I confirm your email to arrange a demo?
                        </p>
                      </motion.div>
                    ) : step === 1 ? (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="ml-auto inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#1D163C] px-3.5 py-2 text-[11px] text-[#C4B5FD]"
                      >
                        <Bot className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        AI Agent analysing enquiry
                        <span className="inline-flex gap-1">
                          <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B5CF6]" />
                          <span
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B5CF6]"
                            style={{ animationDelay: "0.15s" }}
                          />
                          <span
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8B5CF6]"
                            style={{ animationDelay: "0.3s" }}
                          />
                        </span>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>

              {/* Column 2: Connected Workflow Conduit */}
              <div
                className={`lg:col-span-4 rounded-2xl border p-4 transition-all duration-500 ${
                  step === 1
                    ? "border-[#8B5CF6]/65 bg-[#1A1436]/95 shadow-[0_0_32px_rgba(139,92,246,0.22)]"
                    : "border-[#8B5CF6]/15 bg-[#120D24]/80"
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#8B5CF6]/15 pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <GitBranch className="h-4 w-4 text-[#8B5CF6]" /> Live Workflow Execution
                  </span>
                  <span className="text-[10px] font-medium text-[#C084FC]">
                    {step >= 1 ? "Running" : "Standby"}
                  </span>
                </div>

                <div className="relative mt-4 space-y-2.5">
                  {[
                    { label: "WhatsApp Message Trigger", activeAt: 0 },
                    { label: "Understand Customer Intent", activeAt: 1 },
                    { label: "Draft AI Agent Response", activeAt: 2 },
                    { label: "Create Contact & Lead", activeAt: 3 },
                  ].map((node, i) => {
                    const isCurrent = step === node.activeAt;
                    const isDone = step > node.activeAt;
                    return (
                      <div key={node.label} className="relative flex items-center gap-3">
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-[11px] font-bold transition-all duration-300 ${
                            isCurrent
                              ? "border-[#8B5CF6] bg-[#8B5CF6] text-[#FFFFFF] shadow-[0_0_18px_rgba(139,92,246,0.8)]"
                              : isDone
                              ? "border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-[#C084FC]"
                              : "border-[#8B5CF6]/15 bg-[#0F0B1E] text-[#64748B]"
                          }`}
                        >
                          {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : i + 1}
                        </div>
                        <div
                          className={`flex-1 rounded-xl border px-3 py-2 text-xs transition-all duration-300 ${
                            isCurrent
                              ? "border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-white"
                              : isDone
                              ? "border-[#8B5CF6]/25 bg-[#1F1742]/60 text-[#F3E8FF]"
                              : "border-white/5 bg-[#0D091B] text-[#94A3B8]"
                          }`}
                        >
                          {node.label}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Customer Profile & Lead Card */}
              <div
                className={`lg:col-span-3 rounded-2xl border p-4 transition-all duration-500 ${
                  step === 3
                    ? "border-[#8B5CF6]/70 bg-[#1E173E]/95 shadow-[0_0_35px_rgba(139,92,246,0.28)]"
                    : "border-[#8B5CF6]/15 bg-[#120D24]/80"
                }`}
              >
                <div className="flex items-center justify-between border-b border-[#8B5CF6]/15 pb-3">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-white">
                    <UserCheck className="h-4 w-4 text-[#8B5CF6]" /> Lead Record
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all ${
                      step >= 3
                        ? "bg-[#8B5CF6] text-[#FFFFFF]"
                        : "bg-[#8B5CF6]/15 text-[#C4B5FD]"
                    }`}
                  >
                    {step >= 3 ? "Lead Created" : "Updating..."}
                  </span>
                </div>

                <div className="mt-4 space-y-3 text-xs">
                  <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0E0A1C] p-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#C4B5FD]/70">Contact</p>
                    <p className="mt-0.5 font-semibold text-white">Liam Mercer</p>
                    <p className="text-[11px] text-[#94A3B8]">+44 7700 900321</p>
                  </div>

                  <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0E0A1C] p-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#C4B5FD]/70">
                      Detected Intent
                    </p>
                    <p className="mt-0.5 text-[#F3E8FF]">
                      {step >= 1 ? "WhatsApp CRM & Automation" : "Listening for enquiry..."}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0E0A1C] p-2.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#C4B5FD]/70">
                      Pipeline Status
                    </p>
                    <p className="mt-1 flex items-center gap-1.5 font-semibold text-[#C084FC]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          step >= 3 ? "bg-[#8B5CF6] shadow-[0_0_10px_#8B5CF6]" : "bg-[#8B5CF6]/40"
                        }`}
                      />
                      {step >= 3 ? "Qualified Lead" : "In Workflow"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

                  {/* Subtle 3D Hint Footer */}
                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#C4B5FD]/65">
                    <span className="inline-flex items-center gap-1.5">
                      <Layers className="h-3.5 w-3.5 text-[#A855F7]" />
                      Scroll up/down to pitch &amp; swivel in 3D
                    </span>
                    <span>Click card to turn around 180°</span>
                  </div>
                </div>

                {/* BACK 3D FACE */}
                <div
                  style={{
                    transform: `rotateY(180deg) translateZ(${SLAB_HALF_DEPTH}px)`,
                    backfaceVisibility: "hidden",
                    WebkitBackfaceVisibility: "hidden",
                    transformStyle: "preserve-3d",
                  }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-[28px] border-2 border-[#A855F7]/55 bg-gradient-to-br from-[#231747] via-[#120C28] to-[#080512] p-5 sm:p-8 shadow-[0_32px_95px_-20px_rgba(0,0,0,0.95),0_-12px_65px_-12px_rgba(238,111,250,0.35)] ${
                    isBackVisible ? "" : "pointer-events-none"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/20 pb-4">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C084FC]/50 bg-gradient-to-br from-[#7A39EB] to-[#9333EA] text-white">
                        <Cpu className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          AutomatezSI Core Engine · Rear 3D View
                        </p>
                        <p className="text-[11px] text-[#C4B5FD]/80">
                          Unified Architecture Powering Every Customer Journey
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleTurnAround();
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#0E0A1C] hover:bg-[#F3E8FF] transition"
                    >
                      <RefreshCw className="h-3.5 w-3.5 text-[#7A39EB]" />
                      Flip to Front
                    </button>
                  </div>

                  <div className="my-auto grid gap-4 py-6 sm:grid-cols-3">
                    <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#140E2B] p-5">
                      <MessageCircle className="h-6 w-6 text-[#C084FC]" />
                      <h4 className="mt-4 font-display text-lg font-bold text-white">
                        Automation in Whatsapp
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#B5B0C9]">
                        Account-isolated unified inbox connecting customer messages, contact
                        history, and templates cleanly.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#A855F7]/40 bg-[#181136] p-5">
                      <GitBranch className="h-6 w-6 text-[#EE6FFA]" />
                      <h4 className="mt-4 font-display text-lg font-bold text-white">
                        Workflow Automation
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#B5B0C9]">
                        Event-driven triggers, guided data capture, contact updates, and lead
                        creation in one sequence.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-[#8B5CF6]/30 bg-[#140E2B] p-5">
                      <Bot className="h-6 w-6 text-[#C084FC]" />
                      <h4 className="mt-4 font-display text-lg font-bold text-white">
                        AI Agent
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-[#B5B0C9]">
                        Knowledge-based enquiry understanding, polite qualification, and
                        personalised automated responses.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#8B5CF6]/20 pt-4 text-[11px] text-[#C4B5FD]/80">
                    <span className="inline-flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-[#EE6FFA]" />
                      Illustrative Frontend Simulation · No Live Accounts Connected
                    </span>
                    <span>Click anywhere to return to Workspace</span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Kinetic Capability Marquee */}
      <div className="relative mt-16 border-y border-[#8B5CF6]/15 bg-[#100B20]/75 py-4 overflow-hidden">
        <div className="flex w-max animate-marquee-scroll">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <div
              key={item + index}
              className="mx-6 flex items-center gap-3 whitespace-nowrap text-xs font-medium uppercase tracking-[0.2em] text-[#DDD6FE]/85"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6] shadow-[0_0_8px_#8B5CF6]" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
