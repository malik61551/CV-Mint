"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";

const scanFields = [
  { label: "Name", w: "40%" },
  { label: "Title", w: "60%" },
  { label: "Experience", w: "85%" },
  { label: "Experience", w: "75%" },
  { label: "Skills", w: "55%" },
  { label: "Education", w: "65%" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-noise-grid pb-20 pt-14 sm:pb-28 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-gradient-to-b from-navy-50 via-white to-transparent dark:from-navy-900/40 dark:via-surface-dark dark:to-transparent" />
      <div className="pointer-events-none absolute -left-32 top-40 -z-10 h-72 w-72 rounded-full bg-mint-200/40 blur-3xl dark:bg-mint-500/10" />
      <div className="pointer-events-none absolute -right-24 top-10 -z-10 h-96 w-96 rounded-full bg-navy-200/40 blur-3xl dark:bg-navy-600/10" />

      <div className="container-px grid items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Eyebrow>Premium ATS Resume &amp; Career Studio</Eyebrow>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-balance text-navy-950 dark:text-white sm:text-5xl lg:text-[3.4rem]">
            Land more interviews with a{" "}
            <span className="relative whitespace-nowrap text-navy-600 dark:text-mint-400">
              professional ATS resume
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-navy-500 dark:text-navy-200">
            Premium resume writing, LinkedIn optimization, cover letters and career coaching —
            built to clear applicant tracking systems and win the humans reading behind them.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/contact" size="lg" className="group">
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LinkButton>
            <LinkButton href="/pricing" size="lg" variant="outline">
              View Pricing
            </LinkButton>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-navy-500 dark:text-navy-300">
            {["98% ATS pass rate", "2-3 day delivery", "Trusted in 40+ countries"].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-mint-500" />
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          {/* Signature element: an animated ATS scanner reading a resume document */}
          <div className="relative rounded-[28px] border border-navy-100 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-surface-darkmuted">
            <div className="relative overflow-hidden rounded-2xl border border-navy-50 bg-white p-6 dark:border-white/5 dark:bg-surface-dark">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-3 w-28 rounded-full bg-navy-800 dark:bg-white" />
                  <div className="mt-2 h-2 w-20 rounded-full bg-navy-200 dark:bg-navy-700" />
                </div>
                <div className="h-10 w-10 rounded-full bg-navy-100 dark:bg-white/10" />
              </div>

              <div className="mt-6 space-y-3.5">
                {scanFields.map((field, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className="h-2 rounded-full bg-navy-100 dark:bg-white/10"
                      style={{ width: field.w }}
                    />
                  </div>
                ))}
              </div>

              {/* Scanning laser line */}
              <div className="absolute inset-x-0 top-0 h-full overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-8 w-full animate-scanline bg-gradient-to-b from-mint-400/0 via-mint-400/25 to-mint-400/0" />
              </div>
            </div>

            <div
              className="absolute -right-6 -top-6 flex items-center gap-2 rounded-2xl border border-navy-100 bg-white px-4 py-3 shadow-card dark:border-white/10 dark:bg-surface-darkmuted"
              style={{ ["--tilt" as string]: "3deg" }}
            >
              <div className="animate-floaty flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-mint-500" />
                <div>
                  <p className="text-xs font-semibold text-navy-900 dark:text-white">
                    ATS Score
                  </p>
                  <p className="text-lg font-bold text-mint-600 dark:text-mint-400">96/100</p>
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 rounded-2xl border border-navy-100 bg-white px-4 py-3 shadow-card dark:border-white/10 dark:bg-surface-darkmuted"
              style={{ ["--tilt" as string]: "-2deg" }}
            >
              <div className="animate-floaty flex items-center gap-2" style={{ animationDelay: "1.2s" }}>
                <CheckCircle2 className="h-4 w-4 text-navy-600 dark:text-mint-400" />
                <p className="text-xs font-semibold text-navy-900 dark:text-white">
                  Keywords matched: 24/26
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
