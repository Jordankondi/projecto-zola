import { AuthProvider } from "@/context/auth-context";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Arrenda Já — Arrendamentos em Angola",
  description:
    "Plataforma angolana que conecta proprietários e inquilinos. Encontre ou publique imóveis e faça arrendamentos de forma simples.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased text-gray-700`}
      >
        <AuthProvider>
          <main className="flex-1 bg-white text-gray-700">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
