import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { EcosystemSection } from "@/components/EcosystemSection";
import { ProblemSection } from "@/components/ProblemSection";
import { TrainingSection } from "@/components/TrainingSection";
import { AIHubSection } from "@/components/AIHubSection";
import { SummitSection } from "@/components/SummitSection";
import { CommunitySection } from "@/components/CommunitySection";
import { AIAssistantDemo } from "@/components/AIAssistantDemo";
import { TalentSection } from "@/components/TalentSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { PartnersSection } from "@/components/PartnersSection";
import { FAQSection } from "@/components/FAQSection";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <EcosystemSection />
        <ProblemSection />
        <TrainingSection />
        <AIHubSection />
        <SummitSection />
        <CommunitySection />
        <AIAssistantDemo />
        <TalentSection />
        <TestimonialsSection />
        <PartnersSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
