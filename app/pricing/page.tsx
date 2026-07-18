import type { Metadata } from "next";
import { Check, Sparkles } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { LinkButton } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/Primitives";
import { CTASection } from "@/components/home/CTASection";
import { pricingPlans } from "@/lib/data";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent pricing for ATS resume writing, LinkedIn optimization, executive resumes and full career coaching packages.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, transparent packages"
        description="Every package includes structured revision rounds and a clear delivery timeline — no hidden fees, no surprise add-ons."
      />

      <section className="section-y pt-0">
        <div className="container-px">
          <div className="grid gap-6 lg:grid-cols-3 xl:grid-cols-5">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={cn(
                  "relative flex flex-col rounded-3xl border p-7",
                  plan.popular
                    ? "border-navy-600 bg-navy-950 text-white shadow-glow dark:border-mint-500"
                    : "card-surface"
                )}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-mint-500 px-3 py-1 text-xs font-semibold text-white shadow-glow flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Most Popular
                  </span>
                )}
                <h3
                  className={cn(
                    "font-display text-lg font-semibold",
                    plan.popular ? "text-white" : "text-navy-900 dark:text-white"
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed",
                    plan.popular ? "text-navy-200" : "text-navy-500 dark:text-navy-300"
                  )}
                >
                  {plan.description}
                </p>

                <div className="mt-6">
                  {plan.price > 0 ? (
                    <p className="flex items-baseline gap-1">
                      <span
                        className={cn(
                          "font-display text-3xl font-bold",
                          plan.popular ? "text-white" : "text-navy-900 dark:text-white"
                        )}
                      >
                        {plan.currency}
                        {plan.price.toLocaleString("en-IN")}
                      </span>
                      <span className={cn("text-sm", plan.popular ? "text-navy-300" : "text-navy-400")}>
                        /{plan.period}
                      </span>
                    </p>
                  ) : (
                    <p
                      className={cn(
                        "font-display text-3xl font-bold",
                        plan.popular ? "text-white" : "text-navy-900 dark:text-white"
                      )}
                    >
                      Custom
                    </p>
                  )}
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex items-start gap-2.5 text-sm",
                        plan.popular ? "text-navy-100" : "text-navy-600 dark:text-navy-200"
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.popular ? "text-mint-400" : "text-mint-500"
                        )}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <LinkButton
                  href="/contact"
                  className="mt-8 w-full"
                  variant={plan.popular ? "secondary" : "primary"}
                >
                  {plan.cta}
                </LinkButton>
              </div>
            ))}
          </div>

          <div className="mt-14 mx-auto max-w-2xl text-center">
            <SectionHeading
              title="Not sure which package fits?"
              description="Send us a note with your current role and target, and we'll recommend the right package for your situation — no pressure, no upsell."
            />
            <div className="mt-6 flex justify-center">
              <LinkButton href="/contact" variant="outline" size="lg">
                Ask Us First
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
