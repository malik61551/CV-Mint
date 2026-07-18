import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "The terms governing use of CV Mint's website and career services.",
};

const sections = [
  {
    title: "1. Acceptance of terms",
    body: "By accessing this website or purchasing a service from CV Mint, you agree to be bound by these Terms of Service. If you do not agree, please do not use our website or services.",
  },
  {
    title: "2. Services provided",
    body: "CV Mint provides resume writing, LinkedIn profile optimization, cover letter writing, career consultation, interview preparation and related career services, delivered digitally as Word and PDF documents unless otherwise agreed.",
  },
  {
    title: "3. Client responsibilities",
    body: "You agree to provide accurate and truthful information about your work history, education and achievements. CV Mint is not responsible for inaccuracies in the final documents that result from inaccurate or incomplete information provided by you.",
  },
  {
    title: "4. Revisions",
    body: "Each package includes a specified number of revision rounds, detailed on our Pricing page. Revisions must be requested within 30 days of initial delivery, and must relate to refining the original brief rather than an entirely new project.",
  },
  {
    title: "5. Payment and refunds",
    body: "Full payment is required before work begins unless otherwise agreed in writing. Because each project involves dedicated writing time, refunds are not available once a writer has been assigned and drafting has begun.",
  },
  {
    title: "6. Turnaround times",
    body: "Delivery timelines listed on our Pricing page are estimates based on standard workload and begin once we receive complete information from you. Delays in client feedback may extend the overall timeline.",
  },
  {
    title: "7. Intellectual property",
    body: "Once final payment is received and documents are delivered, you own the final resume, cover letter and other deliverables. CV Mint retains no ownership claim over your personal career documents.",
  },
  {
    title: "8. No guarantee of employment outcome",
    body: "While our documents are built to maximize your chances of being shortlisted, CV Mint cannot guarantee interviews, job offers, or specific employment outcomes, as hiring decisions depend on factors outside our control.",
  },
  {
    title: "9. Limitation of liability",
    body: "CV Mint's liability for any claim arising from our services is limited to the amount paid for the specific service in question.",
  },
  {
    title: "10. Governing law",
    body: "These terms are governed by the laws of India, without regard to conflict-of-law principles.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" description="Last updated: July 2026" />
      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-3xl space-y-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                {section.body}
              </p>
            </div>
          ))}
          <div>
            <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">
              Contact us
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
              Questions about these terms can be sent to{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline hover:text-mint-600">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
