import { cn } from "cn";
import type { ComponentProps } from "react";

export function Container({
  className,
  ...props
}: Readonly<ComponentProps<"div">>) {
  return (
    <div
      className={cn("mx-auto w-full max-w-5xl px-4 sm:px-6", className)}
      {...props}
    />
  );
}
