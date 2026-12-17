import { spawn } from "node:child_process";

const mode = process.argv[2] === "start" ? "start" : "dev";
const host = process.env.FUNDAMENTOS_HOST || "127.0.0.1";
const port = process.env.PORT || "3000";

const child = spawn(
  process.platform === "win32" ? "pnpm.cmd" : "pnpm",
  ["exec", "next", mode, "-H", host, "-p", port],
  { stdio: "inherit" }
);

child.on("exit", (code) => process.exit(code ?? 0));
