import type { Metadata } from "next";
import { TradesGrid } from "@/components/sections/trades-grid";
import { sampleTrades } from "@/features/programmes/data";

export const metadata: Metadata = {
    title: "Programmes & Trades",
    description:
        "Explore technical and vocational trades taught across Ondo State technical colleges and skill acquisition centres.",
};

export default function ProgrammesPage() {
    return (
        <main className="py-12">
            <TradesGrid trades={sampleTrades} />
        </main>
    );
}
