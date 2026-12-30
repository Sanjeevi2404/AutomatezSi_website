"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  GitBranch,
  Pause,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
} from "lucide-react";
import { WORKFLOW_NODES, type WorkflowNodeData } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

export function WorkflowSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isAutoRunning, setIsAutoRunning] = useState<boolean>(true);
  const [selectedNode, setSelectedNode] = useState<WorkflowNodeData>(WORKFLOW_NODES[0]);
  const [zoom, setZoom] = useState<number>(1);

  const handleReplayToggle = () => {
    if (isAutoRunning) {
      setIsAutoRunning(false);
    } else {
      setActiveIndex(0);
      setSelectedNode(WORKFLOW_NODES[0]);
      setIsAutoRunning(true);
    }
  };

  useEffect(() => {
    if (!isAutoRunning) return;
    const timer = setTimeout(() => {
      const next = (activeIndex + 1) % WORKFLOW_NODES.length;
      setActiveIndex(next);
      setSelectedNode(WORKFLOW_NODES[next]);
    }, 1300);
    return () => clearTimeout(timer);
  }, [isAutoRunning, activeIndex]);

  const topRow = WORKFLOW_NODES.slice(0, 3);
  const bottomRow = [WORKFLOW_NODES[5], WORKFLOW_NODES[4], WORKFLOW_NODES[3]];

  const renderNodeCard = (node: WorkflowNodeData) => {
    const idx = node.step - 1;
    const isActive = activeIndex === idx;
    const isDone = activeIndex > idx;
    const isSelected = selectedNode.id === node.id;

    return (
      <motion.button
        key={node.id}
        type="button"
        onClick={() => {
          setSelectedNode(node);
          setActiveIndex(idx);
          setIsAutoRunning(false);
        }}
        whileHover={{ y: -4 }}
        className={`relative w-full rounded-2xl border p-4 text-left transition-all duration-300 ${
          isActive
            ? "border-[#8B5CF6] bg-[#8B5CF6]/18 shadow-[0_0_32px_rgba(139,92,246,0.38)]"
            : isDone
            ? "border-[#8B5CF6]/45 bg-[#1F1742]/90"
            : isSelected
            ? "border-[#C084FC]/60 bg-[#1F1742]"
            : "border-[#8B5CF6]/18 bg-[#120D24]/90 hover:border-[#8B5CF6]/45"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-[#8B5CF6]/30 bg-[#0E0A1C] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#C084FC]">
            Step {node.step} · {node.category}
          </span>
          {isDone ? (
            <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" />
          ) : isActive ? (
            <span className="h-2.5 w-2.5 rounded-full bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6] animate-pulse" />
          ) : (
            <span className="h-2 w-2 rounded-full bg-[#8B5CF6]/25" />
          )}
        </div>
        <h4 className="mt-3 font-display text-sm font-bold text-white sm:text-base">
          {node.title}
        </h4>
        <p className="mt-1 text-xs text-[#94A3B8]">{node.subtitle}</p>
      </motion.button>
    );
  };

  return (
    <section id="workflow-automation" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
              <GitBranch className="h-3.5 w-3.5" /> Workflow Automation
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Less Repetition. <span className="text-wa-gradient">More Possibilities.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6A0BC]">
              Create intelligent workflows that help your business simplify everyday processes and
              deliver consistent customer experiences.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReplayToggle}
              className="sheen-sweep inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-[0_0_24px_rgba(139,92,246,0.45)] hover:bg-[#C084FC] transition"
            >
              {isAutoRunning ? <Pause className="h-3.5 w-3.5" /> : <RotateCcw className="h-3.5 w-3.5" />}
              {isAutoRunning ? "Stop Replay" : "Replay Workflow"}
            </button>
            <div className="inline-flex items-center rounded-full border border-[#8B5CF6]/25 bg-[#16112D] p-1">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(0.85, +(z - 0.1).toFixed(2)))}
                className="rounded-full p-1.5 text-[#DDD6FE] hover:bg-[#8B5CF6]/15"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 text-[11px] font-medium text-[#F3E8FF]">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(1.15, +(z + 0.1).toFixed(2)))}
                className="rounded-full p-1.5 text-[#DDD6FE] hover:bg-[#8B5CF6]/15"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                onClick={() => setZoom(1)}
                className="rounded-full p-1.5 text-[#DDD6FE] hover:bg-[#8B5CF6]/15"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Animated Visual Workflow Canvas */}
          <div className="glass-card relative overflow-hidden rounded-[28px] p-5 sm:p-8 lg:col-span-8 bg-emerald-grid">
            <div
              style={{
                transform: `scale(${zoom})`,
                transformOrigin: "center center",
                transition: "transform 0.3s ease",
              }}
            >
              {/* Row 1: Steps 1 -> 2 -> 3 */}
              <div className="grid gap-4 md:grid-cols-3 relative">
                {topRow.map((node) => renderNodeCard(node))}
              </div>

              {/* Animated SVG Energy Conduits between Row 1 and Row 2 */}
              <div className="my-3 hidden md:flex items-center justify-between px-12">
                <div className="flex items-center gap-2 text-[11px] text-[#C084FC]/80">
                  <span className="h-2 w-2 rounded-full bg-[#8B5CF6]" />
                  <span>Step 6 delivers personalised WhatsApp reply</span>
                </div>
                <svg className="h-12 w-32" viewBox="0 0 120 48" fill="none">
                  <path
                    d="M100 2 V24 C100 32 94 36 86 36 H10"
                    stroke="rgba(139, 92, 246, 0.25)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M100 2 V24 C100 32 94 36 86 36 H10"
                    stroke="#8B5CF6"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    className="animate-dash-flow"
                  />
                </svg>
              </div>

              {/* Row 2: Step 6 <- Step 5 <- Step 4 (Snake Layout on Desktop, Sequential on Mobile) */}
              <div className="mt-4 md:mt-0 grid gap-4 md:grid-cols-3">
                {bottomRow.map((node) => renderNodeCard(node))}
              </div>
            </div>

            {/* Execution Progress Bar */}
            <div className="mt-7 border-t border-[#8B5CF6]/15 pt-4">
              <div className="flex items-center justify-between text-xs text-[#DDD6FE]">
                <span>Customer Journey Progress</span>
                <span className="font-semibold text-[#8B5CF6]">
                  Step {activeIndex + 1} of {WORKFLOW_NODES.length}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#15102B]">
                <motion.div
                  animate={{ width: `${((activeIndex + 1) / WORKFLOW_NODES.length) * 100}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-[#4C1D95] via-[#8B5CF6] to-[#C4B5FD] shadow-[0_0_12px_#8B5CF6]"
                />
              </div>
            </div>
          </div>

          {/* Interactive Node Inspector */}
          <div className="glass-card rounded-[28px] p-6 lg:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3 py-1 text-[11px] font-semibold text-[#C084FC]">
                  <Sparkles className="h-3 w-3" /> Node Inspector
                </span>
                <span className="text-xs font-medium text-[#C4B5FD]">
                  Step 0{selectedNode.step}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold text-white">
                {selectedNode.title}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#8B5CF6]">
                {selectedNode.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#B5B0C9]">
                {selectedNode.description}
              </p>

              <div className="mt-6 space-y-2.5">
                {selectedNode.details.map((detail) => (
                  <div
                    key={detail}
                    className="flex items-start gap-2.5 rounded-xl border border-[#8B5CF6]/15 bg-[#130E26] p-3 text-xs text-[#F3E8FF]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8B5CF6]" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-[#8B5CF6]/15 pt-4 text-[11px] text-[#C4B5FD]/75">
              Select any node on the canvas to inspect its role in the automated customer journey.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
