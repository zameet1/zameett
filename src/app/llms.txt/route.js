import { buildLlmsText } from "@/lib/aiDiscovery";

export const dynamic = "force-static";
export const revalidate = false;

export function GET() {
  return new Response(buildLlmsText(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
