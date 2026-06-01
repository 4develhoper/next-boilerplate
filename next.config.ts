import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  cacheComponents: true,
  typedRoutes: true,
  redirects: async () => [
    {
      source: "/",
      destination: "/dashboard",
      permanent: true,
    },
  ],

  rewrites: async () => [
    {
      source: "/ingest/static/:path*",
      destination: "/api/ingest/static/:path*",
    },
    {
      source: "/ingest/:path*",
      destination: "/api/ingest/:path*",
    },
  ],

  experimental: {
    authInterrupts: true,
    turbopackFileSystemCacheForDev: true,
  },
};

export default nextConfig;
