"use client";
import { useState } from "react";
export default function Admin() {
  const [password, setPassword] = useState("");
  const [list, setList] = useState(null);
  const [msg, setMsg] = useState("");
  const [ask, setAsk] = useState(false);
  async function call(extra) {
    const r = await fetch("/api/admin", { method: "POST", body: JSON.stringify({ password, ...extra }) });
    if (!r.ok) return setMsg(r.status === 401 ? "الباسورد غلط" : "حصلت مشكلة");
    setMsg(""); setList(await r.json());
  }
  const wa = (b) => `https://wa.me/2${b.phone}?text=${encodeURIComponent(`أهلاً ${b.name}، حجزك في 7ILMY اتأكد يوم ${b.starts_at.slice(0, 16).replace("T", " الساعة ")}`)}`;
  return (
    <main className="mx-auto max-w-md space-y-3 p-5">
      <form onSubmit={(e) => { e.preventDefault(); call(); }} className="flex gap-2">
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="الباسورد" className="flex-1 rounded-xl border border-line bg-black p-3" />
        <button className="silver rounded-xl px-5 font-extrabold">{list ? "تحديث" : "دخول"}</button>
      </form>
      <p>{msg}</p>
      {list?.length > 0 && <button onClick={() => setAsk(true)} className="w-full rounded-xl border border-[#d9c08a] py-3 font-extrabold text-[#e6cd94]">مسح القائمة</button>}
      {ask && <div role="alertdialog" aria-modal="true" className="fixed inset-0 z-30 grid place-items-center bg-black/90 p-6">
        <div className="card w-full max-w-sm rounded-2xl p-6 text-center">
          <p className="text-4xl font-bold text-[#e6cd94] [font-family:'Reem_Kufi',sans-serif]">متأكد؟</p>
          <p className="mt-3">هتمسح <b>كل الحجوزات</b> وسكرينات التحويل، حتى اللي لسه جاية، ومواعيدها هتتفتح تاني. مفيش رجوع.</p>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <button onClick={() => setAsk(false)} className="silver rounded-xl py-3 font-extrabold">لا، ارجع</button>
            <button onClick={() => { setAsk(false); call({ clear: true }); }} className="rounded-xl border border-[#d9c08a] py-3 text-[#e6cd94]">أيوه، امسح</button>
          </div>
        </div>
      </div>}
      {list?.length === 0 && <p className="text-muted">مفيش حجوزات لسه</p>}
      {list?.map((b) => (
        <div key={b.id} className="card space-y-1 rounded-2xl p-4">
          <p className="font-extrabold">{b.starts_at.slice(0, 16).replace("T", " ")} · {b.type === "home" ? "بيت" : "محل"} · {b.status}</p>
          <p>{b.name} · <a href={`tel:${b.phone}`}>{b.phone}</a></p>
          <p dir="ltr">{b.service} — {b.total} (deposit {b.deposit})</p>
          {b.type === "home" && <p>{b.area}، {b.address} {/^https:\/\//.test(b.maps) && <a href={b.maps} target="_blank" rel="noreferrer" className="underline">الخريطة</a>}</p>}
          <a href={b.proofUrl} target="_blank" rel="noreferrer" className="underline">شوف سكرين التحويل</a>
          <div className="flex flex-wrap gap-2 pt-2">
            {b.status === "pending" && <>
              <button onClick={() => call({ id: b.id, status: "approved" })} className="silver rounded-lg px-4 py-2">موافقة</button>
              <button onClick={() => call({ id: b.id, status: "rejected" })} className="rounded-lg border border-line px-4 py-2">رفض</button>
            </>}
            {b.status === "approved" && <>
              <a href={wa(b)} target="_blank" rel="noreferrer" className="silver rounded-lg px-4 py-2">واتساب</a>
              <button onClick={() => call({ id: b.id, status: "cancelled" })} className="rounded-lg border border-line px-4 py-2">إلغاء</button>
            </>}
          </div>
        </div>
      ))}
    </main>
  );
}
