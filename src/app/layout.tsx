// src/app/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import "./globals.css";
import Providers from "@/providers/providers";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const siteIcon = getStaticAssetUrl("/logo.png");

export const metadata: Metadata = {
  title: "Siana Pro - Plateforme pour professionnels",
  description:
    "La plus grande communauté de professionnels de la maintenance en Tunisie",
  icons: {
    icon: siteIcon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased" suppressHydrationWarning>
        <Suspense fallback={null}>
          <Providers>{children}</Providers>
        </Suspense>
      </body>
    </html>
  );
}