import type { Metadata } from "next";
import { Baloo_2, Inter } from "next/font/google";
import "./globals.css";

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-baloo",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Simeon Emmanuella Racheal — Social Media Manager",
  description:
    "Social media strategy, content, and paid ads management by Simeon Emmanuella Racheal.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${baloo.variable} ${inter.variable} bg-ink text-paper font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
