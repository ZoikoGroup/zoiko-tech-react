import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // The deploy wipes .next/cache to keep the VM disk from filling up, so
    // a persisted Turbopack build cache is never reused. Skip writing it.
    turbopackFileSystemCacheForBuild: false,
  },
};

export default nextConfig;
// next.config.js (CommonJS)
const nextConfig = { output: 'export', images: { unoptimized: true } };
module.exports = nextConfig;

// next.config.mjs
const nextConfig = { output: 'export', images: { unoptimized: true } };
export default nextConfig;