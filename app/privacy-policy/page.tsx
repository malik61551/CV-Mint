import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How CV Mint collects, uses and protects your personal information.",
};

const sections = [
  {
    title: "1. Information we collect",
    body: "We collect the information you provide directly to us, including your name, email address, phone number, country, service interest and the details of your career background you share through our contact form or during consultations. We also collect standard technical information such as browser type and pages visited, used only for improving the site.",
  },
  {
    title: "2. How we use your information",
    body: "We use the information you provide to respond to your inquiry, deliver the services you purchase, communicate about your project, and — only if you opt in — send occasional career tips through our newsletter. We do not use your career documents for any purpose beyond delivering your service.",
  },
  {
    title: "3. How we protect your information",
    body: "Your documents and personal information are stored securely and accessed only by the team members working on your project. We do not sell, rent or trade your personal information to third parties.",
  },
  {
    title: "4. Cookies and analytics",
    body: "Our website may use basic analytics cookies to understand how visitors use the site, so we can improve navigation and content. You can disable cookies through your browser settings at any time.",
  },
  {
    title: "5. Third-party services",
    body: "We use trusted third-party services, such as email delivery providers, to operate our contact form and communications. These providers process data solely to deliver the service and are bound by their own privacy commitments.",
  },
  {
    title: "6. Your rights",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting us at the email address below. We will respond to verified requests within a reasonable timeframe.",
  },
  {
    title: "7. Data retention",
    body: "We retain your information for as long as needed to deliver your service and for a reasonable period afterward for record-keeping, unless you request earlier deletion.",
  },
  {
    title: "8. Changes to this policy",
    body: "We may update this privacy policy from time to time. Material changes will be reflected on this page with an updated revision date.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="Last updated: July 2026" />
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
              Questions about this policy can be sent to{" "}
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
