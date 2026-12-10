import { NextResponse } from "next/server";
import { getOrganismPulseSnapshot } from "@/lib/organismServer";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await getOrganismPulseSnapshot();
  return NextResponse.json(snapshot, {
    status: 200,
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=120"
    }
  });
}
