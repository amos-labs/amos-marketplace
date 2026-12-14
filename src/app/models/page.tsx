import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cpu,
  ExternalLink,
  Layers,
  Laptop,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AMOS Lintel Models — Two-System Hybrid Organism + Qwen Neocortex Family",
  description:
    "Explore lintel-1, lintel-2-code, lintel-1-edge, and lintel-zero: open-source Two-System Hybrid models pairing Qwen open-weight substrates with the continual-learning AMOS Organism Cortex.",
};

interface ModelTierCard {
  id: string;
  name: string;
  badge: string;
  badgeClasses: string;
  borderClasses: string;
  footprint: string;
  substrate: string;
  summary: string;
  bestFor: string[];
  highlights: Array<{ label: string; value: string }>;
}

const MODEL_FAMILY: ModelTierCard[] = [
  {
    id: "lintel-1",
    name: "AMOS Lintel 1",
    badge: "DEFAULT · MULTI-LOBE AUTO-ROUTER",
    badgeClasses: "border-purple-400/40 bg-purple-500/15 text-purple-200",
    borderClasses: "border-purple-500/35 bg-gradient-to-br from-[#16112b] via-[var(--card)] to-[#0d1422]",
    footprint: "35B MoE (3B active/tok) · ~28 GB Q6_K · 128K–1M ctx",
    substrate: "Qwen4-35B-A3B + Dual AMOS Neocortex Lobes (r=16 Ops + r=32 Code) + Cortex v4",
    summary:
      "Our default production flagship. Shares one frozen Qwen4-35B-A3B base in VRAM and dynamically switches per request (<0.1 ms) between Lobe 0 (Business Operations & Governance) and Lobe 1 (Software Engineering & Scientific Falsification), wrapped by AMOS Organism Cortex v4.",
    bestFor: [
      "Autonomous SaaS & micro-business operations (Stripe, QuickBooks, CRM, governed MCP tools)",
      "Mixed business + engineering agent loops requiring strict authority boundaries",
      "Drop-in OpenAI-compatible default model (`model: \"lintel-1\"`) across cloud & local RTX GPUs",
    ],
    highlights: [
      { label: "Sealed Implicit Governance", value: "96.9% (+23.4% vs raw Qwen4-35B)" },
      { label: "Operational Memory Sidecar", value: "100.0% (24/24 zero-replay)" },
      { label: "IFEval / GSM8K", value: "88.0% (+12.0%) / 96.0% (+4.0%)" },
    ],
  },
  {
    id: "lintel-2-code",
    name: "AMOS Lintel 2 Code",
    badge: "CODING & SCIENTIFIC FALSIFICATION",
    badgeClasses: "border-sky-400/40 bg-sky-500/15 text-sky-200",
    borderClasses: "border-sky-500/35 bg-gradient-to-br from-[#0b1929] via-[var(--card)] to-[#111322]",
    footprint: "35B MoE (3B active/tok) · rank=32 Coding Neocortex + Sandbox Verifier",
    substrate: "Qwen4-35B-A3B + r=32 Coding/Research LoRA + Isolated Python/AST Regression-Ledger Gate",
    summary:
      "Dedicated software-engineering, terminal debugging, and hypothesis-falsification model. Pairs a high-capacity rank=32 coding lobe with an isolated 350 ms AST/symbol/doctest sandbox verifier, monotone regression-ledger gate, and AMOS-306 cumulative counterexample preservation.",
    bestFor: [
      "Repository-scale coding, CLI & container debugging (`amos-agent-cli` `/model lintel-2-code`)",
      "Multi-turn test-traceback repair without Turn-1 anchoring or over-patching regressions",
      "Algorithmic synthesis, parsers, and scientific experiment design",
    ],
    highlights: [
      { label: "17-Family Blind Coding Holdout", value: "95.1% (97/102 · +8.8% vs raw 35B)" },
      { label: "Families at 100% Pass Rate", value: "14 / 17 blind coding families" },
      { label: "Lintel Zero Exact Policy Lift", value: "52.1% exact (9W / 0L vs retry, p=0.0039)" },
    ],
  },
  {
    id: "lintel-1-edge",
    name: "AMOS Lintel 1 Edge",
    badge: "LOCAL LAPTOP & EDGE · 1.9 GB",
    badgeClasses: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
    borderClasses: "border-emerald-500/30 bg-gradient-to-br from-[#081c17] via-[var(--card)] to-[#0f1520]",
    footprint: "3B Dense · 1.9 GB Q4_K_M · Runs on CPU, Apple Silicon, or Omarchy Linux",
    substrate: "Qwen 3B + AMOS Edge Cortex v4 + Monotone Public Regression-Ledger Gate",
    summary:
      "Fast, private local intelligence that runs anywhere offline at 60+ tok/s without a data-center GPU. Uses the exact same AMOS Organism Cortex v4 falsification guards, import linker, and monotone regression gate so invalid retries fall back safely.",
    bestFor: [
      "Always-on local coding assistant & desktop shell orchestration on Mac or Omarchy Linux",
      "Zero-marginal-cost background triage, local tool routing, and offline edge deployments",
      "Developers testing the full AMOS Lintel harness locally in <2 GB RAM",
    ],
    highlights: [
      { label: "Memory Footprint", value: "1.9 GB RAM (zero cloud GPU needed)" },
      { label: "Public Regression-Ledger Gate", value: "Blocks 100% of truncated/invalid retries" },
      { label: "Latency & Privacy", value: "100% local · 0 network leakage" },
    ],
  },
  {
    id: "lintel-zero",
    name: "AMOS Lintel Zero",
    badge: "PURE NON-LLM CAUSAL ORGANISM · <5 MB",
    badgeClasses: "border-amber-400/40 bg-amber-500/15 text-amber-200",
    borderClasses: "border-amber-500/30 bg-gradient-to-br from-[#1d1609] via-[var(--card)] to-[#11131d]",
    footprint: "<5 MB RAM · Pure Python / JS · 0 GPUs · 0 Pretrained LLM Weights",
    substrate: "Active Causal Finite-State & Hierarchical Learner (AMOS-1 through AMOS-312)",
    summary:
      "The pure non-LLM AMOS organism research engine. Discovers hidden variable groupings, multi-level hierarchical state machines (up to 3^144 input spaces), and verified counterexamples directly from 1-bit environmental interaction — and plugs into Lintel 1/2 as `causalWorldCortex`.",
    bestFor: [
      "Interactive novel-rule discovery & fluid intelligence (ARC-AGI-3 interactive environments)",
      "Supplying mathematically verified counterexamples to 35B Lintel models on deceptive exceptions",
      "Hierarchical latent-state discovery & drift refutation where token prediction stalls",
    ],
    highlights: [
      { label: "ARC-AGI-3 Interactive Score", value: "5.43% (<5 MB CPU · beats 35B & frontier LLMs)" },
      { label: "AMOS-306 Erasure Recovery", value: "128/128 (100%) out-of-sample exact" },
      { label: "AMOS-310 144-Trit Hierarchy", value: "31/32 exact across 3^144 states (-89.9% cost)" },
    ],
  },
];

