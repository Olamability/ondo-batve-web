import { CollegesPreview } from "@/components/sections/colleges-preview";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Hero } from "@/components/sections/hero";
import { LatestNews } from "@/components/sections/latest-news";
import { ProcessSteps } from "@/components/sections/process-steps";
import { QuickPaths } from "@/components/sections/quick-paths";
import { TradesGrid } from "@/components/sections/trades-grid";
import { sampleColleges } from "@/features/colleges/data";
import { sampleNews } from "@/features/news/data";
import { sampleTrades } from "@/features/programmes/data";
import { tradeTestSteps } from "@/features/trade-test/data";

export default function HomePage() {
  return (
    <>
      <Hero />
      <QuickPaths />
      <TradesGrid trades={sampleTrades} />
      <ProcessSteps
        eyebrow="Trade test"
        title="How trade testing works"
        description="Four simple steps from registration to a certificate employers can trust."
        steps={tradeTestSteps}
      />
      <CollegesPreview colleges={sampleColleges} />
      <LatestNews posts={sampleNews} />
      <CtaBanner
        title="500 artisans certified. Yours could be next."
        description="Ondo State has certified 500 artisans through a free trade test programme. Get your skills tested and recognised."
        primary={{ label: "Register for Trade Test", href: "/trade-test" }}
        secondary={{ label: "Verify a Certificate", href: "/verify" }}
      />
    </>
  );
}
