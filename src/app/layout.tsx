import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مُتَوَفِّر | MUTAWAFIR — اعرف المتوفر قبل ما تتحرك",
  description:
    "منصة ذكية شاملة لاكتشاف الخدمات المحلية، الوقود، المستشفيات، الصيدليات، المطاعم والخدمات الأساسية في السودان مع نظام تحقق حي من التوفر.",
  manifest: "/manifest.json",
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "مُتَوَفِّر",
  },
};

export const viewport: Viewport = {
  themeColor: "#102A43",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${ibmPlexArabic.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-[#F4F6F8] text-[#102A43] selection:bg-[#246BCE]/15 selection:text-[#102A43]">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
