"use client";

type Props = {
  search: string;
  onSearchChange: (value: string) => void;

  category: string;
  onCategoryChange: (value: string) => void;

  categories?: string[]; // 👈 pode vir undefined
};

export default function MemoryToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  categories,
}: Props) {
  // 🧠 PROTEÇÃO CONTRA UNDEFINED
  const safeCategories = categories ?? [];

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

      {/* 🔍 BUSCA */}
      <input
        type="text"
        placeholder="Buscar memórias..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="w-full md:w-1/2 rounded-xl border px-4 py-2"
      />

      {/* 📂 FILTRO */}
      <select
        value={category}
        onChange={(e) => onCategoryChange(e.target.value)}
        className="w-full md:w-1/4 rounded-xl border px-4 py-2"
      >
        <option value="">Todas categorias</option>

        {safeCategories.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}