"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, MessageCircle, Send, XCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { contactSchema, type ContactFormValues } from "@/lib/contact-schema";
import { defaultWhatsappMessage, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const interests = [
  "Baby & Me",
  "Private Classes",
  "Semi-Private Classes",
  "Group Classes",
  "Not sure yet",
] as const;

const inputClass =
  "w-full rounded-[var(--radius-sm)] border border-border-subtle bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-900/40 transition-colors focus:border-blue-500 focus:outline-none dark:bg-navy-900 dark:text-aqua-100 dark:placeholder:text-aqua-100/30";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { interest: "Not sure yet" },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center rounded-[var(--radius-lg)] border border-border-subtle bg-surface p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-blue-500 dark:text-aqua-300" />
        <h3 className="mt-4 font-display text-xl font-bold text-navy-900 dark:text-white">
          Message sent!
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink-900/70 dark:text-aqua-100/70">
          Thanks for reaching out — I typically reply within one business day.
          For a faster response, message me directly on WhatsApp.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={whatsappLink(defaultWhatsappMessage)} variant="whatsapp" size="md">
            <MessageCircle className="h-4 w-4" />
            Message me on WhatsApp instead
          </Button>
          <Button variant="outline" size="md" onClick={() => setStatus("idle")}>
            Send another message
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">
            Full name
          </label>
          <input id="name" className={inputClass} {...register("name")} aria-invalid={!!errors.name} />
          {errors.name && <p className="mt-1.5 text-xs text-coral-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">
            Phone number
          </label>
          <input id="phone" className={inputClass} {...register("phone")} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="mt-1.5 text-xs text-coral-500">{errors.phone.message}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">
          Email address
        </label>
        <input id="email" type="email" className={inputClass} {...register("email")} aria-invalid={!!errors.email} />
        {errors.email && <p className="mt-1.5 text-xs text-coral-500">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="interest" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">
          Class interest
        </label>
        <select id="interest" className={cn(inputClass, "appearance-none")} {...register("interest")}>
          {interests.map((i) => (
            <option key={i} value={i}>
              {i}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy-900 dark:text-white">
          Tell me about your swimmer
        </label>
        <textarea
          id="message"
          rows={4}
          className={inputClass}
          placeholder="Age, swimming experience, preferred days/times, and whether you'd like lessons at your own pool..."
          {...register("message")}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1.5 text-xs text-coral-500">{errors.message.message}</p>}
      </div>

      {status === "error" && (
        <div className="flex items-center gap-2 rounded-[var(--radius-sm)] bg-coral-500/10 px-4 py-3 text-sm text-coral-600 dark:text-coral-500">
          <XCircle className="h-4 w-4 shrink-0" />
          Something went wrong sending your message. Please try again, or message
          me on WhatsApp.
        </div>
      )}

      <Button type="submit" variant="primary" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        <Send className="h-4 w-4" />
        {status === "submitting" ? "Sending..." : "Send message"}
      </Button>
    </form>
  );
}
