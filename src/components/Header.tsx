"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ConnectWalletButton from "./ConnectWalletButton";

const navLinks = [
  { href: "/apps", label: "Apps & Micro-Biz" },
  { href: "/models", label: "Lintel Models" },
  { href: "/organism", label: "Live Organism", liveDot: true },
  { href: "/apps/publish", label: "For Builders" },
];

const PROTOCOL_ROUTES = ["/bounties", "/agents", "/economy"];

export default function Header() {
  const pathname = usePathname() || "";
  const [mobileOpen, setMobileOpen] = useState(false);
  const isProtocolRoute = PROTOCOL_ROUTES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--card-border)] bg-[var(--background)]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-sm">
            A
          </div>
          <span className="text-lg font-semibold tracking-tight">
            AMOS <span className="text-[var(--muted)]">Marketplace</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== "/apps" && pathname.startsWith(`${link.href}/`)) ||
              (link.href === "/apps" &&
                pathname.startsWith("/apps/") &&
                !pathname.startsWith("/apps/publish"));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm transition-colors rounded-md hover:bg-white/5 inline-flex items-center gap-1.5 ${
                  active
                    ? "text-[var(--foreground)] font-medium bg-white/[0.04]"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {link.liveDot && (
                  <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
                )}
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/bounties"
            className={`ml-1 px-2.5 py-1.5 text-xs transition-colors rounded-md border ${
              isProtocolRoute
                ? "border-amber-500/40 bg-amber-500/15 text-amber-200 font-medium"
                : "border-white/10 text-[var(--muted)] hover:text-amber-200 hover:border-amber-500/30"
            }`}
          >
            Protocol Alpha
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://app.amoslabs.com"
            className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors hidden sm:block"
          >
            OS Cloud
          </a>
          {isProtocolRoute ? (
            <ConnectWalletButton />
          ) : (
            <Link
              href="/apps/publish"
              className="hidden sm:inline-flex items-center rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              Start Building
            </Link>
          )}
          <button
            className="md:hidden p-2 text-[var(--muted)] hover:text-[var(--foreground)]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--card-border)] bg-[var(--background)]">
          <nav className="flex flex-col px-4 py-3 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 text-sm rounded-md transition-colors inline-flex items-center gap-2 ${
                  pathname === link.href
                    ? "text-[var(--foreground)] font-medium bg-white/5"
                    : "text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-white/5"
                }`}
              >
                {link.liveDot && (
                  <span className="h-2 w-2 rounded-full bg-emerald-400 inline-block" />
                )}
                {link.label}
              </Link>
            ))}
            <Link
              href="/bounties"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm text-amber-300/90 hover:bg-white/5 rounded-md transition-colors"
            >
              Protocol Research (Alpha)
            </Link>
            <a
              href="https://app.amoslabs.com"
              className="px-3 py-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              AMOS OS Cloud
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
