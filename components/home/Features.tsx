"use client";

import { motion } from "framer-motion";
import { ShieldCheck, PenLine, Gauge, Repeat, LineChart, Lock, type LucideIcon } from "lucide-react";
import { features } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Primitives";

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  PenLine,
  Gauge,
  Repeat,
  LineChart,
  Lock,
};

export function Features() {
  return (
    <section className="section-y bg-navy-50/50 dark:bg-white/[0.02]">
      <div className="container-px">
        <SectionHeading
          eyebrow="Why CV Mint"
          title="Career documents built to be hired, not just admired"
          description="Every resume, profile and letter we write is built around one goal: getting you in front of the person who can say yes."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="card-surface group p-7 transition-shadow hover:shadow-glow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-600 transition-colors group-hover:bg-mint-500 group-hover:text-white dark:bg-white/5 dark:text-mint-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-navy-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
