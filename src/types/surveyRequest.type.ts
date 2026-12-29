/** 現地調査の依頼フォーム (factory-service). Shared by the form, the API and the email. */
export const SURVEY_FIELDS = [
  { name: "company", label: "会社名", required: false, autoComplete: "organization", placeholder: "例：株式会社〇〇製作所" },
  { name: "name", label: "お名前", required: true, autoComplete: "name", placeholder: "例：山田 太郎" },
  { name: "phone", label: "電話番号", required: true, autoComplete: "tel", placeholder: "例：0312345678" },
  { name: "location", label: "工場の所在地", required: true, autoComplete: "off", placeholder: "例：埼玉県狭山市〇〇" },
  { name: "area", label: "広さ", required: false, autoComplete: "off", placeholder: "例：約100坪" },
  { name: "machineCount", label: "機械のおおよその台数", required: false, autoComplete: "off", placeholder: "例：10台くらい" },
  { name: "deadline", label: "閉鎖や退去の期限", required: false, autoComplete: "off", placeholder: "例：来年3月末まで" },
] as const;

export type SurveyFieldName = (typeof SURVEY_FIELDS)[number]["name"];

export type SurveyRequest = Record<SurveyFieldName, string> & {
  /** JPEG data URLs, compressed in the browser. */
  images: string[];
};

export const SURVEY_MAX_IMAGES = 3;
