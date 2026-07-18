"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ResumeMock } from "@/components/samples/ResumeMock";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Primitives";
import { CTASection } from "@/components/home/CTASection";
import { cn } from "@/lib/utils";

type Category = "All" | "Modern" | "ATS Friendly" | "Creative" | "Corporate" | "International";

const categories: Category[] = ["All", "Modern", "ATS Friendly", "Creative", "Corporate", "International"];

const samples: Array<{
  name: string;
  category: Exclude<Category, "All">;
  accent: "navy" | "mint" | "slate";
  bestFor: string;
}> = [
  { name: "Meridian", category: "Modern", accent: "navy", bestFor: "Tech & product roles" },
  { name: "Clarity", category: "ATS Friendly", accent: "slate", bestFor: "High-volume applications" },
  { name: "Atelier", category: "Creative", accent: "mint", bestFor: "Design & marketing" },
  { name: "Boardroom", category: "Corporate", accent: "navy", bestFor: "Finance & consulting" },
  { name: "Horizon", category: "International", accent: "slate", bestFor: "Gulf & Europe markets" },
  { name: "Ascent", category: "Modern", accent: "mint", bestFor: "Mid-career professionals" },
  { name: "Ledger", category: "ATS Friendly", accent: "navy", bestFor: "Banking & operations" },
  { name: "Signal", category: "Corporate", accent: "slate", bestFor: "Executive leadership" },
  { name: "Compass", category: "International", accent: "mint", bestFor: "US & Canada markets" },
];

export default function SamplesPage() {
  const [active, setActive] = useState<Category>("All");
  const filtered = active === "All" ? samples : samples.filter((s) => s.category === active);

  return (
    <>
      <PageHero
        eyebrow="Resume Samples"
        title="Templates built to pass the scan and win the read"
        description="A preview of the resume styles we write into — every one ATS-safe underneath, whatever the visual style on top."
      />

      <section className="section-y pt-0">
        <div className="container-px">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  active === cat
                    ? "border-navy-600 bg-navy-600 text-white dark:border-mint-500 dark:bg-mint-500 dark:text-navy-950"
                    : "border-navy-100 text-navy-600 hover:border-navy-600 dark:border-white/10 dark:text-navy-200"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((sample) => (
              <div key={sample.name} className="card-surface p-5">
                <ResumeMock accent={sample.accent} />
                <div className="mt-4 flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold text-navy-900 dark:text-white">
                      {sample.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-navy-500 dark:text-navy-300">{sample.bestFor}</p>
                  </div>
                  <Badge>{sample.category}</Badge>
                </div>
                <LinkButton
                  href="/contact"
                  variant="outline"
                  size="sm"
                  className="mt-4 w-full"
                >
                  <Download className="h-4 w-4" />
                  Request This Template
                </LinkButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
