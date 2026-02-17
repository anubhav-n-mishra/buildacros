import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Buildacros — Tech-First Venture Studio",
  description:
    "We don't just build software. We architect companies. A Structured Execution Platform for founders who refuse to leave their tech stack to chance.",
  keywords: [
    "venture studio",
    "software development",
    "tech startup",
    "SaaS MVP",
    "product development",
    "build with equity",
  ],
  openGraph: {
    title: "Buildacros — Tech-First Venture Studio",
    description:
      "A Structured Execution Platform powering the next generation of tech ventures.",
    siteName: "Buildacros",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Buildacros — Tech-First Venture Studio",
    description:
      "A Structured Execution Platform powering the next generation of tech ventures.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-bg-primary text-text-primary`}
      >
        {children}
      </body>
    </html>
  );
}
