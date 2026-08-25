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
  title: "Huu Luc | Electronics Engineering Portfolio",
  description:
    "Portfolio of Huu Luc, an Electronics Engineering student focused on RTL design, FPGA, ASIC, VLSI, and digital hardware.",
  keywords: [
    "Huu Luc",
    "Electronics Engineering",
    "RTL Design",
    "FPGA",
    "ASIC",
    "VLSI",
    "Digital IC Design",
    "CMOS",
  ],
  authors: [{ name: "Huu Luc" }],
  creator: "Huu Luc",

  openGraph: {
    title: "Huu Luc | Electronics Engineering Portfolio",
    description:
      "Electronics Engineering portfolio focused on RTL design, FPGA, ASIC, VLSI, and digital hardware.",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Huu Luc | Electronics Engineering Portfolio",
    description:
      "Electronics Engineering portfolio focused on RTL design, FPGA, ASIC, VLSI, and digital hardware.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
