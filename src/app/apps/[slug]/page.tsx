import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  getListingBySlug,
  getSyncedCommercialCatalog,
} from "@/lib/catalog";
import InstallGuide from "@/components/InstallGuide";

export const revalidate = 60;

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalog = await getSyncedCommercialCatalog();
  const item = getListingBySlug(slug, catalog);
  if (!item) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 py-10">
      <Link
        href="/apps"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-white transition-colors"
      >
        <ArrowLeft size={15} /> Back to Apps &amp; Micro-Businesses
      </Link>

      <div className="mt-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-light)]">
              {CATEGORY_LABELS[item.category]} · {item.status}
            </span>
            <h1 className="mt-2 text-3xl font-bold tracking-tight">
              {item.name}
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Built by <span className="text-white">{item.builder}</span> ·{" "}
              {item.billingModel}
            </p>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-xs text-[var(--muted)]">Pricing</div>
            <div className="text-lg font-semibold">{item.pricingLabel}</div>
            {item.promoBadge && (
              <span className="mt-1.5 inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-200">
                <Sparkles size={12} className="shrink-0 text-amber-300" />
                {item.promoBadge}
              </span>
            )}
          </div>
        </div>

        <p className="mt-5 text-[var(--muted)] leading-relaxed">
          {item.description}
        </p>

        {(item.checkoutUrl ||
          item.liveAppUrl ||
          item.landingPageUrl ||
          item.agentCardUrl) && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            {item.checkoutUrl && (
              <a
                href={item.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
              >
                Subscribe via Stripe
                <ArrowUpRight size={15} />
              </a>
            )}
            {item.liveAppUrl && (
              <a
                href={item.liveAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 transition-colors"
              >
                Open Live App
                <ArrowUpRight size={15} />
              </a>
            )}
            {item.landingPageUrl && (
              <a
                href={item.landingPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--background)]/60 px-4 py-2 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] hover:text-white transition-colors"
              >
                Product Page
                <ArrowUpRight size={15} />
              </a>
            )}
            {item.agentCardUrl && (
              <a
                href={item.agentCardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] px-3.5 py-2 text-xs font-mono text-[var(--muted)] hover:text-white hover:border-[var(--accent)] transition-colors"
              >
                /.well-known/agent.json
                <ArrowUpRight size={13} />
              </a>
            )}
          </div>
        )}

        {/* Actionable, app-specific install & usage flow */}
        <InstallGuide guide={item.implementation} />

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--background)]/60 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              Capabilities
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted)]">
              {item.capabilities.map((cap) => (
                <li key={cap} className="flex items-start gap-2">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[var(--accent-light)]"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--card-border)] bg-[var(--background)]/60 p-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--foreground)]">
              AMOS Governed Rails
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-[var(--muted)]">
              {item.governedRails.map((rail) => (
                <li key={rail} className="flex items-start gap-2">
                  <ShieldCheck
                    size={16}
                    className="mt-0.5 shrink-0 text-emerald-400"
                  />
                  <span>{rail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--card-border)] pt-6">
          <Link
            href="/apps/publish"
            className="rounded-lg border border-[var(--card-border)] px-4 py-2.5 text-sm font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors"
          >
            Build &amp; sell a similar app on AMOS
          </Link>
          {item.docsUrl && (
            <a
              href={item.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] px-4 py-2.5 text-sm font-medium text-[var(--muted)] hover:text-white hover:border-[var(--accent)] transition-colors"
            >
              <BookOpen size={15} />
              Technical White Paper
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
