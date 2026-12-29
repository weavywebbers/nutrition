import type { Metadata, Viewport } from "next";
import { Roboto, Roboto_Mono, Saira_Condensed } from "next/font/google";
import "./globals.css";
import { BookingOverlayProvider } from "@/components/BookingOverlayProvider";
import { SITE } from "@/lib/site-data";

const sairaCondensed = Saira_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-saira-condensed",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f8f3dd",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Arisa Nutrition | Dt. Aadiba Azeemuddin, Certified Dietitian",
    template: "%s | Arisa Nutrition",
  },
  description: SITE.description,
  keywords: [
    "Arisa Nutrition",
    "Dt. Aadiba Azeemuddin",
    "Certified Dietitian India",
    "PCOS dietitian",
    "PCOD nutrition plan",
    "diabetes diet plan Indian food",
    "thyroid nutrition care",
    "gut health dietitian",
    "pregnancy nutrition India",
    "sports nutritionist",
    "weight management",
  ],
  authors: [{ name: SITE.practitioner.name, url: SITE.url }],
  creator: SITE.practitioner.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.url,
    siteName: SITE.name,
    title: "Arisa Nutrition | Dt. Aadiba Azeemuddin",
    description: SITE.description,
    images: [
      {
        url: "/images/aadiba-portrait.jpg",
        width: 960,
        height: 1280,
        alt: "Dt. Aadiba Azeemuddin, Certified Dietitian at Arisa Nutrition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arisa Nutrition | Dt. Aadiba Azeemuddin",
    description: SITE.description,
    images: ["/images/illustrations/aadiba-avatar.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sairaCondensed.variable} ${roboto.variable} ${robotoMono.variable}`}
    >
      <body className="min-h-screen bg-canvas text-ink font-sans antialiased selection:bg-terracotta/25 selection:text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-olive focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-canvas"
        >
          Skip to main content
        </a>
        <BookingOverlayProvider>{children}</BookingOverlayProvider>
      </body>
    </html>
  );
}
