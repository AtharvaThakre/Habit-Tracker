import type { Metadata, Viewport } from "next";
import { Providers } from "@/components/providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "HabitFlow — Track. Build. Grow.",
  description:
    "A premium habit tracking app that makes building consistency feel rewarding. Track daily habits, visualize progress, and build lasting routines.",
  keywords: ["habit tracker", "productivity", "streak", "goals", "daily routine"],
  authors: [{ name: "HabitFlow" }],
  openGraph: {
    title: "HabitFlow — Track. Build. Grow.",
    description: "Premium habit tracking with real-time analytics and dopamine-driven rewards.",
    type: "website",
    locale: "en_US",
  },
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#0A0A0F",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-bg-primary text-text-primary">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
