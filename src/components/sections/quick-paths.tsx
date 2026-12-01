import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  GraduationCap,
  Handshake,
  Users,
} from "lucide-react";
import { Container } from "@/components/layout/container";
import { SectionHeading } from "@/components/patterns/section-heading";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";

const paths = [
  {
    title: "I'm a school leaver",
    description: "Find a trade and a technical college that fits your goals.",
    href: "/programmes",
    icon: GraduationCap,
  },
  {
    title: "I'm a parent or guardian",
    description: "See the colleges and centres where your child can train.",
    href: "/colleges",
    icon: Users,
  },
  {
    title: "I'm an artisan",
    description: "Get your skills tested and certified through the trade test.",
    href: "/trade-test",
    icon: BadgeCheck,
  },
  {
    title: "I'm a partner",
    description: "Work with the Board to train and employ skilled people.",
    href: "/contact",
    icon: Handshake,
  },
];

export function QuickPaths() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container className="space-y-10">
        <SectionHeading
          eyebrow="Start here"
          title="What are you looking for?"
          description="Choose the option that fits you and we will point you in the right direction."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {paths.map(({ title, description, href, icon: Icon }) => (
            <Link key={title} href={href} className="group block">
              <Card interactive className="h-full">
                <Icon
                  className="mb-4 h-8 w-8 text-brand-600"
                  aria-hidden="true"
                />
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-800">
                  Learn more
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
