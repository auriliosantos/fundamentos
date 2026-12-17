"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { UI_STRINGS, type Locale } from "@/lib/i18n";

interface AppCtx {
  locale: Locale;
  t: (key: string) => string;
}

const Ctx = createContext<AppCtx>({
  locale: "pt-BR",
  t: (k) => k,
});

export function useApp() {
  return useContext(Ctx);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("pt-BR");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const t = (key: string) => UI_STRINGS[locale][key] ?? key;

  return (
    <Ctx.Provider value={{ locale, t }}>
      <header
        style={{
          borderBottom: "1px solid var(--border)",
          background: "var(--surface)",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
          }}
        >
          <div>
            <Link href="/" style={{ fontWeight: 800, fontSize: "1.2rem", textDecoration: "none" }}>
              {t("appName")}
            </Link>
            <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{t("tagline")}</div>
          </div>

          <nav
            aria-label="Primary"
            style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}
          >
            <Link href="/">{t("navMap")}</Link>
            <Link href="/diagnostic">{t("navDiagnostic")}</Link>
            <Link href="/review">{t("navReview")}</Link>
            <Link href="/glossary">{t("navGlossary")}</Link>
            <Link href="/settings">{t("navBackup")}</Link>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setLocale((l) => (l === "pt-BR" ? "en" : "pt-BR"))}
              aria-label="Switch language"
            >
              {t("toggleLang")}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setTheme((th) => (th === "dark" ? "light" : "dark"))}
              aria-label="Toggle color theme"
            >
              {t("toggleTheme")}: {theme}
            </button>
          </nav>
        </div>
      </header>
      <main className="container">{children}</main>
    </Ctx.Provider>
  );
}
