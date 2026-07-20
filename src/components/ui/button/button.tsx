"use client";

import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger"
  | "ghost";

type ButtonProps =
  ButtonHTMLAttributes<HTMLButtonElement> & {
    children?: ReactNode;
    variant?: ButtonVariant;
  };

export default function Button({
  children,
  variant = "primary",
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const variantClass =
    getVariantClass(variant);

  return (
    <button
      {...props}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}

function getVariantClass(
  variant: ButtonVariant
): string {
  if (variant === "secondary") {
    return [
      "border",
      "hover:brightness-95",
    ].join(" ");
  }

  if (variant === "outline") {
    return [
      "border",
      "bg-transparent",
      "hover:bg-black/5",
      "dark:hover:bg-white/5",
    ].join(" ");
  }

  if (variant === "danger") {
    return [
      "border border-red-500/30",
      "bg-red-500/10",
      "text-red-600",
      "hover:bg-red-500/20",
      "dark:text-red-300",
    ].join(" ");
  }

  if (variant === "ghost") {
    return [
      "bg-transparent",
      "hover:bg-black/5",
      "dark:hover:bg-white/5",
    ].join(" ");
  }

  return [
    "bg-[var(--primary)]",
    "text-white",
    "hover:bg-[var(--primary-hover)]",
  ].join(" ");
}