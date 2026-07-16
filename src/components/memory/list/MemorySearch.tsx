"use client";

import { Search, X } from "lucide-react";

type MemorySearchProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function MemorySearch({
  value,
  onChange,
  placeholder = "Pesquisar memórias...",
}: MemorySearchProps) {
  return (
    <div className="relative w-full">
      <Search
        size={18}
        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
      />

      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-zinc-800 bg-zinc-900 py-3 pl-11 pr-11 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-500"
      />

      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpar pesquisa"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}