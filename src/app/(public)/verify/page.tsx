import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Verify a Certificate",
    description:
        "Verify the authenticity of an Ondo State BATVE trade test certificate online.",
};

export default function VerifyPage() {
    return (
        <main className="mx-auto max-w-3xl px-4 py-16">
            <h1 className="text-3xl font-bold text-[#078540]">
                Verify a Certificate
            </h1>
            <p className="mt-4 text-gray-600">
                Enter a certificate reference number to confirm its validity with Ondo
                State BATVE.
            </p>
            <form className="mt-8 flex flex-col gap-4 sm:flex-row">
                <input
                    type="text"
                    placeholder="e.g. BATVE-2026-00123"
                    className="flex-1 rounded-md border px-4 py-2.5"
                />
                <button
                    type="submit"
                    className="rounded-md bg-[#078540] px-6 py-2.5 font-medium text-white hover:opacity-90"
                >
                    Verify
                </button>
            </form>
        </main>
    );
}
