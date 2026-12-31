import { freeSlots, getService } from "../../../lib/server";
export const dynamic = "force-dynamic";
export async function GET(req) {
  const q = new URL(req.url).searchParams;
  const slots = await freeSlots(q.get("date") || "", q.get("type"), getService(q.get("type"), q.get("index")));
  return Response.json(slots.map((s) => s.time));
}
