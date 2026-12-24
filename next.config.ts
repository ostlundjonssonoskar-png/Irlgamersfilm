import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/api/downloads/autounattend": ["./private/autounattend.xml"],
    "/nedladdningar": ["./private/autounattend.xml"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/film",
        destination: "/",
        permanent: true,
      },
      {
        source: "/film/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
