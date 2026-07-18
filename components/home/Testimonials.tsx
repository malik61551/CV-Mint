"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Primitives";

export function Testimonials({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const list = compact ? testimonials.slice(0, 3) : testimonials;

  function go(next: number) {
    setDirection(next > index ? 1 : -1);
    setIndex((next + list.length) % list.length);
  }

  const current = list[index];

  return (
    <section className="section-y">
      <div className="container-px">
        <SectionHeading
          eyebrow="Client Results"
          title="Real professionals, real interview calls"
          description="A snapshot of the outcomes clients have shared after working with CV Mint."
        />

        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white p-10 shadow-card dark:border-white/10 dark:bg-surface-darkmuted sm:p-12">
            <Quote className="h-8 w-8 text-mint-500" />
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.name}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 40 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="mt-4 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-mint-500 text-mint-500" />
                  ))}
                </div>
                <p className="mt-5 text-lg font-medium leading-relaxed text-navy-800 text-balance dark:text-navy-100 sm:text-xl">
                  &ldquo;{current.quote}&rdquo;
                </p>
                <div className="mt-7 flex items-center justify-between">
                  <div>
                    <p className="font-display font-semibold text-navy-900 dark:text-white">
                      {current.name}
                    </p>
                    <p className="text-sm text-navy-500 dark:text-navy-300">{current.role}</p>
                  </div>
                  <span className="rounded-full bg-mint-50 px-3 py-1.5 text-xs font-semibold text-mint-700 dark:bg-mint-500/10 dark:text-mint-300">
                    {current.result}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => go(index - 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-600 transition-colors hover:border-navy-600 dark:border-white/10 dark:text-navy-200 dark:hover:border-mint-400"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-1.5">
              {list.map((t, i) => (
                <button
                  key={t.name}
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => go(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-mint-500" : "w-1.5 bg-navy-200 dark:bg-white/15"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => go(index + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-navy-100 text-navy-600 transition-colors hover:border-navy-600 dark:border-white/10 dark:text-navy-200 dark:hover:border-mint-400"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
