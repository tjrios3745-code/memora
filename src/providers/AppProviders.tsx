"use client";

import { SearchProvider } from "@/contexts/SearchContext";
import { NewMemoryProvider } from "@/contexts/NewMemoryContext";
import { ThemeProvider } from "@/contexts/ThemeContext";

export default function AppProviders({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ThemeProvider>
      <SearchProvider>
        <NewMemoryProvider>
          {children}
        </NewMemoryProvider>
      </SearchProvider>
    </ThemeProvider>
  );
}