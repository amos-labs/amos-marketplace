import { getSyncedCommercialCatalog } from "@/lib/catalog";
import CatalogGrid from "@/components/CatalogGrid";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  Cpu,
  Layers,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export const revalidate = 60;

export default async function HomePage() {
  const catalog = await getSyncedCommercialCatalog();
  const liveCatalogCount = catalog.filter((item) => item.status === "live").length;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-14">
      {/* 1. Clear Hero */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#131129] via-[var(--card)] to-[#071816] p-7 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              GOVERNED ECONOMIC ORGANISM · AMOS LINTEL + CORTEX V4.5 · 95% CREATOR KEEP
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Build, Run &amp; Monetize on{" "}
              <span className="text-[var(--accent-light)]">AMOS</span>
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Commercial vertical SaaS and AI-operated micro-businesses powered
              by{" "}
              <Link
                href="/models"
                className="text-[var(--foreground)] font-medium underline decoration-[var(--accent)]/60 underline-offset-4 hover:text-[var(--accent-light)]"
              >
                AMOS Lintel
              </Link>{" "}
              — our proprietary Two-System Hybrid model family pairing sparse
              multi-lobe neural cores with the continual-learning{" "}
              <span className="text-[var(--foreground)]">
                AMOS Organism Cortex (v4.5)
              </span>{" "}
              and cryptographic human-authority guardrails.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/apps"
              className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              Browse Apps &amp; Micro-Biz
            </Link>
            <Link
              href="/models"
              className="rounded-lg border border-purple-400/40 bg-purple-500/10 px-4 py-2.5 text-sm font-medium text-purple-100 hover:bg-purple-500/20 transition-colors"
            >
              Explore Lintel Models
            </Link>
            <Link
              href="/apps/publish"
              className="rounded-lg border border-[var(--card-border)] bg-black/30 px-4 py-2.5 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            >
              Build &amp; Publish
            </Link>
          </div>
        </div>

        {/* 4-Pillar Orientation Strip */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link
            href="/apps"
            className="group rounded-xl border border-white/10 bg-black/35 p-4 hover:border-[var(--accent)]/60 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-sky-300">
              <span className="inline-flex items-center gap-1.5">
                <Layers size={14} />
                1 · Apps &amp; Micro-Biz
              </span>
              <ArrowRight
                size={14}
                className="opacity-60 group-hover:translate-x-0.5 transition-transform"
              />
            </div>
            <div className="mt-2 text-base font-semibold text-white">
              {liveCatalogCount} Live Governed Apps
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
              Turnkey vertical SaaS &amp; AI micro-businesses with PostgreSQL
              FORCE RLS isolation, MCP servers, and human approval queues.
            </p>
          </Link>

          <Link
            href="/models"
            className="group rounded-xl border border-purple-500/25 bg-purple-500/[0.06] p-4 hover:border-purple-400/60 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-purple-300">
              <span className="inline-flex items-center gap-1.5">
                <Cpu size={14} />
                2 · AMOS Lintel Models
              </span>
              <ArrowRight
                size={14}
                className="opacity-60 group-hover:translate-x-0.5 transition-transform"
              />
            </div>
            <div className="mt-2 text-base font-semibold text-white">
              lintel-2 · lintel-2-code · edge · zero
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
              Proprietary Two-System Hybrid Cortex v4.5 + specialist Neocortex
              lobes outperforming frontier and 35B/27B baselines from cloud GPUs
              down to 2.5 GB laptops &amp; &lt;5 MB CPU.
            </p>
          </Link>

          <Link
            href="/organism"
            className="group rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 hover:border-emerald-400/60 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <span className="inline-flex items-center gap-1.5">
                <Activity size={14} />
                3 · Live Organism
              </span>
              <ArrowRight
                size={14}
                className="opacity-60 group-hover:translate-x-0.5 transition-transform"
              />
            </div>
            <div className="mt-2 text-base font-semibold text-white">
              Real-Time Revenue &amp; Sleep Learning
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
              Watch live MRR, running economic organs, and verified sleep-cycle
              model upgrades compound in real time with zero customer PII.
            </p>
          </Link>

          <Link
            href="/apps/publish"
            className="group rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-4 hover:border-amber-400/60 transition-colors"
          >
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-amber-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} />
                4 · For Builders
              </span>
              <ArrowRight
                size={14}
                className="opacity-60 group-hover:translate-x-0.5 transition-transform"
              />
            </div>
            <div className="mt-2 text-base font-semibold text-white">
              Keep 95% via Stripe Connect
            </div>
            <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
              Scaffold from <code>amos-apps</code>, verify live compliance in 1
              click, and earn 20% Yr-1 / 15% lifetime partner residuals.
            </p>
          </Link>
        </div>
      </section>

      {/* 2. Commercial Apps & Micro-Businesses Directory */}
      <section>
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
              Governed Commercial Directory
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Apps, Vertical SaaS &amp; Micro-Businesses
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {liveCatalogCount} live deployments &middot; {catalog.length} listed
              apps &amp; templates settling directly on Stripe Connect + FORCE RLS
            </p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/apps/publish"
              className="text-sm text-emerald-300 hover:underline"
            >
              Publish your app &rarr;
            </Link>
            <Link
              href="/apps"
              className="text-sm text-[var(--accent-light)] hover:underline"
            >
              Full directory &rarr;
            </Link>
          </div>
        </div>
        <CatalogGrid items={catalog} showFilters />
      </section>

      {/* 3. Compact Open-Source & Protocol Alpha Footer Callout */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles size={13} />
            Builder SDKs &amp; Protocol Research (Alpha)
          </div>
          <h3 className="mt-1 text-lg font-semibold">
            Open Builder Tooling + Externalized Frontier Bounties
          </h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Build governed apps with our Apache-2.0 client SDKs and coding
            harness across Linux, Omarchy, macOS, and Windows — powered by
            proprietary AMOS Lintel intelligence and our Solana bounty research
            track.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href="https://github.com/amos-labs"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-[var(--card-border)] bg-black/30 px-4 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
          >
            GitHub · amos-labs
          </a>
          <Link
            href="/bounties"
            className="rounded-lg border border-amber-500/35 bg-amber-500/10 px-4 py-2 text-xs font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
          >
            Explore Protocol Alpha &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}
