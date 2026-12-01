import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/patterns/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { TradeCard } from "@/features/programmes/components/trade-card";
import type { Trade } from "@/features/programmes/data";

export function TradesGrid({ trades }: { trades: Trade[] }) {
  return (
    <section className="bg-brand-50 py-16 lg:py-20">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Programmes & trades"
            title="Learn a skill. Earn a living."
            description="Explore the trades taught across the state's technical colleges and skill acquisition centres."
          />
          <Link
            href="/programmes"
            className={buttonVariants({ variant: "outline" })}
          >
            See all trades
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trades.map((trade) => (
            <TradeCard key={trade.slug} trade={trade} />
          ))}
        </div>
      </Container>
    </section>
  );
}
