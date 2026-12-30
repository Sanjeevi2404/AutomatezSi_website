import type { Metadata } from "next";
import {
  AmbientEmeraldBackdrop,
  ScrollProgressBeam,
} from "@/components/EffectsAndUI";
import { Navbar } from "@/components/Navbar";
import { HowItWorksSection, TrustStrip } from "@/components/SaaSSections";
import { StorytellingSection } from "@/components/StorytellingSection";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export const metadata: Metadata = {
  title: "How It Works | AutomatezSI",
  description:
    "Launch AutomatezSI CRM in three simple steps: connect your WhatsApp Business number, configure workflows and AI knowledge base, and convert chats into deals.",
};

export default function HowItWorksPage() {
  return (
    <div className="relative min-h-screen">
      <ScrollProgressBeam />
      <AmbientEmeraldBackdrop />
      <Navbar />

      <main className="pt-12">
        <HowItWorksSection />
        <TrustStrip />
        <StorytellingSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}
