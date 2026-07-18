import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Accordion } from "@/components/Accordion";
import { CTASection } from "@/components/home/CTASection";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about CV Mint's resume writing, LinkedIn optimization and career coaching services.",
};

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        description="Can't find what you're looking for? Reach out and we'll get back to you within one business day."
      />

      <section className="section-y pt-0">
        <div className="container-px">
          <Accordion items={faqs} />
        </div>
      </section>

      <CTASection />
    </>
  );
}
