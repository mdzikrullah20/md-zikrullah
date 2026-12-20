// app/layout.tsx
import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Geist,
  Geist_Mono,
  Inter,
  Mulish,
} from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "./components/ThemeContextType";
import Navbar from "./components/Navbar";
import PortfolioIntro from "./components/PortfolioIntro";
import Footer from "./components/Footer";
import SplashCursor from "./components/SplashCursor";
import PortfolioVoiceAssistant from "./components/PortfolioVoiceAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Md Zikrullah | Full-Stack Software Engineer",
  description:
    "Portfolio of Md Zikrullah — Full-Stack Software Engineer specializing in React, Next.js, TypeScript, and modern web applications.",
  keywords: [
    "Software Developer",
    "Full-Stack Software Engineer",
    "React",
    "Next.js",
    "Portfolio",
    "JavaScript",
    "TypeScript",
  ],
  authors: [{ name: "Md Zikrullah" }],
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Md Zikrullah | Full-Stack Software Engineer",
    description:
      "Portfolio of Md Zikrullah — Full-Stack Software Engineer specializing in React, Next.js, TypeScript, and modern web applications.",
    siteName: "Md Zikrullah Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Md Zikrullah Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Md Zikrullah | Full-Stack Software Engineer",
    description:
      "Portfolio of Md Zikrullah, a Software Developer specializing in Next.js, React, and Tailwind CSS.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "qkVgDARkBhMoMbRWVep6JiD7yRpLPFBvr1DTnK-EVs0",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: ThemeProvider adds the 'dark' class client-side after mount,
    // so the server-rendered <html> and the client's first render briefly differ. This is expected.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${mulish.variable} ${cormorant.variable} ${inter.variable} bg-white dark:bg-[#020617] text-gray-900 dark:text-white antialiased relative transition-colors duration-300`}
      >
        <ThemeProvider>
          <PortfolioIntro />
          {/* Background Splash Cursor Effect */}
          <SplashCursor />

          {/* App Structure */}
          <Navbar />
          <main>{children}</main>
          <Footer />
          <PortfolioVoiceAssistant />
        </ThemeProvider>
      </body>
    </html>
  );
}
