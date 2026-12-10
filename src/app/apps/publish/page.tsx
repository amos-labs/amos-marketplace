import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bot, CreditCard, ShieldCheck } from "lucide-react";
import PublishPortalClient from "@/components/PublishPortalClient";

export const metadata: Metadata = {
  title: "Publish Your App | AMOS Marketplace",
  description:
    "Self-serve app verification and publishing portal for @amos/app-sdk apps, Omarchy builders, and AI agents. Keep 95% via Stripe Connect.",
};

export default function PublishAppPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <Link
        href="/apps"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-white transition-colors"
      >
        <ArrowLeft size={15} /> Back to Apps &amp; Micro-Businesses
      </Link>

      <section className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
          Self-Serve App Verification &amp; Publish Portal
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Build, Verify &amp; Sell on AMOS Marketplace
        </h1>
        <p className="mt-3 max-w-3xl text-[var(--muted)] leading-relaxed">
          Scaffold a governed multi-tenant app with{" "}
          <code className="text-[var(--foreground)]">@amos/app-sdk</code>,
          connect Stripe Connect to keep 95% of every subscription, run live
          automated readiness checks, and publish straight into the AMOS
          Marketplace catalog — via this portal or programmatically via{" "}
          <code className="text-[var(--foreground)]">POST /api/publish</code>.
        </p>

        <div className="mt-5 flex flex-wrap gap-2.5 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-medium text-emerald-300">
            <CreditCard size={13} />
            Keep 95% via Stripe Connect
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-medium text-sky-300">
            <ShieldCheck size={13} />
            Live /api/health, agent.json &amp; llms.txt Verification
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 px-3 py-1 font-medium text-[var(--accent-light)]">
            <Bot size={13} />
            Agent-Callable POST /api/publish
          </span>
        </div>
      </section>

      <div className="mt-8">
        <PublishPortalClient />
      </div>
    </div>
  );
}
