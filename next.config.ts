import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true  → used by GitHub Actions when building for cPanel
 * (no env var)        → used by Vercel, enables Keystatic API routes
 */
const isStaticExport = process.env.STATIC_EXPORT === "true";
const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  // output: "export" only for the cPanel static build (GitHub Actions)
  ...(isStaticExport && { output: "export" }),

  // trailingSlash only for the cPanel static build.
  // On Vercel, trailingSlash: true causes a 308 redirect on every OAuth
  // callback URL, which breaks Keystatic Cloud's state validation.
  ...(isStaticExport && { trailingSlash: true }),

  poweredByHeader: false,

  // Gzip responses on the Node server (Vercel); static files rely on host/CDN.
  compress: true,

  // Smaller production bundles — no browser source maps unless debugging.
  productionBrowserSourceMaps: false,

  compiler: {
    // Strip console.* in production JS (keeps errors/warnings).
    removeConsole: isProd ? { exclude: ["error", "warn"] } : false,
  },

  experimental: {
    optimizePackageImports: [
      "react-icons/fa",
      "react-icons/fa6",
      "react-icons/fi",
      "react-icons/md",
      "lucide-react",
      "swiper",
      "swiper/react",
      "react-countup",
    ],
  },

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
