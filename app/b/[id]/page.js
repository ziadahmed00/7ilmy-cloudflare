import { db } from "../../../lib/server";
export const dynamic = "force-dynamic";
const text = { pending: "حجزك وصل ومستني التأكيد", approved: "حجزك اتأكد ✓", rejected: "الحجز اترفض، كلمنا", cancelled: "الحجز اتلغى" };
export default async function Status({ params }) {
  const { id } = await params;
  const { data: b } = await db().from("bookings").select("status,service,starts_at").eq("id", id).maybeSingle();
  return (
    <main className="mx-auto max-w-md p-8 text-center">
      <h1 className="metal mt-20 text-2xl font-extrabold">{b ? text[b.status] : "الحجز مش موجود"}</h1>
      {b && <><p dir="ltr" className="mt-6">{b.service}<br />{b.starts_at.slice(0, 16).replace("T", " ")}</p>
        <p className="mt-6 text-muted">احفظ لينك الصفحة دي عشان تتابع حجزك</p></>}
    </main>
  );
}
