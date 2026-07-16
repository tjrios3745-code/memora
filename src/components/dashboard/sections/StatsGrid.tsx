"use client";

import {
  Brain,
  Star,
  Clock3,
  Archive,
} from "lucide-react";

import StatsCard from "../cards/StatsCard";

type Props = {
  total: number;
  favorites: number;
  recent: number;
  archived: number;
};

export default function StatsGrid({
  total,
  favorites,
  recent,
  archived,
}: Props) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      <StatsCard
        title="Total"
        value={total}
        icon={<Brain size={36} />}
      />

      <StatsCard
        title="Favoritas"
        value={favorites}
        icon={<Star size={36} />}
      />

      <StatsCard
        title="Recentes"
        value={recent}
        icon={<Clock3 size={36} />}
      />

      <StatsCard
        title="Arquivadas"
        value={archived}
        icon={<Archive size={36} />}
      />

    </div>
  );
}