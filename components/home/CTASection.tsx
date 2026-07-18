"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="section-y">
      <div className="container-px">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] gradient-primary px-8 py-16 text-center sm:px-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-noise-grid opacity-20" />
          <h2 className="relative font-display text-3xl font-bold text-white text-balance sm:text-4xl">
            Your next interview starts with your next resume
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-white/80">
            Join 5,000+ professionals who've rebuilt their resumes, LinkedIn profiles and job
            search strategy with CV Mint.
          </p>
          <div className="relative mt-8 flex justify-center">
            <LinkButton
              href="/contact"
              size="lg"
              className="group bg-white text-navy-700 hover:bg-navy-50"
            >
              Get Started Today
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </LinkButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
