"use client";

import { useState } from "react";

import AuthGuard from "@/components/auth/AuthGuard";
import Header from "@/components/layout/Header";
import Sidebar from "@/components/layout/Sidebar";
import NewMemoryModal from "@/components/memory/editor/NewMemoryModal";

import type { MemoryFormData } from "@/components/memory/editor/MemoryEditor";

import { useAuth } from "@/hooks/useAuth";
import { useNewMemory } from "@/contexts/NewMemoryContext";

import { createMemory } from "@/services/memoryService";
import { uploadAndRegisterMemoryFile } from "@/services/fileService";

type AppLayoutProps = {
  title: string;
  children: React.ReactNode;
};

export default function AppLayout({
  title,
  children,
}: AppLayoutProps) {
  const { user } = useAuth();

  const {
    newMemoryOpen,
    closeNewMemory,
  } = useNewMemory();

  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  async function handleCreateMemory(
    data: MemoryFormData
  ): Promise<void> {
    if (!user) {
      throw new Error(
        "Sua sessão não foi encontrada. Entre novamente."
      );
    }

    const createdMemory =
      await createMemory({
        user_id: user.id,
        title: data.title,
        summary: data.summary,
        content: data.content,
        category: data.category,
        tags: data.tags,
        favorite: false,
        archived: false,
        last_opened: null,
      });

    const failedUploads: string[] = [];

    for (const file of data.files ?? []) {
      try {
        await uploadAndRegisterMemoryFile({
          file,
          userId: user.id,
          memoryId: createdMemory.id,
        });
      } catch (error) {
        console.error(
          `Erro ao enviar o arquivo ${file.name}:`,
          error
        );

        failedUploads.push(file.name);
      }
    }

    closeNewMemory();

    if (failedUploads.length > 0) {
      window.alert(
        `A memória foi criada, mas estes arquivos não puderam ser enviados:\n\n${failedUploads.join(
          "\n"
        )}`
      );
    }

    /*
     * Recarrega os dados das telas que usam hooks
     * locais para listar as memórias.
     */
    window.location.reload();
  }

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

        <NewMemoryModal
          open={newMemoryOpen}
          onClose={closeNewMemory}
          onSave={handleCreateMemory}
        />
      </div>
    </AuthGuard>
  );
}