"use client";

import {
  Archive,
  Clock3,
  ListFilter,
  Star,
} from "lucide-react";

export type MemoryFilter =
  | "all"
  | "favorites"
  | "recent"
  | "archived";

type MemoryFiltersProps = {
  value: MemoryFilter;
  onChange: (value: MemoryFilter) => void;
};

const filters: Array<{
  value: MemoryFilter;
  label: string;
  icon: typeof ListFilter;
}> = [
  {
    value: "all",
    label: "Todas",
    icon: ListFilter,
  },
  {
    value: "favorites",
    label: "Favoritas",
    icon: Star,
  },
  {
    value: "recent",
    label: "Recentes",
    icon: Clock3,
  },
  {
    value: "archived",
    label: "Arquivadas",
    icon: Archive,
  },
];

export default function MemoryFilters({
  value,
  onChange,
}: MemoryFiltersProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => {
        const Icon = filter.icon;
        const active = value === filter.value;

        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
              active
                ? "border-blue-500 bg-blue-600 text-white"
                : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-white"
            }`}
          >
            <Icon size={17} />
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}