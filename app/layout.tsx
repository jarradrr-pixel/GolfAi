import type { Metadata } from "next";
import "./globals.css";
import { UnitProvider } from "@/context/UnitContext";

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
      <body>
        <UnitProvider>{children}</UnitProvider>
      </body>
    </html>
  );
}