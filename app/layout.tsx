import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Golf AI",
  description: "AI-powered golf coaching and swing analysis",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}