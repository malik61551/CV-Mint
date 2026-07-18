export const siteConfig = {
  name: "CV Mint",
  tagline: "Crafting Resumes. Building Careers.",
  description:
    "CV Mint is a premium ATS resume writing and career services studio helping professionals across India and the world land more interviews with resumes, LinkedIn profiles and cover letters that pass every applicant tracking system.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://cvmint.in",
  email: "daksh070124@gmail.com",
  phoneDisplay: "+91 98765 43210",
  phoneHref: "+919876543210",
  whatsappHref: "https://wa.me/919876543210",
  director: "Daksh Malik",
  address: "New Delhi, India",
  social: {
    linkedin: "https://linkedin.com/company/cvmint",
    instagram: "https://instagram.com/cvmint",
    twitter: "https://twitter.com/cvmint",
    facebook: "https://facebook.com/cvmint",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Samples", href: "/samples" },
  { label: "Success Stories", href: "/success-stories" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  company: [
    { label: "About Us", href: "/about" },
    { label: "Success Stories", href: "/success-stories" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    { label: "ATS Resume Writing", href: "/services#ats-resume-writing" },
    { label: "Executive Resume", href: "/services#executive-resume" },
    { label: "LinkedIn Optimization", href: "/services#linkedin-optimization" },
    { label: "Cover Letter Writing", href: "/services#cover-letter" },
    { label: "Interview Preparation", href: "/services#interview-preparation" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

export type Service = {
  slug: string;
  icon:
    | "FileCheck2"
    | "Briefcase"
    | "Linkedin"
    | "MailOpen"
    | "SearchCheck"
    | "Compass"
    | "Target"
    | "MessagesSquare"
    | "Globe2"
    | "Flag"
    | "MapPin"
    | "GraduationCap"
    | "TrendingUp"
    | "Users"
    | "Crown";
  title: string;
  short: string;
  description: string;
  highlights: string[];
  category: "Core" | "Specialized" | "By Career Stage";
};

export const services: Service[] = [
  {
    slug: "ats-resume-writing",
    icon: "FileCheck2",
    title: "ATS Resume Writing",
    short: "Keyword-optimized resumes built to clear applicant tracking systems.",
    description:
      "A ground-up resume rewrite engineered against the exact applicant tracking systems recruiters in your industry use — correct parsing structure, keyword density mapped to real job descriptions, and a layout that reads as cleanly to software as it does to a hiring manager.",
    highlights: [
      "ATS-parsable formatting with zero tables or text boxes",
      "Keyword mapping against 3 live job descriptions in your field",
      "Achievement-first bullet rewriting with measurable impact",
      "Two rounds of revision included",
    ],
    category: "Core",
  },
  {
    slug: "executive-resume",
    icon: "Crown",
    title: "Executive Resume",
    short: "Board-level positioning for VP, Director and C-suite careers.",
    description:
      "A leadership narrative built around P&L ownership, org scale and strategic outcomes — written for search firms and boards, not job boards. Includes an executive biography formatted for press and speaking engagements.",
    highlights: [
      "Leadership narrative and career thesis on page one",
      "Executive biography (one-page, third-person)",
      "Board-ready formatting for print and PDF",
      "Confidential handling for stealth job searches",
    ],
    category: "Specialized",
  },
  {
    slug: "linkedin-optimization",
    icon: "Linkedin",
    title: "LinkedIn Optimization",
    short: "A profile rebuilt to rank in recruiter search and convert profile views.",
    description:
      "Full profile rebuild — headline, About section, experience descriptions and skills — optimized for LinkedIn's recruiter search algorithm so you surface for the roles you actually want, with a profile that holds attention once you're found.",
    highlights: [
      "Keyword-optimized headline and About section",
      "Experience section rewritten to match your resume",
      "Skills section reordered for recruiter search ranking",
      "Featured section and banner recommendations",
    ],
    category: "Core",
  },
  {
    slug: "cover-letter",
    icon: "MailOpen",
    title: "Cover Letter Writing",
    short: "A tailored letter that argues your specific fit for one role.",
    description:
      "A concise, tailored cover letter built to complement your resume, not repeat it — opening with your strongest relevant win and closing with a clear, confident ask.",
    highlights: [
      "Tailored to one specific role and company",
      "Under 350 words, formatted to match your resume",
      "Delivered as an editable Word file and PDF",
    ],
    category: "Core",
  },
  {
    slug: "resume-review",
    icon: "SearchCheck",
    title: "Resume Review",
    short: "A line-by-line audit of your existing resume with a fix-it plan.",
    description:
      "A detailed audit of your current resume against ATS parsing rules, formatting conventions and recruiter expectations, delivered as an annotated document plus a written action plan you can implement yourself or hand back to us.",
    highlights: [
      "Annotated PDF with section-by-section notes",
      "ATS compatibility check",
      "Written action plan with priority order",
    ],
    category: "Core",
  },
  {
    slug: "career-consultation",
    icon: "Compass",
    title: "Career Consultation",
    short: "A one-on-one session to map your next career move.",
    description:
      "A 60-minute video consultation to pressure-test your career direction — target roles, industries worth pursuing, gaps to address, and a realistic timeline, followed by a written summary and next steps.",
    highlights: [
      "60-minute one-on-one video session",
      "Written summary and action plan after the call",
      "Follow-up email support for two weeks",
    ],
    category: "Specialized",
  },
  {
    slug: "job-search-strategy",
    icon: "Target",
    title: "Job Search Strategy",
    short: "A structured plan for where and how to apply.",
    description:
      "A personalized job-search plan covering target companies, application cadence, referral outreach templates and tracking — built so your search runs on a system instead of scattered applications.",
    highlights: [
      "Target company list built to your background",
      "Outreach message templates for referrals",
      "Weekly application tracker template",
    ],
    category: "Specialized",
  },
  {
    slug: "interview-preparation",
    icon: "MessagesSquare",
    title: "Interview Preparation",
    short: "Mock interviews and structured answer coaching.",
    description:
      "Two mock interview sessions built around real questions for your target role, with structured feedback on content, delivery and the STAR-format answers that hold up under follow-up questions.",
    highlights: [
      "Two 45-minute mock interview sessions",
      "Structured feedback report after each session",
      "STAR-format answer bank for your top 10 stories",
    ],
    category: "Specialized",
  },
  {
    slug: "international-resume",
    icon: "Globe2",
    title: "International Resume",
    short: "Resumes reformatted for the market you're targeting.",
    description:
      "A resume rebuilt to match the format, tone and length conventions expected in your target country — from the concise two-page US format to the fuller CV style used in parts of Europe and Asia.",
    highlights: [
      "Country-specific format and length conventions",
      "Local spelling and terminology conventions",
      "Guidance on what to omit for that market",
    ],
    category: "Specialized",
  },
  {
    slug: "usa-resume",
    icon: "Flag",
    title: "USA Resume",
    short: "US-format resume built around impact and brevity.",
    description:
      "A one-to-two page resume in the concise, achievement-led format US recruiters expect, with US spelling conventions and formatting that clears Workday, Greenhouse and Taleo parsing.",
    highlights: [
      "US formatting and spelling conventions",
      "Optimized for Workday, Greenhouse and Taleo",
      "One to two pages, achievement-first structure",
    ],
    category: "Specialized",
  },
  {
    slug: "canada-resume",
    icon: "MapPin",
    title: "Canada Resume",
    short: "Resume and cover letter for the Canadian job market.",
    description:
      "A resume tailored to Canadian hiring conventions, including the formatting and language expected by both private employers and public-sector applicant systems, paired with a matching cover letter.",
    highlights: [
      "Canadian formatting and terminology",
      "Public and private sector formatting variants",
      "Matching cover letter included",
    ],
    category: "Specialized",
  },
  {
    slug: "gulf-resume",
    icon: "Compass",
    title: "Gulf Resume",
    short: "Resumes formatted for UAE, Saudi and wider Gulf hiring.",
    description:
      "A resume adapted to the conventions of Gulf-region recruiters and multinational employers across the UAE, Saudi Arabia, Qatar and Oman, with the personal details and formatting local hiring managers expect.",
    highlights: [
      "Gulf-region formatting conventions",
      "Photo and personal details guidance by country",
      "Optimized for regional job portals",
    ],
    category: "Specialized",
  },
  {
    slug: "freshers-resume",
    icon: "GraduationCap",
    title: "Freshers Resume",
    short: "A first professional resume built from academic and project work.",
    description:
      "A resume built for candidates with little or no full-time work history — reframing academic projects, internships, coursework and campus leadership into professional, achievement-oriented language.",
    highlights: [
      "Built from academics, internships and projects",
      "Skills-first structure for limited work history",
      "Campus placement and internship-ready formatting",
    ],
    category: "By Career Stage",
  },
  {
    slug: "experienced-resume",
    icon: "TrendingUp",
    title: "Experienced Resume",
    short: "For professionals with 3-12 years building their next step up.",
    description:
      "A resume built for mid-career professionals moving up or across — reframing individual-contributor work around scope, ownership and measurable results to support the next-level title.",
    highlights: [
      "Scope and ownership framing for promotion cases",
      "Quantified achievement bullets throughout",
      "Optimized for both recruiters and hiring managers",
    ],
    category: "By Career Stage",
  },
  {
    slug: "manager-resume",
    icon: "Users",
    title: "Manager Resume",
    short: "For team leads and managers positioning around people and results.",
    description:
      "A resume that balances people leadership with business outcomes — team size, hiring and development record, and the operational or revenue results your team delivered under your management.",
    highlights: [
      "Team size and leadership scope framing",
      "Business outcomes tied to team performance",
      "Structured for both internal and external moves",
    ],
    category: "By Career Stage",
  },
  {
    slug: "cxo-resume",
    icon: "Crown",
    title: "CXO Resume",
    short: "For CEOs, CFOs, CTOs and other C-suite leaders.",
    description:
      "A C-suite resume and executive biography positioning you for board visibility, built around enterprise-level scope, transformation outcomes and the strategic thesis that defines your leadership.",
    highlights: [
      "Enterprise-scope leadership narrative",
      "Board and search-firm ready formatting",
      "Executive biography included",
    ],
    category: "By Career Stage",
  },
];

export type PricingPlan = {
  name: string;
  price: number;
  currency: "₹";
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: 1499,
    currency: "₹",
    period: "one-time",
    description: "For freshers and early-career professionals applying for their first roles.",
    features: [
      "ATS-optimized resume (1 page)",
      "1 round of revisions",
      "Delivery in 3 business days",
      "Word + PDF formats",
    ],
    cta: "Get Started",
  },
  {
    name: "Professional",
    price: 2999,
    currency: "₹",
    period: "one-time",
    description: "For working professionals targeting their next role or industry switch.",
    features: [
      "ATS-optimized resume (up to 2 pages)",
      "LinkedIn profile optimization",
      "2 rounds of revisions",
      "Delivery in 2 business days",
      "Word + PDF formats",
    ],
    popular: true,
    cta: "Get Started",
  },
  {
    name: "Executive",
    price: 5999,
    currency: "₹",
    period: "one-time",
    description: "For managers and senior leaders positioning for their next promotion.",
    features: [
      "Executive resume (up to 3 pages)",
      "LinkedIn profile optimization",
      "Tailored cover letter",
      "Executive biography",
      "3 rounds of revisions",
      "Delivery in 2 business days",
    ],
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: 8999,
    currency: "₹",
    period: "one-time",
    description: "The complete job-search package with one-on-one coaching included.",
    features: [
      "Everything in Executive",
      "60-minute career consultation",
      "Job search strategy document",
      "1 mock interview session",
      "Unlimited revisions for 30 days",
    ],
    cta: "Get Started",
  },
  {
    name: "Enterprise",
    price: 0,
    currency: "₹",
    period: "custom",
    description: "For teams, outplacement programs and campus placement cells.",
    features: [
      "Bulk resume writing for teams or cohorts",
      "Dedicated account manager",
      "Custom turnaround SLAs",
      "Volume-based pricing",
    ],
    cta: "Contact Sales",
  },
];

export const stats = [
  { value: "5,000+", label: "Resumes Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Industries Covered" },
  { value: "40+", label: "Countries Served" },
];

export const features = [
  {
    icon: "ShieldCheck" as const,
    title: "Built for real ATS systems",
    description:
      "Every resume is structured against the parsing rules of Workday, Greenhouse, Taleo and iCIMS — not just formatted to look good.",
  },
  {
    icon: "PenLine" as const,
    title: "Written by career specialists",
    description:
      "Every project is handled by a writer who specializes in your industry, not a generic template filled in with your details.",
  },
  {
    icon: "Gauge" as const,
    title: "Fast, dependable turnaround",
    description:
      "Clear delivery timelines with revision rounds built in, so you're never guessing when your resume will be ready.",
  },
  {
    icon: "Repeat" as const,
    title: "Revisions until it's right",
    description:
      "Every package includes structured revision rounds, so the final resume matches exactly what you need.",
  },
  {
    icon: "LineChart" as const,
    title: "Outcome-focused writing",
    description:
      "Every bullet is rewritten around measurable outcomes — the difference between a task list and a case for hiring you.",
  },
  {
    icon: "Lock" as const,
    title: "Confidential by default",
    description:
      "Your documents and job search stay private, including for executive clients running a confidential search.",
  },
];

export const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Senior Product Manager, Bengaluru",
    quote:
      "I had applied to over 60 roles with no callbacks. Two weeks after CV Mint rewrote my resume, I had four interview requests in one week.",
    result: "4 interviews in 7 days",
  },
  {
    name: "Rohan Verma",
    role: "Data Analyst → Data Scientist, Pune",
    quote:
      "The resume review showed me exactly why recruiters were skipping past my profile. The rewrite fixed every one of those issues.",
    result: "Offer within 5 weeks",
  },
  {
    name: "Fatima Al-Sayed",
    role: "Operations Manager, Dubai",
    quote:
      "The Gulf-region formatting made a real difference — recruiters here read resumes differently, and CV Mint clearly understood that.",
    result: "3 interview calls in 10 days",
  },
  {
    name: "Karan Mehta",
    role: "VP Finance, Mumbai",
    quote:
      "The executive resume and biography were the strongest career documents I've had in 18 years of working. Worth every rupee.",
    result: "Board-level interview secured",
  },
  {
    name: "Priya Nair",
    role: "Fresh Graduate, Kochi",
    quote:
      "I had no full-time experience to show, but the writer built a resume around my internships and coursework that actually looked professional.",
    result: "Placed within 6 weeks of graduating",
  },
  {
    name: "David Thompson",
    role: "Engineering Manager, Toronto",
    quote:
      "The Canada-specific formatting and the LinkedIn rebuild together doubled my profile views within the first month.",
    result: "2x LinkedIn profile views",
  },
];

export const faqs = [
  {
    question: "How long does it take to receive my resume?",
    answer:
      "Most Starter and Professional packages are delivered within 2-3 business days of your consultation call. Executive and Premium packages typically take 3-4 business days given the additional documents involved. Rush delivery is available on request.",
  },
  {
    question: "What if I'm not happy with the first draft?",
    answer:
      "Every package includes structured revision rounds — from one round on Starter up to unlimited revisions for 30 days on Premium. We work through your feedback until the resume matches what you need.",
  },
  {
    question: "Will my resume actually pass ATS software?",
    answer:
      "Yes. Every resume is built using ATS-safe formatting — no tables, text boxes, headers/footers with critical content, or graphics that break parsing — and keyword-mapped against real job descriptions in your target field.",
  },
  {
    question: "Do you write resumes for people outside India?",
    answer:
      "Yes. CV Mint works with clients across India, the United States, Canada, the UK, the Gulf region and beyond, with formatting adapted to the hiring conventions of each market.",
  },
  {
    question: "What information do you need from me to get started?",
    answer:
      "After you choose a package, we'll send an intake questionnaire covering your work history, achievements, target roles and any job descriptions you're targeting, followed by a short call to fill in the gaps.",
  },
  {
    question: "Can you also update my LinkedIn profile?",
    answer:
      "Yes. LinkedIn optimization is included in the Professional package and above, and is available as a standalone service if you already have a resume you're happy with.",
  },
  {
    question: "Is my information kept confidential?",
    answer:
      "Yes. All client information, documents and communications are kept strictly confidential, including for executive clients conducting a confidential job search while currently employed.",
  },
  {
    question: "Do you offer refunds?",
    answer:
      "Because each project involves dedicated writing time, we don't offer refunds once a writer has been assigned and drafting has begun. If you have concerns before drafting starts, contact us and we'll make it right.",
  },
];

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-ats-software-actually-reads-your-resume",
    title: "How ATS Software Actually Reads Your Resume",
    excerpt:
      "Most resumes are rejected before a human ever sees them. Here's what applicant tracking systems are really scanning for.",
    category: "ATS & Resume Writing",
    date: "2026-06-02",
    readTime: "6 min read",
    content: [
      "An applicant tracking system isn't a single piece of software — it's a category that includes Workday, Greenhouse, Taleo, iCIMS and dozens of smaller platforms, each with its own parsing engine. What they share is a common weakness: they parse text, not design.",
      "When your resume is uploaded, the system strips it down to plain text and tries to map that text into fields — name, job titles, dates, skills. Multi-column layouts, text boxes, tables and headers or footers containing your contact details often parse incorrectly or get dropped entirely.",
      "Keyword matching happens next. Most systems rank candidates by how closely the resume's language mirrors the job description's language — not just skills, but the exact phrasing used. A resume that says 'oversaw client relationships' won't match a posting asking for 'account management' unless both phrases appear.",
      "The fix isn't stuffing keywords into a hidden white-text block — most modern systems flag that as manipulation. The fix is writing your achievements using the same vocabulary the industry and the specific job posting use, in a single-column, standard-heading format the parser can read cleanly.",
    ],
  },
  {
    slug: "linkedin-headline-mistakes-costing-you-interviews",
    title: "5 LinkedIn Headline Mistakes Costing You Interviews",
    excerpt:
      "Your headline is the single most-viewed line on your profile. Most professionals waste it on their job title alone.",
    category: "LinkedIn",
    date: "2026-05-18",
    readTime: "5 min read",
    content: [
      "LinkedIn's recruiter search weights your headline more heavily than almost any other field on your profile. Yet most professionals leave it as their current job title, which does nothing to help you surface for the roles you actually want next.",
      "Mistake one: using only your current title. Mistake two: leaving out the keywords recruiters actually search for in your target function. Mistake three: writing the headline for humans only, ignoring the algorithm entirely. Mistake four: never updating it once your goals change. Mistake five: cramming it with buzzwords instead of concrete specialization.",
      "A stronger approach names your function, your specialization and a marker of scope or outcome — for example, a headline built around 'Product Manager | B2B SaaS | Scaled ARR from $2M to $14M' does more work than a job title alone ever will.",
      "Treat your headline as a search-optimized sentence, not a label. It should tell a recruiter searching for your next role exactly why you're a match, in the first six words.",
    ],
  },
  {
    slug: "resume-red-flags-recruiters-notice-first",
    title: "The Resume Red Flags Recruiters Notice First",
    excerpt:
      "Recruiters spend an average of seconds, not minutes, on a first pass. These are the details that get resumes set aside.",
    category: "ATS & Resume Writing",
    date: "2026-04-27",
    readTime: "7 min read",
    content: [
      "Unexplained employment gaps without any framing, inconsistent date formats, and job titles that don't match the seniority implied by the bullet points underneath them are the fastest ways to lose a recruiter's attention in the first pass.",
      "Generic objective statements are another common flag — a paragraph that could apply to any candidate for any role signals a resume that wasn't tailored, which recruiters read as a lack of genuine interest in the specific position.",
      "Dense paragraphs instead of scannable bullets slow a recruiter down at exactly the moment you need them to move quickly through your strongest points. Every achievement should be its own bullet, structured around what you did and what changed because of it.",
      "Finally, a resume that lists responsibilities without results — 'managed a team' instead of 'managed a team of 8, cutting onboarding time by 30%' — reads as a job description, not a case for why you should be hired.",
    ],
  },
  {
    slug: "writing-a-cover-letter-that-doesnt-repeat-your-resume",
    title: "Writing a Cover Letter That Doesn't Repeat Your Resume",
    excerpt:
      "A cover letter's only job is to say something your resume can't. Here's how to use the space well.",
    category: "Cover Letters",
    date: "2026-04-09",
    readTime: "5 min read",
    content: [
      "The most common cover letter mistake is restating the resume in paragraph form. If a hiring manager already has your resume, a letter that repeats it in prose gives them no new reason to keep reading.",
      "A stronger letter does three things in under 350 words: opens with your single strongest, most relevant result; connects that result directly to a specific need in the job posting; and closes with a confident, specific statement of interest in that company, not companies in general.",
      "Specificity is what separates a tailored letter from a template. Naming the team, the product, or a challenge mentioned in the job posting signals you've actually read it — something a generic letter can never fake.",
      "Keep the tone conversational and confident rather than formal and stiff. A cover letter is closer to a well-argued email than a legal document.",
    ],
  },
  {
    slug: "career-change-resume-strategy",
    title: "How to Structure a Resume When You're Changing Careers",
    excerpt:
      "A career change resume has to do more work than a standard one. Here's how to frame transferable experience convincingly.",
    category: "Career Strategy",
    date: "2026-03-21",
    readTime: "6 min read",
    content: [
      "A career-change resume can't rely on a chronological work history alone, because the most recent job title may work against you. The fix is leading with a skills-based summary that names the transferable capabilities most relevant to the new field before the work history begins.",
      "Every past role should be reframed around the transferable skill, not the old job title. A teacher moving into corporate training, for example, should foreground curriculum design and stakeholder communication rather than classroom management alone.",
      "Certifications, courses and projects completed in the new field carry more weight on a career-change resume than they would on a standard one — they're evidence of genuine commitment to the switch, not just interest.",
      "Finally, the cover letter matters more here than in almost any other scenario. It's the one place you can directly address the career change and make the case for why your background is an asset, not a gap to explain away.",
    ],
  },
  {
    slug: "gulf-region-resume-formatting-guide",
    title: "A Resume Formatting Guide for the Gulf Job Market",
    excerpt:
      "Hiring conventions in the UAE, Saudi Arabia and Qatar differ from Western norms in a few important ways.",
    category: "International Careers",
    date: "2026-02-14",
    readTime: "5 min read",
    content: [
      "Employers across the Gulf region, particularly in the UAE and Saudi Arabia, commonly expect a professional photo on the resume — a convention that would be discouraged on a US or Canadian resume, where it can trigger bias concerns under local hiring law.",
      "Personal details such as nationality, visa status and marital status are frequently included on Gulf-region resumes, since visa sponsorship is a practical hiring consideration for employers in the region.",
      "Resume length also runs slightly longer than the concise one-page US convention, with two pages being standard even for mid-career professionals, reflecting a more comprehensive presentation of qualifications.",
      "Finally, many Gulf employers and recruitment agencies still expect resumes to specify a notice period and current visa or residency status clearly near the top of the document, since this directly affects hiring timelines.",
    ],
  },
];
