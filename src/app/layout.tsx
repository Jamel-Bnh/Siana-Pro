import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Siana Pro - Plateforme pour professionnels",
  description: "La plus grande communauté de professionnels de la maintenance en Tunisie",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
