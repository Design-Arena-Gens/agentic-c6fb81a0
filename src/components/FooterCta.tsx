import Link from "next/link";

export function FooterCta() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-cyan-500/40 bg-gradient-to-br from-cyan-600 via-cyan-500 to-cyan-700 px-6 py-16 text-white shadow-xl">
      <div className="absolute inset-0 opacity-30">
        <div className="mx-auto h-full w-full max-w-2xl bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.6),_transparent_60%)]"></div>
      </div>
      <div className="relative mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <h2 className="text-3xl font-semibold md:text-4xl">
          Turn Disciplined Insights into Daily Momentum
        </h2>
        <p className="text-base text-cyan-50/90">
          Revisit your commitments weekly, share progress with a partner, and
          keep refining your systems. Discipline is a living practice—treat this
          book as your training ground.
        </p>
        <Link
          href="#chapters"
          className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-cyan-700 transition hover:bg-cyan-50"
        >
          Revisit the Chapters
        </Link>
      </div>
    </section>
  );
}

