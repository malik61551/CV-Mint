import { FileQuestion } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-noise-grid">
      <div className="container-px mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-navy-50 text-navy-600 dark:bg-white/5 dark:text-mint-400">
          <FileQuestion className="h-10 w-10" />
        </div>
        <p className="mt-8 font-display text-6xl font-bold text-navy-900 dark:text-white">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-navy-900 dark:text-white">
          This page didn't make it past the screen
        </h1>
        <p className="mt-3 text-navy-500 dark:text-navy-300">
          The page you're looking for doesn't exist or may have moved. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <LinkButton href="/">Back to Home</LinkButton>
          <LinkButton href="/contact" variant="outline">
            Contact Us
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
