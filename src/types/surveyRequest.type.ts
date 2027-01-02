/** 現地調査の依頼フォーム (factory-service). Shared by the form, the API and the email. */
export const SURVEY_FIELDS = [
  { name: "company", label: "会社名", required: false, autoComplete: "organization" },
  { name: "name", label: "お名前", required: true, autoComplete: "name" },
  { name: "phone", label: "電話番号", required: true, autoComplete: "tel" },
  { name: "location", label: "工場の所在地", required: false, autoComplete: "off" },
  { name: "area", label: "広さ", required: false, autoComplete: "off" },
  { name: "machineCount", label: "機械のおおよその台数", required: false, autoComplete: "off" },
  { name: "deadline", label: "閉鎖や退去の期限", required: false, autoComplete: "off" },
] as const;

export type SurveyFieldName = (typeof SURVEY_FIELDS)[number]["name"];

export type SurveyRequest = Record<SurveyFieldName, string> & {
  /** JPEG data URLs, compressed in the browser. */
  images: string[];
};

export const SURVEY_MAX_IMAGES = 3;
