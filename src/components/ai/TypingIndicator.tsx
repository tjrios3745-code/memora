"use client";

import { Brain } from "lucide-react";

export default function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md">
        <Brain size={18} />
      </div>

      <div
        className="rounded-2xl rounded-bl-md border px-5 py-4"
        style={{
          backgroundColor:
            "var(--background-card)",
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-center gap-1.5">
          <TypingDot delay="0ms" />
          <TypingDot delay="160ms" />
          <TypingDot delay="320ms" />
        </div>

        <p
          className="mt-2 text-xs"
          style={{
            color:
              "var(--foreground-muted)",
          }}
        >
          Consultando suas memórias...
        </p>
      </div>
    </div>
  );
}

function TypingDot({
  delay,
}: {
  delay: string;
}) {
  return (
    <span
      className="h-2 w-2 animate-bounce rounded-full bg-violet-500"
      style={{
        animationDelay: delay,
      }}
    />
  );
}