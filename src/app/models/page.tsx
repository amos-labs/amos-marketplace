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
  title: "AMOS Lintel Models — Proprietary Two-System Hybrid + Cortex v4.5 Family",
  description:
    "Explore AMOS Lintel-2, Lintel-2 Code, Lintel Edge, and Lintel-Zero (v9.1): proprietary Two-System Hybrid models pairing specialist neural cores with the continual-learning AMOS Organism Cortex v4.5.",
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
      { label: "Official EvalPlus HumanEval / +", value: "95.1% Base · 92.1% HE+ (164 tasks)" },
      { label: "Official EvalPlus MBPP / +", value: "92.1% Base · 78.6% MBPP+ (p=0.023)" },
      { label: "Pre-Registered Test Selection", value: "100% solvable (56/56) at K=1 query" },
    ],
  },
  {
    id: "lintel-1-edge",
    name: "AMOS Lintel Edge",
    badge: "EVERYDAY HARDWARE · 2.5 GB · OFFLINE CORTEX V4.5",
    badgeClasses: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    borderClasses:
      "border-emerald-500/30 bg-gradient-to-br from-[#081c17] via-[var(--card)] to-[#0f1520]",
    footprint: "4B Gated-DeltaNet Compact Core · 2.55 GB · 35–120+ tok/s on Laptops (Vulkan / Metal / CPU)",
    architecture:
      "Cortex-Co-Designed 4B Gated-DeltaNet Neocortex + Local Cortex v4.5 Verifier + Policy Guard",
    summary:
      "Engineered to be the strongest model capable of running locally on almost any 8–16 GB laptop or desktop. Co-designed directly around Cortex v4.5—offloading execution, boundary perturbation, and tool policy enforcement to the <40 ms CPU Cortex rather than burning thousands of slow reasoning tokens.",
    bestFor: [
      "Fast offline coding, shell orchestration, and desktop/voice agents on 8–16 GB consumer laptops",
      "High-compliance local tool & policy execution (92.0% on Sierra τ²-bench with AMOS Policy Guard)",
      "Private zero-cloud deployments pairing 2.55 GB neural fluency with <5 MB Lintel-Zero causal search",
    ],
    highlights: [
      { label: "Sierra τ²-bench Policy Score", value: "92.0% (23/25 · +36 pts vs raw)" },
      { label: "EvalPlus HumanEval / +", value: "86.0% Base · 80.5% HE+ in 2.55 GB" },
      { label: "MMLU-Pro & Google IFEval", value: "70.0% MMLU-Pro · 92.0% IFEval" },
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

interface BenchmarkRow {
  benchmark: string;
  whatItMeasures: string;
  lintelScore: string;
  lintelModel: string;
  qwen35bBaseline: string;
  qwen27bBaseline: string;
  frontierAnchor: string;
  deltaOrTakeaway: string;
  outcomeTone: "win" | "tradeoff";
}

const BENCHMARK_COMPARISONS: BenchmarkRow[] = [
  {
    benchmark: "Official EvalPlus HumanEval & HumanEval+ (164 tasks)",
    whatItMeasures:
      "Canonical Python synthesis + 80x adversarial edge-case stress tests (SHA-256 paired receipts)",
    lintelScore: "95.1% Base / 92.1% HE+",
    lintelModel: "lintel-2-code (Cortex v4.5)",
    qwen35bBaseline: "93.9% Base / 89.6% HE+",
    qwen27bBaseline: "93.3% Base / 88.4% HE+",
    frontierAnchor: "Part of combined 542-task anchor below",
    deltaOrTakeaway: "+2.5 pts on strict HE+ vs Qwen 35B (+3.7 pts vs Qwen 27B; 6W / 2L)",
    outcomeTone: "win",
  },
  {
    benchmark: "Official EvalPlus MBPP & MBPP+ (378 tasks)",
    whatItMeasures:
      "378 Python algorithmic & stdlib tasks + 35x hidden boundary contracts per task",
    lintelScore: "92.1% Base / 78.6% MBPP+",
    lintelModel: "lintel-2-code (Cortex v4.5)",
    qwen35bBaseline: "88.9% Base / 75.4% MBPP+",
    qwen27bBaseline: "89.4% Base / 72.8% MBPP+",
    frontierAnchor: "Combined 542-task paired p = 0.0070 vs 35B",
    deltaOrTakeaway: "+3.2 pts Base & MBPP+ vs Qwen 35B (p=0.0227) · +5.8 pts MBPP+ vs Qwen 27B",
    outcomeTone: "win",
  },
  {
    benchmark: "Combined HumanEval + MBPP (542 Official Tasks)",
    whatItMeasures:
      "Apples-to-apples unweighted mean across all 164 HumanEval + 378 MBPP official tasks",
    lintelScore: "93.6% Base (85.3% Plus)",
    lintelModel: "lintel-2-code (3B-active MoE)",
    qwen35bBaseline: "91.4% Base (82.5% Plus)",
    qwen27bBaseline: "91.4% Base (80.6% Plus)",
    frontierAnchor: "Claude Opus 5.5: 87.7% combined ($5/$25 per 1M tok)",
    deltaOrTakeaway: "+5.9 pts ahead of Claude Opus 5.5 at pennies on the dollar (24W / 8L)",
    outcomeTone: "win",
  },
  {
    benchmark: "LiveCodeBench v6 (60 Post-2025 Competitive Tasks)",
    whatItMeasures:
      "Contamination-free LeetCode, AtCoder & Codeforces (30 functional + 30 sys.stdin, thinking=off)",
    lintelScore: "33.3% (100% Easy / 38.1% Med)",
    lintelModel: "lintel-2-code (Cortex v4.5)",
    qwen35bBaseline: "30.0% (18/60)",
    qwen27bBaseline: "31.7% (19/60)",
    frontierAnchor: "Frontier long-CoT mode (o4/Opus xhigh): ~65%–75% w/ 16k+ tok",
    deltaOrTakeaway: "Beats both Qwen 35B (+3.3 pts) & Qwen 27B (+1.7 pts) in fast non-CoT mode",
    outcomeTone: "win",
  },
  {
    benchmark: "Google IFEval (200 Official Constraint Prompts)",
    whatItMeasures:
      "Strict deterministic instruction, length, keyword, punctuation & formatting constraints",
    lintelScore: "86.0% (172/200 · -9.8% tok)",
    lintelModel: "lintel-2 (3B-active MoE)",
    qwen35bBaseline: "75.5% (151/200)",
    qwen27bBaseline: "91.0% (182/200 · 27B dense)",
    frontierAnchor: "Claude Opus 5.5: 81.0%–82.4%",
    deltaOrTakeaway: "+10.5 pts (42.9% error cut) over Qwen 35B & ahead of Opus 5.5; 27B dense leads",
    outcomeTone: "win",
  },
  {
    benchmark: "Official ARC-AGI-3 Interactive (25 Live Worlds)",
    whatItMeasures:
      "Competition-Mode fluid intelligence in unseen action/grid worlds (hosted on arcprize.org)",
    lintelScore: "9.58% (37 levels · 2 full wins)",
    lintelModel: "lintel-zero v9.1 (<5 MB CPU)",
    qwen35bBaseline: "0.11% (1 level)",
    qwen27bBaseline: "<0.2% (open-loop LLM)",
    frontierAnchor: "GPT-5.6: 7.8% · Grok 4.7: <7% · Opus 5 cluster: 30.2%",
    deltaOrTakeaway: "Surpasses GPT-5.6 & 87x Qwen 35B on <5 MB pure CPU with 0 LLM calls",
    outcomeTone: "win",
  },
  {
    benchmark: "Terminal-Bench Harbor Containers & SWE-bench Pro",
    whatItMeasures:
      "Native ARM64 Podman debugging/recovery (6-task slice) vs 100k-LOC multi-file repo engineering",
    lintelScore: "66.7% (4/6 Harbor slice)",
    lintelModel: "lintel-2 + AmosThinkingAgent",
    qwen35bBaseline: "50.0% slice (21.2% full TB 4.1)",
    qwen27bBaseline: "33.3% (2/6 · KV overflow on logs)",
    frontierAnchor: "Claude Opus 5.5: 59.6%–66.4% TB 4.0 · 89.9% SWE-Pro",
    deltaOrTakeaway: "+16.7 pts over Qwen 35B on Harbor slice; Opus 5.5 still leads 100k-LOC SWE-Pro",
    outcomeTone: "win",
  },
  {
    benchmark: "Sierra τ²-bench & Governed Tool Policy (Edge + Cloud)",
    whatItMeasures:
      "Enterprise customer-ops policy compliance vs unprompted multi-turn mutation chaining",
    lintelScore: "92.0% Edge τ² (2.5 GB) · 96.9% Gov",
    lintelModel: "lintel-1-edge (4B) / lintel-2",
    qwen35bBaseline: "83.3% τ² · 61.9% BFCL v4",
    qwen27bBaseline: "75.0% τ² · 59.4% BFCL v4",
    frontierAnchor: "lintel-2 double-gated τ²: 66.7% · BFCL v4: 53.1%",
    deltaOrTakeaway: "2.5 GB Edge + Policy Guard beats 35B/27B on τ² (92.0%); Lobe 0 gates mutations for human approval",
    outcomeTone: "tradeoff",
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
              PROPRIETARY TWO-SYSTEM HYBRID INTELLIGENCE · AMOS CORTEX V4.5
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

      {/* 3. Verified Public-Leaderboard & Competitor Benchmark Table */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Radical Scientific Transparency · Wins &amp; Trade-Offs Published Side-by-Side
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              Official Public Benchmarks: AMOS Lintel vs. Open-Weight &amp; Frontier Models
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-4xl">
              Evaluated head-to-head on identical hardware with SHA-256-locked
              sample receipts against leading open-weight models (
              <code>Qwen 35B-A3B</code> and dense <code>Qwen 27B</code>) and
              published frontier leaders (<code>Claude Opus 5.5</code> and{" "}
              <code>GPT-5.6</code>). We publish both the benchmarks we win at
              for pennies on the dollar and the massive-context tasks where
              frontier scale still leads.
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

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3.5 px-4">Benchmark Suite</th>
                <th className="py-3.5 px-4">AMOS Lintel</th>
                <th className="py-3.5 px-4">Qwen 35B-A3B</th>
                <th className="py-3.5 px-4">Qwen 27B (Dense)</th>
                <th className="py-3.5 px-4">Frontier Reference</th>
                <th className="py-3.5 px-4">Verified Lift &amp; Honest Takeaway</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {BENCHMARK_COMPARISONS.map((row) => (
                <tr key={row.benchmark} className="hover:bg-white/[0.02]">
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-white">
                      {row.benchmark}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--muted)]">
                      {row.whatItMeasures}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top">
                    <div
                      className={`font-mono font-bold ${
                        row.outcomeTone === "win"
                          ? "text-emerald-300"
                          : "text-amber-300"
                      }`}
                    >
                      {row.lintelScore}
                    </div>
                    <div className="mt-0.5 text-[11px] text-purple-200/80 font-mono">
                      {row.lintelModel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono text-xs text-gray-300">
                    {row.qwen35bBaseline}
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono text-xs text-gray-300">
                    {row.qwen27bBaseline}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-gray-300">
                    {row.frontierAnchor}
                  </td>
                  <td
                    className={`py-3.5 px-4 align-top text-xs font-medium ${
                      row.outcomeTone === "win"
                        ? "text-emerald-200"
                        : "text-amber-200"
                    }`}
                  >
                    {row.deltaOrTakeaway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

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
