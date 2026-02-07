import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Paper Plane Valentine",
  description: "Interactive Valentine experience built with Next.js + Framer Motion"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-dvh bg-neutral-950 text-neutral-50 antialiased">
        {children}
      </body>
    </html>
  );
}
