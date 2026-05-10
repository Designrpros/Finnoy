import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Finnøy Guide — Tomatoes, Fjords & Island Life",
  description:
    "Your personal guide to everything Finnøy, the Tomato Festival, and the wonders of Rogaland, Norway.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="overflow-x-hidden">{children}</body>
    </html>
  );
}