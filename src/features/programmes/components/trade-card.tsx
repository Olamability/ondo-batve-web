import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import type { Trade } from "@/features/programmes/data";

export function TradeCard({ trade }: { trade: Trade }) {
  const Icon = trade.icon;

  return (
    <Link href={`/programmes/${trade.slug}`} className="group block h-full">
      <Card interactive className="h-full">
        <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <CardTitle>{trade.title}</CardTitle>
        <CardDescription>{trade.summary}</CardDescription>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-800">
          View trade
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </Card>
    </Link>
  );
}
