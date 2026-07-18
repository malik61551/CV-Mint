"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/Primitives";

const steps = [
  {
    step: "01",
    title: "Tell us where you're headed",
    description:
      "Choose a package and share your work history, target roles and any job descriptions you're chasing.",
  },
  {
    step: "02",
    title: "We write, you review",
    description:
      "A specialist writer in your industry drafts your documents and sends them for your feedback.",
  },
  {
    step: "03",
    title: "Revise until it's right",
    description:
      "We refine the draft through your included revision rounds until every detail matches your story.",
  },
  {
    step: "04",
    title: "Apply with confidence",
    description:
      "Receive final Word and PDF files, ready to submit to any application system or recruiter.",
  },
];

export function ProcessSteps() {
  return (
    <section className="section-y bg-navy-50/50 dark:bg-white/[0.02]">
      <div className="container-px">
        <SectionHeading
          eyebrow="How It Works"
          title="From first draft to final offer"
          description="A structured, four-step process — the same one we've used for over 5,000 resumes."
        />

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-navy-100 dark:bg-white/10 lg:block" />
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative"
            >
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-navy-100 bg-white font-display text-sm font-bold text-navy-600 dark:border-white/10 dark:bg-surface-darkmuted dark:text-mint-400">
                {item.step}
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-navy-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
