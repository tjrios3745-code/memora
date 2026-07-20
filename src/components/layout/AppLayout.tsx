"use client";

import { useState } from "react";

import AuthGuard from "@/components/auth/AuthGuard";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";

type AppLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function AppLayout({
  title,
  children,
}: AppLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  return (
    <AuthGuard>
      <div
        className="flex min-h-screen overflow-x-hidden transition-colors duration-300"
        style={{
          backgroundColor: "var(--background)",
          color: "var(--foreground)",
        }}
      >
        <Sidebar
          open={mobileMenuOpen}
          onClose={() =>
            setMobileMenuOpen(false)
          }
        />

        <div className="min-w-0 flex-1">
          <Header
            onOpenMenu={() =>
              setMobileMenuOpen(true)
            }
          />

          <main className="px-4 py-5 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            <div className="mx-auto w-full max-w-[1600px]">
              <header className="mb-6 sm:mb-8">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.14em] sm:text-sm"
                  style={{
                    color:
                      "var(--foreground-muted)",
                  }}
                >
                  Memora
                </p>

                <h1
                  className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
                  style={{
                    color: "var(--foreground)",
                  }}
                >
                  {title}
                </h1>
              </header>

              <div className="min-w-0">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>
    </AuthGuard>
  );
}