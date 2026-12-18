"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Layers, Moon, Sun } from "lucide-react";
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
  const pathname = usePathname();
  const [locale, setLocale] = useState<Locale>("pt-BR");
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") setTheme(saved);
    if (localStorage.getItem("locale") === "en") setLocale("en");
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale;
  }, [theme, locale]);

  const t = (key: string) => UI_STRINGS[locale][key] ?? key;

  return (
    <Ctx.Provider value={{ locale, t }}>
      <header className="site-head">
        <div className="container head-row">
          <Link href="/" className="brand">
            <Layers aria-hidden />
            {t("appName")}
          </Link>
          <nav aria-label="Principal">
            {[
              ["/", "navMap"],
              ["/diagnostic", "navDiagnostic"],
              ["/review", "navReview"],
              ["/glossary", "navGlossary"],
              ["/settings", "navBackup"],
            ].map(([href, label]) => (
              <Link key={href} href={href!} aria-current={pathname === href ? "page" : undefined}>
                {t(label!)}
              </Link>
            ))}
          </nav>
          <div className="actions">
            <button
              className="btn-secondary"
              onClick={() => {
                const next = locale === "en" ? "pt-BR" : "en";
                localStorage.setItem("locale", next);
                setLocale(next);
              }}
            >
              {t("toggleLang")}
            </button>
            <button
              className="btn-secondary"
              aria-label={t("toggleTheme")}
              onClick={() => {
                const next = theme === "dark" ? "light" : "dark";
                localStorage.setItem("theme", next);
                setTheme(next);
              }}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>
      <main className="container">{children}</main>
    </Ctx.Provider>
  );
}
