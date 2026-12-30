import postgres from "postgres";
let sql: ReturnType<typeof postgres> | undefined;
import { services, plans } from "../../data";
import { z } from "zod";
const schema = z.object({
  id: z.string().uuid(),
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  project: z.string().max(50),
  plan: z.string().max(64),
  brief: z.string().trim().min(8).max(1600),
  url: z.string().length(0),
});
export async function POST(req: Request) {
  if (
    !req.headers.get("content-type")?.includes("application/json") ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return new Response(null, { status: 403 });
  const raw = await req.text();
  if (raw.length > 5500) return new Response(null, { status: 413 });
  const parsed = schema.safeParse(
    await Promise.resolve()
      .then(() => JSON.parse(raw))
      .catch(() => null),
  );
  if (!parsed.success) return new Response(null, { status: 400 });
  const { url, ...v } = parsed.data;
  const i = services.findIndex((s) => s.name === v.project);
  if (i === -1 || (v.plan && !plans[i].some((p) => p.title === v.plan)))
    return new Response(null, { status: 400 });
  if (!process.env.DATABASE_URL) return new Response(null, { status: 503 });
  try {
    sql ??= postgres(process.env.DATABASE_URL, {
      max: 2,
      prepare: false,
      idle_timeout: 10,
      connect_timeout: 5,
    });
    await sql`insert into enquiries ${sql(v, "id", "name", "email", "project", "plan", "brief")} on conflict (id) do nothing`;
  } catch {
    return new Response(null, { status: 503 });
  }
  return Response.json(
    { received: true },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
