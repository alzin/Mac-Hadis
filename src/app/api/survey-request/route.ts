import { NextResponse } from "next/server";

import { GmailSender } from "@/app/api/send-email/mailService/GmailSender";
import { SurveyEmailTemplate } from "@/app/api/send-email/mailTemplate/SurveyEmailTemplate";
import {
  SURVEY_FIELDS,
  SURVEY_MAX_IMAGES,
  SurveyRequest,
} from "@/types/surveyRequest.type";

const MAX_TEXT = 200;
const MAX_IMAGE = 1024 * 1024;

/** Returns a clean request, or null if anything required is missing or malformed. */
function parse(body: unknown): SurveyRequest | null {
  if (!body || typeof body !== "object") return null;
  const input = body as Record<string, unknown>;
  const data = { images: [] as string[] } as SurveyRequest;

  for (const { name, required } of SURVEY_FIELDS) {
    const raw = input[name] ?? "";
    if (typeof raw !== "string" || raw.length > MAX_TEXT) return null;
    const value = raw.replace(/\s+/g, " ").trim();
    if (required && !value) return null;
    data[name] = value;
  }

  const images = input.images ?? [];
  if (!Array.isArray(images) || images.length > SURVEY_MAX_IMAGES) return null;
  for (const image of images) {
    if (
      typeof image !== "string" ||
      image.length > MAX_IMAGE ||
      !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(image)
    ) {
      return null;
    }
    data.images.push(image);
  }
  return data;
}

export async function POST(req: Request) {
  // The form is only on the staging version of /factory-service for now.
  if (process.env.SITE_ENV !== "staging") {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  const data = parse(await req.json().catch(() => null));
  if (!data) {
    return NextResponse.json({ message: "Invalid request" }, { status: 400 });
  }

  try {
    const adminEmail = process.env.SMTP_USER;
    await new GmailSender().send({
      from: `"Website Form" <${adminEmail}>`,
      to: `${adminEmail}`,
      subject: `現地調査の依頼: ${data.company || data.name}`,
      template: new SurveyEmailTemplate(data),
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("survey-request: sending failed", error);
    return NextResponse.json({ message: "Error sending email" }, { status: 500 });
  }
}
