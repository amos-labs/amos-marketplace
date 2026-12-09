"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  ListChecks,
  Terminal,
  Users,
} from "lucide-react";
import type { ImplementationGuide } from "@/lib/catalog";

export default function InstallGuide({
  guide,
}: {
  guide: ImplementationGuide;
}) {
  const [activeId, setActiveId] = useState(guide.methods[0]?.id ?? "");
  const [copied, setCopied] = useState(false);

  const active =
    guide.methods.find((m) => m.id === activeId) ?? guide.methods[0];

  if (!active) return null;

  async function handleCopy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-[var(--accent)]/40 bg-[var(--background)]/75 p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/15 px-3 py-1 text-xs font-semibold text-[var(--accent-light)]">
            <Terminal size={13} />
            {guide.modeLabel}
          </span>
          <h2 className="mt-3 text-xl font-semibold text-[var(--foreground)]">
            How to Implement &amp; Use
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-[var(--muted)]">
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-1.5">
            <Clock size={13} className="text-[var(--accent-light)]" />
            <span>Setup: {guide.timeToLive}</span>
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--card-border)] bg-[var(--card)] px-3 py-1.5">
            <Users size={13} className="text-emerald-400" />
            <span>{guide.audience}</span>
          </div>
        </div>
      </div>

      {/* Method switcher tabs */}
      {guide.methods.length > 1 && (
        <div
          className="mt-5 flex flex-wrap gap-2 border-b border-[var(--card-border)] pb-4"
          role="tablist"
          aria-label="Implementation paths"
        >
          {guide.methods.map((method) => {
            const isSelected = method.id === active.id;
            return (
              <button
                key={method.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveId(method.id);
                  setCopied(false);
                }}
                className={`rounded-lg border px-3.5 py-2 text-sm transition-colors cursor-pointer ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent)]/20 text-white font-medium"
                    : "border-[var(--card-border)] bg-[var(--card)] text-[var(--muted)] hover:text-white"
                }`}
              >
                {method.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Active method body */}
      <div className="mt-5">
        <p className="text-sm text-[var(--muted)] leading-relaxed">
          {active.summary}
        </p>

        <ol className="mt-4 space-y-3">
          {active.steps.map((step, index) => (
            <li
              key={step}
              className="flex items-start gap-3 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/70 p-3.5 text-sm text-[var(--foreground)]"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/20 text-xs font-semibold text-[var(--accent-light)]">
                {index + 1}
              </span>
              <span className="leading-relaxed">{step}</span>
            </li>
          ))}
        </ol>

        {active.snippet && (
          <div className="mt-4 overflow-hidden rounded-xl border border-[var(--card-border)] bg-[#0b0e14]">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] px-4 py-2 text-xs text-[var(--muted)]">
              <span className="font-medium text-[var(--foreground)]">
                {active.snippetTitle ?? "Quickstart snippet"}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(active.snippet ?? "")}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--card-border)] px-2.5 py-1 text-xs font-medium text-[var(--foreground)] hover:border-[var(--accent)] transition-colors cursor-pointer"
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
            <pre className="overflow-x-auto p-4 text-xs leading-relaxed text-emerald-300 whitespace-pre-wrap">
              {active.snippet}
            </pre>
          </div>
        )}

        {/* Prerequisites */}
        {guide.prerequisites.length > 0 && (
          <div className="mt-5 rounded-xl border border-[var(--card-border)] bg-[var(--card)]/50 p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
              <ListChecks size={14} className="text-[var(--accent-light)]" />
              Prerequisites
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--muted)]">
              {guide.prerequisites.map((req) => (
                <li key={req}>{req}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Method action */}
        {active.actionUrl && active.actionLabel && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={active.actionUrl}
              target={active.actionUrl.startsWith("mailto:") ? undefined : "_blank"}
              rel={
                active.actionUrl.startsWith("mailto:")
                  ? undefined
                  : "noopener noreferrer"
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
            >
              {active.actionLabel}
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
