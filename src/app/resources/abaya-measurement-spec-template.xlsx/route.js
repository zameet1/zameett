import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const bytes = await readFile(path.join(process.cwd(), "private-resources", "abaya-measurement-spec-template.xlsx"));
  return new Response(bytes, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="Zameett-Abaya-Measurement-Spec-Template.xlsx"',
      "Content-Length": String(bytes.length),
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      Link: '<https://zameett.com/resources/abaya-measurement-spec-template>; rel="canonical"',
    },
  });
}
