import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
    title: "Contact Us",
    description:
        "Get in touch with the Ondo State Board for Adult, Technical and Vocational Education.",
};

export default function ContactPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-16">
            <h1 className="text-3xl font-bold text-[#078540]">Contact Us</h1>
            <p className="mt-4 text-gray-600">
                Reach out to the Ondo State Board for Adult, Technical and Vocational
                Education (BATVE) for enquiries on admissions, trade tests, and
                certifications.
            </p>
            <div className="mt-8 rounded-lg border p-6">
                <h2 className="font-semibold text-gray-900">Headquarters</h2>
                <p className="mt-2 text-gray-600">{siteConfig.contact.address}</p>
            </div>
        </main>
    );
}
