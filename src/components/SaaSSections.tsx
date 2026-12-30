"use client";

import React from "react";
import { CheckCircle2, KeyRound, Layers3, PlugZap } from "lucide-react";
import { Reveal } from "./EffectsAndUI";

const STEPS = [
  {
    number: "01",
    title: "Connect WhatsApp",
    description:
      "Connect your WhatsApp Business number securely via Meta Cloud API or Embedded Signup.",
    icon: PlugZap,
  },
  {
    number: "02",
    title: "Configure your workspace",
    description:
      "Set up Departments, Flows, Automations, and your AI Knowledge Base.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Convert chats into deals",
    description:
      "Convert WhatsApp chats into tracked leads and closed deals from one dashboard.",
    icon: CheckCircle2,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/30 bg-[#181330]/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
            How It Works
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
            Launch in <span className="text-wa-gradient">three simple steps</span>
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.08}>
                <article className="group glass-card glass-card-hover h-full rounded-3xl p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-4xl font-bold text-[#8B5CF6]/45 transition-colors group-hover:text-[#C084FC]/70">
                      {step.number}
                    </span>
                    <Icon className="h-7 w-7 text-[#C084FC] transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A0BC]">{step.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function TrustStrip() {
  const items = [
    "Built on Official Meta WhatsApp Cloud API",
    "End-to-end encrypted token storage",
    "Role-based team permissions",
    "Full self-serve data deletion",
  ];

  return (
    <section aria-label="Security and compliance" className="relative py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="glass-card grid gap-4 rounded-3xl p-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-[#CBD5E1]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#10b981]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
