import React from "react";
import "./globals.css";
import { AppShell } from "@/components/AppShell";

export const metadata = {
  title: "Fundamentos",
  description: "Self-hosted interactive platform from pre-calculus to medical-systems validation",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
