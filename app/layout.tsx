import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Simeon Emmanuella Racheal | The Social Architect",
  description:
    "Explore the work of Simeon Emmanuella Racheal, a social media strategist, content marketer, and community manager.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-accent selection:text-on-accent">
        {children}
      </body>
    </html>
  );
}
