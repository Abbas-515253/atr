import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cache Components is off for now: most ATR pages depend on the logged-in
  // user's cookies, so the benefit is small and it adds extra setup work.
  // Next.js plans to make it standard in a future major release.
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;