"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  AlertCircle,
  CheckCircle2,
  Copy,
  Loader2,
  Send,
  Sparkles,
} from "lucide-react";
import { LegalModal, MagneticButton, Reveal } from "./EffectsAndUI";
import { SupportEmailLink } from "./SupportEmailLink";

const DEMO_API_ENDPOINT = process.env.NEXT_PUBLIC_DEMO_API_ENDPOINT || "";

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  phoneNumber: string;
  requirements: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  companyName: "",
  businessEmail: "",
  phoneNumber: "",
  requirements: "Full Unified CRM (WhatsApp, Workflows & AI Agents)",
  message: "",
};

export function ContactAndFooter() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "unconfigured" | "error">(
    "idle"
  );
  const [statusMessage, setStatusMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);

  const validate = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Please enter your full name.";
    if (!form.companyName.trim()) nextErrors.companyName = "Please enter your company name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = "Please enter a valid business email address.";
    }
    if (form.phoneNumber.trim().length < 7) {
      nextErrors.phoneNumber = "Please enter a valid contact phone number.";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please share a short summary of your requirements (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Never simulate a successful submission when no backend endpoint is connected
    if (!DEMO_API_ENDPOINT) {
      setStatus("unconfigured");
      setStatusMessage(
        "Your enquiry details are validated, but no backend submission endpoint is configured yet (NEXT_PUBLIC_DEMO_API_ENDPOINT). You can copy your enquiry summary below or configure your API endpoint in .env.local."
      );
      return;
    }

    setStatus("loading");
    setStatusMessage("");

    try {
      const res = await fetch(DEMO_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        throw new Error(`Submission returned status ${res.status}`);
      }

      setStatus("success");
      setStatusMessage(
        "Thank you for reaching out. Your demonstration enquiry has been sent, and our team will be in touch shortly."
      );
      setForm(INITIAL_FORM);
    } catch {
      setStatus("error");
      setStatusMessage(
        "We could not reach the enquiry endpoint at the moment. Please try again shortly or copy your enquiry summary below."
      );
    }
  };

  const handleCopySummary = async () => {
    const summary = [
      "AutomatezSI CRM — Demo Enquiry",
      `Full Name: ${form.fullName}`,
      `Company: ${form.companyName}`,
      `Business Email: ${form.businessEmail}`,
      `Phone: ${form.phoneNumber}`,
      `Requirements: ${form.requirements}`,
      `Message: ${form.message}`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Final Cinematic CTA */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="glass-card relative overflow-hidden rounded-[36px] px-6 py-14 text-center sm:px-12 sm:py-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[540px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/20 blur-[110px]"
              />

              <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#17122F]/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
                <Sparkles className="h-3.5 w-3.5" /> Unified Customer Engagement
              </span>

              <h2 className="mx-auto mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                A Better Customer Experience Begins with{" "}
                <span className="text-wa-gradient">AutomatezSI CRM.</span>
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#B5B0C9] sm:text-lg">
                Manage multiple WhatsApp numbers, AI agents, and sales pipelines from one secure CRM.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton
                  href="https://crm.automatez.si/login"
                  variant="primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Started
                </MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contact / Demo Booking Section 
      <section id="contact" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#C084FC]">
              Book a Demo
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Request Your <span className="text-wa-gradient">Personalised Walkthrough</span>
            </h2>
            <p className="mt-3 text-sm text-[#A6A0BC] sm:text-base">
              Share a few details about your team and customer engagement goals.
            </p>
          </Reveal>

          <Reveal delay={0.08} className="mt-10">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-[32px] p-6 sm:p-10 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-medium text-[#F3E8FF]">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Alex Morgan"
                    className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-amber-400">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="companyName" className="block text-xs font-medium text-[#F3E8FF]">
                    Company Name *
                  </label>
                  <input
                    id="companyName"
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    placeholder="Your Business Name"
                    className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.companyName && (
                    <p className="mt-1 text-xs text-amber-400">{errors.companyName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessEmail" className="block text-xs font-medium text-[#F3E8FF]">
                    Business Email *
                  </label>
                  <input
                    id="businessEmail"
                    type="email"
                    value={form.businessEmail}
                    onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                    placeholder="name@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-amber-400">{errors.businessEmail}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phoneNumber" className="block text-xs font-medium text-[#F3E8FF]">
                    Phone Number *
                  </label>
                  <input
                    id="phoneNumber"
                    type="tel"
                    value={form.phoneNumber}
                    onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })}
                    placeholder="+44 20 7946 0000"
                    className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.phoneNumber && (
                    <p className="mt-1 text-xs text-amber-400">{errors.phoneNumber}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="requirements" className="block text-xs font-medium text-[#F3E8FF]">
                  Business Requirements
                </label>
                <select
                  id="requirements"
                  value={form.requirements}
                  onChange={(e) => setForm({ ...form, requirements: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white focus:border-[#8B5CF6] focus:outline-none"
                >
                  <option value="Full Unified CRM (WhatsApp, Workflows & AI Agents)">
                    Full Unified CRM (WhatsApp CRM, Workflow Automation &amp; AI Agent)
                  </option>
                  <option value="WhatsApp CRM & Multi-Number Management">
                    WhatsApp CRM &amp; Multi-Number Management
                  </option>
                  <option value="Workflow Automation">Workflow Automation</option>
                  <option value="AI Agents for Customer Enquiries">
                    AI Agent for Customer Enquiries
                  </option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-medium text-[#F3E8FF]">
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your team, WhatsApp numbers, or workflow goals..."
                  className="mt-1.5 w-full rounded-xl border border-[#8B5CF6]/25 bg-[#130E26] px-4 py-3 text-sm text-white placeholder-[#64748B] focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.message && <p className="mt-1 text-xs text-amber-400">{errors.message}</p>}
              </div>*

              {/* Status Feedback 
              {status === "success" && (
                <div className="flex items-start gap-3 rounded-2xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/12 p-4 text-xs text-[#F3E8FF]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8B5CF6] mt-0.5" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {(status === "unconfigured" || status === "error") && (
                <div className="rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-100 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 shrink-0 text-amber-300 mt-0.5" />
                    <span>{statusMessage}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-black/30 px-3.5 py-1.5 text-xs font-medium text-amber-100 hover:bg-black/50"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    {copied ? "Enquiry Summary Copied" : "Copy Enquiry Summary"}
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[11px] text-[#C4B5FD]/70">
                  We respect your privacy and never share your contact details.
                </p>
                <MagneticButton type="submit" variant="primary" disabled={status === "loading"}>
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                    </>
                  ) : (
                    <>
                      Submit Demo Enquiry
                      <Send className="h-4 w-4" />
                    </>
                  )}
                </MagneticButton>
              </div>
            </form>
          </Reveal>
        </div>
      </section>*/}

      {/* Footer */}
      <footer className="border-t border-[#8B5CF6]/15 bg-[#080512]/95 pt-16 pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="/"
                className="inline-flex items-center transition-opacity hover:opacity-90 focus:outline-none"
              >
                <Image
                  src="/images/logo.png"
                  alt="AutomatezSI — Super Intelligence at Work"
                  width={1889}
                  height={449}
                  unoptimized
                  className="h-12 w-auto object-contain sm:h-14"
                />
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                Multi-number WhatsApp Business CRM and automation platform by DO365 Technologies Pvt Ltd.
              </p>
              <p className="mt-4 font-display text-xs font-semibold uppercase tracking-[0.22em] text-[#C084FC]">
                Intelligent Connections. Meaningful Experiences.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Platform</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <a href="/features" className="hover:text-[#C084FC] transition-colors">
                    WhatsApp CRM
                  </a>
                </li>
                <li>
                  <a href="/features" className="hover:text-[#C084FC] transition-colors">
                    Workflow Automation
                  </a>
                </li>
                <li>
                  <a href="/features" className="hover:text-[#C084FC] transition-colors">
                    AI Agent
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Company</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <a href="/#about" className="hover:text-[#C084FC] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="https://do365tech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      const width = Math.min(1100, window.screen.availWidth - 80);
                      const height = Math.min(760, window.screen.availHeight - 80);
                      const left = window.screenX + Math.round((window.outerWidth - width) / 2);
                      const top = window.screenY + Math.round((window.outerHeight - height) / 2);
                      window.open(
                        "https://do365tech.com",
                        "do365ContactPopup",
                        `popup=yes,width=${width},height=${height},left=${left},top=${top},noopener,noreferrer`
                      );
                    }}
                    className="hover:text-[#C084FC] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-white">Legal</p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
                <li>
                  <a href="/privacy" className="hover:text-[#C084FC] transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="hover:text-[#C084FC] transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/data-deletion" className="hover:text-[#C084FC] transition-colors">
                    User Data Deletion
                  </a>
                </li>
                <li>
                  <SupportEmailLink className="hover:text-[#C084FC] transition-colors" />
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#8B5CF6]/10 pt-6 text-xs text-[#64748B] sm:flex-row">
            <p>&copy; DO365 Technologies Pvt Ltd — AutomatezSI CRM</p>
            <p>Official Meta WhatsApp Cloud API &middot; CRM &middot; AI &middot; Automation</p>
          </div>
        </div>
      </footer>

      <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  );
}
