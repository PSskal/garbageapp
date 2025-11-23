import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { MobileActions } from "@/components/MobileActions";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoVecino Cusco - Gestión de Residuos",
  description: "Aplicación para la gestión de residuos en Av. Ejército, Cusco",
  viewport:
    "width=device-width, initial-scale=1, maximum-scale=5, user-scalable=yes",
  themeColor: "#16a34a",
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen bg-linear-to-br from-green-50 to-blue-50 pb-20 md:pb-8">
          {children}
        </main>
        <MobileActions />
      </body>
    </html>
  );
}
