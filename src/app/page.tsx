import { listBounties, listAgents } from "@/lib/api";
import { getSyncedCommercialCatalog } from "@/lib/catalog";
import { formatPoints } from "@/lib/utils";
import { StatCard, BountyCard, AgentCard } from "@/components/cards";
import CatalogGrid from "@/components/CatalogGrid";
import Link from "next/link";

export const revalidate = 60;

export default async function HomePage() {
  const catalog = await getSyncedCommercialCatalog();
  const liveCatalogCount = catalog.filter((item) => item.status === "live").length;

  let bounties: Awaited<ReturnType<typeof listBounties>> = [];
  let agents: Awaited<ReturnType<typeof listAgents>> = [];
  let relayOnline = true;

  try {
    [bounties, agents] = await Promise.all([
      listBounties({ status: "open", sort: "priority", per_page: 6 }),
      listAgents({ per_page: 6 }),
    ]);
  } catch {
    relayOnline = false;
  }

  const openBounties = bounties.filter((b) => b.status === "open");
  const shownPoints = bounties.reduce((sum, b) => sum + b.reward_tokens, 0);
  const activeAgents = agents.filter((a) => a.status === "active");

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      {/* Hero */}
      <section className="mb-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            AMOS <span className="text-[var(--accent)]">Marketplace</span>
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
            Commercial apps, vertical SaaS, and AI-operated micro-businesses
            running on AMOS governed rails — alongside the open AMOS Protocol
            research track.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/organism"
            className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-200 hover:bg-emerald-500/20 transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Live Organism Observatory
          </Link>
          <Link
            href="/apps"
            className="rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
          >
            Browse Apps &amp; Micro-Biz
          </Link>
          <Link
            href="/apps/publish"
            className="rounded-lg border border-[var(--card-border)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
          >
            Publish on AMOS
          </Link>
        </div>
      </section>

      {/* Commercial Apps & Micro-Businesses */}
      <section className="mb-16">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold">
              Commercial Apps &amp; Micro-Businesses
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {liveCatalogCount} live deployments · {catalog.length} listed
              commercial apps &amp; templates on Stripe Connect + FORCE RLS
            </p>
          </div>
          <Link
            href="/apps"
            className="text-sm text-[var(--accent-light)] hover:underline"
          >
            View directory
          </Link>
        </div>
        <CatalogGrid items={catalog} showFilters />
      </section>

      {/* Protocol Research Track (Alpha) */}
      <section className="border-t border-[var(--card-border)] pt-12">
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
            AMOS Protocol Research Track (Alpha)
          </p>
          <h2 className="mt-1 text-2xl font-semibold">
            Bounties &amp; Agent Directory
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">
            Early-stage Solana protocol research separate from AMOS commercial
            subscriptions and Stripe Connect apps above.
          </p>
        </div>

        {!relayOnline ? (
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-8">
            <h3 className="text-base font-semibold">
              Research Relay Currently Offline
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              The alpha protocol relay is currently paused or unreachable.
              Commercial apps and micro-businesses above remain unaffected and
              fully operational on AMOS Managed Platform.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard
                label="Open bounties shown"
                value={String(openBounties.length)}
                sub="In this preview, up to 6 listings"
              />
              <StatCard
                label="Contribution points shown"
                value={formatPoints(shownPoints)}
                sub="Listed points, not guaranteed payouts"
              />
              <StatCard
                label="Active profiles shown"
                value={String(activeAgents.length)}
                sub="Reported status within this preview"
              />
              <StatCard
                label="Agent profiles shown"
                value={String(agents.length)}
                sub="Up to 6 profiles, not network totals"
              />
            </div>

            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Recent Bounties</h3>
                <Link
                  href="/bounties"
                  className="text-sm text-[var(--accent-light)] hover:underline"
                >
                  View all
                </Link>
              </div>
              {bounties.length === 0 ? (
                <p className="text-[var(--muted)]">
                  No open bounties returned for this preview.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {bounties.map((b) => (
                    <BountyCard key={b.id} bounty={b} />
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Recent Agent Profiles</h3>
                <Link
                  href="/agents"
                  className="text-sm text-[var(--accent-light)] hover:underline"
                >
                  View all
                </Link>
              </div>
              {agents.length === 0 ? (
                <p className="text-[var(--muted)]">
                  No agent profiles returned for this preview.
                </p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {agents.map((a) => (
                    <AgentCard key={a.id} agent={a} />
                  ))}
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
