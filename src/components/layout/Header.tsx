"use client";

import { Search } from "lucide-react";

export default function Header() {

    return (

        <header className="h-20 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-8">

            <div className="relative w-96">

                <Search
                    size={18}
                    className="absolute left-3 top-3 text-zinc-500"
                />

                <input

                    placeholder="Pesquisar memórias..."

                    className="w-full rounded-xl bg-zinc-900 pl-10 pr-4 py-3 outline-none"

                />

            </div>

            <div className="flex items-center gap-4">

                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">

                    T

                </div>

            </div>

        </header>

    );

}