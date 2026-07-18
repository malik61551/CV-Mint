import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with CV Mint for premium ATS resume writing, LinkedIn optimization and career coaching.",
};

const infoItems = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: "Phone", value: siteConfig.phoneDisplay, href: `tel:${siteConfig.phoneHref}` },
  { icon: MapPin, label: "Location", value: siteConfig.address },
  { icon: Clock, label: "Response time", value: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build your next resume"
        description="Tell us about your career goals and we'll recommend the right service — no obligation, no pressure."
      />

      <section className="section-y pt-0">
        <div className="container-px grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-14">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy-900 dark:text-white">
              Get in touch
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
              Prefer to reach out directly? Use any of the details below, or message us on
              WhatsApp for the fastest response.
            </p>

            <div className="mt-8 space-y-5">
              {infoItems.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-600 dark:bg-white/5 dark:text-mint-400">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-navy-400 dark:text-navy-500">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-navy-800 hover:text-mint-600 dark:text-navy-100 dark:hover:text-mint-400"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-navy-800 dark:text-navy-100">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </>
  );
}
