import type {
  HTMLAttributes,
  ReactNode,
} from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

export function Card({
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-3xl border transition-colors duration-300 ${className}`}
      style={{
        backgroundColor:
          "var(--background-card)",
        borderColor: "var(--border)",
        color: "var(--foreground)",
        boxShadow: "var(--shadow)",
      }}
      {...props}
    >
      {children}
    </div>
  );
}