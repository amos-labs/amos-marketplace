import Link from "next/link";
import { ArrowLeft, Layers, ShieldCheck, Wallet } from "lucide-react";

export default function PublishAppPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <Link
        href="/apps"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-white transition-colors"
      >
        <ArrowLeft size={15} /> Back to Apps &amp; Micro-Businesses
      </Link>

      <section className="mt-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
          For Builders, Operators &amp; Customer Verticals
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
          Launch &amp; Sell on AMOS Governed Rails
        </h1>
        <p className="mt-3 text-[var(--muted)] leading-relaxed">
          Whether you are spinning up an AI-operated micro-business or packaging
          an internal workflow your firm already uses (legal, dental, roofing,
          training), AMOS provides the cloud runtime, tenant isolation, Stripe
          Connect billing, and human approval gate out of the box.
        </p>
      </section>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <Layers size={22} className="text-[var(--accent-light)]" />
          <h2 className="mt-4 text-base font-semibold">
            1. Provision a Business
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Create an isolated tenant from Omarchy CLI (
            <code>/company create</code>) or AMOS Dashboard — complete with
            static <code>/s/{"{slug}"}</code> sites, custom domain TLS, or an{" "}
            <code>amos.yaml</code> container deploy.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <Wallet size={22} className="text-emerald-400" />
          <h2 className="mt-4 text-base font-semibold">
            2. Connect Stripe Billing
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Onboard Stripe Connect Express, mint recurring or one-time payment
            links with automatic platform take-rate accounting, renewal MRR, and
            refund tracking.
          </p>
        </div>

        <div className="rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6">
          <ShieldCheck size={22} className="text-sky-400" />
          <h2 className="mt-4 text-base font-semibold">
            3. List &amp; Compound
          </h2>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Publish your commercial listing here (or into vertical marketplaces
            like Nuvola Add-ons) and monitor every business from one unified
            cross-company portfolio inbox.
          </p>
        </div>
      </div>

      <section className="mt-8 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6">
        <h2 className="text-lg font-semibold">Quickstart from Omarchy CLI</h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-[var(--background)] p-4 text-xs text-emerald-300">
{`# 1. Authenticate with AMOS micro-business scopes
./agent --login-mcp amos

# 2. Spin up a new isolated micro-business under your identity
/company create "My Niche Micro-Biz" my-niche-biz

# 3. Monitor revenue, sites, and pending approvals across your portfolio
/company portfolio
/inbox sync`}
        </pre>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href="https://app.amoslabs.com"
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
          >
            Open AMOS Dashboard
          </a>
          <a
            href="mailto:rick@amoslabs.com?subject=AMOS%20Marketplace%20Listing"
            className="rounded-lg border border-[var(--card-border)] px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
          >
            Request commercial catalog listing
          </a>
        </div>
      </section>
    </div>
  );
}
