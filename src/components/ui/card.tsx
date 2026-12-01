import { cn } from "@/lib/utils/cn";

type CardProps = React.ComponentProps<"div"> & { interactive?: boolean };

export function Card({ className, interactive = false, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border border-brand-600/15 bg-white p-6 shadow-sm",
        interactive && "transition-shadow hover:shadow-md",
        className,
      )}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 className={cn("text-xl text-brand-800", className)} {...props} />;
}

export function CardDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return <p className={cn("mt-2 text-muted", className)} {...props} />;
}
