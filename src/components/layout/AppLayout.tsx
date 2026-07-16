"use client";

import AuthGuard from "@/components/auth/AuthGuard";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function AppLayout({
  title,
  children,
}: Props) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-zinc-950 text-white">

        <Sidebar />

        <div className="flex-1">

          <Header />

          <main className="p-8">

            <div className="mb-8">

              <h1 className="text-4xl font-bold">
                {title}
              </h1>

            </div>

            {children}

          </main>

        </div>

      </div>
    </AuthGuard>
  );
}