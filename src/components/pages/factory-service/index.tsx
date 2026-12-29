'use client'
import { AreaSection } from "./components/AreaSection";
import { CoverageSection } from "./components/CoverageSection";
import { SurveyFormSection } from "./components/SurveyFormSection";
import { CasesSection } from "./components/CasesSection";
import { ContactSection } from "./components/ContactSection";
import { HeroSection } from "./components/HeroSection";
import { ProblemsSection } from "./components/ProblemsSection";
import { ProcessSection } from "./components/ProcessSection";
import { ReasonsSection } from "./components/ReasonsSection";
import { ServiceContentSection } from "./components/ServiceContentSection";
import { TipsSection } from "./components/TipsSection";
import { StickyContactBanner } from "./components/StickyContactBanner";
import { FAQSection } from "./components/FAQSection";

export const Index = () => {
  return (
    <div className="min-h-screen bg-factory-sky font-sans text-gray-800 leading-relaxed">
      <HeroSection />
      <ProblemsSection />
      <CoverageSection />
      <ReasonsSection />
      <CasesSection />
      <ServiceContentSection />
      <ProcessSection />
      <AreaSection />
      <FAQSection/>
      <TipsSection />
      <ContactSection />
      <SurveyFormSection />
      <StickyContactBanner />
    </div>
  );
};
