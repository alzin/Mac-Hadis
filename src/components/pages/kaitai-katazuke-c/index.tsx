'use client'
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
import { StepsSection } from "./components/StepsSection";
import { StickyContactBar } from "./components/StickyContactBar";
import { TargetsSection } from "./components/TargetsSection";

/**
 * 解体業者・片付け業者向け 機械買取ページ — version C.
 * The version the client chose. Started as version A's page (sizes, layout, shapes) recoloured with version B's palette (`kp` tokens:
 * yellow first view, beige and pink grounds, red accents, brown text). Its copy now has its own angle: 鉄屑か売れるか、LINEで即日査定.
 */
export const Index = () => (
  <div className="jp-root overflow-x-clip bg-kp-beige font-noto text-kp-brown">
    <HeroSection />
    <PromiseBadges />
    <IntroSection />
    <ProblemsSection />
    <StepsSection />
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
