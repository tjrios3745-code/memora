"use client";

import {
  createContext,
  useContext,
  useState,
} from "react";

type NewMemoryContextType = {
  openNewMemory: () => void;
  closeNewMemory: () => void;
  newMemoryOpen: boolean;
};

const NewMemoryContext =
  createContext<NewMemoryContextType | null>(null);

export function NewMemoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [newMemoryOpen, setNewMemoryOpen] =
    useState(false);

  function openNewMemory(): void {
    setNewMemoryOpen(true);
  }

  function closeNewMemory(): void {
    setNewMemoryOpen(false);
  }

  return (
    <NewMemoryContext.Provider
      value={{
        newMemoryOpen,
        openNewMemory,
        closeNewMemory,
      }}
    >
      {children}
    </NewMemoryContext.Provider>
  );
}

export function useNewMemory() {
  const context =
    useContext(NewMemoryContext);

  if (!context) {
    throw new Error(
      "useNewMemory deve ser usado dentro do NewMemoryProvider."
    );
  }

  return context;
}