"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { FileText, Linkedin, Instagram, Twitter, Facebook, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { footerLinks, siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    if (!email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="relative overflow-hidden border-t border-navy-100 bg-navy-950 text-navy-100 dark:border-white/10">
      <div className="pointer-events-none absolute inset-0 bg-noise-grid opacity-40" />
      <div className="container-px relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 font-display text-lg font-bold text-white">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-mint-500 text-navy-950">
                <FileText className="h-5 w-5" />
              </span>
              CV<span className="text-mint-400">Mint</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-navy-300">
              {siteConfig.tagline} Premium ATS resume writing, LinkedIn optimization and career
              coaching for professionals across India and the world.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
                { icon: Instagram, href: siteConfig.social.instagram, label: "Instagram" },
                { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
                { icon: Facebook, href: siteConfig.social.facebook, label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-navy-300 transition-colors hover:border-mint-400 hover:text-mint-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Company</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-navy-300 transition-colors hover:text-mint-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Services</h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-navy-300 transition-colors hover:text-mint-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white">Stay in the loop</h3>
            <p className="mt-4 text-sm text-navy-300">
              Career tips and resume insights, once a month. No spam.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                aria-label="Email address"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-navy-400 focus:border-mint-400 focus:outline-none"
              />
              <Button type="submit" size="sm" variant="secondary" aria-label="Subscribe">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
            {subscribed && (
              <p className="mt-2 text-xs font-medium text-mint-400">Subscribed — welcome aboard.</p>
            )}

            <ul className="mt-6 space-y-2.5 text-sm text-navy-300">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-mint-400" /> {siteConfig.email}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-mint-400" /> {siteConfig.phoneDisplay}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-mint-400" /> {siteConfig.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-navy-400 sm:flex-row">
          <p>© {new Date().getFullYear()} CV Mint. All rights reserved.</p>
          <div className="flex gap-6">
            {footerLinks.legal.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-mint-400">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
