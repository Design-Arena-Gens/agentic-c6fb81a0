import { universalRules } from "@/content/book";

export function RulesList() {
  return (
    <section
      id="rules"
      className="rounded-3xl border border-slate-900/10 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-8 text-slate-100 shadow-xl"
    >
      <header className="mb-8 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold">Universal Rules</h2>
        <p className="max-w-2xl text-slate-300">
          These non-negotiable rules provide the guardrails for executing with
          clarity, intention, and focus—day after disciplined day.
        </p>
      </header>
      <div className="grid gap-5 md:grid-cols-2">
        {universalRules.map((rule, index) => (
          <article
            key={rule.title}
            className="flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/80">
              Rule {index + 1}
            </span>
            <h3 className="text-xl font-semibold text-white">{rule.title}</h3>
            <p className="text-sm leading-relaxed text-slate-200">
              {rule.explanation}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

