"use client";

import { AreaSection } from "../factory-service/components/AreaSection";
import { ContactSection } from "../factory-service/components/ContactSection";
import { FAQSection } from "../factory-service/components/FAQSection";
import { ServiceContentSection } from "../factory-service/components/ServiceContentSection";
import { StickyContactBanner } from "../factory-service/components/StickyContactBanner";
import { TipsSection } from "../factory-service/components/TipsSection";
import { CasesSection } from "./CasesSection";
import { CoverageSection } from "./CoverageSection";
import { HeroSection } from "./HeroSection";
import { ProblemsSection } from "./ProblemsSection";
import { ProcessSection } from "./ProcessSection";
import { ReasonsSection } from "./ReasonsSection";
import { SurveyFormSection } from "./SurveyFormSection";

// The PDF's second new question (days from survey to completion) waits for the client's answer.
const NEW_FAQS = [
  {
    question: "Q: 机・棚・廃材など、機械以外のものもまとめてお願いできますか？",
    answer: "A: はい、机・棚・廃材など機械以外のものも、まとめてお任せいただけます。",
  },
];

/**
 * The client's revised version, waiting for approval. Details the client has not
 * confirmed (days, industrial waste permit) are left out.
 * Only built when SITE_ENV=staging; see src/app/factory-service/page.tsx.
 */
export const DraftIndex = () => (
  <div className="min-h-screen bg-factory-sky font-sans text-gray-800 leading-relaxed">
    <HeroSection />
    <ProblemsSection />
    <CoverageSection />
    <ReasonsSection />
    <CasesSection />
    <ServiceContentSection />
    <ProcessSection />
    <AreaSection />
    <FAQSection topFaqs={NEW_FAQS} />
    <TipsSection />
    <ContactSection />
    <SurveyFormSection />
    <StickyContactBanner />
  </div>
);
