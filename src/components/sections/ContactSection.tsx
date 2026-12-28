"use client";

import React, { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Highlight from "@/components/ui/Highlight";
import Button from "@/components/ui/Button";
import { SOCIAL_LINKS, getWhatsAppUrl } from "@/data/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icons";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const whatsappUrl = React.useMemo(() => {
    const hasName = formData.name.trim().length > 0;
    const hasMessage = formData.message.trim().length > 0;

    if (!hasName && !hasMessage) {
      return SOCIAL_LINKS.whatsapp;
    }

    const greeting = hasName
      ? `Hello HandySof team, my name is ${formData.name.trim()}.`
      : "Hello HandySof team!";

    const details = hasMessage
      ? `I would like to discuss: ${formData.message.trim()}`
      : "I would like to discuss a technology project.";

    const emailNote = formData.email.trim()
      ? `\nEmail: ${formData.email.trim()}`
      : "";

    return getWhatsAppUrl(`${greeting}\n\n${details}${emailNote}`);
  }, [formData.name, formData.message, formData.email]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus("error");
      setErrorMessage("Please fill in all fields before submitting.");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      /*
        -------------------------------------------------------------
        API / EMAIL SERVICE INTEGRATION PLACEHOLDER:
        -------------------------------------------------------------
        Submits to /api/contact by default. You can easily switch this
        to call Formspree, Resend, EmailJS, or your custom endpoint.
      */
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
    } catch (err: unknown) {
      setStatus("error");
      if (err instanceof Error) {
        setErrorMessage(err.message);
      } else {
        setErrorMessage(
          "Something went wrong. Please reach out to us directly via email or WhatsApp.",
        );
      }
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 lg:py-40 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <SectionHeading subtitle="Describe it in your own words. We typically reply within 24 hours on business days.">
          Tell us <Highlight>what you need.</Highlight>
        </SectionHeading>

        <div className="mt-14 sm:mt-20 mx-auto max-w-2xl rounded-[1.75rem] bg-brand-blue-50 p-7 sm:p-12">
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="block text-base font-semibold mb-1.5"
              >
                Your name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Alex Morgan"
                className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent transition-all text-lg"
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-base font-semibold mb-1.5"
              >
                Email address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="alex@company.com"
                className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent transition-all text-lg"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="block text-base font-semibold mb-1.5"
              >
                Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                placeholder="What are you trying to do?"
                className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent transition-all text-lg resize-y"
              />
            </div>

            {/* Error Banner */}
            {status === "error" && (
              <div className="flex items-center gap-2 p-3.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-base">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Success Banner */}
            {status === "success" && (
              <div className="flex items-center gap-2 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-base">
                <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600" />
                <span>
                  Thank you! Your message has been sent successfully. We
                  will get in touch with you shortly.
                </span>
              </div>
            )}

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={status === "loading"}
                className="w-full sm:w-auto"
                icon={
                  status === "loading" ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )
                }
              >
                {status === "loading"
                  ? "Sending message..."
                  : "Send message"}
              </Button>
            </div>
          </form>
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-lg font-semibold text-brand-blue-600">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 hover:underline underline-offset-4"
          >
            <WhatsAppIcon className="w-5 h-5" />
            Chat on WhatsApp
          </a>
          <a href={SOCIAL_LINKS.email} className="hover:underline underline-offset-4">
            hello@handysof.com
          </a>
        </div>
      </div>
    </section>
  );
}
