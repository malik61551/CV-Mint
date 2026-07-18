import type { Metadata } from "next";
import { Quote, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { CTASection } from "@/components/home/CTASection";
import { testimonials, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "Success Stories",
  description:
    "Real outcomes from professionals who rebuilt their resumes and LinkedIn profiles with CV Mint.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Success Stories"
        title="Interviews, offers and promotions"
        description="A sample of the outcomes clients have shared after working with CV Mint across India, the Gulf, North America and beyond."
      />

      <section className="section-y pt-0">
        <div className="container-px">
          <div className="mb-14 grid grid-cols-2 gap-6 rounded-3xl border border-navy-100 bg-white p-8 shadow-card dark:border-white/10 dark:bg-surface-darkmuted sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-display text-2xl font-bold text-navy-900 dark:text-white sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-navy-500 dark:text-navy-300 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="card-surface flex flex-col p-7">
                <Quote className="h-6 w-6 text-mint-500" />
                <div className="mt-3 flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-mint-500 text-mint-500" />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-navy-600 dark:text-navy-200">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-navy-50 pt-4 dark:border-white/5">
                  <div>
                    <p className="font-display text-sm font-semibold text-navy-900 dark:text-white">
                      {t.name}
                    </p>
                    <p className="text-xs text-navy-500 dark:text-navy-300">{t.role}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-mint-50 px-2.5 py-1 text-[11px] font-semibold text-mint-700 dark:bg-mint-500/10 dark:text-mint-300">
                    {t.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
