import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ugep Property Hub | Property & Borehole Services",
  description: "A local property marketplace and borehole services agency serving Ugep and surrounding communities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
