import { getSyncedCommercialCatalog } from "@/lib/catalog";

export const dynamic = "force-dynamic";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120",
};

export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: CORS_HEADERS,
  });
}

export async function GET() {
  const synced = await getSyncedCommercialCatalog();
  const offerings = synced.map((item) => ({
    slug: item.slug,
    name: item.name,
    pricingLabel: item.pricingLabel,
    checkoutUrl: item.checkoutUrl ?? null,
    promoBadge: item.promoBadge ?? null,
    landingPageUrl: item.landingPageUrl ?? null,
    liveAppUrl: item.liveAppUrl ?? null,
    source: item.source ?? "amos-catalog",
  }));

  return Response.json(
    {
      generated_at: new Date().toISOString(),
      offerings,
    },
    {
      headers: CORS_HEADERS,
    },
  );
}
