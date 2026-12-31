import { freeSlots, getService } from "../../../lib/server";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY)
    return Response.json({ error: `v2 url:${!!process.env.SUPABASE_URL} key:${!!process.env.SUPABASE_SECRET_KEY} admin:${!!process.env.ADMIN_PASSWORD}` }, { status: 500 });
  try {
    const slots = await freeSlots(q.get("date") || "", q.get("type"), getService(q.get("type"), q.get("index")));
    return Response.json(slots.map((s) => s.time));
  } catch (e) {
    console.error(e);
    return Response.json({ error: e.code || "database" }, { status: 500 });
  }
}
