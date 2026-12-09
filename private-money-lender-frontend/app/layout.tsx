import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Private Money Lender",
  description: "A simple lending website demo and loan application interface.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
