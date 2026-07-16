"use client";

import { useMemo, useState } from "react";

export function useSearch(memories: any[]) {

    const [search, setSearch] = useState("");

    const filteredMemories = useMemo(() => {

        if (!search.trim()) {
            return memories;
        }

        const term = search.toLowerCase();

        return memories.filter((memory) => {

            return (

                memory.title?.toLowerCase().includes(term) ||

                memory.summary?.toLowerCase().includes(term) ||

                memory.content?.toLowerCase().includes(term)

            );

        });

    }, [memories, search]);

    return {

        search,

        setSearch,

        filteredMemories,

    };

}