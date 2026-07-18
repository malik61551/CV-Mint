import type { Metadata } from "next";
import {
  FileCheck2, Crown, Linkedin, MailOpen, SearchCheck, Compass, Target,
  MessagesSquare, Globe2, Flag, MapPin, GraduationCap, TrendingUp, Users,
  CheckCircle2, type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading, Badge } from "@/components/ui/Primitives";
import { LinkButton } from "@/components/ui/Button";
import { CTASection } from "@/components/home/CTASection";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "ATS resume writing, executive resumes, LinkedIn optimization, cover letters, career consultation, interview preparation and international resumes.",
};

const iconMap: Record<string, LucideIcon> = {
  FileCheck2, Crown, Linkedin, MailOpen, SearchCheck, Compass, Target,
  MessagesSquare, Globe2, Flag, MapPin, GraduationCap, TrendingUp, Users,
};

const categories: Array<{ name: (typeof services)[number]["category"]; blurb: string }> = [
  { name: "Core", blurb: "The essential documents every job search needs." },
  { name: "Specialized", blurb: "Focused services for specific career situations and markets." },
  { name: "By Career Stage", blurb: "Resumes framed for exactly where you are in your career." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Every career document, written to be hired"
        description="From your first resume to a board-ready executive biography, choose the service built for your career stage and market."
      />

      {categories.map((cat) => {
        const items = services.filter((s) => s.category === cat.name);
        return (
          <section key={cat.name} className="section-y first:pt-0">
            <div className="container-px">
              <SectionHeading eyebrow={cat.name} title={cat.blurb} align="left" />
              <div className="mt-10 grid gap-6 lg:grid-cols-2">
                {items.map((service) => {
                  const Icon = iconMap[service.icon];
                  return (
                    <div
                      key={service.slug}
                      id={service.slug}
                      className="card-surface scroll-mt-24 p-8"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-50 text-navy-600 dark:bg-white/5 dark:text-mint-400">
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge tone="mint">{service.category}</Badge>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-navy-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                        {service.description}
                      </p>
                      <ul className="mt-5 space-y-2.5">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2.5 text-sm text-navy-600 dark:text-navy-200">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-mint-500" />
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <LinkButton href="/contact" size="sm" variant="outline">
                          Enquire About This Service
                        </LinkButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <CTASection />
    </>
  );
}
