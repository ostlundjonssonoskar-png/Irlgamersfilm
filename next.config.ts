import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/downloads/autounattend.xml",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="autounattend.xml"',
          },
          {
            key: "Content-Type",
            value: "application/xml; charset=utf-8",
          },
        ],
      },
    ];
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
