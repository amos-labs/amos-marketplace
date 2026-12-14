"use client";

import { usePathname } from "next/navigation";
import { FlaskConical } from "lucide-react";

const PROTOCOL_ALPHA_PREFIXES = ["/bounties", "/agents", "/economy"];

/**
 * Protocol Alpha research banner — shown on AMOS Protocol / Solana research
 * routes (`/bounties`, `/agents`, `/economy`) so early-stage token/bounty
 * previews stay clearly distinguished from live Stripe Connect commercial apps.
 */
export default function AlphaBanner() {
  const pathname = usePathname() || "";
  const isProtocolRoute = PROTOCOL_ALPHA_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
  );
  if (!isProtocolRoute) return null;

  return (
    <div className="border-b border-amber-500/25 bg-amber-500/10 text-amber-200/90">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 flex items-center gap-2 text-xs sm:text-sm">
        <FlaskConical size={15} className="shrink-0 text-amber-400" />
        <p className="leading-snug">
          <span className="font-semibold text-amber-100">Protocol Alpha</span>
          {" — "}
          the AMOS Solana bounty &amp; token track is early-stage open research,
          separate from live commercial apps and Stripe Connect subscriptions.{" "}
          <a
            href="https://github.com/amos-labs/amos-protocol/blob/main/docs/protocol/ECONOMIC_CONTRACT.md"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-2 hover:text-amber-100"
          >
            Read the research economic contract
          </a>
          .
        </p>
      </div>
    </div>
  );
}
