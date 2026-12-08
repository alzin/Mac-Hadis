'use client'
import { CompareSection } from "./components/CompareSection";
import { ConclusionSection } from "./components/ConclusionSection";
import { ContactSection } from "./components/ContactSection";
import { FAQSection } from "./components/FAQSection";
import { FlowSection } from "./components/FlowSection";
import { HeroSection } from "./components/HeroSection";
import { IntroSection } from "./components/IntroSection";
import { PointsSection } from "./components/PointsSection";
import { PromiseBadges } from "./components/PromiseBadges";
import { ProblemsSection } from "./components/ProblemsSection";
import { RecordsSection } from "./components/RecordsSection";
import { ServiceSummarySection } from "./components/ServiceSummarySection";
import { StickyContactBar } from "./components/StickyContactBar";
import { TargetsSection } from "./components/TargetsSection";

/**
 * 解体業者・片付け業者向け 機械買取ページ.
 * Design system: docs/design/kaitai-katazuke/DESIGN.md (designmark xd-17de6e25, Industrial Black Orange).
 */
export const Index = () => (
  <div className="jp-root overflow-x-clip bg-kk-black font-noto text-white">
    <HeroSection />
    <PromiseBadges />
    <IntroSection />
    <ProblemsSection />
    <CompareSection />
    <PointsSection />
    <RecordsSection />
    <TargetsSection />
    <FlowSection />
    <ConclusionSection />
    <ServiceSummarySection />
    <FAQSection />
    <ContactSection />
    <StickyContactBar />
  </div>
);
