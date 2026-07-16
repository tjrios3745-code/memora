import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "secondary" | "success" | "warning" | "danger";
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "border-blue-500/20 bg-blue-500/10 text-blue-300",

    secondary:
      "border-zinc-700 bg-zinc-800 text-zinc-300",

    success:
      "border-green-500/20 bg-green-500/10 text-green-300",

    warning:
      "border-yellow-500/20 bg-yellow-500/10 text-yellow-300",

    danger:
      "border-red-500/20 bg-red-500/10 text-red-300",
  };

  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}