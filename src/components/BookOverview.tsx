import { bookOverview } from "@/content/book";

export function BookOverview() {
  return (
    <section className="rounded-3xl border border-slate-200/20 bg-white/70 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/40">
      <header className="mb-6 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          How to Use This Book
        </h2>
      </header>
      <p className="max-w-3xl text-slate-600 dark:text-slate-300">
        {bookOverview}
      </p>
      <div className="mt-6 grid gap-5 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200/50 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/60">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Apply in Real Time
          </h3>
          <p className="mt-2">
            Pair each chapter with a real project or constraint in your life to
            collapse the gap between insight and action.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/50 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/60">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Self-Paced, Not Slow
          </h3>
          <p className="mt-2">
            Move at a cadence that maintains tension. Bookend each week with
            reflection and look ahead to your next improvement.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200/50 bg-white/80 p-5 shadow-sm dark:border-white/10 dark:bg-slate-900/60">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Capture the Evidence
          </h3>
          <p className="mt-2">
            Maintain a discipline journal. Document breakthroughs, slips, and
            decisions so growth is observable and repeatable.
          </p>
        </div>
      </div>
    </section>
  );
}