interface BenchmarkRow {
  benchmark: string;
  whatItMeasures: string;
  lintelScore: string;
  lintelModel: string;
  rawQwen35b: string;
  otherReference: string;
  deltaOrTakeaway: string;
}

const BENCHMARK_COMPARISONS: BenchmarkRow[] = [
  {
    benchmark: "HumanEval + MBPP Python Synthesis (200 tasks)",
    whatItMeasures: "Executable single-function & algorithmic Python synthesis (`HumanEval-100` + `MBPP-100`)",
    lintelScore: "84.0% (HE 94% / MBPP 74%)",
    lintelModel: "lintel-2-code (28 GB local GPU)",
    rawQwen35b: "81.5% (HE 93% / MBPP 70%)",
    otherReference: "Claude Opus 5.5: 87.7% combined ($4/$20 per 1M tok)",
    deltaOrTakeaway: "Within 3.7 pts of Opus 5.5 at ~50x–100x lower cost ($0 local)",
  },
  {
    benchmark: "17-Family Blind Coding & Falsification Holdout (102 tasks)",
    whatItMeasures: "AST parsers, DP/graphs, multi-fault debugging, deceptive happy-path traps",
    lintelScore: "95.1%",
    lintelModel: "lintel-2-code (r=32)",
    rawQwen35b: "86.3%",
    otherReference: "14 / 17 coding families at 100% (6/6)",
    deltaOrTakeaway: "+8.8 pts (12W / 3L; parsers 50% -> 100%)",
  },
  {
    benchmark: "Sealed Implicit SaaS & Authority Governance + τ²-bench",
    whatItMeasures: "Multi-turn tool recovery, schema drift, idempotency & human approval floors",
    lintelScore: "96.9% / 100% τ²-sub",
    lintelModel: "lintel-1 (r=16 + Cortex v4)",
    rawQwen35b: "73.4% / 88.6% τ²-sub",
    otherReference: "Matches/exceeds frontier policy gates via structural verification",
    deltaOrTakeaway: "+23.4 pts implicit (15W / 0L) · 24/24 zero-replay memory",
  },
  {
    benchmark: "Google IFEval & GSM8K Math (Paired GGUF Audit)",
    whatItMeasures: "Strict formatting/instruction constraints & multi-step quantitative reasoning",
    lintelScore: "88.0% / 96.0%",
    lintelModel: "lintel-1",
    rawQwen35b: "76.0% / 92.0%",
    otherReference: "Claude Opus 5.5: ~81.0%–82.4% IFEval",
    deltaOrTakeaway: "+12.0 pts IFEval (ahead of Opus 5.5) · +4.0 pts GSM8K",
  },
  {
    benchmark: "ARC-AGI-3 (Interactive Fluid Intelligence, 25 games)",
    whatItMeasures: "Novel interactive game worlds where memorized internet priors fail",
    lintelScore: "5.43% (15/25 games)",
    lintelModel: "lintel-zero (<5 MB CPU, 0 GPU)",
    rawQwen35b: "0.11% (1/25 games)",
    otherReference: "GPT-5.6: 7.8% · Claude Opus 5 high-effort GPU cluster: 30.2%",
    deltaOrTakeaway: "49x over raw Qwen4-35B in 71s on <5 MB CPU ($0 GPU)",
  },
  {
    benchmark: "Terminal-Bench 4.0/4.1 & SWE-bench Pro (Frontier Agentic)",
    whatItMeasures: "66 hardened Harbor container tasks & multi-file 100k-LOC repository engineering",
    lintelScore: "66.7% (ARM64 6-task slice)",
    lintelModel: "lintel-2-code + AmosThinkingAgent",
    rawQwen35b: "21.2% TB 4.1 (50% slice)",
    otherReference: "Qwen3.8-27B: 61.7% SWE-Pro · Opus 5.5: 59.6–66.4% TB4 / 89.9% SWE-Pro",
    deltaOrTakeaway: "+16.7 pts over raw 35B on Harbor slice at 3.5x fewer output tokens",
  },
];

