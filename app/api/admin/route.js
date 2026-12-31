import { db, addMins, cairoNow } from "../../../lib/server";
export async function POST(req) {
  const { password, id, status, clear } = await req.json();
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    await new Promise((r) => setTimeout(r, 1000));
    return Response.json({ error: "no" }, { status: 401 });
  }
  const sb = db();
  if (clear === true) {
    const { data: gone, error } = await sb.from("bookings").delete().not("id", "is", null).select("proof");
    if (error) return Response.json({ error: error.code }, { status: 500 });
    if (gone.length) await sb.storage.from("proofs").remove(gone.map((b) => b.proof));
  }
  if (id && ["approved", "rejected", "cancelled"].includes(status)) {
    const { error } = await sb.from("bookings").update({ status }).eq("id", id);
    if (error) return Response.json({ error: "conflict" }, { status: 409 });
  }
  const { data, error } = await sb.from("bookings").select("*").gte("starts_at", addMins(cairoNow(), -1440)).order("starts_at");
  if (error) return Response.json({ error: "db" }, { status: 500 });
  for (const b of data) b.proofUrl = (await sb.storage.from("proofs").createSignedUrl(b.proof, 3600)).data?.signedUrl;
  return Response.json(data);
}
