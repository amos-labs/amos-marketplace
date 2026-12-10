import { handlePublishOptions, handlePublishPost } from "@/lib/publish";

export const dynamic = "force-dynamic";

export async function OPTIONS() {
  return handlePublishOptions();
}

export async function POST(request: Request) {
  return handlePublishPost(request);
}
