# CV Mint — Crafting Resumes. Building Careers.

A premium, production-ready website for **CV Mint**, an ATS resume writing and career services
studio, built with Next.js 15, TypeScript, Tailwind CSS and Framer Motion.

---

## ✨ What's included

- **11 fully built pages**: Home, About, Services, Pricing, Resume Samples, Success Stories, FAQ,
  Blog (+ dynamic blog post pages), Contact, Privacy Policy, Terms, and a custom 404.
- **Working contact form** with React Hook Form + Zod validation, a honeypot spam trap, and a
  `/api/contact` route that emails submissions via [Resend](https://resend.com).
- **Dark / light mode** via `next-themes`, respecting system preference with a manual toggle.
- **Framer Motion animations** throughout: hero entrance, scroll reveals, page transitions,
  animated testimonials carousel, accordion FAQ, and micro-interactions.
- **SEO out of the box**: metadata API, Open Graph + Twitter cards, JSON-LD structured data
  (Organization + FAQPage + BlogPosting), dynamically generated `sitemap.xml` and `robots.txt`.
- **Premium UX extras**: sticky navbar with active-route pill, animated footer with newsletter
  signup, WhatsApp floating button, scroll-to-top button, and a branded loading screen.
- **Type-safe, componentized code** — no `any`, no TODOs, no placeholder copy.

---

## 🧱 Tech stack

| Layer        | Choice                                   |
|--------------|-------------------------------------------|
| Framework    | Next.js 15 (App Router) + React 18        |
| Language     | TypeScript                                |
| Styling      | Tailwind CSS                              |
| Animation    | Framer Motion                             |
| Icons        | Lucide React                              |
| Forms        | React Hook Form + Zod                     |
| Email        | Resend                                    |
| Theming      | next-themes                               |
| Hosting      | Vercel (recommended) or any Node.js host  |

---

## 🚀 Quick start

**Requirements:** Node.js 18.18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Copy the environment file and fill in your values
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Visit **http://localhost:3000** — the site is live.

```bash
# Production build
npm run build
npm run start
```

---

## 🔑 Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable                | Description                                                                 |
|--------------------------|-------------------------------------------------------------------------|
| `RESEND_API_KEY`         | API key from [resend.com](https://resend.com) — required for the contact form to send email. |
| `CONTACT_TO_EMAIL`       | Inbox that receives contact-form submissions (defaults to `daksh070124@gmail.com`). |
| `CONTACT_FROM_EMAIL`     | The verified "from" address Resend sends with.                              |
| `NEXT_PUBLIC_SITE_URL`   | Your production URL, used for SEO metadata and the sitemap.                 |

**Getting a Resend API key:**
1. Create a free account at [resend.com](https://resend.com).
2. Verify a sending domain (or use the sandbox `onboarding@resend.dev` address for testing).
3. Generate an API key under **API Keys** and paste it into `RESEND_API_KEY`.

Without a Resend key, the site still builds and runs — the contact form will show a friendly
error asking the visitor to try again later, instead of silently failing.

---

## 📁 Project structure

```
cv-mint/
├── app/
│   ├── layout.tsx              # Root layout: fonts, theme provider, navbar/footer, JSON-LD
│   ├── page.tsx                 # Home page
│   ├── about/page.tsx
│   ├── services/page.tsx
│   ├── pricing/page.tsx
│   ├── samples/page.tsx
│   ├── success-stories/page.tsx
│   ├── faq/page.tsx
│   ├── blog/page.tsx
│   ├── blog/[slug]/page.tsx     # Dynamic blog post page
│   ├── contact/page.tsx
│   ├── privacy-policy/page.tsx
│   ├── terms/page.tsx
│   ├── not-found.tsx            # Custom 404
│   ├── sitemap.ts               # Dynamic sitemap.xml
│   ├── robots.ts                # Dynamic robots.txt
│   ├── api/contact/route.ts     # Contact form → Resend email API route
│   └── globals.css
├── components/
│   ├── ui/                      # Button, Container, SectionHeading, Badge
│   ├── home/                    # Hero, Stats, Features, Testimonials, etc.
│   ├── samples/                 # Resume mock thumbnail
│   ├── Navbar.tsx, Footer.tsx, ThemeToggle.tsx, ThemeProvider.tsx
│   ├── ContactForm.tsx, Accordion.tsx, PageHero.tsx
│   ├── WhatsAppButton.tsx, ScrollToTop.tsx, Loader.tsx
├── lib/
│   ├── data.ts                  # All site content: services, pricing, testimonials, FAQ, blog
│   ├── schemas.ts                # Zod schema for the contact form
│   └── utils.ts                  # cn() class-merging helper
├── public/                       # favicon.svg, og-image.svg, site.webmanifest
├── .env.example
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

To edit site copy — pricing, services, testimonials, FAQ, blog posts — everything lives in
**`lib/data.ts`**. There's no CMS; content is version-controlled alongside the code.

---

## 🐙 Deploying to GitHub

```bash
# From inside the cv-mint folder
git init                     # already initialized if you unzipped this project
git add .
git commit -m "Initial commit: CV Mint website"

# Create a new empty repository on GitHub first, then:
git remote add origin https://github.com/<your-username>/cv-mint.git
git branch -M main
git push -u origin main
```

---

## ▲ Deploying to Vercel

**Option A — Vercel dashboard (recommended):**
1. Push the project to GitHub (see above).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects Next.js — no build configuration needed.
4. Under **Environment Variables**, add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`,
   `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` (set this to your final `*.vercel.app` or
   custom domain).
5. Click **Deploy**.

**Option B — Vercel CLI:**
```bash
npm install -g vercel
vercel login
vercel            # first deploy, follow the prompts
vercel --prod     # promote to production
```

After your first deploy, update `NEXT_PUBLIC_SITE_URL` to match your real domain and redeploy so
the sitemap and Open Graph tags point to the correct URL.

---

## ✅ Post-launch checklist

- [ ] Set a verified sending domain in Resend and update `CONTACT_FROM_EMAIL`.
- [ ] Update `NEXT_PUBLIC_SITE_URL` to your live domain.
- [ ] Update the phone number and social links in `lib/data.ts` (`siteConfig`).
- [ ] Submit `sitemap.xml` to Google Search Console.
- [ ] Replace `public/favicon.svg` and `public/og-image.svg` with brand assets if you have
      professionally designed versions.

---

## 📄 License

This project was built exclusively for CV Mint. All rights reserved.
