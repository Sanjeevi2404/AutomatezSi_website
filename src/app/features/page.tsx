import type { Metadata } from "next";
import {
  AmbientEmeraldBackdrop,
  ScrollProgressBeam,
} from "@/components/EffectsAndUI";
import { Navbar } from "@/components/Navbar";
import { PlatformSection } from "@/components/PlatformSection";
import { WhatsAppSection } from "@/components/WhatsAppSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { AIAgentsSection } from "@/components/AIAgentsSection";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export const metadata: Metadata = {
  title: "Features | AutomatezSI",
  description:
    "Explore AutomatezSI CRM features: multi-number WhatsApp shared inbox, visual Flows, workflow automations, AI Agents, broadcasts, and deal pipelines.",
};

export default function FeaturesPage() {
  return (
    <div className="relative min-h-screen">
      <ScrollProgressBeam />
      <AmbientEmeraldBackdrop />
      <Navbar />

      <main className="pt-12">
        <PlatformSection />
        <WhatsAppSection />
        <WorkflowSection />
        <AIAgentsSection />
        <ContactAndFooter />
      </main>
    </div>
  );
}
