import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");

const mode = process.argv[2] === "start" ? "start" : "dev";
const host = process.env.FUNDAMENTOS_HOST || "127.0.0.1";
const port = process.env.PORT || "3000";

const child = spawn(
  process.execPath,
  [nextBin, mode, "-H", host, "-p", port],
  { stdio: "inherit" }
);

child.on("exit", (code) => process.exit(code ?? 0));
