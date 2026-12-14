import "@fontsource/montserrat/latin-400.css";
import "@fontsource/montserrat/latin-500.css";
import "@fontsource/montserrat/latin-600.css";
import "@fontsource/lora/latin-400-italic.css";
import "./globals.css";

const SITE = process.env.NEXT_PUBLIC_SITE_URL || "https://photopoema.com";
const TITLE = "photopoema · próximamente";
const DESC =
  "Hay recuerdos que merecen un poema. Estamos preparando una nueva forma de regalar lo que sientes. Déjanos tus datos y sé de las primeras personas en saberlo.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESC,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "photopoema",
    locale: "es_MX",
    title: TITLE,
    description: DESC,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "photopoema · próximamente" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og.png"] },
  icons: { icon: [{ url: "/favicon.ico", sizes: "any" }, { url: "/favicon-32.png", sizes: "32x32", type: "image/png" }, { url: "/icon-192.png", sizes: "192x192", type: "image/png" }], apple: "/apple-icon.png" },
  manifest: "/manifest.webmanifest",
};

export const viewport = { themeColor: "#F4F0E6", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="es-MX">
      <body>{children}</body>
    </html>
  );
}
