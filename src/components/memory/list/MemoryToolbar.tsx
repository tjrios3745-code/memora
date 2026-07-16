"use client";

import { Search } from "lucide-react";

import Button from "@/components/ui/button/Button";

type MemoryToolbarProps = {
  search: string;
  setSearch: (value: string) => void;
  onNewMemory: () => void;
};

export default function MemoryToolbar({
  search,
  setSearch,
  onNewMemory,
}: MemoryToolbarProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search
          size={19}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Pesquisar memórias..."
          className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3 pl-12 pr-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
        />
      </div>

      <Button
        type="button"
        onClick={onNewMemory}
        className="shrink-0"
      >
        + Nova memória
      </Button>
    </div>
  );
}