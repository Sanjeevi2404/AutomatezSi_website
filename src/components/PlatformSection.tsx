"use client";

import React from "react";
import {
  Bot,
  BriefcaseBusiness,
  GitBranch,
  Layers3,
  MessageCircle,
  Send,
  Users,
} from "lucide-react";
import { Reveal } from "./EffectsAndUI";

const FEATURES = [
  {
    title: "Multi-Number Shared Inbox",
    description:
      "Connect multiple WhatsApp Business numbers via official Meta Cloud API, organize teams by Departments, track reply targets, and collaborate in real time.",
    icon: MessageCircle,
  },
  {
    title: "Visual Chat Flows",
    description:
      "Build interactive button menus, list messages, appointment booking forms, lead capture, and smart human handoff flows.",
    icon: Layers3,
  },
  {
    title: "Workflow Automations",
    description:
      "Trigger instant messages, tags, round-robin assignments, contact updates, deals, and webhooks from messages, keywords, button taps, or first inbound chats.",
    icon: GitBranch,
  },
  {
    title: "AI Agents + Knowledge Base",
    description:
      "Train AI auto-reply and draft assistants on FAQs and documents with strict grounding, per-conversation limits, and instant human handoff.",
    icon: Bot,
  },
  {
    title: "WhatsApp Broadcasts & Templates",
    description:
      "Sync and submit Meta-approved templates with text, image, video, or document headers and track sent, delivered, read, and failed metrics.",
    icon: Send,
  },
  {
    title: "Contacts, Tags & Deal Pipelines",
    description:
      "Manage custom fields, segments, Kanban pipelines, multi-currency deals, and role-based access for Owners, Admins, Agents, and Viewers.",
    icon: BriefcaseBusiness,
  },
];

export function PlatformSection() {
  return (
    <section id="features" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#181330]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            AutomatezSI CRM Features
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Every WhatsApp Conversation.{" "}
            <span className="text-wa-gradient">One Powerful CRM.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#A6A0BC] sm:text-lg">
            Built for Sales and Support teams that need a secure, organised, and automated
            customer engagement workspace.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Reveal key={feature.title} delay={index * 0.05}>
                <article className="group glass-card glass-card-hover h-full rounded-3xl p-6 sm:p-7">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#C084FC] transition-all duration-300 group-hover:scale-110 group-hover:border-[#8B5CF6]/70 group-hover:bg-[#8B5CF6]/25">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A0BC]">
                    {feature.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
