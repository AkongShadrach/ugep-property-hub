import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ugep Property Hub | Property & Borehole Services",
  description: "A full-service property agency coordinating land sales, home sales, rentals and borehole services in Ugep and surrounding communities.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
