import { cn } from "@/lib/utils/cn";

type ContainerProps = React.ComponentProps<"div"> & {
  as?: React.ElementType;
};

export function Container({
  as: Component = "div",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}
      {...props}
    />
  );
}
