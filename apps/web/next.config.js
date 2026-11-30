/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ["@repo/ui", "@repo/types", "@repo/data", "@repo/search"],
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  redirects: async () => [
    { source: "/privacy", destination: "/privacy-policy", permanent: true },
  ],
  headers: async () => [
    {
      // Clickjacking and MIME-sniffing protection. COOP keeps other windows from scripting this one,
      // while "allow-popups" lets ad clicks and share links open normally. No script CSP: enforcing
      // one needs per-request nonces, which would turn every static page into a dynamic one.
      source: "/:path*",
      headers: [
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
    {
      // Vercel deployment and branch URLs (…-emogicopypastelol-1420.vercel.app) serve the same pages
      // as the production host. Keep them out of search results so they never compete with it.
      source: "/:path*",
      has: [{ type: "host", value: "(?<deployment>.+)-emogicopypastelol-1420\\.vercel\\.app" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    },
    {
      source: "/:all*(svg|jpg|png|webp|woff|woff2|ico)",
      headers: [
        {
          key: "Cache-Control",
          value: "public, max-age=31536000, immutable",
        },
      ],
    },
    {
      source: "/data/:path*",
      headers: [
        {
          key: "Cache-Control",
          // These JSON files use stable URLs and are replaced during deploys.
          // Revalidate cached copies so clients don't retain an old index for days.
          value: "public, max-age=0, must-revalidate",
        },
      ],
    },
  ],
};

export default nextConfig;
