"use client";
import { useState } from "react";
import { home, shop } from "../lib/data";
import Book from "./book";

export default function Page() {
  const [type, setType] = useState("home");
  const [pick, setPick] = useState(null);
  const [beard, setBeard] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = type === "home";
  const list = isHome ? home.services : shop.services;
  const extra = beard && pick && !pick.groom ? home.beard : 0;
  const total = pick ? pick.price + extra : 0;
  const change = (id) => { setType(id); setPick(null); setBeard(false); };

  return (
    <main className="relative mx-auto max-w-md px-5 pb-44">
      <div className="spot" />
      <div className="lamp" />
      <h1 className="logo mt-14"><img src="/logo.png" alt="7ILMY Hair Stylist" width="1074" height="393" className="w-full h-auto mix-blend-screen" /></h1>

      <div className="relative mt-10 grid grid-cols-2 rounded-full border border-line p-1">
        <span className="silver absolute inset-y-1 right-1 w-[calc(50%-4px)] rounded-full transition-transform duration-500"
          style={{ transform: isHome ? "none" : "translateX(-100%)" }} />
        {[["home", "في البيت"], ["shop", "في المحل"]].map(([id, label]) => (
          <button key={id} onClick={() => change(id)} aria-pressed={type === id}
            className={`relative py-3 font-extrabold transition-colors duration-500 ${type === id ? "text-black" : "text-muted"}`}>{label}</button>
        ))}
      </div>

      <h2 dir="ltr" className="rule mt-10 mb-6 text-sm tracking-[0.4em]">{isHome ? "HOME SERVICE" : "SHOP"}</h2>

      <ul key={type} className="space-y-3">
        {list.map((s, i) => (
          <li key={s.name + (s.length ?? "")}>
            <button dir="ltr" disabled={s.price == null} aria-pressed={pick === s} onClick={() => setPick(s)}
              className="card flex w-full items-center gap-4 rounded-2xl p-4 text-left" style={{ animationDelay: `${i * 90}ms` }}>
              <span className="w-20 text-center"><span className="metal block text-3xl font-extrabold">{s.price ?? "—"}</span><span className="text-xs text-muted">EGP</span></span>
              <span className="border-l border-line pl-4">
                <span className="block text-lg leading-snug">{s.name}</span>
                {s.note && <span className="block text-sm text-muted">{s.note}</span>}
                {s.length && <span className="my-1 inline-block rounded-full border border-[#d9c08a]/60 bg-[#d9c08a]/10 px-3 py-0.5 text-sm font-extrabold text-[#e6cd94]">{s.length}</span>}
                <span dir="rtl" className="block text-sm text-muted text-left">العربون {s.deposit ?? "—"}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {isHome ? (
        <section className="mt-6 text-center">
          <button onClick={() => setBeard(!beard)} disabled={pick?.groom} aria-pressed={beard && !pick?.groom}
            className="card w-full rounded-2xl p-4 font-extrabold disabled:opacity-40">
            {pick?.groom ? "الدقن داخلة في الباكدج" : <>{beard ? "✓ " : "+ "}<bdi>Beard</bdi> <bdi dir="ltr">+{home.beard}</bdi></>}
          </button>
          <p className="mt-4 text-sm text-muted">باكدج العريس فيها: <bdi>haircut, beard, treatment, styling</bdi></p>
          <p className="mt-8 text-muted">الأسعار بالجنيه وشاملة المواصلات</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {home.areas.map((a) => <span key={a} className="rounded-full border border-line px-4 py-1.5 text-sm">{a}</span>)}
          </div>
        </section>
      ) : (
        <section className="card mt-6 rounded-2xl p-5 text-center">
          <p className="mb-3 text-muted">{shop.hours}</p>
          <a href={shop.mapUrl} target="_blank" rel="noreferrer" className="silver inline-block rounded-full px-6 py-2 font-extrabold">افتح اللوكيشن</a>
        </section>
      )}
      <p className="mt-8 text-center">العربون بيتخصم من الإجمالي{!isHome && " ومش بيترد"}</p>

      {pick && (
        <div className="bar fixed inset-x-0 bottom-0 z-10 border-t border-line bg-black/90 px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] backdrop-blur">
          <div className="mx-auto max-w-md" aria-live="polite">
            <div className="flex items-end justify-between">
              <p className="text-sm text-muted">العربون {pick.deposit}<br />الباقي {total - pick.deposit}</p>
              <p key={total} className="bar metal text-4xl font-extrabold">{total}</p>
            </div>
            <button onClick={() => setOpen(true)} className="silver mt-3 w-full rounded-full py-3 font-extrabold">احجز دلوقتي</button>
          </div>
        </div>
      )}
      <section className="mt-10 border-t border-line pt-8 text-center">
        <h2 className="text-xl font-extrabold">تواصل معانا</h2>
        <a href="https://wa.me/201554538770" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="mt-4 inline-flex flex-col items-center gap-2">
          <span className="silver block h-16 w-16 [mask:url(/whatsapp.svg)_center/contain_no-repeat]" />
          <span dir="ltr" className="text-muted">01554538770</span>
        </a>
      </section>
      {open && pick && <Book type={type} index={list.indexOf(pick)} service={pick} beard={extra > 0} total={total} onClose={() => setOpen(false)} />}
    </main>
  );
}
