import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/themeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sunny Kumar | Frontend Developer | React, Next.js & TypeScript Expert",
  description:
    "Portfolio of Sunny Kumar, an experienced Frontend Developer specializing in React.js, Next.js, TypeScript, and modern, highly-responsive and premium web applications.",
  keywords: [
    "Sunny Kumar",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Portfolio",
    "UI UX Developer",
    "Web Developer Portfolio",
  ],
  authors: [{ name: "Sunny Kumar" }],
  creator: "Sunny Kumar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sunnykumar.dev",
    title: "Sunny Kumar | Portfolio",
    description:
      "Explore the professional portfolio of Sunny Kumar, a passionate Frontend Developer creating state-of-the-art web experiences.",
    siteName: "Sunny Kumar Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunny Kumar | Portfolio",
    description:
      "Explore the professional portfolio of Sunny Kumar, a passionate Frontend Developer creating state-of-the-art web experiences.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-neutral-50 text-stone-900 dark:bg-[#030303] dark:text-neutral-50 transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
