import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/patterns/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { CollegeCard } from "@/features/colleges/components/college-card";
import type { College } from "@/features/colleges/data";

export function CollegesPreview({ colleges }: { colleges: College[] }) {
  return (
    <section className="bg-brand-50 py-16 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-3 lg:items-center">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Institutions"
            title="Find a college near you"
            description="Government technical colleges and skill acquisition centres across Ondo State."
          />
          <Link
            href="/colleges"
            className={buttonVariants({ variant: "outline" })}
          >
            Browse all institutions
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-2">
          {colleges.map((college) => (
            <CollegeCard key={college.slug} college={college} />
          ))}
        </div>
      </Container>
    </section>
  );
}
