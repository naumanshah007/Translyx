"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { countEnquiry } from "@/lib/visits";
import { buttonStyles } from "@/components/ui/buttonStyles";
import { choice, choiceOff, choiceOn, field, fieldLabel } from "@/components/ui/fieldStyles";
import { LiveIcon } from "@/components/ui/LiveIcon";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** value goes into the email subject, label is what visitors see. */
const inquiryTypes = [
  { value: "Discuss Privexa", label: "Privexa" },
  { value: "CerviGrade / Clinical Evaluation", label: "CerviGrade" },
  { value: "Discuss Aiforia", label: "Aiforia" },
  { value: "Discuss Algoscope", label: "Algoscope" },
  { value: "Discuss Pipeline", label: "New diagnostics" },
  { value: "Partner with Translyx", label: "Becoming a partner" },
  { value: "Request Walkthrough", label: "A walkthrough" },
  { value: "General inquiry", label: "Something else" },
];

/** Maps ?topic= deep-links (from CTAs across the site) to a pre-selected inquiry type. */
const topicToInquiry: Record<string, string> = {
  privexa: "Discuss Privexa",
  cervigrade: "CerviGrade / Clinical Evaluation",
  aiforia: "Discuss Aiforia",
  algoscope: "Discuss Algoscope",
  pipeline: "Discuss Pipeline",
  partner: "Partner with Translyx",
  walkthrough: "Request Walkthrough",
};

/** Isolated in its own Suspense boundary so the useSearchParams() client-only bailout doesn't pull the whole form out of the server-rendered HTML. */
function TopicPrefill({ onTopic }: { onTopic: (inquiry: string) => void }) {
  const searchParams = useSearchParams();
  const topic = searchParams.get("topic");
  useEffect(() => {
    if (topic && topicToInquiry[topic]) onTopic(topicToInquiry[topic]);
  }, [topic, onTopic]);
  return null;
}

export function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    inquiryType: "",
    message: "",
    company_website: "", // honeypot — must stay empty for real users
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleTopic = useCallback((inquiry: string) => {
    setFormData((prev) => (prev.inquiryType ? prev : { ...prev, inquiryType: inquiry }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        const text = await response.text();
        console.error("Non-JSON response:", text);
        throw new Error("Server error. Please check Vercel logs.");
      }

      if (!response.ok) {
        const errorMessage = data?.error || `Failed to send message (Status: ${response.status})`;
        console.error("API error:", errorMessage, data);
        throw new Error(errorMessage);
      }

      setSubmitStatus("success");
      countEnquiry("contact");
      setFormData({ name: "", email: "", organization: "", inquiryType: "", message: "", company_website: "" });
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitStatus === "success") {
    return (
      <div className="py-10" role="status" tabIndex={-1} ref={(el) => el?.focus()}>
        <LiveIcon name="approve" className="h-20 w-20" />
        <h2 className="mt-6 text-title font-semibold">Message sent</h2>
        <p className="mt-4 max-w-[46ch] text-[1.125rem] text-ink-body">
          Someone from Translyx will read it and email you, usually within two business days.
        </p>
        <button type="button" className={buttonStyles({ variant: "secondary", className: "mt-7" })} onClick={() => setSubmitStatus("idle")}>
          Send another message
        </button>
      </div>
    );
  }

  const set = (key: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Suspense fallback={null}>
        <TopicPrefill onTopic={handleTopic} />
      </Suspense>

      {/* Honeypot: hidden from people, catches bots. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input type="text" id="company_website" name="company_website" tabIndex={-1} autoComplete="off" value={formData.company_website} onChange={set("company_website")} />
      </div>

      <fieldset>
        <legend className={fieldLabel}>What is it about?</legend>
        <div className="flex flex-wrap gap-2.5">
          {inquiryTypes.map((t) => (
            <label key={t.value} className={cn(choice, formData.inquiryType === t.value ? choiceOn : choiceOff)}>
              <input type="radio" name="inquiryType" value={t.value} checked={formData.inquiryType === t.value} onChange={set("inquiryType")} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={fieldLabel}>Name</label>
          <input type="text" id="name" required autoComplete="name" value={formData.name} onChange={set("name")} className={field} />
        </div>
        <div>
          <label htmlFor="email" className={fieldLabel}>Email</label>
          <input type="email" id="email" required autoComplete="email" value={formData.email} onChange={set("email")} className={field} />
        </div>
      </div>
      <div>
        <label htmlFor="organization" className={fieldLabel}>Organisation <span className="font-normal text-ink-muted">(optional)</span></label>
        <input type="text" id="organization" autoComplete="organization" value={formData.organization} onChange={set("organization")} className={field} />
      </div>
      <div>
        <label htmlFor="message" className={fieldLabel}>Message</label>
        <textarea id="message" required rows={6} value={formData.message} onChange={set("message")} className={cn(field, "resize-y")} />
        <p className="mt-2 text-[0.9375rem] text-ink-muted">Please do not include patient details.</p>
      </div>

      {submitStatus === "error" && (
        <p role="alert" className="rounded-lg bg-[#FDECEA] p-4 font-medium text-[#7A1710]">
          Your message was not sent. Please try again, or email{" "}
          <a href={`mailto:${siteConfig.company.email}`} className="underline">{siteConfig.company.email}</a>.
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className={buttonStyles({ size: "lg", className: "w-full disabled:opacity-60 sm:w-auto" })}>
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
      <p className="text-[0.9375rem] text-ink-muted">
        We only use these details to reply to you. See our <a href="/privacy" className="underline hover:text-ink">privacy policy</a>.
      </p>
    </form>
  );
}
