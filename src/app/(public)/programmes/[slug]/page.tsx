import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sampleTrades } from "@/features/programmes/data";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const trade = sampleTrades.find((item) => item.slug === slug);

    if (!trade) {
        return { title: "Programme Not Found" };
    }

    return {
        title: trade.title,
        description: trade.summary,
    };
}

export default async function ProgrammeDetailPage({ params }: Props) {
    const { slug } = await params;
    const trade = sampleTrades.find((item) => item.slug === slug);

    if (!trade) {
        notFound();
    }

    const Icon = trade.icon;

    return (
        <main className="mx-auto max-w-4xl px-4 py-16">
            <Link
                href="/programmes"
                className="text-sm font-medium text-[#078540] hover:underline"
            >
                ← Back to all programmes
            </Link>

            <div className="mt-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#078540]/10 text-[#078540]">
                    <Icon className="h-6 w-6" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">{trade.title}</h1>
            </div>

            <p className="mt-4 text-lg text-gray-600">{trade.summary}</p>

            <div className="mt-8 flex flex-wrap gap-4">
                <Link
                    href="/admissions"
                    className="rounded-md bg-[#078540] px-6 py-3 font-medium text-white hover:opacity-90"
                >
                    Apply for Admission
                </Link>
                <Link
                    href="/trade-test"
                    className="rounded-md border border-[#078540] px-6 py-3 font-medium text-[#078540] hover:bg-green-50"
                >
                    Register for Trade Test
                </Link>
            </div>
        </main>
    );
}
