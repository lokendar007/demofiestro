import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";
import { Suspense } from "react";
import BootstrapClient from "@/components/BootstrapClient";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import SiteProtection from "@/components/SiteProtection";
import { fetchMenuByLocation } from "@/services/menuService";
import PlanMyEventModal from "@/components/PlanMyEventModal";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const futuraLT = localFont({
  src: [
    {
      path: "./fonts/futura-lt/FuturaLT-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/futura-lt/FuturaLT.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/futura-lt/FuturaLT-Book.ttf",
      weight: "450",
      style: "normal",
    },
    {
      path: "./fonts/futura-lt/FuturaLT-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/futura-lt/FuturaLT-Heavy.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-futura-lt",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://fiestroevents.com"),
  title: "Fiestro Events",
  description: "Fiestro Events - Your Premier Event Management Platform",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headerMenuItems = await fetchMenuByLocation("HEADER");
  const footerMenuItems = await fetchMenuByLocation("FOOTER");

  return (
    <html lang="en" className={`${inter.variable} ${futuraLT.variable}`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Jost:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      </head>
      <body suppressHydrationWarning>
        <SiteProtection />
        <BootstrapClient />
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        <Header menuItems={headerMenuItems} />
        {children}
        <Footer menuItems={footerMenuItems} />
        <PlanMyEventModal />
      </body>
    </html>
  );
}
