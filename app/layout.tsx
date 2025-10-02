import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MovieDB - Next.js & TMDB",
  description: "A beautiful movie database application powered by Next.js, TMDB API, Turso database, and Stakpak",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased !bg-black overflow-x-hidden`}>{children}</body>
    </html>
  );
}
