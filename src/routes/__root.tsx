
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";

import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";

const APP_NAME = "Carpathian Hard Enduro 2027";
const SITE_URL =
  "https://carpathian-hard-enduro-2027-bertea.vercel.app";
const OG_IMAGE = `${SITE_URL}/og.jpg`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Carpathian Hard Enduro 2027 — 21–22 august 2027, Bertea, Prahova. Șapte categorii. Un singur munte.",
      },
      {
        name: "theme-color",
        content: "#0c0b0a",
      },

      // Open Graph
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:title",
        content: APP_NAME,
      },
      {
        property: "og:description",
        content:
          "21–22 august 2027 | Bertea, Prahova. Șapte categorii. Un singur munte.",
      },
      {
        property: "og:image",
        content: OG_IMAGE,
      },
      {
        property: "og:image:secure_url",
        content: OG_IMAGE,
      },
      {
        property: "og:image:width",
        content: "1200",
      },
      {
        property: "og:image:height",
        content: "630",
      },
      {
        property: "og:url",
        content: SITE_URL,
      },

      // Twitter / X
      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: APP_NAME,
      },
      {
        name: "twitter:description",
        content:
          "21–22 august 2027 | Bertea, Prahova. Șapte categorii. Un singur munte.",
      },
      {
        name: "twitter:image",
        content: OG_IMAGE,
      },
    ],

    links: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@500;600;700&display=swap",
      },
      {
        rel: "manifest",
        href: "/__grok/manifest.webmanifest",
      },
      {
        rel: "apple-touch-icon",
        href: "/__grok/icon-180.png",
      },
    ],
  }),

  component: () => (
    <html lang="ro" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
