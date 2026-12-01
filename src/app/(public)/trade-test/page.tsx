import type { Metadata } from "next";
import { ProcessSteps } from "@/components/sections/process-steps";
import { tradeTestSteps } from "@/features/trade-test/data";

export const metadata: Metadata = {
    title: "Trade Test & Certification",
    description:
        "Register for the Ondo State BATVE practical trade test and earn a recognised certificate.",
};

export default function TradeTestPage() {
    return (
        <main className="py-12">
            <ProcessSteps
                eyebrow="Trade test"
                title="How trade testing works"
                description="Four simple steps from registration to a certificate employers can trust."
                steps={tradeTestSteps}
            />
        </main>
    );
}
