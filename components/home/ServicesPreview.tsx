"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  FileCheck2, Crown, Linkedin, MailOpen, SearchCheck, Compass, Target,
  MessagesSquare, Globe2, Flag, MapPin, GraduationCap, TrendingUp, Users, ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/data";
import { SectionHeading } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";

const iconMap: Record<string, LucideIcon> = {
  FileCheck2, Crown, Linkedin, MailOpen, SearchCheck, Compass, Target,
  MessagesSquare, Globe2, Flag, MapPin, GraduationCap, TrendingUp, Users,
};

export function ServicesPreview() {
  const featured = services.slice(0, 6);

  return (
    <section className="section-y">
      <div className="container-px">
        <SectionHeading
          eyebrow="What We Do"
          title="Career documents for every stage, every market"
          description="From your first resume to a C-suite biography, every document is written by a specialist in your career stage and industry."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className="card-surface group flex h-full flex-col p-7 transition-all hover:-translate-y-1 hover:shadow-glow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-600 dark:bg-white/5 dark:text-mint-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-navy-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint-500" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-navy-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                    {service.short}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <LinkButton href="/services" variant="outline" size="lg">
            View All Services
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
