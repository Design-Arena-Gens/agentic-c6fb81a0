import Link from "next/link";
import { chapters } from "@/content/book";

export function ChapterList() {
  return (
    <section
      id="chapters"
      className="rounded-3xl border border-slate-200/20 bg-white/70 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/40"
    >
      <header className="mb-10 flex flex-col gap-3">
        <h2 className="text-3xl font-semibold text-slate-900 dark:text-slate-100">
          Chapters
        </h2>
        <p className="max-w-2xl text-slate-600 dark:text-slate-300">
          Navigate the journey from purpose to resilience. Each chapter delivers
          frameworks, practices, and challenges to help you internalize the
          discipline framework.
        </p>
      </header>
      <div className="space-y-6">
        {chapters.map((chapter, index) => (
          <article
            key={chapter.slug}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200/40 bg-white/80 p-6 shadow-sm transition hover:-translate-y-1 hover:border-cyan-400/60 hover:shadow-xl dark:border-white/5 dark:bg-slate-900/60"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
                  Chapter {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
                  {chapter.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-300">
                  {chapter.subtitle}
                </p>
              </div>
              <Link
                href={`/chapters/${chapter.slug}`}
                className="inline-flex items-center justify-center rounded-full border border-cyan-500/50 px-5 py-2 text-sm font-semibold text-cyan-600 transition hover:bg-cyan-500/10 dark:text-cyan-300"
              >
                Read Chapter
              </Link>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {chapter.keyIdeas.map((idea) => (
                <div
                  key={idea}
                  className="rounded-xl border border-slate-200/40 bg-white/70 p-4 text-sm text-slate-600 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-200"
                >
                  {idea}
                </div>
              ))}
            </div>
            <blockquote className="rounded-xl border border-cyan-500/30 bg-cyan-100/50 p-5 text-sm italic text-cyan-900 dark:bg-cyan-900/30 dark:text-cyan-100">
              “{chapter.quote.text}” — {chapter.quote.author}
            </blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}

