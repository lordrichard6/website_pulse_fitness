import type { Metadata } from "next";
import { Teko, Inter } from "next/font/google";
import "./globals.css";

const teko = Teko({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-teko",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "PULSE | High Performance Fitness",
  description: "Unleash your potential. Join the movement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${teko.variable} ${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
