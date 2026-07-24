import "./globals.css";
import AppProviders from "@/providers/AppProviders";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProviders>
          {children}
        </AppProviders>
      </body>
    </html>
  );
}