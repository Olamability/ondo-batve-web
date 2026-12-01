import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Publications",
    description:
        "Official reports, circulars, and guidelines from the Ondo State Board for Adult, Technical and Vocational Education.",
};

export default function PublicationsPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-16">
            <h1 className="text-3xl font-bold text-[#078540]">Publications</h1>
            <p className="mt-4 text-gray-600">
                Official documents, circulars, and policy guidelines from Ondo State
                BATVE.
            </p>
        </main>
    );
}
