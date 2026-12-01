import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { sampleNews } from "@/features/news/data";

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = sampleNews.find((item) => item.slug === slug);

    if (!post) {
        return { title: "Article Not Found" };
    }

    return {
        title: post.title,
        description: post.excerpt,
    };
}

export default async function NewsDetailPage({ params }: Props) {
    const { slug } = await params;
    const post = sampleNews.find((item) => item.slug === slug);

    if (!post) {
        notFound();
    }

    const formattedDate = new Date(post.date).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });

    return (
        <main className="mx-auto max-w-3xl px-4 py-16">
            <Link
                href="/news"
                className="text-sm font-medium text-[#078540] hover:underline"
            >
                ← Back to all news
            </Link>

            <div className="mt-6 flex items-center gap-3 text-sm text-gray-500">
                <span className="rounded-full bg-[#078540]/10 px-3 py-1 font-medium text-[#078540]">
                    {post.category}
                </span>
                <time dateTime={post.date}>{formattedDate}</time>
            </div>

            <h1 className="mt-4 text-3xl font-bold text-gray-900">{post.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-700">
                {post.excerpt}
            </p>
        </main>
    );
}
