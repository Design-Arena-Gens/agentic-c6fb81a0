import Link from "next/link";
import { bookTitle, bookSubtitle } from "@/content/book";

export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-slate-800/10 bg-gradient-to-br from-slate-900 via-slate-900/80 to-slate-950 px-6 py-20 text-slate-100 shadow-xl">
      <div className="absolute inset-0 opacity-20">
        <div className="mx-auto h-full w-full max-w-3xl bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.35),_transparent_60%)]"></div>
      </div>
      <div className="relative mx-auto flex max-w-4xl flex-col gap-8 text-center">
        <span className="inline-flex items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-200/90">
          Discipline · Focus · Resilience
        </span>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
          {bookTitle}
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-slate-200/80 md:text-xl">
          {bookSubtitle}
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#pillars"
            className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-300"
          >
            Explore the Pillars
          </Link>
          <Link
            href="#chapters"
            className="rounded-full border border-cyan-300/60 px-6 py-3 text-sm font-semibold text-cyan-200 transition hover:border-cyan-200 hover:text-cyan-100"
          >
            Start Reading
          </Link>
        </div>
      </div>
    </section>
  );
}

