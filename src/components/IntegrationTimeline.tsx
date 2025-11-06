import { furtherIntegration } from "@/content/book";

export function IntegrationTimeline() {
  return (
    <section
      id="integration"
      className="rounded-3xl border border-slate-200/20 bg-white/70 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/40"
    >
      <header className="mb-8 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Integration Calendar
        </h2>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Sustain momentum by revisiting the framework on a monthly, quarterly,
          and annual cadence. Each checkpoint strengthens your commitment to the
          disciplined life you are building.
        </p>
      </header>
      <ol className="relative border-l border-slate-200 dark:border-slate-700">
        {furtherIntegration.map((item, index) => (
          <li key={item.title} className="ml-6 pb-8 last:pb-0">
            <span className="absolute -left-3 mt-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-500/70 bg-cyan-100 text-xs font-semibold text-cyan-700 dark:bg-cyan-900 dark:text-cyan-200">
              {index + 1}
            </span>
            <div className="rounded-2xl border border-slate-200/40 bg-white/80 p-6 shadow-sm dark:border-white/10 dark:bg-slate-900/60">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
