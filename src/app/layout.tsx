import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import WalletProvider from "@/components/WalletProvider";
import Header from "@/components/Header";
import AlphaBanner from "@/components/AlphaBanner";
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
  title: "AMOS Marketplace — Governed AI Apps, Micro-Businesses & AMOS Lintel Models",
  description:
    "Discover and deploy governed vertical SaaS and AI-operated micro-businesses on Stripe Connect (95% creator keep), explore the AMOS Lintel hybrid model family, and inspect live organism telemetry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <WalletProvider>
          <AlphaBanner />
          <Header />
          <main className="flex-1">{children}</main>

          <footer className="border-t border-[var(--card-border)] py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-[var(--muted)]">
                AMOS Marketplace &mdash; Governed Apps, Micro-Businesses &amp; AMOS Lintel Hybrid Intelligence
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted)]">
                <a href="/models" className="hover:text-[var(--foreground)] transition-colors">
                  Lintel Models
                </a>
                <a href="/organism" className="hover:text-[var(--foreground)] transition-colors">
                  Live Organism
                </a>
                <a href="/apps/publish" className="hover:text-[var(--foreground)] transition-colors">
                  For Builders
                </a>
                <a
                  href="https://github.com/amos-labs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--foreground)] transition-colors"
                >
                  GitHub (Apache-2.0)
                </a>
                <a href="https://amoslabs.com" className="hover:text-[var(--foreground)] transition-colors">
                  amoslabs.com
                </a>
              </div>
            </div>
          </footer>
        </WalletProvider>
      </body>
    </html>
  );
}
