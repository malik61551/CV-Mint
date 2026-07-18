import { cn } from "@/lib/utils";

const accents = {
  navy: "bg-navy-600",
  mint: "bg-mint-500",
  slate: "bg-navy-800",
};

export function ResumeMock({ accent = "navy" }: { accent?: keyof typeof accents }) {
  return (
    <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-navy-100 bg-white p-4 dark:border-white/10 dark:bg-surface-dark">
      <div className={cn("h-3 w-2/3 rounded-full", accents[accent])} />
      <div className="mt-2 h-1.5 w-1/3 rounded-full bg-navy-100 dark:bg-white/10" />
      <div className="mt-4 flex gap-2">
        <div className="h-1.5 w-8 rounded-full bg-navy-100 dark:bg-white/10" />
        <div className="h-1.5 w-8 rounded-full bg-navy-100 dark:bg-white/10" />
        <div className="h-1.5 w-8 rounded-full bg-navy-100 dark:bg-white/10" />
      </div>
      <div className={cn("mt-5 h-1.5 w-1/4 rounded-full", accents[accent])} />
      <div className="mt-2 space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-navy-50 dark:bg-white/5" />
        <div className="h-1.5 w-full rounded-full bg-navy-50 dark:bg-white/5" />
        <div className="h-1.5 w-4/5 rounded-full bg-navy-50 dark:bg-white/5" />
      </div>
      <div className={cn("mt-4 h-1.5 w-1/4 rounded-full", accents[accent])} />
      <div className="mt-2 space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-navy-50 dark:bg-white/5" />
        <div className="h-1.5 w-5/6 rounded-full bg-navy-50 dark:bg-white/5" />
      </div>
      <div className={cn("mt-4 h-1.5 w-1/4 rounded-full", accents[accent])} />
      <div className="mt-2 flex flex-wrap gap-1.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="h-4 w-10 rounded-full bg-navy-50 dark:bg-white/5" />
        ))}
      </div>
    </div>
  );
}
