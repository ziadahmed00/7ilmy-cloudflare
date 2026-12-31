"use client";
import { useState } from "react";
import { home, instapay } from "../lib/data";
const input = "w-full rounded-xl border border-line bg-black p-3";

export default function Book({ type, index, service, beard, total, onClose }) {
  const [area, setArea] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [slots, setSlots] = useState(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const sum = total + (area.includes("+200") ? 200 : 0);
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Africa/Cairo" });

  async function load(d) {
    setDate(d); setTime(""); setSlots(null);
    if (!d) return;
    const r = await fetch(`/api/slots?date=${d}&type=${type}&index=${index}`);
    if (r.ok) setSlots(await r.json()); else setMsg("مش قادرين نجيب المواعيد دلوقتي");
  }
  async function send(e) {
    e.preventDefault();
    if (!time) return setMsg("اختار ميعاد");
    setBusy(true); setMsg("");
    const body = new FormData(e.target);
    Object.entries({ type, index, date, time, beard: beard ? 1 : 0 }).forEach(([k, v]) => body.set(k, v));
    const r = await fetch("/api/book", { method: "POST", body }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (r?.ok) return location.assign(`/b/${j.id}`);
    setBusy(false); setMsg(j?.error || "حصلت مشكلة، جرب تاني");
    if (r?.status === 409) load(date);
  }
  return (
    <div className="fixed inset-0 z-20 overflow-y-auto bg-black">
      <form onSubmit={send} className="bar mx-auto max-w-md space-y-4 p-5">
        <button type="button" onClick={onClose} className="text-muted">✕ رجوع</button>
        <h2 dir="ltr" className="text-xl">{service.name}{beard && " + Beard"}</h2>
        <input name="name" required placeholder="الاسم" className={input} />
        <input name="phone" required type="tel" inputMode="numeric" pattern="01[0125][0-9]{8}" placeholder="رقم الواتساب (01xxxxxxxxx)" className={input} />
        {type === "home" && <>
          <select name="area" required value={area} onChange={(e) => setArea(e.target.value)} className={input}>
            <option value="">اختار المنطقة</option>
            {home.areas.map((a) => <option key={a}>{a}</option>)}
          </select>
          <textarea name="address" required placeholder="العنوان بالتفصيل" className={input} />
          <input name="maps" type="url" placeholder="لينك Google Maps (اختياري)" className={input} />
        </>}
        <label className="block">اليوم<input type="date" required min={today} value={date} onChange={(e) => load(e.target.value)} className={input} /></label>
        <div className="grid grid-cols-4 gap-2">
          {slots?.map((t) => <button type="button" key={t} onClick={() => setTime(t)} className={`rounded-lg border border-line py-2 ${time === t ? "silver" : ""}`}>{t}</button>)}
        </div>
        {slots?.length === 0 && <p className="text-muted">مفيش مواعيد فاضية في اليوم ده، جرب يوم تاني</p>}
        <div className="rounded-2xl border border-line p-4 text-center">
          <img src="/instapay.png" alt="InstaPay" className="mx-auto w-36 rounded-xl bg-white p-2" />
          <p className="mt-3">حوّل العربون <b>{service.deposit}</b> جنيه على</p>
          <button type="button" onClick={() => navigator.clipboard.writeText(instapay).then(() => setMsg("الرقم اتنسخ"))} className="metal text-2xl font-extrabold">{instapay} ⧉</button>
          <p className="text-sm text-muted">الإجمالي {sum} · الباقي {sum - service.deposit}</p>
        </div>
        <label className="block">سكرين التحويل<input name="proof" type="file" required accept="image/jpeg,image/png,image/webp" className={input} /></label>
        <p role="status">{msg}</p>
        <button disabled={busy} className="silver w-full rounded-full py-3 font-extrabold disabled:opacity-50">{busy ? "بنبعت..." : "ابعت الحجز"}</button>
      </form>
    </div>
  );
}
