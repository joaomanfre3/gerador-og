import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OG Image API — Dynamic Open Graph Image Generator",
  description:
    "Generate dynamic Open Graph images via URL. Deploy to Vercel, pass query params, get a PNG back.",
  openGraph: {
    title: "OG Image API",
    description: "Dynamic Open Graph image generator",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-zinc-950 text-zinc-100 antialiased">{children}</body>
    </html>
  );
}
