import "./globals.css";

import type { Metadata } from "next";

import { ThemeProvider } from "@/contexts/ThemeContext";
import { NewMemoryProvider } from "@/contexts/NewMemoryContext";

export const metadata: Metadata = {
  title: "Memora",
  description:
    "Sua segunda memória com Inteligência Artificial",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="antialiased transition-colors duration-300">
        <ThemeProvider>
          <NewMemoryProvider>
            {children}
          </NewMemoryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}