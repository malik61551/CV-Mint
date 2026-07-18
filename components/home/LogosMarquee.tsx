const industries = [
  "Technology",
  "Banking & Finance",
  "Healthcare",
  "Consulting",
  "Manufacturing",
  "E-commerce",
  "Education",
  "Government",
  "Hospitality",
  "Logistics",
];

export function LogosMarquee() {
  const track = [...industries, ...industries];

  return (
    <section className="border-y border-navy-100 bg-navy-50/60 py-10 dark:border-white/10 dark:bg-white/[0.02]">
      <div className="container-px">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-navy-400 dark:text-navy-500">
          Trusted by professionals across
        </p>
      </div>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-navy-50 to-transparent dark:from-surface-dark" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-navy-50 to-transparent dark:from-surface-dark" />
        <div className="flex w-max animate-marquee gap-12">
          {track.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="flex items-center whitespace-nowrap text-lg font-semibold text-navy-300 dark:text-navy-600"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
