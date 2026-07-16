import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Memora",
  description: "Sua segunda memória com Inteligência Artificial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-zinc-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}