import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, type Chapter } from "@/content/book";

type ChapterPageProps = {
  params: { slug: string };
};

function getChapter(slug: string): Chapter | undefined {
  return chapters.find((chapter) => chapter.slug === slug);
}

export async function generateStaticParams() {
  return chapters.map((chapter) => ({ slug: chapter.slug }));
}

export async function generateMetadata({ params }: ChapterPageProps) {
  const { slug } = params;
  const chapter = getChapter(slug);

  if (!chapter) {
    return {
      title: "Chapter not found",
    };
  }

  return {
    title: `${chapter.title} · The Discipline Framework`,
    description: chapter.subtitle,
  };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { slug } = params;
  const chapter = getChapter(slug);

  if (!chapter) {
    notFound();
  }

  const currentIndex = chapters.findIndex((item) => item.slug === chapter.slug);
  const previous = currentIndex > 0 ? chapters[currentIndex - 1] : undefined;
  const next =
    currentIndex < chapters.length - 1
      ? chapters[currentIndex + 1]
      : undefined;

  return (
    <div className="mx-auto flex min-h-screen max-w-4xl flex-col gap-12 px-6 py-12">
      <nav className="flex items-center justify-between text-sm text-slate-500 dark:text-slate-400">
        <Link href="/" className="rounded-full border border-slate-200/40 px-4 py-2 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-white/10 dark:hover:text-cyan-300">
          ← Back to overview
        </Link>
        <span className="font-medium uppercase tracking-[0.25em] text-slate-400 dark:text-slate-500">
          Chapter {String(currentIndex + 1).padStart(2, "0")}
        </span>
      </nav>

      <header className="rounded-3xl border border-slate-200/30 bg-white/80 p-10 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/50">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-600 dark:text-cyan-300">
          {chapter.subtitle}
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-slate-900 dark:text-slate-100">
          {chapter.title}
        </h1>
        <blockquote className="mt-6 rounded-2xl border border-cyan-400/50 bg-cyan-100/40 p-6 text-lg italic text-cyan-900 dark:bg-cyan-900/20 dark:text-cyan-100">
          “{chapter.quote.text}” — {chapter.quote.author}
        </blockquote>
        <div className="mt-6">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
            Key Ideas
          </h2>
          <ul className="mt-3 grid gap-3 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-3">
            {chapter.keyIdeas.map((idea) => (
              <li
                key={idea}
                className="rounded-xl border border-slate-200/40 bg-white/80 p-4 dark:border-white/10 dark:bg-slate-900/60"
              >
                {idea}
              </li>
            ))}
          </ul>
        </div>
      </header>

      <main className="space-y-10">
        {chapter.sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="rounded-3xl border border-slate-200/30 bg-white/70 p-8 shadow-sm backdrop-blur dark:border-white/10 dark:bg-slate-900/50"
          >
            <div className="flex flex-col gap-3">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-cyan-600 dark:text-cyan-300">
                Section
              </span>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
                {section.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {section.summary}
              </p>
            </div>
            <div className="mt-6 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {section.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {section.exercises && section.exercises.length > 0 && (
              <div className="mt-6 rounded-2xl border border-slate-200/40 bg-slate-100/60 p-6 dark:border-white/10 dark:bg-slate-900/70">
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500 dark:text-slate-400">
                  Exercises
                </h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {section.exercises.map((exercise) => (
                    <li key={exercise}>{exercise}</li>
                  ))}
                </ul>
              </div>
            )}
            {section.reflection && (
              <div className="mt-6 rounded-2xl border border-cyan-500/40 bg-cyan-50/60 p-6 text-sm text-cyan-900 dark:border-cyan-500/20 dark:bg-cyan-900/30 dark:text-cyan-100">
                <h3 className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-700/80 dark:text-cyan-200">
                  Reflection
                </h3>
                <p className="mt-2 leading-relaxed">{section.reflection}</p>
              </div>
            )}
          </section>
        ))}
      </main>

      <section className="space-y-6 rounded-3xl border border-slate-200/30 bg-white/80 p-8 shadow-sm backdrop-blur-md dark:border-white/10 dark:bg-slate-900/50">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
            Chapter Challenge
          </h2>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
            {chapter.challenge.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {chapter.challenge.description}
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {chapter.challenge.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
            Reflection Prompts
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {chapter.reflectionPrompts.map((prompt) => (
              <li
                key={prompt}
                className="rounded-xl border border-slate-200/40 bg-white/70 p-4 dark:border-white/10 dark:bg-slate-900/60"
              >
                {prompt}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">
            Further Study
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {chapter.resources.map((resource) => (
              <li key={resource} className="flex items-start gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-cyan-500" />
                <span>{resource}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <footer className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          {previous && (
            <Link
              href={`/chapters/${previous.slug}`}
              className="rounded-full border border-slate-200/40 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:border-cyan-500/60 hover:text-cyan-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              ← {previous.title}
            </Link>
          )}
        </div>
        {next ? (
          <Link
            href={`/chapters/${next.slug}`}
            className="rounded-full border border-cyan-500/60 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-200"
          >
            Next: {next.title} →
          </Link>
        ) : (
          <Link
            href="/"
            className="rounded-full border border-cyan-500/60 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-500/20 dark:text-cyan-200"
          >
            Back to Overview
          </Link>
        )}
      </footer>
    </div>
  );
}
