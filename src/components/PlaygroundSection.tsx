"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  CheckCircle2,
  GitBranch,
  MessageCircle,
  Play,
  Send,
  UserCheck,
} from "lucide-react";
import { WHATSAPP_ACCOUNTS } from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

type TabId = "whatsapp" | "workflow" | "ai";

interface SimMessage {
  sender: "user" | "ai";
  text: string;
}

export function PlaygroundSection() {
  const [activeTab, setActiveTab] = useState<TabId>("whatsapp");

  // Tab 1 state: Account switcher
  const [pgAccount, setPgAccount] = useState(WHATSAPP_ACCOUNTS[0].id);

  // Tab 2 state: Sample workflow runner
  const [wfStep, setWfStep] = useState(-1);
  const [wfLeadCreated, setWfLeadCreated] = useState(false);

  // Tab 3 state: Interactive AI Agent simulator
  const [aiMessages, setAiMessages] = useState<SimMessage[]>([
    {
      sender: "ai",
      text: "Hello! Welcome to the AutomatezSI AI Agent demonstration. Ask about WhatsApp CRM, Workflow Automation, or share your email to see a sample lead record generated.",
    },
  ]);
  const [aiInput, setAiInput] = useState("");
  const [capturedLead, setCapturedLead] = useState<{ email?: string; topic?: string } | null>(null);

  const selectedAcc = WHATSAPP_ACCOUNTS.find((a) => a.id === pgAccount) || WHATSAPP_ACCOUNTS[0];

  const runPlaygroundWorkflow = () => {
    setWfLeadCreated(false);
    setWfStep(0);
    const steps = [1, 2, 3, 4];
    steps.forEach((s, idx) => {
      setTimeout(() => {
        setWfStep(s);
        if (s === 4) setWfLeadCreated(true);
      }, (idx + 1) * 700);
    });
  };

  const handleAiSend = (preset?: string) => {
    const text = (preset ?? aiInput).trim();
    if (!text) return;

    const lower = text.toLowerCase();
    const emailMatch = text.match(/[\w.-]+@[\w.-]+\.\w+/);

    let reply =
      "Thank you for your question! AutomatezSI CRM unites WhatsApp conversations, Workflow Automation, and AI Agents in one workspace. Would you like to share a sample email address to see how lead capture works?";

    if (emailMatch) {
      setCapturedLead((prev) => ({
        email: emailMatch[0],
        topic: prev?.topic || "Business Solutions Enquiry",
      }));
      reply = `Thank you! I have captured ${emailMatch[0]} inside this demonstration and created a sample qualified lead record on the right.`;
    } else if (lower.includes("whatsapp") || lower.includes("number")) {
      setCapturedLead((prev) => ({ ...prev, topic: "Multi-Number WhatsApp CRM" }));
      reply =
        "AutomatezSI lets your team manage multiple WhatsApp business numbers while keeping each account's conversations, contacts, and leads neatly separated.";
    } else if (lower.includes("workflow") || lower.includes("automate")) {
      setCapturedLead((prev) => ({ ...prev, topic: "Workflow Automation" }));
      reply =
        "With Workflow Automation, incoming WhatsApp messages can trigger intent recognition, contact updates, lead generation, and personalised replies automatically.";
    } else if (lower.includes("demo") || lower.includes("price") || lower.includes("solution")) {
      setCapturedLead((prev) => ({ ...prev, topic: "Personalised Product Demo" }));
      reply =
        "Certainly! Share a sample email address here (e.g., alex@example.com) to see how our AI Agent qualifies enquiries and logs a lead, or book a live demo below.";
    }

    setAiMessages((prev) => [...prev, { sender: "user", text }, { sender: "ai", text: reply }]);
    setAiInput("");
  };

  return (
    <section id="playground" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            Interactive Product Demonstration · Fictional Data Only
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Experience AutomatezSI <span className="text-wa-gradient">in Action.</span>
          </h2>
          <p className="mt-4 text-base text-[#A6A0BC]">
            Explore a working frontend simulation of all three core capabilities. No real WhatsApp
            messages are sent and no live customer accounts are connected.
          </p>
        </Reveal>

        {/* Tab Bar */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap justify-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-[#130E26]/90 p-1.5">
            {(
              [
                { id: "whatsapp", label: "WhatsApp CRM", icon: MessageCircle },
                { id: "workflow", label: "Workflow Automation", icon: GitBranch },
                { id: "ai", label: "AI Agents", icon: Bot },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#8B5CF6] text-[#FFFFFF] shadow-[0_0_22px_rgba(139,92,246,0.45)]"
                      : "text-[#CBD5E1] hover:text-white"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content Panel */}
        <div className="glass-card mt-8 rounded-[30px] p-6 sm:p-8 min-h-[390px]">
          <AnimatePresence mode="wait">
            {activeTab === "whatsapp" && (
              <motion.div
                key="tab-wa"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/15 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Account-Isolated WhatsApp Switcher
                    </h3>
                    <p className="text-xs text-[#94A3B8]">
                      Switch between demonstration WhatsApp accounts to inspect isolated contacts
                      and leads.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {WHATSAPP_ACCOUNTS.map((acc) => (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => setPgAccount(acc.id)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                          pgAccount === acc.id
                            ? "bg-[#8B5CF6] text-[#FFFFFF] font-semibold"
                            : "border border-[#8B5CF6]/25 bg-[#17122F] text-[#F3E8FF]"
                        }`}
                      >
                        {acc.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-3">
                  {selectedAcc.conversations.map((conv) => (
                    <div
                      key={conv.id}
                      className="rounded-2xl border border-[#8B5CF6]/20 bg-[#130E26] p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-white">{conv.name}</span>
                        <span className="rounded-full bg-[#8B5CF6]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#C084FC]">
                          {conv.leadStatus}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[#C4B5FD]/80">{conv.company}</p>
                      <p className="mt-3 text-xs leading-relaxed text-[#CBD5E1]">
                        &ldquo;{conv.messages[0]?.text}&rdquo;
                      </p>
                      <p className="mt-3 border-t border-[#8B5CF6]/10 pt-2 text-[11px] text-[#94A3B8]">
                        Account: {selectedAcc.number}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "workflow" && (
              <motion.div
                key="tab-wf"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/15 pb-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      Run a Sample Automation Sequence
                    </h3>
                    <p className="text-xs text-[#94A3B8]">
                      Watch a WhatsApp enquiry flow through contact creation and lead generation.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={runPlaygroundWorkflow}
                    className="inline-flex items-center gap-2 rounded-full bg-[#8B5CF6] px-4 py-2 text-xs font-semibold text-[#FFFFFF] shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:bg-[#C084FC]"
                  >
                    <Play className="h-3.5 w-3.5" /> Run Sample Workflow
                  </button>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-5">
                  {[
                    "WhatsApp Received",
                    "Intent Analysed",
                    "Contact Saved",
                    "Lead Generated",
                    "Reply Delivered",
                  ].map((label, i) => {
                    const active = wfStep === i;
                    const done = wfStep > i || wfLeadCreated;
                    return (
                      <div
                        key={label}
                        className={`rounded-2xl border p-4 text-center transition-all duration-300 ${
                          active
                            ? "border-[#8B5CF6] bg-[#8B5CF6]/20 shadow-[0_0_24px_rgba(139,92,246,0.3)]"
                            : done
                            ? "border-[#8B5CF6]/45 bg-[#1F1742]"
                            : "border-[#8B5CF6]/15 bg-[#120D24]"
                        }`}
                      >
                        <div className="mx-auto flex h-8 w-8 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#0E0A1C] text-xs font-bold text-[#C084FC]">
                          {done ? <CheckCircle2 className="h-4 w-4 text-[#8B5CF6]" /> : i + 1}
                        </div>
                        <p className="mt-3 text-xs font-semibold text-white">{label}</p>
                      </div>
                    );
                  })}
                </div>

                {wfLeadCreated && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/10 p-4"
                  >
                    <div className="flex items-center gap-3">
                      <UserCheck className="h-5 w-5 text-[#8B5CF6]" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Demo Contact &amp; Lead Created
                        </p>
                        <p className="text-xs text-[#DDD6FE]">
                          Sample Enquiry #AZ-204 · Status: Qualified Lead · WhatsApp Reply Sent
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#8B5CF6] px-3 py-1 text-[11px] font-semibold text-[#FFFFFF]">
                      Completed
                    </span>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeTab === "ai" && (
              <motion.div
                key="tab-ai"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25 }}
                className="grid gap-6 lg:grid-cols-12"
              >
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div className="space-y-3 max-h-[250px] overflow-y-auto pr-1">
                    {aiMessages.map((m, idx) => (
                      <div
                        key={idx}
                        className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${
                            m.sender === "user"
                              ? "bg-[#8B5CF6] text-[#FFFFFF] font-medium"
                              : "border border-[#8B5CF6]/25 bg-[#181330] text-[#F8F5FF]"
                          }`}
                        >
                          {m.text}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        "Can we manage multiple WhatsApp numbers?",
                        "How does workflow automation help?",
                        "My email is jordan.demo@example.com",
                      ].map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => handleAiSend(prompt)}
                          className="rounded-full border border-[#8B5CF6]/25 bg-[#15102B] px-3 py-1 text-[11px] text-[#DDD6FE] hover:border-[#8B5CF6]"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        handleAiSend();
                      }}
                      className="flex gap-2"
                    >
                      <input
                        type="text"
                        value={aiInput}
                        onChange={(e) => setAiInput(e.target.value)}
                        placeholder="Ask the simulated AI Agent or share a sample email..."
                        className="flex-1 rounded-full border border-[#8B5CF6]/25 bg-[#15102B] px-4 py-2.5 text-xs text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                      />
                      <button
                        type="submit"
                        aria-label="Send simulated message"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#8B5CF6] text-[#FFFFFF]"
                      >
                        <Send className="h-4 w-4" />
                      </button>
                    </form>
                  </div>
                </div>

                {/* Live Lead Creation Preview */}
                <div className="lg:col-span-4 rounded-2xl border border-[#8B5CF6]/20 bg-[#130E26] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C084FC]">
                    Live Lead Capture Preview
                  </p>
                  <div className="mt-4 space-y-3 text-xs">
                    <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0B0818] p-3">
                      <span className="text-[10px] text-[#C4B5FD]/75">Detected Interest</span>
                      <p className="mt-1 font-semibold text-white">
                        {capturedLead?.topic || "Waiting for conversation..."}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0B0818] p-3">
                      <span className="text-[10px] text-[#C4B5FD]/75">Captured Contact Email</span>
                      <p className="mt-1 font-semibold text-[#C084FC]">
                        {capturedLead?.email || "Not provided yet"}
                      </p>
                    </div>
                    <div className="rounded-xl border border-[#8B5CF6]/15 bg-[#0B0818] p-3">
                      <span className="text-[10px] text-[#C4B5FD]/75">CRM Status</span>
                      <p className="mt-1 font-semibold text-white">
                        {capturedLead?.email ? "Demo Lead Logged" : "Listening"}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
