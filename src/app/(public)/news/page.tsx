import type { Metadata } from "next";
import { LatestNews } from "@/components/sections/latest-news";
import { sampleNews } from "@/features/news/data";

export const metadata: Metadata = {
    title: "News & Events",
    description:
        "Latest announcements, inspection visits, and updates from Ondo State BATVE.",
};

export default function NewsPage() {
    return (
        <main className="py-12">
            <LatestNews posts={sampleNews} />
        </main>
    );
}
