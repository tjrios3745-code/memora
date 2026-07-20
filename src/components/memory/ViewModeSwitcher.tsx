"use client";

import {
  Grid2X2,
  LayoutGrid,
  List,
  Rows3,
} from "lucide-react";

export type MemoryViewMode =
  | "grid"
  | "list"
  | "details"
  | "compact";

type ViewModeSwitcherProps = {
  value: MemoryViewMode;
  onChange: (mode: MemoryViewMode) => void;
};

const viewOptions: Array<{
  value: MemoryViewMode;
  label: string;
  icon: typeof LayoutGrid;
}> = [
  {
    value: "grid",
    label: "Grade",
    icon: LayoutGrid,
  },
  {
    value: "list",
    label: "Lista",
    icon: List,
  },
  {
    value: "details",
    label: "Detalhes",
    icon: Rows3,
  },
  {
    value: "compact",
    label: "Miniaturas",
    icon: Grid2X2,
  },
];

export default function ViewModeSwitcher({
  value,
  onChange,
}: ViewModeSwitcherProps) {
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-700 bg-slate-950/70 p-1">
      {viewOptions.map((option) => {
        const Icon = option.icon;
        const active = value === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            title={option.label}
            aria-label={`Exibir como ${option.label}`}
            aria-pressed={active}
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition ${
              active
                ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Icon size={16} />

            <span className="hidden xl:inline">
              {option.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}