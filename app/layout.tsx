import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmanuella Simeon Racheal | The Social Architect",
  description:
    "Explore the work of Emmanuella Simeon Racheal, a social media manager and digital marketing professional.",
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
