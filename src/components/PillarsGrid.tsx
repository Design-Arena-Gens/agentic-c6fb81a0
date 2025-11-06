import { pillars } from "@/content/book";

export function PillarsGrid() {
  return (
    <section
      id="pillars"
      className="rounded-3xl border border-slate-200/20 bg-white/70 p-8 shadow-sm backdrop-blur-lg dark:border-white/10 dark:bg-slate-900/40"
    >
      <header className="mb-10 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Pillars of Disciplined Success
        </h2>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          These four pillars create the architecture of a life anchored in
          purpose, guarded by focus, and resilient in the face of turbulence.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="flex h-full flex-col gap-3 rounded-2xl border border-slate-200/30 bg-white/60 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-white/5 dark:bg-slate-900/70"
          >
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {pillar.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {pillar.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

