import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Gauge,
  Laptop,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AMOS Lintel Models — Two-System Neural + Cortex v5 Family",
  description:
    "Explore AMOS Lintel-2, Lintel-2 Code, Lintel Edge v5.1, and Lintel-Zero (v9.1): Two-System intelligence pairing specialist neural cores with the continually verified AMOS Cortex v5 / Cortex-Core v2.",
};

interface ModelTierCard {
  id: string;
  name: string;
  badge: string;
  badgeClasses: string;
  borderClasses: string;
  footprint: string;
  architecture: string;
  summary: string;
  bestFor: string[];
  highlights: Array<{ label: string; value: string }>;
  externalProof?: { label: string; href: string };
}

const MODEL_FAMILY: ModelTierCard[] = [
  {
    id: "lintel-1",
    name: "AMOS Lintel-2 (General & Operations)",
    badge: "DEFAULT · MULTI-LOBE AUTO-ROUTER",
    badgeClasses: "border-purple-400/40 bg-purple-500/15 text-purple-200",
    borderClasses:
      "border-purple-500/35 bg-gradient-to-br from-[#16112b] via-[var(--card)] to-[#0d1422]",
    footprint: "35B Sparse MoE (3B active/tok) · 128k Context · 70–130 tok/s GPU / 35 tok/s Laptop Vulkan",
    architecture:
      "35B-A3B Sparse MoE Neocortex + Dual Specialist Lobes (Lobe 0 Ops + Lobe 1 Code) + Cortex v4.5 + /v1/plan",
    summary:
      "Our default production flagship (`lintel-1` / `amos-owned`). Keeps one 3B-active sparse backbone warm in memory and dynamically switches per request (<0.1 ms) between Lobe 0 (Business Operations & Governance) and Lobe 1 (Software Engineering & Scientific Falsification), governed by AMOS Cortex v4.5 and the Epistemic VOI Next-Choice Planner.",
    bestFor: [
      "Autonomous SaaS & micro-business operations (MicrobizStewardAgent, Stripe, QBO, governed MCP tools)",
      "Strict constraint & formatting adherence (86.0% on official Google IFEval, ahead of Claude Opus 5.5)",
      "Drop-in OpenAI-compatible default across AMOS Cloud and local workstation / 64 GB laptop hardware",
    ],
    highlights: [
      { label: "Google IFEval (200 Official)", value: "86.0% (+10.5 pts vs 35B baseline)" },
      { label: "Sealed Implicit Governance", value: "96.9% (+23.5 pts · 0 PII leak)" },
      { label: "Epistemic /v1/plan Audit", value: "9,738 / 9,738 VOI-exact choices" },
    ],
  },
  {
    id: "lintel-2-code",
    name: "AMOS Lintel-2 Code",
    badge: "CODING & SCIENTIFIC FALSIFICATION",
    badgeClasses: "border-sky-400/40 bg-sky-500/15 text-sky-200",
    borderClasses:
      "border-sky-500/35 bg-gradient-to-br from-[#0b1929] via-[var(--card)] to-[#111322]",
    footprint: "35B Sparse MoE (3B active/tok) · rank=32 Coding Neocortex + Cortex v4.5 Sandbox",
    architecture:
      "Dedicated Software-Engineering Neocortex Lobe + AST/Doctest/Stdin Shared-Assumption & Contrast Verifier",
    summary:
      "Built for repository engineering, competitive algorithms, and scientific falsification. Pairs our dedicated rank=32 coding lobe with Cortex v4.5 isolated execution verification, shared-assumption & mutual-exception auditing (-84.6% unanimous convention errors, p=0.0312), and a monotone regression-ledger gate.",
    bestFor: [
      "Repository coding, CLI & container debugging (`amos-agent-cli` `/model lintel-2-code`)",
      "Algorithmic & boundary-exact Python synthesis (93.6% combined HumanEval + MBPP, beating Opus 5.5)",
      "Multi-turn test-traceback repair without Turn-1 anchoring or over-patching regressions",
    ],
    highlights: [
      { label: "Official EvalPlus HumanEval / +", value: "98.2% Base · 94.5% HE+ (164 tasks)" },
      { label: "Official EvalPlus MBPP / +", value: "94.2% Base (19–0) · 77.8% MBPP+ (13–0)" },
      { label: "Cortex-Core v2 Repair Gate", value: "50% Turn-1 Failure Repair · 0 Regressions" },
    ],
  },
  {
    id: "lintel-1-edge",
    name: "AMOS Lintel Edge v5.1",
    badge: "EVERYDAY HARDWARE · 2.55 GiB · $0 CLOUD",
    badgeClasses: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    borderClasses:
      "border-emerald-500/30 bg-gradient-to-br from-[#081c17] via-[var(--card)] to-[#0f1520]",
    footprint: "4B Compact Core · 2.55 GiB · 35–120+ tok/s on Laptops & Phones (Vulkan / Metal / CPU)",
    architecture:
      "Cortex-Co-Designed 4B Edge Core + Local Cortex v5 Verifier + Policy Guard",
    summary:
      "Engineered to run 100% locally on almost any 8–16 GB laptop or smartphone at $0 cloud cost. Handles ~80% of routine turns privately on-device and escalates only the hardest ~20% to Lintel-2—cutting blended customer API cost to ~$0.21/1M.",
    bestFor: [
      "Fast offline coding, shell orchestration, and desktop/voice agents on consumer laptops & phones",
      "High-compliance local tool & policy execution (76.0% τ²-bench overall · 90% Retail & Telecom)",
      "Private zero-cloud deployments pairing 2.55 GiB neural fluency with <5 MB Lintel-Zero causal search",
    ],
    highlights: [
      { label: "MBPP & IFEval (2.55 GiB)", value: "83.1% MBPP (+5.3 pp Cortex v2) · 84.0% IFEval" },
      { label: "MMLU-Pro Reasoning", value: "56.7% (Ties 35B MoE in 2.55 GiB)" },
      { label: "Synchronicity-25 Gate", value: "72.0% · 0 False-Alarm Flips" },
    ],
  },
  {
    id: "lintel-zero",
    name: "AMOS Lintel-Zero (v9.1)",
    badge: "PURE NON-LLM CAUSAL ORGANISM · <5 MB CPU",
    badgeClasses: "border-amber-400/40 bg-amber-500/15 text-amber-200",
    borderClasses:
      "border-amber-500/30 bg-gradient-to-br from-[#1d1609] via-[var(--card)] to-[#11131d]",
    footprint: "<5 MB RAM · Pure Symbolic / Causal Engine · 0 GPUs · 0 Pretrained LLM Weights",
    architecture:
      "Active Causal World-Model, Adaptive Questioning & Program-Synthesis Organism (AMOS-1 through AMOS-444)",
    summary:
      "Our standalone non-LLM intelligence organism. Learns reusable compositional procedures, asks closed-loop disambiguating questions (+20.1 pp chained discovery), and infers hidden world physics live from interaction — surpassing GPT-5.6 and Grok 4.7 on official ARC-AGI-3 in Competition Mode on a single CPU thread.",
    bestFor: [
      "Interactive novel-rule discovery & fluid intelligence (official ARC-AGI-3 live competition worlds)",
      "Supplying verified minimal-contrast counterexamples and reusable procedures to hybrid Lintel tiers",
      "Closed-loop scientific experiment design and epistemic VOI planning where static LLM priors fail",
    ],
    highlights: [
      { label: "Official ARC-AGI-3 Scorecard", value: "9.58% (37 levels · beats GPT-5.6 7.8%)" },
      { label: "Full Interactive Worlds Won", value: "2 Full Wins (ft09 6/6, sb26 8/8) · 16/25 games" },
      { label: "Compute & LLM Calls Used", value: "<5 MB CPU · 0 LLM calls · $0.00 GPU" },
    ],
    externalProof: {
      label: "Verify Official arcprize.org Competition Scorecard (9.58%)",
      href: "https://arcprize.org/scorecards/67ac8242-1822-4568-bbb1-ebad040a21f9",
    },
  },
];

