import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/patterns/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { NewsCard } from "@/features/news/components/news-card";
import type { NewsPost } from "@/features/news/data";

export function LatestNews({ posts }: { posts: NewsPost[] }) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container className="space-y-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="News & events"
            title="Latest from the Board"
            description="Announcements, events and updates from across the state."
          />
          <Link href="/news" className={buttonVariants({ variant: "outline" })}>
            All news
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <NewsCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
