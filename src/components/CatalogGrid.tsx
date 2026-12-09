"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, ShieldCheck, Sparkles } from "lucide-react";
import type { CommercialListing, ListingCategory } from "@/lib/catalog";
import { CATEGORY_LABELS } from "@/lib/catalog";

const STATUS_STYLES: Record<CommercialListing["status"], string> = {
  live: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  beta: "bg-sky-500/15 text-sky-300 border-sky-500/30",
  template: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

export default function CatalogGrid({
  items,
  showFilters = true,
}: {
  items: CommercialListing[];
  showFilters?: boolean;
}) {
  const [selected, setSelected] = useState<string>("all");
  const filtered =
    selected === "all"
      ? items
      : items.filter((item) => item.category === selected);

  const categories: Array<{ key: "all" | ListingCategory; label: string }> = [
    { key: "all", label: "All listings" },
    { key: "education", label: CATEGORY_LABELS.education },
    { key: "vertical-saas", label: CATEGORY_LABELS["vertical-saas"] },
    { key: "operations", label: CATEGORY_LABELS.operations },
    { key: "micro-business", label: CATEGORY_LABELS["micro-business"] },
  ];

  return (
    <div>
      {showFilters && (
        <div className="mb-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelected(cat.key)}
              className={`rounded-lg border px-3.5 py-1.5 text-sm transition-colors cursor-pointer ${
                selected === cat.key
                  ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white font-medium"
                  : "border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:text-white"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <article
            key={item.slug}
            className="flex flex-col justify-between rounded-xl border border-[var(--card-border)] bg-[var(--card)] p-6 transition-colors hover:border-[var(--accent)]/60"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs uppercase tracking-wider text-[var(--muted)]">
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-[var(--foreground)]">
                    <Link
                      href={`/apps/${item.slug}`}
                      className="hover:text-[var(--accent-light)] transition-colors"
                    >
                      {item.name}
                    </Link>
                  </h3>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium capitalize ${STATUS_STYLES[item.status]}`}
                >
                  {item.status}
                </span>
              </div>

              <p className="mt-3 text-sm text-[var(--muted)] leading-relaxed">
                {item.tagline}
              </p>

              {item.promoBadge && (
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-200">
                    <Sparkles size={12} className="shrink-0 text-amber-300" />
                    {item.promoBadge}
                  </span>
                </div>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2 py-0.5 text-[var(--accent-light)]">
                  {item.implementation.modeLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                  <Clock size={12} />
                  {item.implementation.timeToLive}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-300/90">
                <ShieldCheck size={14} className="shrink-0" />
                <span>{item.governedRails[0]}</span>
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--card-border)] pt-4 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs text-[var(--muted)]">
                  By {item.builder}
                </div>
                <div className="text-sm font-medium text-[var(--foreground)]">
                  {item.pricingLabel}
                </div>
              </div>
              <Link
                href={`/apps/${item.slug}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-medium text-white hover:bg-[var(--accent-light)] transition-colors shrink-0"
              >
                How to Use <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
