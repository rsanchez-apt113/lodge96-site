import type { Metadata } from "next";
import { IM_Fell_English, IM_Fell_English_SC, Libre_Franklin } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { IS_PREVIEW, SITE_URL, BASE_PATH, asset } from "@/lib/site";
import "./globals.css";

const fellSC = IM_Fell_English_SC({ weight: "400", subsets: ["latin"], variable: "--font-fell-sc", display: "swap" });
const fell = IM_Fell_English({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-fell", display: "swap" });
const franklin = Libre_Franklin({ weight: ["400", "600", "700"], subsets: ["latin"], variable: "--font-franklin", display: "swap" });

const description =
  "Clark County Lodge No. 96 of the Knights of Pythias meets in Boulder City, Nevada. Pythian history, the Order's old books in plain English, and a directory of lodges everywhere.";

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}${BASE_PATH}/`),
  title: {
    default: "Knights of Pythias · Clark County Lodge No. 96 · Boulder City, Nevada",
    template: "%s · Knights of Pythias No. 96",
  },
  description,
  icons: { icon: asset("/img/site/favicon.ico") },
  alternates: { types: { "application/rss+xml": asset("/feed.xml") } },
  openGraph: {
    title: "Knights of Pythias · Clark County Lodge No. 96",
    description,
    type: "website",
    siteName: "Knights of Pythias · Clark County Lodge No. 96",
    images: [{ url: asset("/img/site/home-hero-kop.jpg") }],
  },
  robots: IS_PREVIEW ? { index: false, follow: false } : undefined,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fellSC.variable} ${fell.variable} ${franklin.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
