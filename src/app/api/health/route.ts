export async function GET() {
  return Response.json(
    {
      ok: true,
      service: "amos-marketplace",
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
