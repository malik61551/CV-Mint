import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Primitives";
import { CTASection } from "@/components/home/CTASection";
import { blogPosts } from "@/lib/data";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
    },
  };
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Organization", name: "CV Mint" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <article className="section-y">
        <div className="container-px mx-auto max-w-2xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-navy-500 hover:text-navy-900 dark:text-navy-300 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to blog
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <Badge tone="mint">{post.category}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-navy-400 dark:text-navy-500">
              <Calendar className="h-3.5 w-3.5" /> {formatDate(post.date)}
            </span>
            <span className="flex items-center gap-1.5 text-xs text-navy-400 dark:text-navy-500">
              <Clock className="h-3.5 w-3.5" /> {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance text-navy-950 dark:text-white sm:text-4xl">
            {post.title}
          </h1>

          <div className="prose prose-navy mt-10 max-w-none space-y-5 dark:prose-invert">
            {post.content.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-navy-600 dark:text-navy-200">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </article>

      <section className="section-y pt-0">
        <div className="container-px mx-auto max-w-2xl">
          <h2 className="font-display text-lg font-semibold text-navy-900 dark:text-white">
            Related reading
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/blog/${r.slug}`}
                className="card-surface p-6 transition-shadow hover:shadow-glow"
              >
                <Badge tone="mint">{r.category}</Badge>
                <h3 className="mt-3 font-display text-sm font-semibold text-navy-900 dark:text-white">
                  {r.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
