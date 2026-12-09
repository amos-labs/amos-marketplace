import {
  CATEGORY_LABELS,
  filterCatalog,
  getSyncedCommercialCatalog,
} from "@/lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const synced = await getSyncedCommercialCatalog();
  const items = filterCatalog({ category, query }, synced);

  return Response.json({
    count: items.length,
    categories: CATEGORY_LABELS,
    nuvola_sync_enabled: process.env.AMOS_DISABLE_NUVOLA_SYNC !== "1",
    items,
  });
}
