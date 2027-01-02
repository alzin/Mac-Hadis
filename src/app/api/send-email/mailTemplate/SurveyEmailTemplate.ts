import { SURVEY_FIELDS, SurveyRequest } from "@/types/surveyRequest.type";

import { Attachment } from "../interfaces/IMailTemplate";
import { EmailTemplate } from "./EmailTemplate";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export class SurveyEmailTemplate extends EmailTemplate {
  constructor(private readonly data: SurveyRequest) {
    super();
  }

  generateHtml(): string {
    return `
      <h2>工場整理・閉鎖支援サービス：現地調査の依頼が届きました</h2>
      ${SURVEY_FIELDS.map(({ name, label }) =>
        this.addField(label, escapeHtml(this.data[name]))
      ).join("")}
      <p><strong>写真:</strong> ${this.data.images.length}枚</p>
      ${this.data.images
        .map((_, i) => `<img src="cid:survey-photo-${i}" alt="写真${i + 1}" />`)
        .join("")}
    `;
  }

  getAttachments(): Attachment[] {
    return this.data.images.map((image, i) => ({
      filename: `photo_${i + 1}.jpg`,
      content: Buffer.from(image.split(",")[1], "base64"),
      encoding: "base64",
      cid: `survey-photo-${i}`,
    }));
  }
}
