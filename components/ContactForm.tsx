"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";
import { contactFormSchema, type ContactFormValues, countries, serviceOptions } from "@/lib/schemas";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const inputClass =
  "w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy-900 placeholder:text-navy-400 transition-colors focus:border-mint-500 focus:outline-none focus:ring-2 focus:ring-mint-500/20 dark:border-white/10 dark:bg-white/5 dark:text-white";

const labelClass = "mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-200";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { website: "" },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("idle");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMessage(data?.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
      reset();
    } catch {
      setErrorMessage("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center rounded-3xl border border-navy-100 bg-white p-12 text-center shadow-card dark:border-white/10 dark:bg-surface-darkmuted"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-mint-50 dark:bg-mint-500/10"
        >
          <CheckCircle2 className="h-9 w-9 text-mint-500" />
        </motion.div>
        <h3 className="mt-5 font-display text-xl font-semibold text-navy-900 dark:text-white">
          Message sent
        </h3>
        <p className="mt-2 max-w-sm text-sm text-navy-500 dark:text-navy-300">
          Thanks for reaching out — our team will get back to you within one business day.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl border border-navy-100 bg-white p-7 shadow-card dark:border-white/10 dark:bg-surface-darkmuted sm:p-9"
    >
      {/* Honeypot field, hidden from real users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full name
          </label>
          <input id="name" className={inputClass} placeholder="Jordan Lee" {...register("name")} />
          {errors.name && <FieldError message={errors.name.message} />}
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>
            Email address
          </label>
          <input
            id="email"
            type="email"
            className={inputClass}
            placeholder="you@email.com"
            {...register("email")}
          />
          {errors.email && <FieldError message={errors.email.message} />}
        </div>
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            className={inputClass}
            placeholder="+91 98765 43210"
            {...register("phone")}
          />
          {errors.phone && <FieldError message={errors.phone.message} />}
        </div>
        <div>
          <label htmlFor="country" className={labelClass}>
            Country
          </label>
          <select id="country" className={inputClass} defaultValue="" {...register("country")}>
            <option value="" disabled>
              Select your country
            </option>
            {countries.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.country && <FieldError message={errors.country.message} />}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="service" className={labelClass}>
            Service you're interested in
          </label>
          <select id="service" className={inputClass} defaultValue="" {...register("service")}>
            <option value="" disabled>
              Select a service
            </option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && <FieldError message={errors.service.message} />}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className={labelClass}>
            Tell us about your career goals
          </label>
          <textarea
            id="message"
            rows={5}
            className={cn(inputClass, "resize-none")}
            placeholder="Your current role, target roles, and anything else that would help us help you..."
            {...register("message")}
          />
          {errors.message && <FieldError message={errors.message.message} />}
        </div>
      </div>

      <AnimatePresence>
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-400"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {errorMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <Button type="submit" size="lg" className="mt-7 w-full" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Message
          </>
        )}
      </Button>
      <p className="mt-4 text-center text-xs text-navy-400 dark:text-navy-500">
        By submitting, you agree to our{" "}
        <a href="/privacy-policy" className="underline hover:text-mint-500">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1.5 text-xs font-medium text-red-500">{message}</p>;
}