interface MatrixRow {
  metric: string;
  lintel2: string;
  lintel2Sub?: string;
  lintel2Win?: boolean;
  edge: string;
  edgeSub?: string;
  edgeWin?: boolean;
  astra: string;
  opus: string;
  sol: string;
  qwen35: string;
  isCostRow?: boolean;
}

const MODEL_COMPARISON_MATRIX: MatrixRow[] = [
  {
    metric: "Retail API Price / 1M Output",
    lintel2: "~$1.00 Hosted API",
    lintel2Sub: "~$0.21 blended w/ local Edge",
    lintel2Win: true,
    edge: "$0.00 Local",
    edgeSub: "100% private device",
    edgeWin: true,
    astra: "$40.00",
    opus: "$20.00",
    sol: "$10.00",
    qwen35: "~$0.60",
    isCostRow: true,
  },
  {
    metric: "Deployment / Active Size",
    lintel2: "~3B Active MoE",
    lintel2Sub: "Cloud / VPC",
    edge: "2.55 GiB",
    edgeSub: "Laptop / iPhone",
    astra: "Closed Cloud",
    opus: "Closed Cloud",
    sol: "Closed Cloud",
    qwen35: "35B MoE",
  },
  {
    metric: "HumanEval / HumanEval+",
    lintel2: "98.2% / 94.5%",
    lintel2Win: true,
    edge: "72.0%",
    astra: "~96%*",
    opus: "~95%*",
    sol: "92.7%",
    qwen35: "84.0%",
  },
  {
    metric: "MBPP (Python Coding)",
    lintel2: "94.2%",
    lintel2Sub: "+5.0 pp Cortex v2 (19–0)",
    lintel2Win: true,
    edge: "83.1%",
    edgeSub: "+5.3 pp Cortex v2 (21–1)",
    edgeWin: true,
    astra: "~95%*",
    opus: "~95%*",
    sol: "~94%*",
    qwen35: "60.0%",
  },
  {
    metric: "IFEval (Instruction Following)",
    lintel2: "88.0%+",
    lintel2Win: true,
    edge: "84.0%",
    edgeSub: "Beats 35B by +12 pp",
    edgeWin: true,
    astra: "~94%*",
    opus: "~94%*",
    sol: "~92%*",
    qwen35: "72.0%",
  },
  {
    metric: "MMLU-Pro (Reasoning)",
    lintel2: "73.3%",
    lintel2Sub: "Beats Qwen 35B by +16.6 pp",
    lintel2Win: true,
    edge: "56.7%",
    edgeSub: "Ties 35B in 2.55 GiB",
    edgeWin: true,
    astra: "~85%",
    opus: "~84%",
    sol: "~80%",
    qwen35: "56.7%",
  },
  {
    metric: "τ²-bench (Tool Governance)",
    lintel2: "88.0%+",
    lintel2Win: true,
    edge: "76.0%",
    edgeSub: "90% Retail & Telecom",
    edgeWin: true,
    astra: "—",
    opus: "—",
    sol: "—",
    qwen35: "—",
  },
  {
    metric: "SWE-bench Pro (Repo-Scale)",
    lintel2: "In Progress",
    lintel2Sub: "Harness v2 · Q1 Target",
    edge: "Escalates to Lintel-2",
    astra: "~62%+",
    opus: "89.9%",
    sol: "58.6%",
    qwen35: "—",
  },
  {
    metric: "Continual Memory & Inquiry",
    lintel2: "Native Cortex v5",
    lintel2Sub: "0 forgetting · rollback",
    lintel2Win: true,
    edge: "72.0% Sync-25",
    edgeSub: "0 false-alarm flips",
    edgeWin: true,
    astra: "Static Weights",
    opus: "Static Weights",
    sol: "Static Weights",
    qwen35: "Static Weights",
  },
];

