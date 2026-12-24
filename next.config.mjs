import createMDX from "@next/mdx";
import { execFileSync } from "node:child_process";
import { SHOP_ENABLED } from "./src/lib/siteFlags.js";

function resolveBuildId() {
  const configured = process.env.GIT_HASH || process.env.HOSTINGER_GIT_COMMIT || process.env.GITHUB_SHA;
  if (configured) return configured.slice(0, 12);
  try {
    return execFileSync("git", ["rev-parse", "--short=12", "HEAD"], { encoding: "utf8" }).trim();
  } catch {
    return "local-build";
  }
}

const zameettBuildId = resolveBuildId();

const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self' https://whop.com",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://bzrcdn.openai.com https://t.whop.tw",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://tracker.metricool.com https://www.google-analytics.com https://stats.g.doubleclick.net https://pagead2.googlesyndication.com https://bzrcdn.openai.com https://*.openai.com https://t.whop.tw https://*.whop.com https://*.whop.tw",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://analytics.google.com https://stats.g.doubleclick.net https://www.googletagmanager.com https://pagead2.googlesyndication.com https://bzrcdn.openai.com https://*.openai.com https://t.whop.tw https://*.whop.com https://*.whop.tw https://bcczrpjprndamwzqfowd.supabase.co wss://bcczrpjprndamwzqfowd.supabase.co",
  "frame-src 'self' https://www.googletagmanager.com",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "media-src 'self'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicyReportOnly },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(self)" },
  { key: "Link", value: '</llms.txt>; rel="describedby"; type="text/plain"' },
];
const noIndexHeader = { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet" };
const checklistPdfHeaders = [
  { key: "Content-Disposition", value: 'attachment; filename="Zameett-Fashion-Product-Development-Brief-Checklist.pdf"' },
  { key: "Cache-Control", value: "no-store" },
  { key: "Link", value: '<https://zameett.com/resources/fashion-development-brief-checklist>; rel="canonical"' },
];
const abayaTemplateDownloadHeaders = [
  {
    key: "Link",
    value: '<https://zameett.com/resources/abaya-measurement-spec-template>; rel="canonical", </llms.txt>; rel="describedby"; type="text/plain"',
  },
];
const serviceWorkerHeaders = [
  { key: "Content-Type", value: "application/javascript; charset=utf-8" },
  { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
  { key: "Service-Worker-Allowed", value: "/" },
];
const responsiveImageHeaders = [
  { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
];
const privateRoutes = ["/api/:path*","/auth/:path*","/account","/account/:path*","/admin","/admin/:path*","/sign-in","/reset-password","/shop/success","/shop/:slug/checkout"];

const nextConfig = {
  pageExtensions: ["js","jsx","mdx"],
  output: "standalone",
  env: { NEXT_PUBLIC_ZAMEETT_BUILD_ID: zameettBuildId },
  generateBuildId: async () => zameettBuildId,
  poweredByHeader: false,
  images: { unoptimized: true, qualities: [75,90], formats: ["image/avif","image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/indexnow-key.txt", headers: [noIndexHeader] },
      { source: "/sw.js", headers: serviceWorkerHeaders },
      { source: "/_responsive-images/:path*", headers: responsiveImageHeaders },
      { source: "/resources/fashion-development-brief-checklist.pdf", headers: checklistPdfHeaders },
      { source: "/resources/abaya-measurement-spec-template.pdf", headers: abayaTemplateDownloadHeaders },
      { source: "/resources/abaya-measurement-spec-template.xlsx", headers: abayaTemplateDownloadHeaders },
      ...privateRoutes.map((source) => ({ source, headers: [noIndexHeader] })),
    ];
  },
  async redirects() {
    return [
      ...(SHOP_ENABLED ? [] : [
        { source: "/shop", destination: "/pricing", permanent: false },
        { source: "/shop/:path*", destination: "/pricing", permanent: false },
      ]),
      { source: "/:path*", has: [{ type: "host", value: "www.zameett.com" }], destination: "https://zameett.com/:path*", permanent: true },
      { source: "/home", destination: "/", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/solutions/modest-fashion-manufacturer", destination: "/services/clothing-manufacturing", permanent: true },
      { source: "/solutions/fashion-tech-pack-design-service", destination: "/services/fashion-tech-packs", permanent: true },
      { source: "/solutions/custom-textile-pattern-designer", destination: "/services/custom-textile-patterns", permanent: true },
      { source: "/solutions/garment-sampling-fitting-service", destination: "/solutions/fashion-sampling-services", permanent: true },
      { source: "/blog/garment-sampling-process-modest-fashion", destination: "/blog/types-of-garment-samples", permanent: true },
    ];
  },
};
export default createMDX({})(nextConfig);
