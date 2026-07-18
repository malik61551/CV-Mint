import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { Badge } from "@/components/ui/Primitives";
import { CTASection } from "@/components/home/CTASection";
import { blogPosts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Resume writing tips, ATS insights, LinkedIn strategy and career advice from the CV Mint team.",
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Career advice worth acting on"
        description="Practical, specific insight on resumes, LinkedIn and job search strategy — no filler."
      />

      <section className="section-y pt-0">
        <div className="container-px">
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="card-surface group flex flex-col p-7 transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex items-center justify-between">
                  <Badge tone="mint">{post.category}</Badge>
                  <ArrowUpRight className="h-4 w-4 text-navy-300 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint-500" />
                </div>
                <h2 className="mt-5 font-display text-lg font-semibold leading-snug text-navy-900 dark:text-white">
                  {post.title}
                </h2>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-500 dark:text-navy-300">
                  {post.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-4 text-xs text-navy-400 dark:text-navy-500">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" /> {formatDate(post.date)}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" /> {post.readTime}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
