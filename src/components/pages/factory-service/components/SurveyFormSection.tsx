import { useState } from "react";
import Swal from "sweetalert2";

import ImageUpload from "@/components/pages/home/components/ImageUpload";
import PrivacyPolicy from "@/components/pages/home/components/PrivacyPolicy";
import ContactDetails from "@/content/home/ContactDetails.json";
import {
  SURVEY_FIELDS,
  SURVEY_MAX_IMAGES,
  SurveyFieldName,
} from "@/types/surveyRequest.type";

import { FACTORY_CTA_IDS } from "../constants";

const emptyFields = () =>
  Object.fromEntries(SURVEY_FIELDS.map((f) => [f.name, ""])) as Record<SurveyFieldName, string>;
const emptyImages = (): (string | null)[] => new Array(SURVEY_MAX_IMAGES).fill(null);

/** 現地調査の依頼フォーム: where every mail button on this page leads. */
export const SurveyFormSection = () => {
  const [fields, setFields] = useState(emptyFields);
  const [images, setImages] = useState(emptyImages);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    try {
      const response = await fetch("/api/survey-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, images: images.filter(Boolean) }),
      });
      if (!response.ok) throw new Error(String(response.status));

      setFields(emptyFields());
      setImages(emptyImages());
      setAgreePrivacy(false);
      Swal.fire({
        icon: "success",
        title: "送信が完了しました",
        text: "担当者よりお電話でご連絡いたします。",
        confirmButtonText: "閉じる",
        confirmButtonColor: "#164E63",
      });
    } catch {
      // Keep what was typed so the visitor can try again.
      Swal.fire({
        icon: "error",
        title: "送信できませんでした",
        text: `もう一度お試しいただくか、お電話（${ContactDetails.phoneNumber.label}）でご連絡ください。`,
        confirmButtonText: "閉じる",
        confirmButtonColor: "#164E63",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id={FACTORY_CTA_IDS.survey}
      aria-labelledby="factory-survey-heading"
      className="scroll-mt-16 bg-white py-20 lg:scroll-mt-20"
    >
      <div className="mx-auto max-w-3xl px-5">
        <h2
          id="factory-survey-heading"
          className="mb-4 text-center text-3xl font-bold text-factory-teal"
        >
          現地調査のご依頼
        </h2>
        <p className="mb-10 text-center text-gray-600">現地調査・見積もりは無料です。</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {SURVEY_FIELDS.map((field) => (
            <div key={field.name}>
              <label htmlFor={`survey-${field.name}`} className="mb-2 block font-bold">
                {field.label}
                {field.required && <span className="ml-2 text-sm text-[#D91C0B]">必須</span>}
              </label>
              <input
                id={`survey-${field.name}`}
                name={field.name}
                type={field.name === "phone" ? "tel" : "text"}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                required={field.required}
                maxLength={200}
                value={fields[field.name]}
                onChange={(e) =>
                  setFields((prev) => ({ ...prev, [field.name]: e.target.value }))
                }
                className="w-full rounded-md border border-gray-400 px-4 py-3 text-base focus:border-factory-teal focus:outline-none focus:ring-2 focus:ring-factory-sky"
              />
            </div>
          ))}

          <ImageUpload
            label="写真の添付（任意）"
            images={images}
            setImages={setImages}
            productIndex={0}
          />

          <PrivacyPolicy agreePrivacy={agreePrivacy} setAgreePrivacy={setAgreePrivacy} />

          <button
            type="submit"
            disabled={sending || !agreePrivacy}
            className="mx-auto block w-full max-w-md rounded-xl bg-factory-yellow px-6 py-4 text-xl font-black text-factory-teal shadow-lg transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {sending ? "送信中..." : "現地調査を依頼する"}
          </button>
        </form>
      </div>
    </section>
  );
};
