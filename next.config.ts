import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The CSV fallback is read from disk when a page refreshes in the background.
  outputFileTracingIncludes: {
    "/**": ["./data/**/*.csv"],
  },
};

export default nextConfig;
