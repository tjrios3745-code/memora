"use client";

import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "danger";
};

export default function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/20",

    secondary:
      "bg-zinc-800 hover:bg-zinc-700 text-white",

    outline:
      "border border-zinc-700 hover:border-zinc-600 hover:bg-zinc-900 text-zinc-200",

    danger:
      "bg-red-600 hover:bg-red-500 text-white",
  };

  return (
    <button
      {...props}
      className={clsx(
        "rounded-xl px-5 py-3 font-medium transition-all duration-200 active:scale-95",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
}