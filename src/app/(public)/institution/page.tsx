import type { Metadata } from "next";
import { CollegesPreview } from "@/components/sections/colleges-preview";
import { sampleColleges } from "@/features/colleges/data";

export const metadata: Metadata = {
    title: "Technical Colleges & Institutions",
    description:
        "Explore government technical colleges and skill acquisition centres across Ondo State.",
};

export default function CollegesPage() {
    return (
        <main className="py-12">
            <CollegesPreview colleges={sampleColleges} />
        </main>
    );
}
