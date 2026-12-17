"use client";

import React, { useState } from "react";
import { useApp } from "@/components/AppShell";

export default function SettingsPage() {
  const { t } = useApp();
  const [status, setStatus] = useState<string | null>(null);

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await fetch("/api/progress/import", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: text,
    });
    const data = await res.json();
    setStatus(res.ok ? `Importado: ${JSON.stringify(data.counts)}` : `Erro: ${JSON.stringify(data)}`);
  }

  return (
    <div className="card" style={{ display: "grid", gap: "1rem" }}>
      <h1>{t("navBackup")}</h1>
      <div>
        <a href="/api/progress/export" className="btn" style={{ textDecoration: "none" }}>
          {t("exportJson")}
        </a>
      </div>
      <div>
        <label>
          <span>{t("importJson")}: </span>
          <input type="file" accept="application/json" onChange={handleImport} />
        </label>
      </div>
      {status && <p>{status}</p>}
    </div>
  );
}
