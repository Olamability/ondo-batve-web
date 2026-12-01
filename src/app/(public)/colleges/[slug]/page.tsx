import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sampleColleges } from "@/features/colleges/data";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const college = sampleColleges.find((item) => item.slug === slug);

    if (!college) {
        return { title: "Institution Not Found" };
    }

    return {
        title: college.name,
        description: `${college.type} located in ${college.location}, Ondo State.`,
    };
}

export default async function CollegeDetailPage({ params }: Props) {
    const { slug } = await params;
    const college = sampleColleges.find((item) => item.slug === slug);

    if (!college) {
        notFound();
    }

    return (
        <main className="mx-auto max-w-4xl px-4 py-16">
            <Link
                href="/colleges"
                className="text-sm font-medium text-[#078540] hover:underline"
            >
                ← Back to all institutions
            </Link>

            <span className="mt-6 inline-block rounded-full bg-[#078540]/10 px-3 py-1 text-xs font-semibold text-[#078540]">
                {college.type}
            </span>

            <h1 className="mt-3 text-3xl font-bold text-gray-900">{college.name}</h1>
            <p className="mt-2 text-lg text-gray-600">
                {college.location}, Ondo State
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
                <Link
                    href="/admissions"
                    className="rounded-md bg-[#078540] px-6 py-3 font-medium text-white hover:opacity-90"
                >
                    Apply for Admission
                </Link>
                <Link
                    href="/programmes"
                    className="rounded-md border border-[#078540] px-6 py-3 font-medium text-[#078540] hover:bg-green-50"
                >
                    Explore Available Trades
                </Link>
            </div>
        </main>
    );
}
