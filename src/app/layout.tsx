import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Discrete Structures & Graph Theory — Interactive Learning Hub",
  description:
    "An interactive single-page learning companion covering all 7 modules of B.E. CSE-DS Discrete Structures and Graph Theory: Set Theory, Logic, Relations, Functions, Counting, Algebraic Structures, and Graph Theory.",
  keywords: [
    "Discrete Mathematics",
    "Graph Theory",
    "Set Theory",
    "Logic",
    "Relations",
    "Functions",
    "Counting",
    "Algebraic Structures",
    "B.E. CSE-DS",
  ],
  authors: [{ name: "Hussain Baig" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
