import type { Metadata, Viewport } from "next";
import "./globals.css";

const GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Manrope:wght@300;400;500;600&display=swap";

export const metadata: Metadata = {
  title: "Nurdana Bimakhanbet — Innovator, Builder & Community Creator",
  description:
    "Personal portfolio of Nurdana Bimakhanbet — building technology, accessibility, robotics, and inclusive communities at the intersection of ideas and impact.",
  keywords: [
    "Nurdana Bimakhanbet",
    "portfolio",
    "Hearless",
    "FTC Robotics",
    "FIRST INCLUSION",
    "FIRST INSPIRES",
    "accessibility",
    "innovation",
    "Kazakhstan",
  ],
  authors: [{ name: "Nurdana Bimakhanbet" }],
  openGraph: {
    title: "Nurdana Bimakhanbet — Building ideas into impact.",
    description:
      "I create, lead and explore projects at the intersection of technology, accessibility and innovation.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nurdana Bimakhanbet — Portfolio",
    description:
      "I create, lead and explore projects at the intersection of technology, accessibility and innovation.",
  },
};

export const viewport: Viewport = {
  themeColor: "#040A14",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link href={GOOGLE_FONTS_URL} rel="stylesheet" />
      </head>
      <body className="bg-void text-ice antialiased overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
