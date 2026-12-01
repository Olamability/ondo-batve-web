import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { buttonVariants } from "@/components/ui/button";
import { headerCta, mainNav } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-brand-600/15 bg-white">
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-card px-3 py-2 text-sm font-semibold text-ink hover:bg-brand-50 hover:text-brand-800"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={headerCta.href}
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden lg:inline-flex",
            )}
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {headerCta.label}
          </Link>
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
