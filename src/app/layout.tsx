import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Qatar AI Sourcing",
  description: "A local sourcing marketplace prototype.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