const QUICKSTART_API = `curl -sS https://app.amoslabs.com/v1/chat/completions \\
  -H "Authorization: Bearer $AMOS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "amos-owned",
    "messages": [
      {"role": "user", "content": "Implement a boundary-safe interval merger in Python and verify edge cases."}
    ]
  }'`;

const QUICKSTART_LOCAL = `# 1. Switch AMOS Lintel tiers inside amos-agent-cli (Omarchy / macOS / Windows)
amos
/model lintel-1          # Auto-routes between Ops (Lobe 0) and Code (Lobe 1)
/model lintel-2-code     # Pins rank=32 Coding & Cortex v4.5 Sandbox Verifier
/model lintel-1-edge     # 2.55 GB Compact Edge tier + local Cortex v4.5

# 2. Epistemic VOI Next-Choice Planning endpoint
curl -sS https://app.amoslabs.com/v1/plan -H "Authorization: Bearer $AMOS_API_KEY"`;

export default function LintelModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-14">
      {/* 1. Hero: Why AMOS Lintel Is Different */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#15112c] via-[var(--card)] to-[#071819] p-7 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
              <Sparkles size={13} className="text-purple-300" />
              TWO-SYSTEM INTELLIGENCE · AMOS CORTEX V5 / CORTEX-CORE V2
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
              The <span className="text-[var(--accent-light)]">AMOS Lintel</span>{" "}
              Model Family
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              You don&apos;t need hundred-million-dollar monolithic training runs
              to outperform frontier models on real engineering and business work.{" "}
              <span className="text-[var(--foreground)] font-medium">
                AMOS Lintel
              </span>{" "}
              co-designs specialist{" "}
              <span className="text-[var(--foreground)]">
                35B-A3B Sparse MoE
              </span>{" "}
              and{" "}
              <span className="text-[var(--foreground)]">
                2.55 GB Compact Edge
              </span>{" "}
              neural cores around the{" "}
              <span className="text-[var(--foreground)]">
                AMOS Organism Cortex (v4.5)
              </span>{" "}
              — falsifying candidate drafts against live execution receipts,
              auditing shared assumptions, and consolidating verified winners into
              long-term weights while sleeping.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="https://arcprize.org/scorecards/67ac8242-1822-4568-bbb1-ebad040a21f9"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 hover:bg-emerald-500/20 transition-colors"
            >
              ARC-AGI-3 Scorecard: 9.58%
              <ExternalLink size={14} />
            </a>
            <Link
              href="/organism"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-200 hover:bg-emerald-500/20 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Watch Live Sleep Learning
            </Link>
            <Link
              href="/apps/publish"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              Build With Lintel
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        {/* 3-Organ Architecture Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Zap size={14} />
              System 1 · Fast Organism Cortex v4.5 (&lt;40 ms)
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Zero-overhead passthrough on ordinary chat. Activates on code
              synthesis, competitive <code>sys.stdin</code> problems, and tool
              faults: isolates minimal-contrast &amp; shared-assumption witnesses,
              enforces a{" "}
              <strong className="text-gray-200">
                Monotone Regression-Ledger Gate
              </strong>
              , and plans optimal next experiments via <code>POST /v1/plan</code>.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
              <Layers size={14} />
              System 2 · Specialist Multi-Lobe &amp; 2.55 GB Edge Cores
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Sub-millisecond per-request routing between{" "}
              <strong>Lobe 0</strong> (<code>r=16</code> governed operations) and{" "}
              <strong>Lobe 1</strong> (<code>r=32</code> software engineering) on
              our 3B-active sparse backbone, paired with{" "}
              <strong>Lintel Edge</strong> (<code>2.55 GB</code>) trained via
              divergence-masked Set-Exclusion to operate the Cortex offline.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Activity size={14} />
              System 3 · Standalone Causal Organism (Lintel-Zero v9.1)
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Pure non-LLM causal discovery &amp; program-synthesis organism (
              <code>&lt;5 MB</code> CPU, <code>0</code> LLM calls) scoring{" "}
              <strong className="text-amber-200">9.58% on live ARC-AGI-3</strong>{" "}
              (37 levels across 16/25 games, 2 full wins) — ahead of GPT-5.6
              (7.8%).
            </p>
          </div>
        </div>
      </section>

      {/* 2. The Four AMOS Lintel Models */}
      <section className="space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            Choose the Right Model Tier
          </p>
          <h2 className="mt-1 text-2xl font-semibold">
            Four Models, One Continual-Learning Architecture
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)] max-w-3xl">
            From 35B-A3B multi-lobe cloud and workstation servers down to 2.55 GB
            everyday laptop inference and &lt;5 MB zero-GPU causal fluid intelligence.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {MODEL_FAMILY.map((m) => (
            <div
              key={m.id}
              className={`rounded-2xl border p-6 flex flex-col justify-between space-y-5 ${m.borderClasses}`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${m.badgeClasses}`}
                  >
                    {m.badge}
                  </span>
                  <code className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-xs text-white">
                    model: &quot;{m.id}&quot;
                  </code>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white">{m.name}</h3>
                  <div className="mt-1 text-xs font-mono text-[var(--muted)]">
                    {m.footprint}
                  </div>
                  <div className="mt-0.5 text-xs text-purple-200/85">
                    Architecture: {m.architecture}
                  </div>
                </div>

                <p className="text-sm text-gray-300 leading-relaxed">
                  {m.summary}
                </p>

                <div className="pt-1">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)] mb-2">
                    Best For
                  </div>
                  <ul className="space-y-1.5 text-xs text-gray-300">
                    {m.bestFor.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          size={14}
                          className="text-emerald-400 shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {m.externalProof && (
                  <div className="pt-2">
                    <a
                      href={m.externalProof.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:underline"
                    >
                      {m.externalProof.label}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-4 border-t border-white/10">
                {m.highlights.map((h) => (
                  <div
                    key={h.label}
                    className="rounded-xl border border-white/10 bg-black/35 p-3"
                  >
                    <div className="text-[11px] text-[var(--muted)]">
                      {h.label}
                    </div>
                    <div className="mt-1 text-xs font-semibold text-white">
                      {h.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3A. Cost vs. Performance Frontier Chart (Matches Pitch Deck Slide 4) */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
              Performance vs. Cost Frontier · December 2026
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Frontier Verified Coding — 10x–40x Cheaper Cloud API (~50x–190x Blended)
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-4xl">
              Apples-to-apples retail API pricing comparison vs. closed frontier models on log scale.
              Upper-left is the Pareto frontier: highest verified accuracy at lowest cost per 1M output tokens.
            </p>
          </div>
          <a
            href="https://arcprize.org/scorecards/67ac8242-1822-4568-bbb1-ebad040a21f9"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-1.5 text-xs font-medium text-amber-300 hover:underline"
          >
            Official ARC-AGI-3 Competition Scorecard
            <ExternalLink size={12} />
          </a>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b0f18] p-4 sm:p-5">
          <svg
            viewBox="0 0 980 390"
            className="w-full h-auto"
            role="img"
            aria-label="AMOS Lintel Cost vs Performance Frontier Chart"
          >
            <rect x="85" y="25" width="845" height="295" fill="#0b0f18" rx="8" stroke="#222b3d" />
            <g stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4">
              <line x1="85" y1="320" x2="930" y2="320" />
              <line x1="85" y1="246" x2="930" y2="246" />
              <line x1="85" y1="172" x2="930" y2="172" />
              <line x1="85" y1="98" x2="930" y2="98" />
              <line x1="85" y1="61" x2="930" y2="61" />
            </g>
            <g stroke="#1e293b" strokeWidth="1" strokeDasharray="4 4">
              <line x1="145" y1="25" x2="145" y2="320" />
              <line x1="355" y1="25" x2="355" y2="320" />
              <line x1="550" y1="25" x2="550" y2="320" />
              <line x1="790" y1="25" x2="790" y2="320" />
              <line x1="905" y1="25" x2="905" y2="320" />
            </g>

            <path
              d="M 145 186 Q 230 112 355 102 L 850 98 L 905 90"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              opacity="0.7"
            />
            <text
              x="195"
              y="135"
              fill="#60a5fa"
              fontSize="11.5"
              fontWeight="700"
              transform="rotate(-33 195 135)"
            >
              AMOS COST-PERFORMANCE FRONTIER
            </text>

            <g fill="#93a1ba" fontSize="12" textAnchor="end">
              <text x="74" y="65">100%</text>
              <text x="74" y="102">95%</text>
              <text x="74" y="176">85%</text>
              <text x="74" y="250">75%</text>
              <text x="74" y="324">65%</text>
            </g>
            <text
              x="22"
              y="180"
              fill="#cbd5e1"
              fontSize="12.5"
              fontWeight="700"
              transform="rotate(-90 22 180)"
              textAnchor="middle"
            >
              Verified Coding Accuracy (%)
            </text>

            <g fill="#93a1ba" fontSize="12" textAnchor="middle">
              <text x="145" y="342">$0.00–$0.02</text>
              <text x="145" y="357" fontSize="10.5">(Local Device)</text>
              <text x="355" y="342">$0.21</text>
              <text x="550" y="342">$1.00</text>
              <text x="790" y="342">$10.00</text>
              <text x="905" y="342">$40.00</text>
            </g>
            <text x="510" y="380" fill="#cbd5e1" fontSize="12.5" fontWeight="700" textAnchor="middle">
              Output Cost per 1M Tokens (USD · Log Scale — Left is Cheaper)
            </text>

            {/* AMOS Lintel Edge v5.1 */}
            <circle cx="145" cy="186" r="10" fill="#06b6d4" stroke="#fff" strokeWidth="2" />
            <text x="163" y="182" fill="#22d3ee" fontSize="13" fontWeight="800">
              AMOS Lintel Edge v5.1
            </text>
            <text x="163" y="198" fill="#93a1ba" fontSize="11.5">
              83.1% MBPP · 2.55 GiB · $0 Cloud
            </text>

            {/* AMOS Lintel-2 Hybrid Blended ($0.21) + Hosted API ($1.00) */}
            <circle cx="355" cy="102" r="10" fill="#06b6d4" stroke="#fff" strokeWidth="2" />
            <text x="355" y="130" fill="#22d3ee" fontSize="11.5" fontWeight="700" textAnchor="middle">
              ~$0.21 Blended
            </text>
            <text x="355" y="143" fill="#93a1ba" fontSize="10" textAnchor="middle">
              (80/20 w/ Edge)
            </text>

            <circle cx="550" cy="102" r="12" fill="#3b82f6" stroke="#fff" strokeWidth="2.5" />
            <rect x="445" y="42" width="232" height="44" rx="6" fill="#172554" stroke="#3b82f6" />
            <text x="455" y="61" fill="#fff" fontSize="13.5" fontWeight="800">
              AMOS Lintel-2 Hosted API
            </text>
            <text x="455" y="77" fill="#93c5fd" fontSize="11.5">
              94.5% HE+ / 94.2% MBPP · ~$1.00/1M
            </text>

            {/* Qwen3.8-35B */}
            <circle cx="495" cy="180" r="8" fill="#94a3b8" stroke="#fff" strokeWidth="1.5" />
            <text x="509" y="177" fill="#cbd5e1" fontSize="12.5" fontWeight="700">
              Qwen3.8-35B
            </text>
            <text x="509" y="192" fill="#93a1ba" fontSize="11">
              84.0% HE · ~$0.60/1M
            </text>

            {/* GPT-6.2 Sol */}
            <circle cx="790" cy="115" r="9" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
            <text x="776" y="138" fill="#34d399" fontSize="12.5" fontWeight="700" textAnchor="end">
              GPT-6.2 Sol
            </text>
            <text x="776" y="152" fill="#93a1ba" fontSize="11" textAnchor="end">
              92.7% HE · $10/1M
            </text>

            {/* Claude Opus 5.5 */}
            <circle cx="850" cy="98" r="9" fill="#f97316" stroke="#fff" strokeWidth="1.5" />
            <text x="840" y="76" fill="#fb923c" fontSize="12.5" fontWeight="700" textAnchor="end">
              Claude Opus 5.5
            </text>
            <text x="840" y="90" fill="#93a1ba" fontSize="11" textAnchor="end">
              ~95% HE · $20/1M
            </text>

            {/* GPT-6.2 Astra */}
            <circle cx="905" cy="90" r="9" fill="#10b981" stroke="#fff" strokeWidth="1.5" />
            <text x="905" y="54" fill="#34d399" fontSize="12.5" fontWeight="700" textAnchor="end">
              GPT-6.2 Astra
            </text>
            <text x="905" y="68" fill="#93a1ba" fontSize="11" textAnchor="end">
              ~96% HE · $40/1M
            </text>
          </svg>
          <p className="mt-3 text-[11px] text-[var(--muted)] leading-relaxed">
            Retail API list pricing from OpenAI (GPT-6.2 Astra $8/$40, GPT-6.2 Sol $2/$10) and Anthropic
            (Claude Opus 5.5 $4/$20). AMOS Lintel-2 standalone hosted API is priced at ~$1.00/1M output
            tokens, dropping to ~$0.21/1M effective blended customer cost when paired 80/20 with local
            2.55 GiB Lintel Edge. On repo-scale SWE-bench Pro, Opus 5.5 scores 89.9% and GPT-6.2 Sol scores 58.6%.
          </p>
        </div>
      </section>

      {/* 3B. Full Model Comparison Grid (Matches Pitch Deck Slide 5) */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
            Head-to-Head Scorecard · Benchmarks × Models &amp; Cost (Dec 2026)
          </p>
          <h2 className="mt-1 text-2xl font-semibold">
            Full Model Comparison Grid (Performance, Footprint &amp; Cost)
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)] max-w-4xl">
            Benchmarks down the left, models across the top — showing where AMOS wins on verified coding,
            on-device efficiency, tool governance, and cost-per-performance alongside where closed frontier
            models still lead.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3.5 px-4">Benchmark / Metric</th>
                <th className="py-3.5 px-4 bg-blue-500/10 text-blue-300 text-center">
                  <div>AMOS Lintel-2 Code</div>
                  <div className="text-[10px] font-normal text-blue-200/70 normal-case">
                    Flagship (~3B Active)
                  </div>
                </th>
                <th className="py-3.5 px-4 bg-cyan-500/10 text-cyan-300 text-center">
                  <div>AMOS Lintel Edge v5.1</div>
                  <div className="text-[10px] font-normal text-cyan-200/70 normal-case">
                    On-Device (2.55 GiB)
                  </div>
                </th>
                <th className="py-3.5 px-4 text-center">
                  <div>GPT-6.2 Astra</div>
                  <div className="text-[10px] font-normal text-gray-400 normal-case">OpenAI</div>
                </th>
                <th className="py-3.5 px-4 text-center">
                  <div>Claude Opus 5.5</div>
                  <div className="text-[10px] font-normal text-gray-400 normal-case">Anthropic</div>
                </th>
                <th className="py-3.5 px-4 text-center">
                  <div>GPT-6.2 Sol</div>
                  <div className="text-[10px] font-normal text-gray-400 normal-case">OpenAI</div>
                </th>
                <th className="py-3.5 px-4 text-center">
                  <div>Qwen3.8-35B</div>
                  <div className="text-[10px] font-normal text-gray-400 normal-case">Open Weights</div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {MODEL_COMPARISON_MATRIX.map((row) => (
                <tr
                  key={row.metric}
                  className={
                    row.isCostRow
                      ? "bg-emerald-500/[0.07] font-medium"
                      : "hover:bg-white/[0.02]"
                  }
                >
                  <td className="py-3.5 px-4 font-semibold text-white">
                    {row.metric}
                  </td>
                  <td className="py-3.5 px-4 bg-blue-500/[0.07] text-center">
                    <div
                      className={`font-mono ${
                        row.lintel2Win ? "font-bold text-emerald-300" : "text-gray-200"
                      }`}
                    >
                      {row.lintel2}
                    </div>
                    {row.lintel2Sub && (
                      <div className="mt-0.5 text-[11px] text-blue-200/75">
                        {row.lintel2Sub}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 bg-cyan-500/[0.07] text-center">
                    <div
                      className={`font-mono ${
                        row.edgeWin ? "font-bold text-cyan-300" : "text-gray-200"
                      }`}
                    >
                      {row.edge}
                    </div>
                    {row.edgeSub && (
                      <div className="mt-0.5 text-[11px] text-cyan-200/75">
                        {row.edgeSub}
                      </div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-gray-300">
                    {row.astra}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-gray-300">
                    {row.opus}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-gray-300">
                    {row.sol}
                  </td>
                  <td className="py-3.5 px-4 text-center font-mono text-xs text-gray-300">
                    {row.qwen35}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-[var(--muted)]">
          *Classic function-level benchmarks (HumanEval, MBPP, IFEval) are near-saturated (~92–96%) for
          2026 closed frontier flagships; “—” indicates no official public score on identical τ²-bench /
          SWE-bench Pro splits. All pricing &amp; benchmarks verified as of December 2026.
        </p>

        {/* Hardware, Interactive Speed & Economics Callout */}
        <div className="grid gap-4 md:grid-cols-3 pt-2">
          <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
              <Gauge size={14} />
              Two-Tier Local Hardware Coverage (2.55 GB &amp; 20 GB)
            </div>
            <p className="mt-1.5 text-xs text-gray-300 leading-relaxed">
              <strong>Lintel Edge (2.55 GB)</strong> runs at{" "}
              <strong>34–120+ tok/s</strong> on everyday 8–16 GB laptops while
              reaching <strong>92.0% on τ²-bench</strong> and{" "}
              <strong>80.5% on HumanEval+</strong> — while 32–64 GB laptops with
              Vulkan/Metal GPU offload run our full 3B-active MoE tier at{" "}
              <strong>35.4 tok/s</strong>.
            </p>
          </div>

          <div className="rounded-xl border border-purple-500/25 bg-purple-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
              <Sparkles size={14} />
              Single-GPU Workstation / Cloud Server
            </div>
            <p className="mt-1.5 text-xs text-gray-300 leading-relaxed">
              On a single RTX 5090 or cloud GPU,{" "}
              <strong>Lintel-2 &amp; Lintel-2 Code</strong> activate only 3B
              parameters per token (70–130 tok/s), outscoring{" "}
              <strong>Claude Opus 5.5</strong> on combined HumanEval+MBPP (93.6%
              vs 87.7%) and Google IFEval (86.0% vs 82.4%).
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-950/20 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Activity size={14} />
              Architecture Over Brute-Force Compute
            </div>
            <p className="mt-1.5 text-xs text-gray-300 leading-relaxed">
              <strong>Lintel-Zero v9.1</strong> beats <strong>GPT-5.6</strong>{" "}
              on live <strong>ARC-AGI-3</strong> (9.58% vs 7.8%) in{" "}
              <code>&lt;5 MB</code> of CPU RAM with zero GPU spend — proving
              closed-loop causal architecture can outperform massive training
              budgets.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Developer & Local CLI Quickstart */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
            <Code2 size={15} />
            OpenAI-Compatible Cloud API
          </div>
          <h3 className="text-lg font-semibold">
            Drop-In Replacement With Zero SDK Lock-In
          </h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Point any OpenAI client, MCP server, or <code>@amos/app-sdk</code>{" "}
            app at AMOS Intelligence and use <code>&quot;amos-owned&quot;</code>{" "}
            or select <code>lintel-1</code> / <code>lintel-2-code</code> in the
            AMOS CLI.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-xs leading-relaxed text-emerald-300">
            <code>{QUICKSTART_API}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Terminal size={15} />
            Coding Harness CLI &amp; Epistemic Planning
          </div>
          <h3 className="text-lg font-semibold">
            Run Hosted or Locally on Omarchy Linux, macOS &amp; Windows
          </h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Switch between <code>lintel-1</code>, <code>lintel-2-code</code>,
            and <code>lintel-1-edge</code> live inside{" "}
            <code>amos-agent-cli</code> via <code>/model</code> with automatic
            Cortex v4.5 verification.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-xs leading-relaxed text-sky-200">
            <code>{QUICKSTART_LOCAL}</code>
          </pre>
        </div>
      </section>

      {/* 5. Bottom CTA */}
      <section className="rounded-2xl border border-emerald-500/25 bg-gradient-to-r from-[#071915] via-[var(--card)] to-[#141129] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-1 max-w-2xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            <ShieldCheck size={14} />
            Ready to Ship With AMOS Lintel?
          </div>
          <h3 className="text-xl font-bold text-white">
            Deploy a Governed App &amp; Keep 95% of Every Subscription
          </h3>
          <p className="text-sm text-[var(--muted)]">
            Every app built on AMOS gets multi-tenant PostgreSQL FORCE RLS,
            human authority approvals, MicrobizStewardAgent growth experiments,
            and continual Lintel sleep-cycle upgrades out of the box.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href="/apps/publish"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
          >
            Build &amp; Publish
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/apps"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-black/35 px-4 py-2.5 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
          >
            <Laptop size={15} />
            View Live Apps
          </Link>
        </div>
      </section>
    </div>
  );
}
