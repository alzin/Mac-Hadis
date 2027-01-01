/** 現地調査の依頼フォーム (factory-service). Shared by the form, the API and the email. */
export const SURVEY_FIELDS = [
  { name: "company", label: "会社名", autoComplete: "organization" },
  { name: "name", label: "お名前", autoComplete: "name" },
  { name: "phone", label: "電話番号", autoComplete: "tel" },
  { name: "location", label: "工場の所在地", autoComplete: "off" },
  { name: "area", label: "広さ", autoComplete: "off" },
  { name: "machineCount", label: "機械のおおよその台数", autoComplete: "off" },
  { name: "deadline", label: "閉鎖や退去の期限", autoComplete: "off" },
] as const;

export type SurveyFieldName = (typeof SURVEY_FIELDS)[number]["name"];

export type SurveyRequest = Record<SurveyFieldName, string> & {
  /** JPEG data URLs, compressed in the browser. */
  images: string[];
};

export const SURVEY_MAX_IMAGES = 3;
