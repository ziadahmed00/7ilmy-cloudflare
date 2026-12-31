import { db, freeSlots, getService } from "../../../lib/server";
import { home } from "../../../lib/data";
const fail = (error, status = 400) => Response.json({ error }, { status });
export async function POST(req) {
  const f = await req.formData();
  const get = (k) => String(f.get(k) || "").trim().slice(0, 300);
  const type = get("type") === "home" ? "home" : "shop";
  const service = getService(type, get("index"));
  const name = get("name"), phone = get("phone"), area = get("area"), address = get("address"), file = f.get("proof");
  if (!service || !name || !/^01[0125]\d{8}$/.test(phone)) return fail("راجع الاسم ورقم الموبايل");
  if (type === "home" && (!home.areas.includes(area) || !address)) return fail("اختار المنطقة واكتب العنوان");
  if (!file?.size || file.size > 4e6 || !["image/jpeg", "image/png", "image/webp"].includes(file.type))
    return fail("ارفع سكرين التحويل (صورة أقل من 4 ميجا)");
  const slot = (await freeSlots(get("date"), type, service)).find((s) => s.time === get("time"));
  if (!slot) return fail("الميعاد ده اتحجز", 409);
  const beard = type === "home" && !service.groom && get("beard") === "1";
  const total = service.price + (beard ? home.beard : 0) + (type === "home" && area.includes("+200") ? 200 : 0);
  const sb = db(), id = crypto.randomUUID(), proof = `${id}.${file.type.split("/")[1]}`;
  const up = await sb.storage.from("proofs").upload(proof, file, { contentType: file.type });
  if (up.error) return fail("رفع الصورة فشل، جرب تاني", 500);
  const { error } = await sb.from("bookings").insert({
    id, type, name, phone, area, address, proof, total, deposit: service.deposit,
    service: [service.name, service.length, beard && "Beard"].filter(Boolean).join(" · "),
    maps: get("maps"), starts_at: slot.start, block_start: slot.from, block_end: slot.to,
  });
  if (error) {
    await sb.storage.from("proofs").remove([proof]);
    return error.code === "23P01" ? fail("الميعاد ده اتحجز", 409) : fail("حصلت مشكلة، جرب تاني", 500);
  }
  return Response.json({ id });
}
