import type { NextConfig } from "next";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ceEsmPath = require
  .resolve("@cortex-js/compute-engine")
  .replace("compute-engine.min.umd.js", "compute-engine.min.esm.js");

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
