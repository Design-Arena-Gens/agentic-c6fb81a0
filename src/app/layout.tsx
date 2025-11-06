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
  title: "The Discipline Framework",
  description:
    "A self-directed book on discipline, focus, and resilience. Explore structured chapters, exercises, and rituals for building sustainable success.",
  keywords: [
    "discipline",
    "focus",
    "self help",
    "personal development",
    "habits",
    "resilience",
  ],
  authors: [{ name: "Discipline Framework" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-slate-100 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,118,224,0.12),_transparent_55%)]">
          {children}
        </div>
      </body>
    </html>
  );
}
