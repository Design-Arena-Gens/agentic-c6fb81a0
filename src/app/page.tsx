import { BookOverview } from "@/components/BookOverview";
import { ChapterList } from "@/components/ChapterList";
import { FooterCta } from "@/components/FooterCta";
import { Hero } from "@/components/Hero";
import { IntegrationTimeline } from "@/components/IntegrationTimeline";
import { PillarsGrid } from "@/components/PillarsGrid";
import { RulesList } from "@/components/RulesList";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <div className="pb-20">
      <SiteHeader />
      <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
        <Hero />
        <BookOverview />
        <PillarsGrid />
        <RulesList />
        <ChapterList />
        <IntegrationTimeline />
        <FooterCta />
      </main>
    </div>
  );
}
