import type { NextConfig } from "next";
import { resolve } from "node:path";

const ceEsmPath = resolve(
  process.cwd(),
  "../../packages/math-engine/node_modules/@cortex-js/compute-engine/dist/compute-engine.min.esm.js"
);

const nextConfig: NextConfig = {
  transpilePackages: [
    "@fundamentos/core",
    "@fundamentos/math-engine",
    "@fundamentos/content-schema",
  ],
  webpack: (config) => {
    config.resolve.extensionAlias = {
      ".js": [".ts", ".tsx", ".js"],
      ".mjs": [".mts", ".mjs"],
    };
    config.resolve.alias = {
      ...config.resolve.alias,
      "@cortex-js/compute-engine": ceEsmPath,
    };
    return config;
  },
};

export default nextConfig;
