import { CATEGORY_LABELS, filterCatalog } from "@/lib/catalog";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category") ?? undefined;
  const query = searchParams.get("q") ?? undefined;
  const items = filterCatalog({ category, query });

  return Response.json({
    count: items.length,
    categories: CATEGORY_LABELS,
    items,
  });
}
