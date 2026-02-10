import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Full Stack Developer | Portfolio",
  description: "High-performance web developer specializing in React, Next.js, and modern web technologies. Available for freelance projects and internships.",
  keywords: ["Full Stack Developer", "React", "Next.js", "TypeScript", "Portfolio", "Freelancer", "Internship"],
  authors: [{ name: "Portfolio Owner" }],
  openGraph: {
    title: "Full Stack Developer Portfolio",
    description: "High-performance web developer specializing in React, Next.js, and modern web technologies",
    url: "https://yourportfolio.com",
    siteName: "Developer Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Portfolio Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Full Stack Developer Portfolio",
    description: "High-performance web developer specializing in React, Next.js, and modern web technologies",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
