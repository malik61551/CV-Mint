"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/data";

export function Stats() {
  return (
    <section className="section-y">
      <div className="container-px">
        <div className="grid grid-cols-2 gap-8 rounded-3xl border border-navy-100 bg-white p-10 shadow-card dark:border-white/10 dark:bg-surface-darkmuted sm:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="text-center"
            >
              <p className="font-display text-3xl font-bold text-navy-900 dark:text-white sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-sm text-navy-500 dark:text-navy-300">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
