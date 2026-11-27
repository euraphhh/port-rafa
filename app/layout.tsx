import type { Metadata, Viewport } from "next";
import { Fraunces, Figtree } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rafaela Santana | Psicologia humanista",
  description:
    "Rafaela Santana, estudante de Psicologia e aplicadora terapêutica em São José dos Campos, com olhar humanista-existencial.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Rafaela Santana",
    description: "Antes de qualquer técnica, existe uma pessoa. É com ela que eu quero estar.",
    locale: "pt_BR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1F2B21",
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${fraunces.variable} ${figtree.variable}`}>{children}</body>
    </html>
  );
}
