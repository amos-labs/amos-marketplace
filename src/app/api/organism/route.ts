import { NextRequest, NextResponse } from "next/server";
import { getOrganismPulseSnapshot } from "@/lib/organismServer";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const fresh = request.nextUrl.searchParams.get("fresh") === "1";
  const snapshot = await getOrganismPulseSnapshot();
  return NextResponse.json(snapshot, {
    status: 200,
    headers: {
      "Cache-Control": fresh
        ? "no-store, max-age=0"
        : "public, s-maxage=15, stale-while-revalidate=30"
    }
  });
}
