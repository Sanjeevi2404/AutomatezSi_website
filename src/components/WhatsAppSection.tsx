"use client";

import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Bot,
  Building2,
  CheckCheck,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Send,
  Sparkles,
  Tag,
} from "lucide-react";
import {
  WHATSAPP_ACCOUNTS,
  QUICK_TEMPLATES,
  type WhatsAppAccount,
  type DemoConversation,
} from "@/data/demoData";
import { Reveal } from "./EffectsAndUI";

const SUPPORTED_FEATURES = [
  "Unified WhatsApp inbox",
  "Multiple WhatsApp business numbers",
  "Account-specific conversations",
  "Customer contact management",
  "Lead management",
  "Conversation history",
  "Customer information collection",
  "Automated responses",
  "Message templates",
];

export function WhatsAppSection() {
  const [accounts, setAccounts] = useState<WhatsAppAccount[]>(WHATSAPP_ACCOUNTS);
  const [selectedAccountId, setSelectedAccountId] = useState<string>(WHATSAPP_ACCOUNTS[0].id);
  const [selectedConvId, setSelectedConvId] = useState<string>(
    WHATSAPP_ACCOUNTS[0].conversations[0].id
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const activeAccount = useMemo(
    () => accounts.find((a) => a.id === selectedAccountId) || accounts[0],
    [accounts, selectedAccountId]
  );

  const filteredConversations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeAccount.conversations;
    return activeAccount.conversations.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.company.toLowerCase().includes(q) ||
        c.interest.toLowerCase().includes(q)
    );
  }, [activeAccount, searchQuery]);

  const activeConversation: DemoConversation | undefined = useMemo(
    () =>
      activeAccount.conversations.find((c) => c.id === selectedConvId) ||
      activeAccount.conversations[0],
    [activeAccount, selectedConvId]
  );

  const handleSwitchAccount = (accountId: string) => {
    setSelectedAccountId(accountId);
    const target = accounts.find((a) => a.id === accountId);
    if (target && target.conversations.length > 0) {
      setSelectedConvId(target.conversations[0].id);
    }
    setSearchQuery("");
  };

  const handleSendMessage = (textToSend?: string) => {
    const content = (textToSend ?? draft).trim();
    if (!content || !activeConversation) return;

    const newMsg = {
      id: `msg-${Date.now()}`,
      sender: "agent" as const,
      text: content,
      time: "Just now",
      status: "read" as const,
    };

    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== activeAccount.id) return acc;
        return {
          ...acc,
          conversations: acc.conversations.map((conv) =>
            conv.id === activeConversation.id
              ? { ...conv, unread: 0, messages: [...conv.messages, newMsg] }
              : conv
          ),
        };
      })
    );
    setDraft("");
    setIsTyping(true);

    const targetAccountId = activeAccount.id;
    const targetConvId = activeConversation.id;

    setTimeout(() => {
      setIsTyping(false);
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== targetAccountId) return acc;
          return {
            ...acc,
            conversations: acc.conversations.map((conv) =>
              conv.id === targetConvId
                ? {
                    ...conv,
                    messages: [
                      ...conv.messages,
                      {
                        id: `reply-${Date.now()}`,
                        sender: "customer",
                        text: "Thank you! That answers my question clearly. Looking forward to connecting with your team.",
                        time: "Just now",
                      },
                    ],
                  }
                : conv
            ),
          };
        })
      );
    }, 1150);
  };

  const handleStatusChange = (status: DemoConversation["leadStatus"]) => {
    if (!activeConversation) return;
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.id !== activeAccount.id) return acc;
        return {
          ...acc,
          conversations: acc.conversations.map((conv) =>
            conv.id === activeConversation.id ? { ...conv, leadStatus: status } : conv
          ),
        };
      })
    );
  };

  return (
    <section id="whatsapp-crm" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
              <MessageCircle className="h-3.5 w-3.5" /> WhatsApp CRM
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Make Every Conversation <span className="text-wa-gradient">Count.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A6A0BC]">
              Bring your WhatsApp conversations into one organised workspace and give your team a
              simpler way to manage customer relationships.
            </p>
          </div>
          {/* <span className="inline-flex self-start rounded-full border border-[#8B5CF6]/25 bg-[#17122F] px-4 py-2 text-xs text-[#C4B5FD]">
            Interactive Demonstration · Fictional Sample Data
          </span> */}
        </Reveal>

        {/* Feature Chips */}
        <Reveal delay={0.08} className="mt-8 flex flex-wrap gap-2">
          {SUPPORTED_FEATURES.map((feat) => (
            <span
              key={feat}
              className="rounded-full border border-[#8B5CF6]/20 bg-[#17122F]/80 px-3.5 py-1.5 text-xs font-medium text-[#F3E8FF]"
            >
              {feat}
            </span>
          ))}
        </Reveal>

        {/* Interactive Multi-Number WhatsApp CRM Dashboard */}
        <Reveal delay={0.14} className="mt-10">
          <div className="glass-card overflow-hidden rounded-[28px] border border-[#8B5CF6]/25">
            {/* Number Selector Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#8B5CF6]/15 bg-[#100C21]/90 px-4 py-3.5 sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#C4B5FD]/75">
                  WhatsApp Number:
                </span>
                {accounts.map((acc) => {
                  const isActive = acc.id === activeAccount.id;
                  return (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => handleSwitchAccount(acc.id)}
                      className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-[#8B5CF6] text-[#FFFFFF] font-semibold shadow-[0_0_20px_rgba(139,92,246,0.45)]"
                          : "border border-[#8B5CF6]/20 bg-[#181330] text-[#CBD5E1] hover:border-[#8B5CF6]/55"
                      }`}
                    >
                      <Phone className="h-3 w-3" />
                      <span>{acc.label}</span>
                      <span className="hidden sm:inline opacity-80">({acc.number})</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-[11px] text-[#C4B5FD]/80">
                Showing {activeAccount.conversations.length} account-specific{" "}
                {activeAccount.conversations.length === 1 ? "conversation" : "conversations"}
              </span>
            </div>

            {/* 3-Pane Workspace */}
            <div className="grid lg:grid-cols-12 min-h-[540px]">
              {/* Left Sidebar: Conversations */}
              <div className="border-b lg:border-b-0 lg:border-r border-[#8B5CF6]/15 bg-[#0E0A1C]/85 p-4 lg:col-span-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#C084FC]/70" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search account chats..."
                    className="w-full rounded-xl border border-[#8B5CF6]/20 bg-[#17122F] py-2 pl-9 pr-3 text-xs text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div className="mt-3 space-y-2">
                  {filteredConversations.map((conv) => {
                    const isSelected = activeConversation?.id === conv.id;
                    const lastMsg = conv.messages[conv.messages.length - 1];
                    return (
                      <button
                        key={conv.id}
                        type="button"
                        onClick={() => setSelectedConvId(conv.id)}
                        className={`w-full rounded-2xl border p-3 text-left transition-all ${
                          isSelected
                            ? "border-[#8B5CF6]/60 bg-[#8B5CF6]/12 shadow-[0_0_20px_rgba(139,92,246,0.12)]"
                            : "border-transparent bg-[#16112C]/70 hover:border-[#8B5CF6]/25"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6]/20 text-xs font-bold text-[#C084FC]">
                              {conv.initials}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-white">
                                {conv.name}
                              </p>
                              <p className="truncate text-[10px] text-[#C4B5FD]/75">
                                {conv.company}
                              </p>
                            </div>
                          </div>
                          {conv.unread > 0 && (
                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6] text-[10px] font-bold text-[#FFFFFF]">
                              {conv.unread}
                            </span>
                          )}
                        </div>
                        <p className="mt-2 line-clamp-1 text-[11px] text-[#94A3B8]">
                          {lastMsg?.text}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Center Pane: Chat Interface */}
              <div className="flex flex-col justify-between bg-[#0B0818]/80 lg:col-span-6">
                {activeConversation ? (
                  <>
                    <div className="flex items-center justify-between border-b border-[#8B5CF6]/15 px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/20 text-xs font-bold text-[#C084FC]">
                          {activeConversation.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            {activeConversation.name}
                          </p>
                          <p className="text-[11px] text-[#C084FC]">
                            {activeAccount.label} · {activeConversation.lastSeen}
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full border border-[#8B5CF6]/30 bg-[#1C153A] px-3 py-1 text-[11px] font-medium text-[#C4B5FD]">
                        {activeConversation.leadStatus}
                      </span>
                    </div>

                    <div className="flex-1 space-y-3 overflow-y-auto p-5 max-h-[360px]">
                      <AnimatePresence initial={false}>
                        {activeConversation.messages.map((msg) => {
                          const isCustomer = msg.sender === "customer";
                          return (
                            <motion.div
                              key={msg.id}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className={`flex ${isCustomer ? "justify-start" : "justify-end"}`}
                            >
                              <div
                                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed ${
                                  isCustomer
                                    ? "rounded-tl-sm border border-[#8B5CF6]/20 bg-[#1F1742] text-[#F8F5FF]"
                                    : "rounded-tr-sm border border-[#8B5CF6]/45 bg-gradient-to-br from-[#8B5CF6]/25 to-[#2A1E57] text-white"
                                }`}
                              >
                                {msg.sender === "ai" && (
                                  <span className="mb-1 inline-flex items-center gap-1 text-[10px] font-semibold text-[#C084FC]">
                                    <Bot className="h-3 w-3" /> Automated AI Response
                                  </span>
                                )}
                                <p>{msg.text}</p>
                                <div className="mt-1.5 flex items-center justify-end gap-1 text-[10px] text-[#C4B5FD]/70">
                                  <span>{msg.time}</span>
                                  {!isCustomer && <CheckCheck className="h-3 w-3 text-[#8B5CF6]" />}
                                </div>
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>

                      {isTyping && (
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/25 bg-[#1F1742] px-3.5 py-2 text-[11px] text-[#C4B5FD]">
                          {activeConversation.name} is typing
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
                        </div>
                      )}
                    </div>

                    {/* Quick Templates + Input */}
                    <div className="border-t border-[#8B5CF6]/15 bg-[#100C21]/90 p-4">
                      <div className="mb-2.5 flex items-center gap-1.5 overflow-x-auto pb-1">
                        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#C4B5FD]/75">
                          Templates:
                        </span>
                        {QUICK_TEMPLATES.map((tpl, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleSendMessage(tpl)}
                            className="shrink-0 rounded-full border border-[#8B5CF6]/25 bg-[#181330] px-2.5 py-1 text-[11px] text-[#F3E8FF] hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15 transition"
                          >
                            Template {i + 1}
                          </button>
                        ))}
                      </div>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          handleSendMessage();
                        }}
                        className="flex items-center gap-2"
                      >
                        <input
                          type="text"
                          value={draft}
                          onChange={(e) => setDraft(e.target.value)}
                          placeholder="Type a demonstration WhatsApp reply..."
                          className="flex-1 rounded-full border border-[#8B5CF6]/25 bg-[#17122F] px-4 py-2.5 text-xs text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                        />
                        <button
                          type="submit"
                          aria-label="Send message"
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#8B5CF6] text-[#FFFFFF] shadow-[0_0_18px_rgba(139,92,246,0.45)] hover:bg-[#C084FC] transition"
                        >
                          <Send className="h-4 w-4" />
                        </button>
                      </form>
                    </div>
                  </>
                ) : null}
              </div>

              {/* Right Pane: Customer & Lead Details */}
              <div className="border-t lg:border-t-0 lg:border-l border-[#8B5CF6]/15 bg-[#0E0A1C]/85 p-5 lg:col-span-3">
                {activeConversation && (
                  <div className="space-y-4">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#C084FC]">
                        Customer Profile
                      </p>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">
                        {activeConversation.name}
                      </h4>
                      <p className="text-xs text-[#94A3B8]">{activeConversation.interest}</p>
                    </div>

                    <div className="space-y-2.5 rounded-2xl border border-[#8B5CF6]/15 bg-[#16112D] p-3.5 text-xs text-[#CBD5E1]">
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {activeConversation.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        <Building2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {activeConversation.company}
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {activeConversation.email}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" />
                        {activeConversation.city}
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-status-select"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]"
                      >
                        Lead Status
                      </label>
                      <select
                        id="lead-status-select"
                        value={activeConversation.leadStatus}
                        onChange={(e) =>
                          handleStatusChange(e.target.value as DemoConversation["leadStatus"])
                        }
                        className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/30 bg-[#181330] px-3 py-2 text-xs font-medium text-white focus:border-[#8B5CF6] focus:outline-none"
                      >
                        <option value="New Lead">New Lead</option>
                        <option value="Qualified">Qualified</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Demo Scheduled">Demo Scheduled</option>
                      </select>
                    </div>

                    <div>
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#C4B5FD]">
                        <Tag className="h-3 w-3 text-[#8B5CF6]" /> Account Context
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {activeConversation.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 px-2.5 py-1 text-[10px] font-medium text-[#DDD6FE]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-[#8B5CF6]/20 bg-[#191333]/80 p-3 text-[11px] text-[#DDD6FE]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#C084FC]">
                        <Sparkles className="h-3 w-3" /> Isolated Account Data
                      </span>
                      <p className="mt-1 text-[#94A3B8]">
                        Switching WhatsApp numbers at the top updates this inbox, contact directory,
                        and lead view exclusively for that account.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
