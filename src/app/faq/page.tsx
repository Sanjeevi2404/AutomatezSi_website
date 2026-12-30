import type { Metadata } from "next";
import {
  AmbientEmeraldBackdrop,
  ScrollProgressBeam,
} from "@/components/EffectsAndUI";
import { Navbar } from "@/components/Navbar";
import { FAQSection } from "@/components/AboutAndFAQ";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export const metadata: Metadata = {
  title: "FAQ | AutomatezSI",
  description:
    "Frequently asked questions about AutomatezSI CRM, Meta WhatsApp Cloud API integration, automated Flows, AI Agents, and team access.",
};

export default function FAQPage() {
  return (
    <div className="relative min-h-screen">
      <ScrollProgressBeam />
      <AmbientEmeraldBackdrop />
      <Navbar />

      <main className="pt-16">
        <FAQSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}
