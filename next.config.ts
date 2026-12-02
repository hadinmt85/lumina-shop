import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  outputFileTracingRoot: path.resolve("."),
  experimental: { optimizePackageImports: [] },
};

export default nextConfig;
