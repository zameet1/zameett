import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import SiteChrome from "@/components/SiteChrome";
import CookieConsent from "@/components/CookieConsent";
import JsonLd from "@/components/JsonLd";
import GoogleTagManager from "@/components/GoogleTagManager";
import OpenAIAdsPixel from "@/components/OpenAIAdsPixel";
import MetricoolAnalytics from "@/components/MetricoolAnalytics";
import WhopPixel from "@/components/WhopPixel";
import AttributionTracker from "@/components/AttributionTracker";
import PwaManager from "@/components/PwaManager";
import MobileContactBar from "@/components/MobileContactBar";
import { CHRISTMAS_DECOR_ENABLED } from "@/lib/siteFlags";
import { DEFAULT_SOCIAL_IMAGE, SITE_DESCRIPTION, SITE_NAME, SITE_URL, createSiteIdentitySchema } from "@/lib/seo";

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["300","400","600","700"], style: ["normal","italic"] });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], weight: ["300","400","500","600"] });
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim() || process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim() || process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
const siteTitle = "Zameett | Fashion Design & Product Development";
const siteVerification = {
  ...(googleVerification ? { google: googleVerification } : {}),
  ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: siteTitle, template: "%s | Zameett" },
  description: SITE_DESCRIPTION,
  referrer: "strict-origin-when-cross-origin",
  manifest: "/manifest.webmanifest",
  applicationName: SITE_NAME,
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: SITE_NAME },
  formatDetection: { email: false, address: false, telephone: false },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: "/favicon.ico?v=20260809b", sizes: "any" },
      { url: "/icon.png?v=20260809b", type: "image/png", sizes: "512x512" },
    ],
    shortcut: [{ url: "/favicon.ico?v=20260809b" }],
    apple: [{ url: "/apple-icon.png?v=20260809b", sizes: "180x180", type: "image/png" }],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", url: SITE_URL, title: siteTitle, description: SITE_DESCRIPTION, siteName: SITE_NAME, images: [DEFAULT_SOCIAL_IMAGE] },
  twitter: { card: "summary_large_image", title: siteTitle, description: SITE_DESCRIPTION, images: [{ url: DEFAULT_SOCIAL_IMAGE.url, alt: DEFAULT_SOCIAL_IMAGE.alt }] },
  ...(Object.keys(siteVerification).length ? { verification: siteVerification } : {}),
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#4A0E2B" };

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB" className={cormorant.variable + " " + jost.variable}>
      <body
        className={CHRISTMAS_DECOR_ENABLED ? "christmas-season" : undefined}
        data-zameett-build-id={process.env.NEXT_PUBLIC_ZAMEETT_BUILD_ID || "local-build"}
      >
        <JsonLd data={createSiteIdentitySchema()} />
        <GoogleTagManager />
        <MetricoolAnalytics />
        <OpenAIAdsPixel />
        <WhopPixel />
        <AttributionTracker />
        <PwaManager />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Nav />
        <div id="main-content" tabIndex={-1}>{children}</div>
        <div className="mobile-site-actions">
          <MobileContactBar />
          <CookieConsent />
        </div>
        <SiteChrome />
      </body>
    </html>
  );
}
