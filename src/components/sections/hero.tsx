import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Hammer, ShieldCheck } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";

const highlights = [
  { icon: Building2, label: "Government technical colleges" },
  { icon: Hammer, label: "Skill acquisition centres" },
  { icon: ShieldCheck, label: "Trade test certification" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-800 text-white">
      {/* Decorative gear motif */}
      <Image
        src="/brand/logo-mark-white.png"
        alt=""
        aria-hidden="true"
        width={344}
        height={416}
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-auto opacity-[0.06] lg:h-[40rem]"
      />

      <Container className="relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <div className="space-y-6">
          <Badge variant="accent">Ondo State Government</Badge>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl">
            Skills that build <span className="text-accent-500">Ondo.</span>
          </h1>

          <p className="max-w-xl text-lg text-white/90">
            Technical colleges, skill acquisition centres and trade test
            certification, all from the Ondo State Board for Adult, Technical
            and Vocational Education.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link href="/trade-test" className={buttonVariants({ size: "lg" })}>
              Register for Trade Test
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              href="/programmes"
              className={buttonVariants({ size: "lg", variant: "inverse" })}
            >
              Explore Trades
            </Link>
          </div>
        </div>

        {/* Replace this list with a real photograph when we have one */}
        <ul className="grid gap-4">
          {highlights.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-4 rounded-card bg-white/10 p-5 ring-1 ring-white/20"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent-500 text-ink">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="text-lg font-semibold">{label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
