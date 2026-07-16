"use client";

import MemoryCard from "@/components/memory/card/MemoryCard";

type Props = {
  memories: any[];
};

export default function RecentMemories({
  memories,
}: Props) {

  return (

    <section className="mt-10">

      <h2 className="mb-5 text-2xl font-bold">
        Últimas memórias
      </h2>

      <div className="grid gap-4">

        {memories.map((memory) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
          />
        ))}

      </div>

    </section>

  );

}