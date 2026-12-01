import Link from "next/link";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";

type Action = { label: string; href: string };

type CtaBannerProps = {
  title: string;
  description: string;
  primary: Action;
  secondary?: Action;
};

export function CtaBanner({
  title,
  description,
  primary,
  secondary,
}: CtaBannerProps) {
  return (
    <section className="bg-brand-600 py-16 text-white">
      <Container className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl sm:text-4xl">{title}</h2>
          <p className="text-lg">{description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href={primary.href} className={buttonVariants({ size: "lg" })}>
            {primary.label}
          </Link>
          {secondary && (
            <Link
              href={secondary.href}
              className={buttonVariants({ size: "lg", variant: "inverse" })}
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </Container>
    </section>
  );
}
