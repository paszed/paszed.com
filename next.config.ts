import type { NextConfig } from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  experimental: {
    globalNotFound: true,
    inlineCss: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/recovery-worker.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
          { key: "Service-Worker-Allowed", value: "/" },
        ],
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/about", destination: "/en/about" },
      { source: "/contact", destination: "/en/contact" },
      { source: "/legal", destination: "/en/legal" },
      { source: "/privacy", destination: "/en/privacy" },
      { source: "/cookies", destination: "/en/cookies" },
      { source: "/imprint", destination: "/en/imprint" },
      { source: "/specs", destination: "/en/specs" },
      { source: "/work", destination: "/en/work" },
      { source: "/work/project", destination: "/en/work/project" },
      { source: "/projects", destination: "/en/projects" },
      { source: "/projects/:slug", destination: "/en/projects/:slug" },
    ];
  },
};

export default withBundleAnalyzer(nextConfig);
