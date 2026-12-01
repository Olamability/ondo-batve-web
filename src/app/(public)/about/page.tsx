import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Us",
    description:
        "Learn about the Ondo State Board for Adult, Technical and Vocational Education (BATVE).",
};

export default function AboutPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-16">
            <h1 className="text-3xl font-bold text-[#078540]">
                About Ondo State BATVE
            </h1>
            <p className="mt-4 text-gray-600">
                The Ondo State Board for Adult, Technical and Vocational Education
                (BATVE) oversees technical colleges, skill acquisition centres and
                trade test certification across Ondo State.
            </p>
        </main>
    );
}
