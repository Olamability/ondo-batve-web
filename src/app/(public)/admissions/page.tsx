import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Admissions",
    description:
        "Admission requirements and application details for Ondo State technical colleges and skill acquisition centres.",
};

export default function AdmissionsPage() {
    return (
        <main className="mx-auto max-w-6xl px-4 py-16">
            <h1 className="text-3xl font-bold text-[#078540]">Admissions</h1>
            <p className="mt-4 text-gray-600">
                Information on enrolment into Government Technical Colleges and Skill
                Acquisition Centres across Ondo State.
            </p>
        </main>
    );
}
