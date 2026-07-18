import { Eyebrow } from "@/components/ui/Primitives";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-noise-grid pb-16 pt-16 sm:pb-20 sm:pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[360px] bg-gradient-to-b from-navy-50 to-transparent dark:from-navy-900/30 dark:to-transparent" />
      <div className="container-px mx-auto max-w-3xl text-center">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-balance text-navy-950 dark:text-white sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-navy-500 dark:text-navy-200">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
