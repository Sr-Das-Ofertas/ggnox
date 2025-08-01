import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dexter Shop - Sua Loja de Produtos Digitais | Entrega Automática 24h",
  description:
    "Compre na Dexter Shop: loja online especializada em produtos digitais. Gift cards, moedas virtuais, códigos de jogos e mais. Entrega automática 24h e pagamento seguro via PIX.",
  keywords:
    "produtos digitais, gift cards, free fire, valorant, roblox, league of legends, fortnite, brawl stars, diamantes, robux, vbucks, rp, vp, gemas",
  authors: [{ name: "Dexter Shop" }],
  creator: "Dexter Shop",
  publisher: "Dexter Shop",
  openGraph: {
    title: "Dexter Shop - Sua Loja de Produtos Digitais",
    description: "Entrega automática 24h e pagamento seguro via PIX",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dexter Shop - Sua Loja de Produtos Digitais",
    description: "Entrega automática 24h e pagamento seguro via PIX",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="antialiased">
        <ClientBody>{children}</ClientBody>
      </body>
    </html>
  );
}
