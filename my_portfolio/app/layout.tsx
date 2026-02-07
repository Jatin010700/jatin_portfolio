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
  title: "Jatin Oomajee – Front-End Web Developer Portfolio",
  description: "Portfolio of Jatin Oomajee, Front-End Web Developer from Mauritius specializing in React, JavaScript, and modern web development.",
  openGraph: {
    title: "Jatin Oomajee – Web Developer Portfolio",
    description: "Personal portfolio of Jatin Oomajee showcasing projects and skills in front-end development.",
    url: "https://jatinoomajee.com",
    siteName: "Jatin Oomajee Portfolio",
    type: "website",
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
