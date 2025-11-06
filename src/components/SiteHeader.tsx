import Link from "next/link";

const navigation = [
  { label: "Pillars", href: "#pillars" },
  { label: "Rules", href: "#rules" },
  { label: "Chapters", href: "#chapters" },
  { label: "Integration", href: "#integration" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/40 bg-white/80 backdrop-blur-lg transition dark:border-white/10 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-sm font-semibold uppercase tracking-[0.3em]">
          Discipline Framework
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300 sm:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="transition hover:text-cyan-600 dark:hover:text-cyan-300">
              {item.label}
            </a>
          ))}
        </nav>
        <Link
          href="#chapters"
          className="rounded-full border border-cyan-500/60 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-600 transition hover:bg-cyan-500/10 dark:text-cyan-300"
        >
          Begin
        </Link>
      </div>
    </header>
  );
}

