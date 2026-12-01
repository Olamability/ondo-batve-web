import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { siteConfig } from "@/config/site";

type LogoProps = {
  variant?: "color" | "white";
  className?: string;
};

export function Logo({ variant = "color", className }: LogoProps) {
  const isWhite = variant === "white";

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} - home`}
      className={cn("flex items-center gap-3", className)}
    >
      <Image
        src={isWhite ? "/brand/logo-mark-white.png" : "/brand/logo-mark.png"}
        alt=""
        width={344}
        height={416}
        className="h-11 w-auto sm:h-12"
      />
      <span className="flex flex-col leading-tight">
        <span
          className={cn(
            "text-xs font-medium sm:text-sm",
            isWhite ? "text-white/80" : "text-brand-600",
          )}
        >
          Ondo State
        </span>
        <span
          className={cn(
            "font-heading text-sm font-bold sm:text-base xl:max-w-[18rem]",
            isWhite ? "text-white" : "text-brand-800",
          )}
        >
          <span className="xl:hidden">BATVE</span>
          <span className="hidden xl:inline">
            Board for Adult, Technical and Vocational Education
          </span>
        </span>
      </span>
    </Link>
  );
}
