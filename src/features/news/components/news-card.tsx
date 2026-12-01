import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import type { NewsPost } from "@/features/news/data";

const dateFormatter = new Intl.DateTimeFormat("en-NG", { dateStyle: "long" });

export function NewsCard({ post }: { post: NewsPost }) {
  return (
    <Link href={`/news/${post.slug}`} className="group block h-full">
      <Card interactive className="h-full">
        <div className="mb-4 flex items-center justify-between gap-3">
          <Badge variant="accent">{post.category}</Badge>
          <time dateTime={post.date} className="text-sm text-muted">
            {dateFormatter.format(new Date(post.date))}
          </time>
        </div>
        <CardTitle className="group-hover:underline">{post.title}</CardTitle>
        <CardDescription>{post.excerpt}</CardDescription>
      </Card>
    </Link>
  );
}