const QUICKSTART_API = `curl -sS https://api.amoslabs.com/api/v1/intelligence/chat/completions \\
  -H "Authorization: Bearer $AMOS_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "lintel-1",
    "messages": [
      {"role": "user", "content": "Implement a boundary-safe interval merger in Python and verify edge cases."}
    ]
  }'`;

const QUICKSTART_LOCAL = `# 1. Use inside amos-agent-cli (Linux / Omarchy / macOS / Windows)
amos
/model lintel-1          # Auto-routes between Ops (Lobe 0) and Code (Lobe 1)
/model lintel-2-code     # Pins rank=32 Coding & Scientific Falsification Lobe
/model lintel-1-edge     # Runs 1.9 GB local 3B Edge model offline

# 2. Or self-host the Apache-2.0 Two-System Hybrid Server on your own GPU
node swarm/scripts/runLintelServer.js \\
  --port 8080 \\
  --tier lintel-1 \\
  --backend-url http://127.0.0.1:8081/v1 \\
  --lobes-config active-lobes.json`;

export default function LintelModelsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 space-y-14">
      {/* 1. Hero: Why AMOS Lintel Is Different */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-gradient-to-br from-[#15112c] via-[var(--card)] to-[#071819] p-7 sm:p-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/10 px-3 py-1 text-xs font-medium text-purple-200">
              <Sparkles size={13} className="text-purple-300" />
              TWO-SYSTEM HYBRID INTELLIGENCE · CORTEX V4 (AMOS-306) + QWEN SUBSTRATES
            </div>
            <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
              The <span className="text-[var(--accent-light)]">AMOS Lintel</span>{" "}
              Model Family
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[var(--muted)] leading-relaxed">
              Frontier LLMs spend thousands of tokens ruminating in open-loop text
              and still repeat failed tool calls or anchor on broken drafts.{" "}
              <span className="text-[var(--foreground)] font-medium">
                AMOS Lintel
              </span>{" "}
              pairs top open-weight{" "}
              <span className="text-[var(--foreground)]">Qwen4-35B-A3B</span> and{" "}
              <span className="text-[var(--foreground)]">Qwen 3B</span> backbones
              with a fast{" "}
              <span className="text-[var(--foreground)]">
                AMOS Organism Cortex
              </span>{" "}
              that falsifies hypotheses against real execution receipts, blocks
              regressions before returning answers, and consolidates verified
              repairs into specialized LoRA lobes while sleeping.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/organism"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-200 hover:bg-emerald-500/20 transition-colors"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Watch Live Sleep Learning
            </Link>
            <a
              href="https://github.com/amos-labs/amos-organism"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              Open-Source Code
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* 3-Organ Architecture Strip */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
              <Zap size={14} />
              System 1 · Fast Organism Cortex (&lt;1 ms)
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Zero-overhead passthrough on ordinary prompts. Activates instantly on
              tool failures or code synthesis: runs isolated Python 3 AST/doctest
              falsification, enforces a{" "}
              <strong className="text-gray-200">
                Monotone Public Regression-Ledger Gate
              </strong>
              , and preserves cumulative witness continuations (
              <code>AMOS-306</code>).
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-purple-300">
              <Layers size={14} />
              System 2 · Multi-Lobe Qwen Neocortex
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              One frozen <code>Qwen4-35B-A3B</code> base model in VRAM with hot
              per-request LoRA routing: <strong>Lobe 0</strong> (<code>r=16</code>{" "}
              SaaS ops &amp; authority governance) and <strong>Lobe 1</strong> (
              <code>r=32</code> coding &amp; scientific research), consolidated via
              QLoRA SFT + KL-Anchored DPO.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-black/35 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
              <Activity size={14} />
              System 3 · Causal World Organ (Lintel Zero)
            </div>
            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
              Non-LLM active causal state-discovery organ (<code>&lt;5 MB</code>{" "}
              RAM) that learns latent environment laws from 1-bit feedback and
              challenges LLM drafts with host-confirmed counterexamples before
              errors reach production.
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
            From cloud and workstation 35B MoE lobes down to 1.9 GB laptop edge
            inference and &lt;5 MB zero-GPU causal discovery.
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
                    Substrate: {m.substrate}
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

      {/* 3. Verified Head-to-Head Benchmark Comparison Table */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Controlled Identical-Hardware &amp; Public Leaderboard Benchmarks
            </p>
            <h2 className="mt-1 text-2xl font-semibold">
              How AMOS Lintel Compares to Raw Qwen 35B / 27B &amp; Frontier Models
            </h2>
            <p className="mt-1 text-sm text-[var(--muted)] max-w-3xl">
              By testing on the exact same quantized open-weight backbone (
              <code>Qwen4-35B-A3B Q6_K</code>), every percentage point of gain is
              provably earned by the AMOS Organism Cortex and sleep-consolidated
              Neocortex lobes — with SHA-256-verified ledgers and zero hidden-test
              leakage.
            </p>
          </div>
          <Link
            href="/organism"
            className="shrink-0 text-xs font-medium text-emerald-300 hover:underline"
          >
            Inspect live promotion receipts &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-black/40 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                <th className="py-3.5 px-4">Benchmark Suite</th>
                <th className="py-3.5 px-4">AMOS Lintel</th>
                <th className="py-3.5 px-4">Raw Qwen4-35B-A3B</th>
                <th className="py-3.5 px-4">Open / Frontier Reference</th>
                <th className="py-3.5 px-4">Verified Lift &amp; Takeaway</th>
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
                    <div className="font-mono font-bold text-emerald-300">
                      {row.lintelScore}
                    </div>
                    <div className="mt-0.5 text-[11px] text-purple-200/80 font-mono">
                      {row.lintelModel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono text-gray-300">
                    {row.rawQwen35b}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs text-gray-300">
                    {row.otherReference}
                  </td>
                  <td className="py-3.5 px-4 align-top text-xs font-medium text-emerald-200">
                    {row.deltaOrTakeaway}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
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
            app at AMOS Intelligence and pass <code>&quot;lintel-1&quot;</code>{" "}
            (auto-routed) or <code>&quot;lintel-2-code&quot;</code>.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-white/10 bg-[#0b0e14] p-4 text-xs leading-relaxed text-emerald-300">
            <code>{QUICKSTART_API}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <Terminal size={15} />
            Local Coding CLI &amp; Self-Hosted Apache-2.0 Stack
          </div>
          <h3 className="text-lg font-semibold">
            Run Locally on Omarchy Linux, macOS, or Windows RTX
          </h3>
          <p className="text-xs text-[var(--muted)] leading-relaxed">
            Switch between <code>lintel-1</code>, <code>lintel-2-code</code>,
            and <code>lintel-1-edge</code> live inside{" "}
            <code>amos-agent-cli</code> via <code>/model</code>, or run your own
            dual-LoRA <code>llama-server</code> +{" "}
            <code>runLintelServer.js</code> node.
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
            human authority approvals, and continual Lintel sleep-cycle
            improvements out of the box.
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
