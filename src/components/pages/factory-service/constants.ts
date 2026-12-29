// AI-generated (ChatGPT) scene: crane loading an NC lathe out of a cleared factory.
// Action sits on the right so the left side stays calm for the copy.
export const FACTORY_HERO_IMAGE = "https://mac-hadis.s3.ap-northeast-1.amazonaws.com/facotry-services/hero.webp";

/**
 * Elements that already show the phone / LINE / mail buttons, plus the survey form.
 * The sticky bottom bar stays hidden while any of them is on screen.
 */
export const FACTORY_CTA_IDS = {
  hero: "factory-hero-cta",
  cases: "factory-cases-cta",
  process: "factory-process-cta",
  contact: "factory-contact-cta",
  survey: "factory-survey",
} as const;

/** Keep Japanese phrases together on wide screens, allow breaking on phones. */
export const noBreak =
  "break-keep [overflow-wrap:normal] [word-break:keep-all] max-[640px]:break-words max-[640px]:[overflow-wrap:anywhere]";
