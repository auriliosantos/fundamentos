import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("@fundamentos/web", () => {
  it("defaults server binding to 127.0.0.1 in scripts/serve.mjs", () => {
    const serveScript = readFileSync(resolve(process.cwd(), "scripts/serve.mjs"), "utf8");
    expect(serveScript).toContain('process.env.FUNDAMENTOS_HOST || "127.0.0.1"');
  });
});
