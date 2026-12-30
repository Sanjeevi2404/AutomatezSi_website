import type { Metadata } from "next";
import {
  AmbientEmeraldBackdrop,
  Preloader,
  ScrollProgressBeam,
} from "@/components/EffectsAndUI";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { PlatformSection } from "@/components/PlatformSection";
import { HowItWorksSection, TrustStrip } from "@/components/SaaSSections";
import { WhatsAppSection } from "@/components/WhatsAppSection";
import { WorkflowSection } from "@/components/WorkflowSection";
import { AIAgentsSection } from "@/components/AIAgentsSection";
import { StorytellingSection } from "@/components/StorytellingSection";
import { PlaygroundSection } from "@/components/PlaygroundSection";
import { BenefitsAndIndustries } from "@/components/BenefitsAndIndustries";
import { AboutAndFAQ } from "@/components/AboutAndFAQ";
import { ContactAndFooter } from "@/components/ContactAndFooter";

export const metadata: Metadata = {
  title: "Home | AutomatezSI",
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Preloader />
      <ScrollProgressBeam />
      <AmbientEmeraldBackdrop />
      <Navbar />

      <main>
        <HeroSection />
        <PlatformSection />
        <HowItWorksSection />
        <TrustStrip />
        <WhatsAppSection />
        <WorkflowSection />
        <AIAgentsSection />
        <StorytellingSection />
        <PlaygroundSection />
        <BenefitsAndIndustries />
        <AboutAndFAQ />
        <ContactAndFooter />
      </main>
    </div>
  );
}
