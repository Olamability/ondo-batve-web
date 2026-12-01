import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import type { College } from "@/features/colleges/data";

export function CollegeCard({ college }: { college: College }) {
  return (
    <Link href={`/colleges/${college.slug}`} className="group block h-full">
      <Card interactive className="h-full">
        <Badge variant="brand" className="mb-4">
          {college.type}
        </Badge>
        <CardTitle>{college.name}</CardTitle>
        <p className="mt-2 flex items-center gap-2 text-muted">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {college.location}, Ondo State
        </p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-800">
          View college
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </Card>
    </Link>
  );
}
