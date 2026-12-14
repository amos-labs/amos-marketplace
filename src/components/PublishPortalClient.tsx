"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  CreditCard,
  ExternalLink,
  GitPullRequest,
  Layers,
  Loader2,
  ShieldCheck,
  Sparkles,
  Terminal,
  XCircle,
} from "lucide-react";
import type {
  CheckStatus,
  PublishCategory,
  PublishVerificationResult,
} from "@/lib/publish";

const SCAFFOLD_SNIPPET = `# Step 1: Clone the open-source AMOS Apps starter & scaffold a governed app
git clone https://github.com/amos-labs/amos-apps.git
cd amos-apps && node scripts/init-app.mjs my-amos-app --title "My AMOS App"
cd apps/my-amos-app && npm install && npm run dev

# Included out of the box (@amos/app-sdk + AMOS Lintel Intelligence):
#  - PostgreSQL FORCE RLS multi-tenant storage (/api/health reports storageMode=postgres)
#  - AMOS Lintel hybrid inference (model: "lintel-1" | "lintel-2-code" | "lintel-1-edge")
#  - AMOS Auth + Human Approval Queue + OperationReceipt v2 (amos.receipt.v2)
#  - JSON-RPC 2.0 MCP Server (/api/mcp) + /.well-known/agent.json + /llms.txt`;

const DEPLOY_STRIPE_SNIPPET = `# amos.yaml — deploy to AMOS Cloud (or host on any public HTTPS origin)
name: my-amos-app
services:
  - name: web
    dockerfile: Dockerfile
    public: true
    port: 3000
    health_check:
      path: /api/health
    env:
      DATABASE_URL: \${AMOS_POSTGRES_URL}
      # Connect Stripe Connect Express in AMOS Dashboard (you keep 95%, AMOS takes 5%)
      NEXT_PUBLIC_STRIPE_CHECKOUT_URL: https://buy.stripe.com/your_payment_link

# Or configure via merchant_checkout_link in your AMOS tenant:
# /company stripe onboard -> mint https://buy.stripe.com/... payment link`;

const AGENT_CURL_SNIPPET = `curl -sS -X POST https://marketplace.amoslabs.com/api/publish \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "My AMOS App",
    "slug": "my-amos-app",
    "app_url": "https://my-amos-app.custom.amoslabs.com",
    "checkout_url": "https://buy.stripe.com/yourPaymentLink",
    "pricing_label": "$49/mo starter · $149/mo pro",
    "builder": "Your Name or Studio",
    "category": "micro-business"
  }' | jq '{ok, ready_for_listing, checks, offering_entry}'`;

