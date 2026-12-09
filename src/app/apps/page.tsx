import Link from "next/link";
import { getSyncedCommercialCatalog } from "@/lib/catalog";
import CatalogGrid from "@/components/CatalogGrid";

export const revalidate = 60;

export default async function AppsDirectoryPage() {
  const items = await getSyncedCommercialCatalog();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
      <section className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-light)]">
            AMOS Commercial Marketplace
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Commercial Apps &amp; Micro-Businesses
          </h1>
          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            Live standalone vertical apps, Nuvola Academy Add-ons (synced live),
            and AI-operated micro-businesses running on AMOS governed rails —
            isolated per tenant with PostgreSQL FORCE RLS, Stripe Connect
            billing, and Plumbline proof receipts.
          </p>
        </div>
        <Link
          href="/apps/publish"
          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--accent-light)] transition-colors"
        >
          Publish your app or micro-business
        </Link>
      </section>

      <CatalogGrid items={items} showFilters />
    </div>
  );
}
