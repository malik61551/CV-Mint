import type { Metadata } from "next";
import { Target, Eye, ShieldCheck, Users2, Sparkles, Award } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/ui/Primitives";
import { CTASection } from "@/components/home/CTASection";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about CV Mint's mission to help professionals across India and the world land more interviews with ATS-optimized career documents.",
};

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: "ATS-first engineering",
    description: "Every document is stress-tested against real applicant tracking systems, not just designed to look good on screen.",
  },
  {
    icon: Users2,
    title: "Specialist writers",
    description: "Your resume is matched to a writer who has worked in your industry, not a generalist working from a template.",
  },
  {
    icon: Sparkles,
    title: "Outcome-driven language",
    description: "We write around measurable results and impact — the language that actually moves a hiring decision.",
  },
  {
    icon: Award,
    title: "5,000+ resumes delivered",
    description: "A track record built across 15+ industries and 40+ countries, refined project after project.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About CV Mint"
        title="We exist to get you in the room"
        description="CV Mint is a premium career services studio helping professionals across India and the world turn their experience into resumes, LinkedIn profiles and applications that get noticed — by software and by people."
      />

      <section className="section-y">
        <div className="container-px grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading eyebrow="Our Story" title="Built from a simple frustration" align="left" />
            <div className="mt-6 space-y-4 text-navy-500 dark:text-navy-300">
              <p>
                CV Mint started with a pattern we kept seeing: genuinely qualified professionals
                being filtered out of hiring pipelines before a human ever read their resume —
                not because they lacked the experience, but because their resume wasn't built for
                the systems reading it first.
              </p>
              <p>
                What began as informal resume reviews for friends and colleagues grew into a
                dedicated studio, because the problem was never really about writing — it was
                about understanding how modern hiring actually works, from parsing software to
                recruiter search behavior to what a hiring manager scans for in the first ten
                seconds.
              </p>
              <p>
                Today, CV Mint works with early-career graduates, mid-career professionals
                switching industries, and C-suite executives running confidential searches —
                across India, the Gulf, North America and beyond.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="card-surface p-7">
              <Target className="h-8 w-8 text-navy-600 dark:text-mint-400" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 dark:text-white">
                Our Mission
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                To make sure no qualified professional is filtered out of an opportunity by a
                resume that simply wasn't built to be read correctly.
              </p>
            </div>
            <div className="card-surface p-7 sm:mt-8">
              <Eye className="h-8 w-8 text-navy-600 dark:text-mint-400" />
              <h3 className="mt-4 font-display text-lg font-semibold text-navy-900 dark:text-white">
                Our Vision
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                To be the career studio professionals return to at every stage of their career —
                from their first job to the boardroom.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-y bg-navy-50/50 dark:bg-white/[0.02]">
        <div className="container-px">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="What makes CV Mint different"
            description="A process built around applicant tracking systems, industry specialists, and measurable outcomes."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card-surface p-7">
                <item.icon className="h-8 w-8 text-navy-600 dark:text-mint-400" />
                <h3 className="mt-4 font-display text-base font-semibold text-navy-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y">
        <div className="container-px">
          <div className="mx-auto max-w-3xl rounded-3xl border border-navy-100 bg-white p-10 shadow-card dark:border-white/10 dark:bg-surface-darkmuted sm:p-14">
            <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-navy-600 font-display text-3xl font-bold text-white dark:bg-mint-500 dark:text-navy-950">
                DM
              </div>
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold uppercase tracking-widest text-mint-600 dark:text-mint-400">
                  Founder &amp; Director
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-navy-900 dark:text-white">
                  {siteConfig.director}
                </h3>
                <p className="mt-4 text-navy-500 dark:text-navy-300">
                  Daksh Malik founded CV Mint to close the gap between qualified candidates and
                  the applicant tracking systems standing between them and an interview. He leads
                  CV Mint's writing standards, client strategy and quality control across every
                  package the studio delivers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
