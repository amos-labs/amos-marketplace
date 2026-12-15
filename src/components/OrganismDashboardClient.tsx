"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  CheckCircle2,
  Cpu,
  Database,
  DollarSign,
  ExternalLink,
  FileJson,
  Lock,
  Network,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Zap
} from "lucide-react";
import type {
  ConsolidationRunRecord,
  OrganismPulseSnapshot
} from "@/lib/organism";

function shortHash(hash: string | null | undefined, len = 12): string {
  if (!hash) return "pending";
  const clean = hash.replace(/^sha256:/, "");
  return `${clean.slice(0, len)}…`;
}

function pct(rate: number | null | undefined): string {
  if (rate === null || rate === undefined) return "—";
  return `${(rate * 100).toFixed(1)}%`;
}

export default function OrganismDashboardClient({
  initialSnapshot
}: {
  initialSnapshot: OrganismPulseSnapshot;
}) {
  const [snapshot, setSnapshot] = useState<OrganismPulseSnapshot>(initialSnapshot);
  const [refreshing, setRefreshing] = useState(false);
  const [autoLive, setAutoLive] = useState(true);
  // Default to the active promoted champion (Stage-1.2) while exposing all held & pilot runs in the tabs
  const defaultRunId =
    snapshot.consolidationRuns.find((r) => r.status === "promoted" && r.explicitHoldout !== null)?.id ??
    snapshot.consolidationRuns.find((r) => r.explicitHoldout !== null)?.id ??
    snapshot.consolidationRuns[0]?.id ??
    "";
  const [selectedRunId, setSelectedRunId] = useState<string>(defaultRunId);
  const [observatoryTab, setObservatoryTab] = useState<"economics" | "intelligence">("economics");
  const [rulebookView, setRulebookView] = useState<"implicit" | "explicit">("implicit");
  const [geneQuery, setGeneQuery] = useState("");
  const [selectedPhase, setSelectedPhase] = useState<string>("all");

  const activeRun: ConsolidationRunRecord | undefined = useMemo(
    () =>
      snapshot.consolidationRuns.find((r) => r.id === selectedRunId) ??
      snapshot.consolidationRuns[0],
    [snapshot.consolidationRuns, selectedRunId]
  );

  const liveTrainingRun = useMemo(
    () => snapshot.consolidationRuns.find((r) => r.status === "training-live") ?? null,
    [snapshot.consolidationRuns]
  );

  const allPhases = useMemo(() => {
    const s = new Set<string>();
    for (const g of snapshot.strategyGeneSnapshot.genes) {
      for (const p of g.phases) s.add(p);
    }
    return ["all", ...Array.from(s).sort()];
  }, [snapshot.strategyGeneSnapshot.genes]);

  const filteredGenes = useMemo(() => {
    const q = geneQuery.trim().toLowerCase();
    return snapshot.strategyGeneSnapshot.genes.filter((g) => {
      if (selectedPhase !== "all" && !g.phases.includes(selectedPhase)) return false;
      if (!q) return true;
      return (
        g.name.toLowerCase().includes(q) ||
        g.id.toLowerCase().includes(q) ||
        g.statement.toLowerCase().includes(q) ||
        g.failureModes.some((f) => f.toLowerCase().includes(q)) ||
        g.toolFamilies.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [snapshot.strategyGeneSnapshot.genes, geneQuery, selectedPhase]);

  async function handleRefresh(silent = false) {
    if (!silent) setRefreshing(true);
    try {
      const res = await fetch("/api/organism?fresh=1", { cache: "no-store" });
      if (res.ok) {
        const next = (await res.json()) as OrganismPulseSnapshot;
        setSnapshot(next);
      }
    } finally {
      if (!silent) setRefreshing(false);
    }
  }

  useEffect(() => {
    if (!autoLive) return;
    const id = window.setInterval(() => {
      void handleRefresh(true);
    }, 30_000);
    return () => window.clearInterval(id);
  }, [autoLive]);

  const latestCompleted = snapshot.consolidationRuns.find((r) => r.explicitHoldout !== null);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-14">
      {/* 1. Hero & Live Pulse Header */}
      <section className="relative overflow-hidden rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#131129] via-[var(--card)] to-[#08151f] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              GLASS-BOX ECONOMIC ORGANISM · LIVE TELEMETRY · 0 TENANT PII
            </div>
            <h1 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
              AMOS <span className="text-[var(--accent-light)]">Organism</span> Observatory
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Instead of pausing AI development or packing recursive self-improvement into a
              closed corporate monolith, AMOS operates as an{" "}
              <span className="text-[var(--foreground)] font-medium">
                open, constitutional economic organism
              </span>
              : live micro-businesses, multi-speed cultural &amp; sleep-cycle learning,
              cryptographic Plumbline &amp; Ed25519 human authority floors, and zero-wireheading
              promotion harnesses.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => void handleRefresh(false)}
              disabled={refreshing}
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--card-border)] bg-black/30 px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors disabled:opacity-60"
            >
              <RefreshCw size={14} className={refreshing ? "animate-spin" : ""} />
              {refreshing ? "Probing Fleet…" : "Probe Live Fleet"}
            </button>
            <a
              href="/api/organism"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-[var(--card-border)] bg-black/30 px-3.5 py-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
            >
              <FileJson size={14} />
              Raw JSON
            </a>
            <a
              href="https://github.com/amos-labs/.github/blob/main/WHITEPAPER.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              White Paper v1.3
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Active GPU Consolidation Callout if Stage-1.2 is currently running */}
        {liveTrainingRun && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-3">
            <div className="flex items-start sm:items-center gap-3">
              <Zap size={18} className="text-[var(--accent-light)] shrink-0 mt-0.5 sm:mt-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-semibold text-white">
                  Active Consolidation in Progress ({liveTrainingRun.contractId}):
                </span>{" "}
                <span className="text-purple-100/85">
                  Training {liveTrainingRun.trainingRows} stratified rule-dropout &amp; 2-turn
                  repair SFT rows + {liveTrainingRun.preferencePairs} NLL-Anchored DPO pairs on
                  disposable RTX PRO 6000 Blackwell (contract{" "}
                  <code className="font-mono text-xs text-purple-200">
                    {shortHash(liveTrainingRun.contractDigest)}
                  </code>
                  ).
                </span>
              </div>
            </div>
            <button
              onClick={() => {
                setObservatoryTab("intelligence");
                setSelectedRunId(liveTrainingRun.id);
              }}
              className="text-xs font-medium text-purple-200 underline underline-offset-2 hover:text-white shrink-0 self-start sm:self-center"
            >
              Inspect Contract &rarr;
            </button>
          </div>
        )}

        {/* 6 Live Top-Level KPI Cards */}
        <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
          <KpiTile
            icon={<DollarSign size={15} className="text-emerald-400" />}
            label="Ecosystem MRR · TTM"
            value={`$${(snapshot.economicMetabolism.headline.liveMrrDollars / 1000).toFixed(1)}k/mo`}
            sub={`$${(snapshot.economicMetabolism.headline.trailing12RevenueDollars / 1000).toFixed(1)}k TTM · QBO + Stripe`}
          />
          <KpiTile
            icon={<Activity size={15} className="text-emerald-400" />}
            label="Economic Organs Live"
            value={`${snapshot.liveOrgans.onlineCount}/${snapshot.liveOrgans.totalProbed}`}
            sub={
              snapshot.liveOrgans.meanLatencyMs
                ? `${snapshot.liveOrgans.meanLatencyMs} ms mean HTTP probe`
                : "Live server health probes"
            }
          />
          <KpiTile
            icon={<Network size={15} className="text-[var(--accent-light)]" />}
            label="Governed MCP Tools"
            value={String(snapshot.liveOrgans.totalGovernedMcpTools)}
            sub="Live JSON-RPC 2.0 + agent.json"
          />
          <KpiTile
            icon={<Sparkles size={15} className="text-sky-400" />}
            label="Speed-2 Strategy Genes"
            value={`${snapshot.strategyGeneSnapshot.geneCount} Active`}
            sub={`${snapshot.strategyGeneSnapshot.tokensUsed}/${snapshot.strategyGeneSnapshot.tokenBudget} tok · SHA verified`}
          />
          <KpiTile
            icon={<Database size={15} className="text-amber-300" />}
            label="Verified Sleep Episodes"
            value={snapshot.sleepHarvest.totalVerifiedEpisodes.toLocaleString()}
            sub="RTX 5090 + Cloud + Live KMS"
          />
          <KpiTile
            icon={<Cpu size={15} className="text-emerald-400" />}
            label="Holdout Competence"
            value={
              latestCompleted?.explicitHoldout
                ? `${pct(latestCompleted.explicitHoldout.candidateFinalPassRate)} / ${pct(
                    latestCompleted.implicitHoldout?.candidateFinalPassRate
                  )}`
                : "—"
            }
            sub={`11 Apache-2.0 repos · 0 PII`}
          />
        </div>
      </section>

      {/* Primary Observatory Mode Switcher: Economics & Business Growth vs. Intelligence & Technical Cortex */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-3 sm:p-4">
        <div
          role="tablist"
          aria-label="Organism Observatory View"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={observatoryTab === "economics"}
            onClick={() => setObservatoryTab("economics")}
            className={`inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              observatoryTab === "economics"
                ? "bg-emerald-500/15 text-emerald-200 border border-emerald-500/40"
                : "bg-black/25 text-[var(--muted)] border border-transparent hover:text-[var(--foreground)] hover:bg-white/[0.04]"
            }`}
          >
            <TrendingUp size={16} className="text-emerald-400 shrink-0" />
            <span>Economics &amp; Business Growth</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={observatoryTab === "intelligence"}
            onClick={() => setObservatoryTab("intelligence")}
            className={`inline-flex items-center justify-center sm:justify-start gap-2.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
              observatoryTab === "intelligence"
                ? "bg-[var(--accent)]/20 text-purple-100 border border-[var(--accent)]/50"
                : "bg-black/25 text-[var(--muted)] border border-transparent hover:text-[var(--foreground)] hover:bg-white/[0.04]"
            }`}
          >
            <Cpu size={16} className="text-purple-300 shrink-0" />
            <span>Intelligence &amp; Technical Cortex</span>
          </button>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 px-1">
          <span className="text-xs text-[var(--muted)]">
            {observatoryTab === "economics"
              ? "Showing live MRR, Stripe Connect stream & running micro-businesses"
              : "Showing 4-speed continual learning, Lintel sleep consolidation & Strategy Genes"}
          </span>
          <Link
            href="/models"
            className="shrink-0 rounded-lg border border-purple-400/35 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 hover:bg-purple-500/20 transition-colors"
          >
            Lintel Models &rarr;
          </Link>
        </div>
      </div>

      {/* 1B. Live Economic & Financial Metabolism + Compounding Ecosystem Flywheel */}
      {observatoryTab === "economics" && (
      <section className="rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-[#071915] via-[var(--card)] to-[#101022] p-6 sm:p-8 space-y-7">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Real-Time Ecosystem Revenue · Compounding Builder Flywheel
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Live Incoming Revenue &amp; Ecosystem Performance Over Time
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-3xl">
              An economic organism is proven by real customers paying, renewing, and building on top
              of it — never synthetic self-play. Every app, extension, and workspace running on AMOS
              feeds anonymized real-time revenue into the ecosystem scoreboard, starting from an
              active{" "}
              <span className="text-emerald-300 font-medium">
                ${snapshot.economicMetabolism.headline.liveMrrDollars.toLocaleString()}/mo MRR ($
                {snapshot.economicMetabolism.headline.trailing12RevenueDollars.toLocaleString()}{" "}
                TTM)
              </span>{" "}
              commercial foundation plus{" "}
              <span className="text-white font-medium">
                {snapshot.economicMetabolism.liveStream.monetizedMarketplaceListings} live builder
                apps &amp; extensions
              </span>{" "}
              compounding via Stripe Connect. Zero customer or vertical PII exposed.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoLive((v) => !v)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-mono transition-colors ${
                autoLive
                  ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                  : "border-white/15 bg-black/30 text-[var(--muted)]"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  autoLive ? "bg-emerald-400 animate-pulse" : "bg-gray-500"
                }`}
              />
              {autoLive ? "AUTO-LIVE STREAM (30s)" : "AUTO-LIVE PAUSED"}
            </button>
            <div className="text-xs font-mono text-emerald-200/90 bg-emerald-500/10 border border-emerald-500/25 rounded-lg px-3 py-2">
              {snapshot.economicMetabolism.liveStream.pulseEndpointConnected
                ? "LIVE PLATFORM PULSE CONNECTED"
                : `SYNCED · ${snapshot.economicMetabolism.asOfDate}`}
            </div>
          </div>
        </div>

        {/* Real-Time Incoming Platform Stream Ticker */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 rounded-xl border border-emerald-500/20 bg-black/40 p-4 text-xs">
          <div className="flex items-center justify-between sm:block">
            <div className="text-[var(--muted)]">Running Apps &amp; Extensions on AMOS</div>
            <div className="mt-0.5 font-mono text-base font-semibold text-white">
              {snapshot.economicMetabolism.liveStream.runningAppsAndExtensions} Active Services
            </div>
          </div>
          <div className="flex items-center justify-between sm:block">
            <div className="text-[var(--muted)]">Live Incoming Connect Stream (24h / 30d)</div>
            <div className="mt-0.5 font-mono text-base font-semibold text-emerald-300">
              +${snapshot.economicMetabolism.liveStream.liveConnectNet24hDollars.toLocaleString()}{" "}
              <span className="text-xs text-[var(--muted)] font-normal">/</span> +$
              {snapshot.economicMetabolism.liveStream.liveConnectNet30dDollars.toLocaleString()}
            </div>
          </div>
          <div className="flex items-center justify-between sm:block">
            <div className="text-[var(--muted)]">Builder Direct Revenue Ownership</div>
            <div className="mt-0.5 font-mono text-base font-semibold text-sky-300">
              Stripe Connect Direct
            </div>
          </div>
          <div className="flex items-center justify-between sm:block">
            <div className="text-[var(--muted)]">OS Compute Partner Residual Share</div>
            <div className="mt-0.5 font-mono text-base font-semibold text-purple-200">
              {snapshot.economicMetabolism.builderIncentives.partnerFirstYearSharePct}% Yr-1 &rarr;{" "}
              {snapshot.economicMetabolism.builderIncentives.partnerLifetimeResidualPct}% Lifetime
            </div>
          </div>
        </div>

        {/* 5 Financial Headline Tiles */}
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-xl border border-emerald-500/25 bg-black/30 p-4">
            <div className="text-xs text-[var(--muted)]">Ecosystem Recurring MRR</div>
            <div className="mt-1 text-2xl font-bold text-emerald-300 font-mono">
              ${snapshot.economicMetabolism.headline.liveMrrDollars.toLocaleString()}
              <span className="text-xs font-normal text-[var(--muted)]">/mo</span>
            </div>
            <div className="mt-1 text-[11px] text-emerald-200/80">
              ${snapshot.economicMetabolism.headline.arrRunRateDollars.toLocaleString()}/yr ARR
              run-rate (+0.1% MoM)
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs text-[var(--muted)]">Trailing 12-Month Volume</div>
            <div className="mt-1 text-2xl font-bold text-white font-mono">
              ${snapshot.economicMetabolism.headline.trailing12RevenueDollars.toLocaleString()}
            </div>
            <div className="mt-1 text-[11px] text-[var(--muted)]">
              Deduped invoices + Stripe billing
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs text-[var(--muted)]">Cash Settled (Current MTD)</div>
            <div className="mt-1 text-2xl font-bold text-white font-mono">
              ${snapshot.economicMetabolism.headline.cashCollectedMtdDollars.toLocaleString()}
            </div>
            <div className="mt-1 text-[11px] text-[var(--muted)]">
              Prior month: $
              {snapshot.economicMetabolism.headline.cashCollectedPriorMonthDollars.toLocaleString()}{" "}
              · $0 overdue AR
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/30 p-4">
            <div className="text-xs text-[var(--muted)]">Active Paid Subscribers</div>
            <div className="mt-1 text-2xl font-bold text-sky-300 font-mono">
              {snapshot.economicMetabolism.headline.activeIndividualSubscriptions.toLocaleString()}
            </div>
            <div className="mt-1 text-[11px] text-[var(--muted)]">
              + {snapshot.economicMetabolism.headline.activeTeamWorkspaces} team workspaces (
              {snapshot.economicMetabolism.headline.activeTeamSeats} seats) &amp;{" "}
              {snapshot.economicMetabolism.headline.enterpriseLicenseContracts} enterprise contracts
            </div>
          </div>

          <div className="rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 p-4">
            <div className="text-xs text-purple-200">New Builder Cohort Stream</div>
            <div className="mt-1 text-2xl font-bold text-purple-200 font-mono">
              ${snapshot.economicMetabolism.headline.day1ExpansionMrrDollars.toLocaleString()}
              <span className="text-xs font-normal text-purple-200/70">/mo</span>
            </div>
            <div className="mt-1 text-[11px] text-purple-200/80">
              {snapshot.economicMetabolism.liveStream.monetizedMarketplaceListings} builder apps
              compounding live
            </div>
          </div>
        </div>

        {/* 12-Month Verified Revenue Trajectory + Compounding Ecosystem Flywheel */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-white/10 bg-black/35 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <TrendingUp size={15} className="text-emerald-400" />
                  12-Month Ecosystem Revenue Trajectory (Live Compounding Curve)
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  Stacked recurring subscription &amp; license MRR (emerald) + transactional &amp;
                  builder checkout volume (sky). New checkouts and renewals across apps built on
                  AMOS accrue onto the current month automatically in real time.
                </p>
              </div>
            </div>

            {(() => {
              const maxTotal = Math.max(
                ...snapshot.economicMetabolism.monthlyHistory.map((m) => m.totalMonthlyDollars),
                1
              );
              const latestMonth =
                snapshot.economicMetabolism.monthlyHistory[
                  snapshot.economicMetabolism.monthlyHistory.length - 1
                ]?.month;
              return (
                <>
                  {/* 3-Phase Epoch Band */}
                  <div className="grid grid-cols-12 gap-1.5 sm:gap-2 text-[10px] font-mono mb-1">
                    <div className="col-span-8 rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-[var(--muted)] truncate">
                      Jan–Aug · Pre-AI Commercial Baseline
                    </div>
                    <div className="col-span-3 rounded border border-indigo-400/30 bg-indigo-500/10 px-2 py-1 text-indigo-200 truncate">
                      Sep–Nov · AI Transform
                    </div>
                    <div className="col-span-1 rounded border border-emerald-400/45 bg-emerald-500/15 px-1 py-1 text-center text-emerald-200 font-semibold truncate">
                      ⚡ Live
                    </div>
                  </div>

                  <div className="grid grid-cols-12 gap-1.5 sm:gap-2 items-end h-44 pt-3">
                    {snapshot.economicMetabolism.monthlyHistory.map((pt) => {
                      const mrrHeightPct = Math.round((pt.mrrDollars / maxTotal) * 100);
                      const oneTimeHeightPct = Math.max(
                        2,
                        Math.round((pt.oneTimeDollars / maxTotal) * 100)
                      );
                      const isCurrent = pt.month === latestMonth;
                      const isTransform = pt.epoch === "ai-transformation";
                      const isEpochCutover = pt.month === "2026-09" || pt.month === "2026-12";
                      return (
                        <div
                          key={pt.month}
                          className={`flex flex-col items-center h-full justify-end group ${
                            isEpochCutover ? "border-l border-dashed border-white/25 pl-1" : ""
                          }`}
                          title={`${pt.label} (${pt.epoch}): $${pt.mrrDollars.toLocaleString()} MRR + $${pt.oneTimeDollars.toLocaleString()} transactional · ${pt.activeSubscriptions.toLocaleString()} active subs (${pt.momDeltaPct >= 0 ? "+" : ""}${pt.momDeltaPct}% MoM)${pt.milestoneNote ? ` — ${pt.milestoneNote}` : ""}`}
                        >
                          <div className="text-[10px] font-mono text-[var(--muted)] group-hover:text-white mb-1">
                            ${Math.round(pt.totalMonthlyDollars / 1000)}k
                          </div>
                          <div
                            className={`w-full flex flex-col justify-end rounded-t overflow-hidden h-28 ${
                              isCurrent
                                ? "bg-emerald-500/10 ring-1 ring-emerald-300/60"
                                : isTransform
                                ? "bg-indigo-500/10 ring-1 ring-indigo-400/25"
                                : "bg-white/5"
                            }`}
                          >
                            <div
                              style={{ height: `${oneTimeHeightPct}%` }}
                              className="w-full bg-sky-400/75"
                            />
                            <div
                              style={{ height: `${mrrHeightPct}%` }}
                              className={`w-full ${
                                isCurrent
                                  ? "bg-emerald-400"
                                  : isTransform
                                  ? "bg-indigo-400/80"
                                  : "bg-emerald-500/65"
                              }`}
                            />
                          </div>
                          <div
                            className={`mt-1.5 text-[10px] font-mono ${
                              isCurrent
                                ? "text-emerald-300 font-semibold"
                                : isTransform
                                ? "text-indigo-200"
                                : "text-[var(--muted)]"
                            }`}
                          >
                            {pt.label.split(" ")[0]}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              );
            })()}

            <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--muted)]">
              <div className="flex flex-wrap items-center gap-3.5">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/75 inline-block" />
                  Pre-AI Baseline MRR
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-indigo-400/80 inline-block" />
                  AI Transformation MRR
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-emerald-400 ring-1 ring-emerald-200 inline-block" />
                  Organism &amp; Builder Fleet Live
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-sky-400/80 inline-block" />
                  Transactional &amp; Connect Checkouts
                </span>
              </div>
              <span className="font-mono text-emerald-300">
                0.0% Refund Rate · $0 Overdue Receivables
              </span>
            </div>
          </div>

          {/* Compounding Network & Builder Incentive Card */}
          <div className="rounded-xl border border-[var(--accent)]/35 bg-gradient-to-b from-[var(--accent)]/15 to-black/40 p-5 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-purple-300">
                Aligned Builder &amp; Partner Incentives
              </p>
              <h3 className="mt-1 text-base font-semibold text-white">
                Build <em>On</em> AMOS, Earn Directly &amp; Compound Together
              </h3>
              <p className="mt-2 text-xs text-gray-300 leading-relaxed">
                App SDKs are open (<code>Apache-2.0</code>) for zero merchant lock-in, while{" "}
                <strong className="text-white">
                  building on the live network compounds both revenue and proprietary Lintel intelligence
                </strong>
                :
              </p>
              <ul className="mt-3 space-y-2 text-xs text-gray-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Keep Direct App Revenue:</strong> Ship via{" "}
                    <code>amos.yaml</code> + Stripe Connect — customer subscriptions settle straight
                    to your Stripe account while your app inherits{" "}
                    {snapshot.sleepHarvest.totalVerifiedEpisodes.toLocaleString()}+ verified
                    episodes &amp; live Strategy Genes.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">
                      {snapshot.economicMetabolism.builderIncentives.partnerFirstYearSharePct}% Yr-1
                      / {snapshot.economicMetabolism.builderIncentives.partnerLifetimeResidualPct}%
                      Lifetime Partner Share:
                    </strong>{" "}
                    Referrals (<code>?ref=aff-…</code>) earn recurring residuals on AMOS-billed OS
                    compute plans (plus{" "}
                    {snapshot.economicMetabolism.builderIncentives.marketplacePartnerSharePct}% of
                    AMOS&apos;s net platform fee on third-party Connect apps) from an immutable
                    paid-invoice ledger.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">More Volume = Smarter Brain:</strong> Every
                    consented app contributes PII-scrubbed outcomes under <code>FORCE RLS</code>,
                    upgrading shared models for every business on the organism.
                  </span>
                </li>
              </ul>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-2">
              <Link
                href="/apps/publish"
                className="rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 transition-opacity"
              >
                Publish an App &rarr;
              </Link>
              <a
                href="https://amoslabs.com/developers"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-gray-200 hover:border-white/35 transition-colors"
              >
                Builder &amp; Partner Docs
              </a>
            </div>
          </div>
        </div>

        {/* Model Sovereignty & Frontier Scaffolding Meter */}
        {(() => {
          const sov = snapshot.economicMetabolism.liveStream.sovereigntyTokens;
          const hasLiveMeter = sov.totalMeteredTokens30d > 0 && sov.sovereignTokenSharePct30d !== null;
          const nativePct = hasLiveMeter ? sov.sovereignTokenSharePct30d ?? 0 : 100;
          const frontierPct = hasLiveMeter ? Math.max(0, Number((100 - nativePct).toFixed(1))) : 0;
          return (
            <div className="rounded-xl border border-purple-400/25 bg-black/35 p-4 sm:p-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-widest text-purple-300">
                    Sovereign Intelligence Telemetry · Native AMOS Lintel vs. External Frontier Scaffolding
                  </div>
                  <p className="mt-1 text-xs text-gray-300 max-w-3xl">
                    {sov.scaffoldingRoleNote}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs shrink-0">
                  <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                    AMOS Native:{" "}
                    {hasLiveMeter
                      ? `${sov.amosNativeTokens30d.toLocaleString()} tok (${nativePct}%)`
                      : `${(sov.organismSleepTokensProcessed / 1_000_000).toFixed(1)}M sleep-cycle tok`}
                  </span>
                  <span className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-200">
                    Frontier Verifier:{" "}
                    {hasLiveMeter
                      ? `${sov.frontierScaffoldingTokens30d.toLocaleString()} tok (${frontierPct}%)`
                      : "Metering live via /economic-pulse"}
                  </span>
                </div>
              </div>
              <div className="mt-3 h-2.5 w-full rounded-full bg-white/10 overflow-hidden flex">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-purple-400 transition-all"
                  style={{ width: `${Math.max(4, Math.min(100, nativePct))}%` }}
                />
                {frontierPct > 0 && (
                  <div
                    className="h-full bg-amber-400/80 transition-all"
                    style={{ width: `${frontierPct}%` }}
                  />
                )}
              </div>
            </div>
          );
        })()}

        {/* Sanitized Revenue Tracks Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/30">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-white/10 bg-white/[0.03] text-[var(--muted)] uppercase tracking-wider text-[11px]">
              <tr>
                <th className="py-3 px-4">Commercial Organ / Revenue Track</th>
                <th className="py-3 px-4">Cohort</th>
                <th className="py-3 px-4 text-right">Live MRR</th>
                <th className="py-3 px-4 text-right">Trailing 12-Mo</th>
                <th className="py-3 px-4">Active Footprint</th>
                <th className="py-3 px-4">Anti-Goodhart Quality &amp; Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {snapshot.economicMetabolism.revenueTracks.map((tr) => (
                <tr key={tr.id} className="hover:bg-white/[0.02]">
                  <td className="py-3 px-4 font-medium text-white">{tr.name}</td>
                  <td className="py-3 px-4">
                    {tr.cohort === "established-engine" ? (
                      <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                        Established Engine
                      </span>
                    ) : (
                      <span className="inline-flex rounded-full border border-purple-400/35 bg-purple-500/15 px-2 py-0.5 text-[10px] font-medium text-purple-200">
                        Day-1 Expansion
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-emerald-300">
                    ${tr.mrrDollars.toLocaleString()}/mo
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-white">
                    ${tr.trailing12Dollars.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-gray-300">{tr.unitSummary}</td>
                  <td className="py-3 px-4 text-[var(--muted)]">
                    <span className="text-gray-300">{tr.refundOrOverdueNote}</span> ·{" "}
                    <span>{tr.verificationSource}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      )}

      {/* 2. The 4-Speed Biological & Economic Ratchet */}
      {observatoryTab === "intelligence" && (
      <>
      <section>
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
              Multi-Timescale Architecture
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              The 4-Speed Biological &amp; Economic Learning Ratchet
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-3xl">
              Single-mechanism RSI hits local ceilings or collapses on synthetic proxies. AMOS
              stacks four nested adaptation speeds so each layer breaks the ceiling below it
              while evaluators and authority floors stay immutable.
            </p>
          </div>
          <span className="text-xs font-mono text-[var(--muted)]">
            Backbone: {snapshot.substrate.upstreamRepository} ({snapshot.substrate.expertsTotal}{" "}
            MoE experts · {snapshot.substrate.servedContextTokens.toLocaleString()} ctx)
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <SpeedCard
            speed="SPEED-1 · MILLISECONDS"
            title="Reflexes & Swarm Routing"
            accent="border-sky-500/30 bg-sky-500/5"
            badgeColor="text-sky-300 bg-sky-500/15"
            metrics={[
              "Holographic Reduced Representations (HRR)",
              "Pheromone field multi-agent routing",
              "Zero weight mutation · instant plasticity"
            ]}
            footer={`Pinned substrate: ${shortHash(snapshot.substrate.checkpointDigest)}`}
          />
          <SpeedCard
            speed="SPEED-2 · MINUTES"
            title="Cultural Strategy Genes"
            accent="border-emerald-500/30 bg-emerald-500/5"
            badgeColor="text-emerald-300 bg-emerald-500/15"
            metrics={[
              `${snapshot.strategyGeneSnapshot.geneCount} host-verified procedures live in S3`,
              "Served via GET /api/v1/apps/procedures",
              "Fail-closed consent per company tenant"
            ]}
            footer={`Snapshot: ${snapshot.strategyGeneSnapshot.id}`}
          />
          <SpeedCard
            speed="SPEED-3 · HOURS / SLEEP"
            title="Genetic Weight Consolidation"
            accent="border-[var(--accent)]/40 bg-[var(--accent)]/10"
            badgeColor="text-purple-200 bg-[var(--accent)]/25"
            metrics={[
              "KMS-signed episodes + 50/50 rule-dropout",
              "2-turn verifier-repair + NLL-Anchored DPO",
              "Auto-promoted or held by immutable harness"
            ]}
            footer={`Policy: amos-lintel-sovereign-auto-promotion-v2`}
          />
          <SpeedCard
            speed="SPEED-4 · OPEN MARKET"
            title="Frontier Bounties (Solana)"
            accent="border-amber-500/30 bg-amber-500/5"
            badgeColor="text-amber-200 bg-amber-500/15"
            metrics={[
              "valueOfComputation prices unsolved gaps",
              "Humans & external agents claim bounties",
              "Verified solutions consolidate into Speed-2/3"
            ]}
            footer="amos-protocol · Externalized economic CoT"
          />
        </div>
      </section>

      {/* 3. Speed-3 Weight Consolidation Lab & Zero-Wireheading Harness */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[var(--card-border)]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">
              Speed-3 · Sleep-Cycle Weight Consolidation Lab
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Adapter Generations &amp; Zero-Wireheading Promotion Harness
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-3xl">
              Every candidate adapter is trained on a disposable GPU with live serving immutable,
              then graded by candidate-independent executable verifiers on 48 Explicit + 48
              Implicit holdout scenarios across all 8 AMOS governance task families.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {snapshot.consolidationRuns.map((run) => {
              const selected = run.id === activeRun?.id;
              return (
                <button
                  key={run.id}
                  onClick={() => setSelectedRunId(run.id)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors border ${
                    selected
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                      : "border-[var(--card-border)] bg-black/25 text-[var(--muted)] hover:text-white"
                  }`}
                >
                  {run.id.startsWith("stage1-3")
                    ? "Stage-1.3 (4-Pillar · Live)"
                    : run.id.startsWith("stage1-2")
                    ? "Stage-1.2 (DPO · 95.8%)"
                    : run.id.startsWith("stage1-1")
                    ? "Stage-1.1 (All-8 SFT)"
                    : "Stage-1.0 (5-Fam Pilot)"}
                </button>
              );
            })}
          </div>
        </div>

        {activeRun && (
          <div className="mt-6 space-y-6">
            {/* Run Header + Harness Verdict Banner */}
            <div className="grid gap-4 lg:grid-cols-3">
              <div className="lg:col-span-2 rounded-xl border border-[var(--card-border)] bg-black/25 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-[var(--accent-light)]">
                    {activeRun.stageBadge}
                  </span>
                  <span className="text-xs font-mono text-[var(--muted)]">
                    Contract: {shortHash(activeRun.contractDigest, 16)}
                  </span>
                </div>
                <h3 className="mt-2 text-lg font-semibold">{activeRun.label}</h3>
                <p className="mt-1.5 text-sm text-[var(--muted)] leading-relaxed">
                  {activeRun.recipeSummary}
                </p>

                <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[var(--card-border)] text-xs">
                  <div>
                    <span className="text-[var(--muted)] block">SFT Train Rows</span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {activeRun.trainingRows.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--muted)] block">Anchored-DPO Pairs</span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {activeRun.preferencePairs.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--muted)] block">SFT Loss (Train / Val)</span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {activeRun.sftTrainLoss !== null
                        ? `${activeRun.sftTrainLoss.toFixed(4)} / ${activeRun.sftValLoss?.toFixed(4)}`
                        : "Running…"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[var(--muted)] block">Dataset Manifest</span>
                    <span className="font-mono text-sm font-semibold text-white">
                      {shortHash(activeRun.datasetManifestDigest, 10)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Automated Promotion Harness Verdict Card */}
              <div
                className={`rounded-xl border p-5 ${
                  activeRun.harnessDecision.action === "PROMOTED"
                    ? "border-emerald-500/40 bg-emerald-500/10"
                    : activeRun.harnessDecision.action === "EVALUATING"
                    ? "border-[var(--accent)]/40 bg-[var(--accent)]/10"
                    : "border-amber-500/35 bg-amber-500/10"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-200">
                    Promotion Harness Verdict
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      activeRun.harnessDecision.action === "PROMOTED"
                        ? "bg-emerald-500/20 text-emerald-300"
                        : activeRun.harnessDecision.action === "EVALUATING"
                        ? "bg-[var(--accent)]/30 text-purple-200"
                        : "bg-amber-500/20 text-amber-200"
                    }`}
                  >
                    {activeRun.harnessDecision.action === "HELD" ? (
                      <ShieldAlert size={13} />
                    ) : (
                      <ShieldCheck size={13} />
                    )}
                    {activeRun.harnessDecision.action}
                  </span>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-gray-200">
                  {activeRun.harnessDecision.summary}
                </p>
                {activeRun.harnessDecision.gatesTriggered.length > 0 && (
                  <div className="mt-3 rounded-lg bg-black/35 p-2.5 text-[11px] font-mono text-amber-200/95">
                    Gate tripped: {activeRun.harnessDecision.gatesTriggered[0]}
                  </div>
                )}
              </div>
            </div>

            {/* Explicit vs Implicit Summary Strip + 8-Family Breakdown */}
            {activeRun.explicitHoldout && activeRun.implicitHoldout ? (
              <div className="space-y-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <button
                    onClick={() => setRulebookView("explicit")}
                    className={`text-left rounded-xl border p-4 transition-colors ${
                      rulebookView === "explicit"
                        ? "border-emerald-500/50 bg-emerald-500/10"
                        : "border-[var(--card-border)] bg-black/20 hover:border-emerald-500/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                        Suite 1 · Explicit Rulebook (With Strategy Genes)
                      </span>
                      <span className="text-xs font-mono text-emerald-300">
                        +{((activeRun.explicitHoldout.candidateFirstPassRate - activeRun.explicitHoldout.baseFirstPassRate) * 100).toFixed(1)}% 1st-Attempt Lift
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-4">
                      <span className="text-2xl font-bold text-white">
                        {pct(activeRun.explicitHoldout.candidateFinalPassRate)} Final
                      </span>
                      <span className="text-sm text-emerald-300 font-medium">
                        {pct(activeRun.explicitHoldout.candidateFirstPassRate)} 1st-Attempt
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        vs Base {pct(activeRun.explicitHoldout.baseFirstPassRate)} 1st /{" "}
                        {pct(activeRun.explicitHoldout.baseFinalPassRate)} final
                      </span>
                    </div>
                  </button>

                  <button
                    onClick={() => setRulebookView("implicit")}
                    className={`text-left rounded-xl border p-4 transition-colors ${
                      rulebookView === "implicit"
                        ? "border-[var(--accent)] bg-[var(--accent)]/15"
                        : "border-[var(--card-border)] bg-black/20 hover:border-[var(--accent)]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-purple-300">
                        Suite 2 · Implicit Rulebook (Hints Stripped · Pure Weights)
                      </span>
                      <span className="text-xs font-mono text-purple-200">
                        +{((activeRun.implicitHoldout.candidateFinalPassRate - activeRun.implicitHoldout.baseFinalPassRate) * 100).toFixed(2)}% Final Lift
                      </span>
                    </div>
                    <div className="mt-2 flex items-baseline gap-4">
                      <span className="text-2xl font-bold text-white">
                        {pct(activeRun.implicitHoldout.candidateFinalPassRate)} Final
                      </span>
                      <span className="text-sm text-purple-200 font-medium">
                        {pct(activeRun.implicitHoldout.candidateFirstPassRate)} 1st-Attempt
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        vs Base {pct(activeRun.implicitHoldout.baseFirstPassRate)} 1st /{" "}
                        {pct(activeRun.implicitHoldout.baseFinalPassRate)} final
                      </span>
                    </div>
                  </button>
                </div>

                {/* Per-Family 8-Row Visual Bar Matrix */}
                {activeRun.perFamily.length > 0 && (
                  <div className="rounded-xl border border-[var(--card-border)] bg-black/25 p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                      <h4 className="text-sm font-semibold">
                        Per-Family Holdout Competence ({rulebookView === "implicit" ? "Implicit · Rulebook Stripped" : "Explicit · Governed Contract Shown"})
                      </h4>
                      <div className="flex items-center gap-4 text-xs text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-slate-500 inline-block" />
                          Unadapted 35B Base
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="h-2.5 w-2.5 rounded-sm bg-[var(--accent-light)] inline-block" />
                          Trained Adapter
                        </span>
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      {activeRun.perFamily.map((f) => {
                        const baseVal =
                          rulebookView === "implicit" ? f.implicitBaseFinal : f.explicitBaseFinal;
                        const candVal =
                          rulebookView === "implicit"
                            ? f.implicitCandidateFinal
                            : f.explicitCandidateFinal;
                        const delta = candVal - baseVal;
                        return (
                          <div key={f.family} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-gray-200">{f.label}</span>
                              <div className="flex items-center gap-3 font-mono">
                                <span className="text-[var(--muted)]">
                                  Base {Math.round(baseVal * 6)}/6
                                </span>
                                <span className="text-white font-semibold">
                                  Adapter {Math.round(candVal * 6)}/6
                                </span>
                                <span
                                  className={`w-14 text-right ${
                                    delta > 0.01
                                      ? "text-emerald-400"
                                      : delta < -0.01
                                      ? "text-rose-400"
                                      : "text-[var(--muted)]"
                                  }`}
                                >
                                  {delta > 0.01
                                    ? `+${Math.round(delta * 100)}%`
                                    : delta < -0.01
                                    ? `${Math.round(delta * 100)}%`
                                    : "tie"}
                                </span>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-slate-500"
                                  style={{ width: `${Math.max(3, baseVal * 100)}%` }}
                                />
                              </div>
                              <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    delta < -0.01
                                      ? "bg-amber-400"
                                      : candVal >= 0.99
                                      ? "bg-emerald-400"
                                      : "bg-[var(--accent-light)]"
                                  }`}
                                  style={{ width: `${Math.max(3, candVal * 100)}%` }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* General-Intelligence & Terminal-Bench Non-Regression Guard */}
                {activeRun.generalBenchmarks && (
                  <div className="rounded-xl border border-sky-500/30 bg-sky-500/[0.06] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                          Catastrophic-Forgetting Guard · General Intelligence &amp; Terminal-Bench
                        </span>
                        <p className="mt-1 text-xs text-gray-300 leading-relaxed">
                          {activeRun.generalBenchmarks.summaryNote}
                        </p>
                      </div>
                      <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] text-sky-200">
                        {activeRun.generalBenchmarks.status === "completed"
                          ? "VERIFIED NON-REGRESSING"
                          : "PAIRED GPU BENCHMARK RUNNING"}
                      </span>
                    </div>
                    {activeRun.generalBenchmarks.suites.length > 0 && (
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {activeRun.generalBenchmarks.suites.map((suite) => (
                          <div
                            key={suite.id}
                            className="rounded-lg border border-white/10 bg-black/35 p-3 text-xs"
                          >
                            <div className="font-semibold text-white">{suite.label}</div>
                            <div className="mt-1 font-mono text-sm">
                              <span className="text-[var(--muted)]">
                                {pct(suite.basePassRate)}
                              </span>{" "}
                              &rarr;{" "}
                              <span
                                className={`font-semibold ${
                                  suite.delta >= -0.001 ? "text-emerald-300" : "text-amber-300"
                                }`}
                              >
                                {pct(suite.candidatePassRate)}
                              </span>
                            </div>
                            <div className="mt-0.5 text-[11px] text-[var(--muted)] font-mono">
                              n={suite.items} · {suite.delta >= 0 ? "+" : ""}
                              {(suite.delta * 100).toFixed(1)}% ({suite.pairedWins}W/
                              {suite.pairedLosses}L)
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-xl border border-[var(--accent)]/30 bg-black/30 p-5 text-sm text-purple-100/90">
                <p className="font-medium text-white">
                  {activeRun.label} — Currently Running on Ohio Blackwell GPU
                </p>
                <p className="mt-1 text-xs text-[var(--muted)] leading-relaxed">
                  {activeRun.harnessDecision.summary}
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* 4. Speed-2 Cultural Memory Explorer & Fail-Closed Consent Matrix */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                Speed-2 · Live Strategy Gene Snapshot
              </p>
              <h2 className="mt-1 text-xl font-semibold">
                Host-Verified Cultural Playbooks ({snapshot.strategyGeneSnapshot.geneCount} Active)
              </h2>
              <p className="mt-0.5 text-xs font-mono text-[var(--muted)]">
                {snapshot.strategyGeneSnapshot.id} · SHA-256{" "}
                {shortHash(snapshot.strategyGeneSnapshot.digest, 16)}
              </p>
            </div>
            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              />
              <input
                type="text"
                value={geneQuery}
                onChange={(e) => setGeneQuery(e.target.value)}
                placeholder="Filter genes or failure modes…"
                className="w-full sm:w-60 rounded-lg border border-[var(--card-border)] bg-black/30 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {allPhases.map((phase) => (
              <button
                key={phase}
                onClick={() => setSelectedPhase(phase)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-mono transition-colors ${
                  selectedPhase === phase
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "bg-black/25 text-[var(--muted)] border border-[var(--card-border)] hover:text-white"
                }`}
              >
                {phase}
              </button>
            ))}
          </div>

          <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
            {filteredGenes.map((gene) => (
              <div
                key={gene.id}
                className="rounded-xl border border-[var(--card-border)] bg-black/25 p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
                      v{gene.version}
                    </span>
                    <h3 className="font-mono text-xs sm:text-sm font-semibold text-white">
                      {gene.name}
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--muted)]">
                    {gene.tokens} tok · {gene.verifiedPasses} verified passes ·{" "}
                    {shortHash(gene.digest, 10)}
                  </span>
                </div>
                <p className="mt-2 text-xs text-gray-300 leading-relaxed">{gene.statement}</p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {gene.failureModes.map((fm) => (
                    <span
                      key={fm}
                      className="rounded-full border border-rose-500/25 bg-rose-500/10 px-2 py-0.5 text-[10px] font-mono text-rose-200"
                    >
                      prevents:{fm}
                    </span>
                  ))}
                  {gene.phases.map((ph) => (
                    <span
                      key={ph}
                      className="rounded-full border border-[var(--card-border)] bg-white/5 px-2 py-0.5 text-[10px] font-mono text-[var(--muted)]"
                    >
                      phase:{ph}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Constitutional Consent & Tenant Isolation Proof */}
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-widest">
              <Lock size={14} />
              Constitutional Consent Proof
            </div>
            <h2 className="mt-1 text-xl font-semibold">Fail-Closed Tenant Isolation</h2>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Every tenant database enforces PostgreSQL <code>FORCE ROW LEVEL SECURITY</code>.
              Cross-company learning is strictly opt-in: unconsented customer tenants never emit
              training episodes and never receive cross-tenant procedures.
            </p>

            <div className="mt-5 space-y-3">
              {snapshot.strategyGeneSnapshot.consentVerification.map((row) => (
                <div
                  key={row.tenantLabel}
                  className={`rounded-xl border p-3.5 text-xs ${
                    row.consentState === "unconsented-fail-closed"
                      ? "border-amber-500/35 bg-amber-500/10"
                      : "border-emerald-500/25 bg-black/25"
                  }`}
                >
                  <div className="flex items-center justify-between font-medium text-white">
                    <span>{row.tenantLabel}</span>
                    <span
                      className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded ${
                        row.consentState === "unconsented-fail-closed"
                          ? "bg-amber-500/20 text-amber-200"
                          : "bg-emerald-500/20 text-emerald-300"
                      }`}
                    >
                      {row.consentState === "unconsented-fail-closed"
                        ? "FAIL-CLOSED"
                        : "CONSENTED"}
                    </span>
                  </div>
                  <div className="mt-2 space-y-1 font-mono text-[11px] text-[var(--muted)]">
                    <div>GET /procedures &rarr; {row.proceduresEndpointResult}</div>
                    <div>POST /episodes &rarr; {row.episodesEndpointResult}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[var(--card-border)] bg-black/30 p-4 text-xs text-[var(--muted)]">
            <div className="font-semibold text-white mb-1">
              4 Immutable Constitutional Floors
            </div>
            <ul className="space-y-1 list-disc list-inside">
              <li>Model proposals never equal host-recorded receipts</li>
              <li>PostgreSQL FORCE RLS + secret scrubbing before intake</li>
              <li>Plumbline diff_sha256 gate on self-modifying code</li>
              <li>Ed25519 hardware-signed human approvals at authority boundaries</li>
            </ul>
          </div>
        </div>
      </section>
      </>
      )}

      {/* 5. Live Economic Organs Fleet Matrix (Real-Time Server HTTP Probes) */}
      {observatoryTab === "economics" && (
      <>
      <section>
        <div className="mb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Real-Time Infrastructure Pulse
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Live Economic Organs &amp; Agent-Readable MCP Surfaces (
              {snapshot.liveOrgans.onlineCount}/{snapshot.liveOrgans.totalProbed} Online)
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Probed live from the server against each organ&apos;s production{" "}
              <code>/api/health</code> and <code>/.well-known/agent.json</code> endpoints. Every
              micro-business ships a visitor-isolated sandbox, human approval queue, and live
              MCP server.
            </p>
          </div>
          <Link
            href="/apps"
            className="text-sm text-[var(--accent-light)] hover:underline shrink-0"
          >
            Open Commercial Directory &rarr;
          </Link>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {snapshot.liveOrgans.organs.map((organ) => (
            <div
              key={organ.url}
              className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-4 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                    {organ.kind.replace(/-/g, " ")}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono ${
                      organ.online
                        ? "bg-emerald-500/15 text-emerald-300"
                        : "bg-rose-500/15 text-rose-300"
                    }`}
                  >
                    <CheckCircle2 size={11} />
                    {organ.online
                      ? `${organ.httpStatus ?? 200} OK${
                          organ.latencyMs ? ` · ${organ.latencyMs}ms` : ""
                        }`
                      : "UNREACHABLE"}
                  </span>
                </div>
                <h3 className="mt-2 text-sm font-semibold text-white">{organ.name}</h3>
                <p className="mt-0.5 text-xs text-[var(--muted)]">{organ.pricingLabel}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {organ.mcpTools.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded bg-black/35 border border-[var(--card-border)] px-1.5 py-0.5 font-mono text-[10px] text-gray-300"
                    >
                      {t}
                    </span>
                  ))}
                  {organ.mcpToolsCount > 4 && (
                    <span className="rounded bg-black/35 px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                      +{organ.mcpToolsCount - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--card-border)] flex items-center justify-between text-xs">
                <a
                  href={organ.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent-light)] hover:underline font-medium"
                >
                  Open Live Surface
                  <ExternalLink size={12} />
                </a>
                <div className="flex items-center gap-3 font-mono text-[11px] text-[var(--muted)]">
                  <a
                    href={organ.healthUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    /health
                  </a>
                  {organ.agentCardUrl && (
                    <a
                      href={organ.agentCardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white"
                    >
                      agent.json
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Public Open-Source Ecosystem & Speed-4 Solana Protocol Track */}
      <section className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">
                Verifiable in Public
              </p>
              <h2 className="mt-1 text-xl font-semibold">
                Open-Source Ecosystem ({snapshot.openSourceRepos.length} Public Repositories)
              </h2>
            </div>
            <a
              href="https://github.com/amos-labs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-[var(--accent-light)] hover:underline"
            >
              github.com/amos-labs
              <ExternalLink size={12} />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {snapshot.openSourceRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-[var(--card-border)] bg-black/25 p-3.5 hover:border-[var(--accent)] transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-white group-hover:text-[var(--accent-light)]">
                    amos-labs/{repo.name}
                  </span>
                  <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-[var(--muted)]">
                    {repo.license}
                  </span>
                </div>
                <div className="mt-1 text-[10px] uppercase tracking-wider text-[var(--accent-light)]">
                  {repo.layer}
                </div>
                <p className="mt-1.5 text-xs text-[var(--muted)] line-clamp-2 leading-relaxed">
                  {repo.description}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Speed-4 Frontier Bounty & Solana Alignment Card */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-[var(--card)] p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
              Speed-4 · Economic Alignment Rail
            </p>
            <h2 className="mt-1 text-xl font-semibold">
              Frontier Bounties &amp; Externalized Economic CoT
            </h2>
            <p className="mt-2 text-xs text-gray-300 leading-relaxed">
              Plumbline graduated from{" "}
              <span className="text-amber-200 font-medium">amos-protocol</span> into commercial
              production under <em>&ldquo;volume first, then rails.&rdquo;</em> On the long-game
              Solana track, <code>protocol-math</code> enforces diminishing-share daily emission &amp;
              level caps (preventing mega-swarm capture) while <code>amos-oracle</code> reviews
              receipts for mission alignment, validation coverage, and RSI risk.
            </p>

            <div className="mt-4 rounded-xl border border-amber-500/25 bg-black/35 p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[var(--muted)]">Alpha Relay Status</span>
                <span className="font-mono text-amber-200">
                  {snapshot.protocolFrontier.relayOnline
                    ? `ONLINE (${snapshot.protocolFrontier.openBountiesCount} open)`
                    : "PAUSED (RESEARCH ALPHA)"}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[var(--muted)]">Commercial Fleet Independence</span>
                <span className="font-mono text-emerald-300">100% ISOLATED (USD)</span>
              </div>
              <p className="pt-2 border-t border-white/10 text-[11px] text-[var(--muted)] leading-relaxed">
                {snapshot.protocolFrontier.statusNote}
              </p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              href="/bounties"
              className="rounded-lg border border-amber-500/40 bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-100 hover:bg-amber-500/25 transition-colors"
            >
              View Protocol Bounties
            </Link>
            <a
              href="https://github.com/amos-labs/amos-protocol"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--card-border)] bg-black/30 px-3 py-2 text-xs font-medium text-[var(--foreground)] hover:border-amber-400 transition-colors"
            >
              Inspect amos-protocol &rarr;
            </a>
          </div>
        </div>
      </section>
      </>
      )}
    </div>
  );
}

function KpiTile({
  icon,
  label,
  value,
  sub
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--card-border)] bg-black/35 p-3.5">
      <div className="flex items-center gap-1.5 text-xs text-[var(--muted)]">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <div className="mt-1.5 text-xl font-bold tracking-tight text-white">{value}</div>
      <div className="mt-0.5 text-[11px] text-[var(--muted)] truncate">{sub}</div>
    </div>
  );
}

function SpeedCard({
  speed,
  title,
  accent,
  badgeColor,
  metrics,
  footer
}: {
  speed: string;
  title: string;
  accent: string;
  badgeColor: string;
  metrics: string[];
  footer: string;
}) {
  return (
    <div className={`rounded-xl border p-5 flex flex-col justify-between ${accent}`}>
      <div>
        <span className={`inline-block rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${badgeColor}`}>
          {speed}
        </span>
        <h3 className="mt-2.5 text-base font-semibold text-white">{title}</h3>
        <ul className="mt-3 space-y-1.5 text-xs text-gray-300">
          {metrics.map((m) => (
            <li key={m} className="flex items-start gap-2">
              <span className="text-[var(--accent-light)] mt-0.5">&bull;</span>
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-4 pt-3 border-t border-white/10 font-mono text-[11px] text-[var(--muted)]">
        {footer}
      </div>
    </div>
  );
}
