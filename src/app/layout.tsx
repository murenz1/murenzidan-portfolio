import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Murenzi Dan | Software Developer",
  description: "Software Development graduate with practical experience designing and deploying full-stack web applications. Experienced in building responsive websites, e-commerce platforms, and business solutions using React, Next.js, Node.js, Express.js, MySQL, and Firebase.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Murenzi Dan | Software Developer",
    description: "Software Development graduate with practical experience designing and deploying full-stack web applications.",
    type: "website",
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
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
