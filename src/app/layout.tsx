import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Poppins, Teko } from "next/font/google";
import { weddingConfig } from "@/config/wedding";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const bodyFont = Poppins({
  variable: "--font-body",
  subsets: ["latin", "devanagari"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const tekoMarathiFont = Teko({
  variable: "--font-teko",
  subsets: ["devanagari", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(weddingConfig.seo.siteUrl),
  title: weddingConfig.seo.title,
  description: weddingConfig.seo.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    url: "/",
    siteName: weddingConfig.couple.displayNames,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090206" },
    { media: "(prefers-color-scheme: light)", color: "#fcf6f0" },
  ],
};

const THEME_INIT_SCRIPT = `(() => {
  try {
    const stored = localStorage.getItem("shanket-wedding-theme");
    const theme =
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: light)").matches
          ? "light"
          : "dark";
    document.documentElement.dataset.theme = theme;
  } catch {}
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${headingFont.variable} ${bodyFont.variable} ${tekoMarathiFont.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-dvh flex flex-col bg-background text-primary selection:bg-accent-soft selection:text-primary">
        {children}
      </body>
    </html>
  );
}
