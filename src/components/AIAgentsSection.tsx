"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Pause, RotateCcw, Sparkles, User } from "lucide-react";
import { AI_SCRIPTED_CONVERSATION } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

const AI_CAPABILITIES = [
  "Customer enquiry understanding",
  "Business knowledge-based responses",
  "Customer information collection",
  "Lead qualification",
  "Personalised assistance",
];

function AISphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const width = 360;
    const height = 360;
    canvas.width = width;
    canvas.height = height;

    // Generate Fibonacci sphere points
    const numPoints = 220;
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    const points = Array.from({ length: numPoints }, (_, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      return {
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      };
    });

    let rotY = 0;
    let rotX = 0.25;
    let pulse = 0;
    let rafId = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const baseRadius = 112 + Math.sin(pulse) * 4;

      if (!prefersReduced) {
        rotY += 0.008 + pointer.current.x * 0.012;
        rotX += (0.25 + pointer.current.y * 0.45 - rotX) * 0.05;
        pulse += 0.03;
      }

      // Soft inner core glow
      const coreGrad = ctx.createRadialGradient(cx, cy, 8, cx, cy, 138);
      coreGrad.addColorStop(0, "rgba(192, 132, 252, 0.34)");
      coreGrad.addColorStop(0.5, "rgba(139, 92, 246, 0.12)");
      coreGrad.addColorStop(1, "rgba(2, 5, 3, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, 138, 0, Math.PI * 2);
      ctx.fill();

      // Glowing energy rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(pulse * 0.3);
      ctx.scale(1, 0.36);
      ctx.beginPath();
      ctx.arc(0, 0, 146, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(139, 92, 246, 0.35)";
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-pulse * 0.25 + 1.1);
      ctx.scale(1, 0.34);
      ctx.beginPath();
      ctx.arc(0, 0, 134, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(216, 180, 254, 0.22)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();

      // Rotate and project sphere points
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = points
        .map((p) => {
          const x1 = p.x * cosY - p.z * sinY;
          const z1 = p.z * cosY + p.x * sinY;
          const y2 = p.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + p.y * sinX;
          const depth = (z2 + 1.5) / 2.5;
          return {
            sx: cx + x1 * baseRadius,
            sy: cy + y2 * baseRadius,
            z: z2,
            alpha: Math.max(0.15, Math.min(1, depth)),
            size: Math.max(1.1, depth * 2.8),
          };
        })
        .sort((a, b) => a.z - b.z);

      for (const pt of projected) {
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.size, 0, Math.PI * 2);
        ctx.fillStyle =
          pt.z > 0.35
            ? `rgba(216, 180, 254, ${pt.alpha})`
            : `rgba(139, 92, 246, ${pt.alpha * 0.85})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        };
      }}
      onMouseLeave={() => {
        pointer.current = { x: 0, y: 0 };
      }}
      className="relative flex flex-col items-center justify-center"
    >
      <canvas
        ref={canvasRef}
        className="h-[300px] w-[300px] sm:h-[360px] sm:w-[360px]"
        aria-label="Interactive 3D AI Agent neural sphere"
      />
      {/* Dynamic AI Waveform */}
      <div className="mt-2 flex items-center justify-center gap-1.5 h-8">
        {[12, 22, 30, 18, 28, 32, 20, 26, 16, 24, 14].map((h, i) => (
          <motion.span
            key={i}
            animate={{ height: [6, h, 8] }}
            transition={{
              duration: 1.35,
              delay: i * 0.08,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-1 rounded-full bg-gradient-to-t from-[#4C1D95] via-[#8B5CF6] to-[#E9D5FF]"
          />
        ))}
      </div>
    </div>
  );
}

export function AIAgentsSection() {
  const [visibleCount, setVisibleCount] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [typing, setTyping] = useState(false);

  const handleReplayToggle = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      setTyping(false);
    } else {
      setVisibleCount(1);
      setIsAutoPlaying(true);
    }
  };

  useEffect(() => {
    if (!isAutoPlaying) {
      setTyping(false);
      return;
    }

    if (visibleCount >= AI_SCRIPTED_CONVERSATION.length) {
      setTyping(false);
      const resetTimer = setTimeout(() => {
        setVisibleCount(1);
      }, 2200);
      return () => clearTimeout(resetTimer);
    }

    setTyping(true);
    const timer = setTimeout(() => {
      setTyping(false);
      setVisibleCount((prev) => Math.min(AI_SCRIPTED_CONVERSATION.length, prev + 1));
    }, 1850);
    return () => clearTimeout(timer);
  }, [isAutoPlaying, visibleCount]);

  return (
    <section id="ai-agents" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            <Bot className="h-3.5 w-3.5" /> AI Agent
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Intelligence That Makes Conversations{" "}
            <span className="text-wa-gradient">More Human.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6A0BC] sm:text-lg">
            Help your customers receive timely, relevant assistance through AI Agent designed to
            understand enquiries and support meaningful business conversations.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
          {/* Interactive 3D AI Sphere */}
          <Reveal className="lg:col-span-5">
            <div className="glass-card relative flex flex-col items-center justify-center rounded-[32px] p-6 sm:p-8">
              <div className="absolute top-4 left-5 rounded-full border border-[#8B5CF6]/25 bg-[#15102B]/90 px-3 py-1 text-[11px] font-medium text-[#C4B5FD]">
                Move cursor to rotate core
              </div>
              <AISphereCanvas />
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                {AI_CAPABILITIES.map((cap) => (
                  <span
                    key={cap}
                    className="rounded-full border border-[#8B5CF6]/25 bg-[#17122F] px-3 py-1 text-[11px] font-medium text-[#F3E8FF]"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Animated Example Conversation */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="glass-card rounded-[32px] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/15 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 text-[#C084FC]">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold text-white">
                      Live AI Agent Conversation Preview
                    </h3>
                    <p className="text-xs text-[#C4B5FD]/80">
                      Knowledge-based guidance & polite lead qualification
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleReplayToggle}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/30 bg-[#181330] px-3.5 py-1.5 text-xs font-medium text-[#F3E8FF] hover:border-[#8B5CF6] transition"
                >
                  {isAutoPlaying ? (
                    <Pause className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  ) : (
                    <RotateCcw className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  )}
                  {isAutoPlaying ? "Stop Replay" : "Replay Conversation"}
                </button>
              </div>

              <div className="mt-6 space-y-4 min-h-[300px]">
                <AnimatePresence initial={false}>
                  {AI_SCRIPTED_CONVERSATION.slice(0, visibleCount).map((entry, idx) => {
                    const isAI = entry.sender === "ai";
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 14, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 0.35 }}
                        className={`flex items-start gap-3 ${isAI ? "justify-end" : "justify-start"}`}
                      >
                        {!isAI && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-[#1F1742] text-[#DDD6FE]">
                            <User className="h-4 w-4" />
                          </div>
                        )}
                        <div
                          className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                            isAI
                              ? "rounded-tr-sm border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/22 to-[#231A4A] text-white shadow-[0_0_24px_rgba(139,92,246,0.14)]"
                              : "rounded-tl-sm border border-[#8B5CF6]/18 bg-[#17122F] text-[#E2E8F0]"
                          }`}
                        >
                          <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
                            {isAI ? "AI Agent" : "Customer"}
                          </p>
                          <p>{entry.text}</p>
                        </div>
                        {isAI && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#8B5CF6]/50 bg-[#8B5CF6]/20 text-[#C084FC]">
                            <Bot className="h-4 w-4" />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>

                {typing && (
                  <div className="flex items-center gap-2 text-xs text-[#C4B5FD]">
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#8B5CF6]/25 bg-[#181330] px-3.5 py-2">
                      Preparing next response
                      <span className="ml-1 inline-flex gap-1">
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
                    </span>
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
