import createMDX from "@next/mdx";
import { SHOP_ENABLED } from "./src/lib/siteFlags.js";

const securityHeaders = [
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
const privateRoutes = ["/api/:path*","/auth/:path*","/account","/account/:path*","/admin","/admin/:path*","/sign-in","/reset-password","/shop/success","/shop/:slug/checkout"];

const nextConfig = {
  pageExtensions: ["js","jsx","mdx"],
  output: "standalone",
  poweredByHeader: false,
  images: { unoptimized: true, qualities: [75,90], formats: ["image/avif","image/webp"] },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/indexnow-key.txt", headers: [noIndexHeader] },
      { source: "/resources/fashion-development-brief-checklist.pdf", headers: checklistPdfHeaders },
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