const CATEGORY_OPTIONS: Array<{ value: PublishCategory; label: string }> = [
  { value: "micro-business", label: "Micro-Businesses" },
  { value: "vertical-saas", label: "Vertical SaaS" },
  { value: "operations", label: "Operations & CRM" },
  { value: "education", label: "Education & Add-ons" },
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

function CopyCodeBlock({
  title,
  code,
  badge,
}: {
  title: string;
  code: string;
  badge?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in non-secure contexts
    }
  }

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--card-border)] bg-[#0b0e14]">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--card-border)] px-4 py-2 text-xs text-[var(--muted)]">
        <div className="flex items-center gap-2 min-w-0">
          <Terminal size={13} className="shrink-0 text-[var(--accent-light)]" />
          <span className="truncate font-medium text-[var(--foreground)]">
            {title}
          </span>
          {badge && (
            <span className="hidden sm:inline-flex rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-light)]">
              {badge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--card-border)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy size={13} />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-emerald-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function StatusIcon({ status }: { status: CheckStatus }) {
  if (status === "pass") {
    return <CheckCircle2 size={18} className="shrink-0 text-emerald-400" />;
  }
  if (status === "warn") {
    return <AlertTriangle size={18} className="shrink-0 text-amber-400" />;
  }
  return <XCircle size={18} className="shrink-0 text-rose-400" />;
}

function statusBorderClasses(status: CheckStatus): string {
  if (status === "pass") return "border-emerald-500/30 bg-emerald-500/5";
  if (status === "warn") return "border-amber-500/30 bg-amber-500/5";
  return "border-rose-500/30 bg-rose-500/5";
}

function statusBadgeClasses(status: CheckStatus): string {
  if (status === "pass")
    return "border-emerald-500/40 bg-emerald-500/15 text-emerald-300";
  if (status === "warn")
    return "border-amber-500/40 bg-amber-500/15 text-amber-300";
  return "border-rose-500/40 bg-rose-500/15 text-rose-300";
}

export default function PublishPortalClient() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [slugTouched, setSlugTouched] = useState(false);
  const [appUrl, setAppUrl] = useState("");
  const [checkoutUrl, setCheckoutUrl] = useState("");
  const [landingPageUrl, setLandingPageUrl] = useState("");
  const [pricingLabel, setPricingLabel] = useState("");
  const [builder, setBuilder] = useState("");
  const [repoUrl, setRepoUrl] = useState("");
  const [category, setCategory] = useState<PublishCategory>("micro-business");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<PublishVerificationResult | null>(null);
  const [activeTab, setActiveTab] = useState<"offering" | "catalog" | "pr">(
    "offering",
  );

  function handleNameChange(value: string) {
    setName(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  function loadLiveExample() {
    setName("Law Firm Intake & Matter Desk");
    setSlug("law-firm-matter-kit");
    setSlugTouched(true);
    setAppUrl("https://amos-labs-amos-law-intake.custom.amoslabs.com");
    setCheckoutUrl("https://buy.stripe.com/28EaEXfyI7BN0dJ1jX5os00");
    setLandingPageUrl("https://platform.custom.amoslabs.com/s/law-intake-desk");
    setPricingLabel("$149/mo solo · $299/mo small firm");
    setBuilder("AMOS Labs");
    setRepoUrl("https://github.com/amos-labs/amos-apps");
    setCategory("micro-business");
    setErrorMessage(null);
    setFieldErrors({});
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const res = await fetch("/api/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          slug: slug.trim(),
          app_url: appUrl.trim(),
          checkout_url: checkoutUrl.trim() || undefined,
          landing_page_url: landingPageUrl.trim() || undefined,
          pricing_label: pricingLabel.trim(),
          builder: builder.trim(),
          repo_url: repoUrl.trim() || undefined,
          category,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setResult(null);
        setErrorMessage(
          typeof data.error === "string"
            ? data.error
            : "Verification request failed. Please check your inputs.",
        );
        if (data.field_errors && typeof data.field_errors === "object") {
          setFieldErrors(data.field_errors);
        }
        return;
      }

      setResult(data as PublishVerificationResult);
      setActiveTab("offering");
    } catch {
      setResult(null);
      setErrorMessage(
        "Could not reach /api/publish. Check your connection and try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-8">
      {/* Step 1: Scaffold */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)]/20 text-sm font-bold text-[var(--accent-light)]">
              1
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[var(--foreground)]">
                Scaffold with{" "}
                <code className="text-[var(--accent-light)]">@amos/app-sdk</code>
              </h2>
              <p className="text-xs text-[var(--muted)]">
                PostgreSQL FORCE RLS, Auth, Human Approvals,{" "}
                <code>OperationReceipt</code> v2 (<code>amos.receipt.v2</code>),
                and MCP out of the box
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--card-border)] bg-[var(--background)] px-3 py-1 text-xs text-[var(--muted)]">
            <Layers size={13} className="text-[var(--accent-light)]" />
            ~2 min scaffold
          </span>
        </div>

        <div className="mt-4">
          <CopyCodeBlock
            title="Scaffold a governed AMOS app"
            badge="@amos/app-sdk"
            code={SCAFFOLD_SNIPPET}
          />
        </div>
      </section>

      {/* Step 2: Deploy & Connect Stripe */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/20 text-sm font-bold text-emerald-300">
              2
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[var(--foreground)]">
                Deploy &amp; Connect Stripe — Keep 95%
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Deploy via <code>amos.yaml</code> and wire your{" "}
                <code>merchant_checkout_link</code> (
                <code>https://buy.stripe.com/...</code>) for direct Stripe
                Connect payouts
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <CreditCard size={13} />
            95% Creator / 5% Platform
          </span>
        </div>

        <div className="mt-4">
          <CopyCodeBlock
            title="amos.yaml + Stripe Connect checkout"
            badge="Stripe Connect"
            code={DEPLOY_STRIPE_SNIPPET}
          />
        </div>
      </section>

      {/* Step 3: Live Verification & Submit Form */}
      <section
        id="verify"
        className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--card)] p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 text-sm font-bold text-sky-300">
              3
            </span>
            <div>
              <h2 className="text-lg font-semibold text-[var(--foreground)]">
                Live Verification &amp; Listing Generator
              </h2>
              <p className="text-xs text-[var(--muted)]">
                We probe your live <code>/api/health</code>,{" "}
                <code>/.well-known/agent.json</code>, <code>/llms.txt</code>,
                and Stripe Payment Link in real time and emit your ready-to-PR
                catalog payload.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadLiveExample}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <Sparkles size={13} className="text-[var(--accent-light)]" />
            Load Live Example
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="publish-name"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                App Name <span className="text-rose-400">*</span>
              </label>
              <input
                id="publish-name"
                type="text"
                required
                value={name}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Roofing Estimate Recovery Desk"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.name && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="publish-slug"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Marketplace Slug <span className="text-rose-400">*</span>
              </label>
              <input
                id="publish-slug"
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(e.target.value);
                }}
                placeholder="e.g. roofing-estimate-recovery"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 font-mono text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.slug && (
                <p className="mt-1 text-xs text-rose-400">{fieldErrors.slug}</p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="publish-app-url"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Live App URL (HTTPS) <span className="text-rose-400">*</span>
              </label>
              <input
                id="publish-app-url"
                type="url"
                required
                value={appUrl}
                onChange={(e) => setAppUrl(e.target.value)}
                placeholder="https://my-app.custom.amoslabs.com"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.app_url && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.app_url}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="publish-checkout-url"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Stripe Checkout URL{" "}
                <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="publish-checkout-url"
                type="url"
                value={checkoutUrl}
                onChange={(e) => setCheckoutUrl(e.target.value)}
                placeholder="https://buy.stripe.com/..."
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.checkout_url && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.checkout_url}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label
                htmlFor="publish-pricing"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Pricing Label <span className="text-rose-400">*</span>
              </label>
              <input
                id="publish-pricing"
                type="text"
                required
                value={pricingLabel}
                onChange={(e) => setPricingLabel(e.target.value)}
                placeholder="$49/mo starter · $149/mo pro"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.pricing_label && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.pricing_label}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="publish-builder"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Builder / Organization <span className="text-rose-400">*</span>
              </label>
              <input
                id="publish-builder"
                type="text"
                required
                value={builder}
                onChange={(e) => setBuilder(e.target.value)}
                placeholder="e.g. Acme Studio"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.builder && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.builder}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="publish-category"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Category
              </label>
              <select
                id="publish-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as PublishCategory)}
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] focus:border-[var(--accent)] focus:outline-none"
              >
                {CATEGORY_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              {fieldErrors.category && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.category}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="publish-landing"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                Landing Page URL{" "}
                <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="publish-landing"
                type="url"
                value={landingPageUrl}
                onChange={(e) => setLandingPageUrl(e.target.value)}
                placeholder="https://platform.custom.amoslabs.com/s/my-app"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.landing_page_url && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.landing_page_url}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="publish-repo"
                className="block text-xs font-medium text-[var(--foreground)]"
              >
                GitHub Repository URL{" "}
                <span className="text-[var(--muted)]">(optional)</span>
              </label>
              <input
                id="publish-repo"
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/your-org/my-amos-app"
                className="mt-1.5 w-full rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--muted)]/60 focus:border-[var(--accent)] focus:outline-none"
              />
              {fieldErrors.repo_url && (
                <p className="mt-1 text-xs text-rose-400">
                  {fieldErrors.repo_url}
                </p>
              )}
            </div>
          </div>

          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-200"
            >
              <XCircle size={18} className="mt-0.5 shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-light)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Running Live Readiness Checks...
                </>
              ) : (
                <>
                  <ShieldCheck size={16} />
                  Verify &amp; Generate Listing
                </>
              )}
            </button>
            <span className="text-xs text-[var(--muted)]">
              Strictly enforces public HTTPS — blocks localhost, private IPs,
              and internal hosts.
            </span>
          </div>
        </form>

        {/* Live Verification Output */}
        {result && (
          <div className="mt-8 space-y-6 border-t border-[var(--card-border)] pt-6">
            {/* Overall readiness banner */}
            <div
              className={`flex flex-wrap items-center justify-between gap-4 rounded-xl border p-4 ${
                result.ready_for_listing
                  ? result.warnings_count > 0
                    ? "border-amber-500/40 bg-amber-500/10"
                    : "border-emerald-500/40 bg-emerald-500/10"
                  : "border-rose-500/40 bg-rose-500/10"
              }`}
            >
              <div className="flex items-start gap-3">
                {result.ready_for_listing ? (
                  result.warnings_count > 0 ? (
                    <AlertTriangle
                      size={22}
                      className="mt-0.5 shrink-0 text-amber-400"
                    />
                  ) : (
                    <CheckCircle2
                      size={22}
                      className="mt-0.5 shrink-0 text-emerald-400"
                    />
                  )
                ) : (
                  <XCircle
                    size={22}
                    className="mt-0.5 shrink-0 text-rose-400"
                  />
                )}
                <div>
                  <h3 className="text-sm font-semibold text-[var(--foreground)]">
                    {result.ready_for_listing
                      ? result.warnings_count > 0
                        ? `Verified & Ready for Listing (${result.warnings_count} recommendation${result.warnings_count === 1 ? "" : "s"})`
                        : "All Checks Passed — Production Ready for AMOS Marketplace!"
                      : `Verification Incomplete (${result.failures_count} failing check${result.failures_count === 1 ? "" : "s"})`}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    {result.ready_for_listing
                      ? "Copy your verified offering payload below and open a PR against amos-labs/amos-apps/offerings.json — marketplace.amoslabs.com syncs automatically within 60s."
                      : "Fix the failing checks below and re-run verification before opening your listing PR."}
                  </p>
                </div>
              </div>

              <a
                href={result.pr_instructions.target_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--background)] px-3.5 py-2 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
              >
                <GitPullRequest size={14} className="text-[var(--accent-light)]" />
                Open offerings.json on GitHub
                <ArrowUpRight size={13} />
              </a>
            </div>

            {/* Individual readiness checks */}
            <div className="grid gap-3 sm:grid-cols-2">
              {result.checks.map((check) => (
                <div
                  key={check.id}
                  className={`rounded-xl border p-4 ${statusBorderClasses(check.status)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <StatusIcon status={check.status} />
                      <span className="text-sm font-semibold text-[var(--foreground)]">
                        {check.label}
                      </span>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${statusBadgeClasses(check.status)}`}
                    >
                      {check.httpStatus ? `HTTP ${check.httpStatus}` : check.status}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]/90">
                    {check.summary}
                  </p>

                  {check.url && (
                    <a
                      href={check.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] text-[var(--muted)] hover:text-white break-all transition-colors"
                    >
                      {check.url}
                      <ExternalLink size={11} className="shrink-0" />
                    </a>
                  )}
                </div>
              ))}
            </div>

            {/* Verified listing payload tabs */}
            <div>
              <div
                className="flex flex-wrap gap-2 border-b border-[var(--card-border)] pb-3"
                role="tablist"
                aria-label="Generated listing payloads"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "offering"}
                  onClick={() => setActiveTab("offering")}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === "offering"
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--muted)] hover:text-white"
                  }`}
                >
                  <Code2 size={13} />
                  offerings.json Entry
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "catalog"}
                  onClick={() => setActiveTab("catalog")}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === "catalog"
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--muted)] hover:text-white"
                  }`}
                >
                  <Layers size={13} />
                  Catalog Snippet
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "pr"}
                  onClick={() => setActiveTab("pr")}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    activeTab === "pr"
                      ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white"
                      : "border-[var(--card-border)] bg-[var(--background)] text-[var(--muted)] hover:text-white"
                  }`}
                >
                  <GitPullRequest size={13} />
                  PR &amp; CLI Instructions
                </button>
              </div>

              <div className="mt-4">
                {activeTab === "offering" && (
                  <CopyCodeBlock
                    title="amos-labs/amos-apps/offerings.json → offerings[]"
                    badge="60s ISR Auto-Sync"
                    code={JSON.stringify(result.offering_entry, null, 2)}
                  />
                )}
                {activeTab === "catalog" && (
                  <CopyCodeBlock
                    title="amos-labs/amos-marketplace/src/lib/catalog.ts"
                    badge="Rich Directory Card"
                    code={JSON.stringify(result.catalog_snippet, null, 2)}
                  />
                )}
                {activeTab === "pr" && (
                  <div className="space-y-4">
                    <ol className="space-y-2 text-xs text-[var(--muted)]">
                      {result.pr_instructions.steps.map((step, idx) => (
                        <li
                          key={step}
                          className="flex items-start gap-2.5 rounded-lg border border-[var(--card-border)] bg-[var(--background)]/70 p-3 text-[var(--foreground)]"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/20 text-[11px] font-semibold text-[var(--accent-light)]">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <CopyCodeBlock
                      title="Open automated listing PR via GitHub CLI"
                      badge="gh CLI"
                      code={result.pr_instructions.gh_cli_command}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* For AI Agents: Programmatic Publish API */}
      <section className="rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Bot size={20} className="text-[var(--accent-light)]" />
            <div>
              <h2 className="text-base font-semibold text-[var(--foreground)]">
                For AI Agents &amp; CI Pipelines —{" "}
                <code className="text-[var(--accent-light)]">
                  POST /api/publish
                </code>
              </h2>
              <p className="text-xs text-[var(--muted)]">
                Discovered automatically via{" "}
                <a
                  href="/.well-known/agent.json"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--accent-light)] hover:underline"
                >
                  /.well-known/agent.json
                </a>{" "}
                (<code>entrypoints.publish_api</code>). Call directly from
                Omarchy CLI, Claude, Codex, or GitHub Actions.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <CopyCodeBlock
            title="Verify & generate listing payload programmatically"
            badge="JSON API + CORS"
            code={AGENT_CURL_SNIPPET}
          />
        </div>
      </section>
    </div>
  );
}
