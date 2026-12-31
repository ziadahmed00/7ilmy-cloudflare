import { createClient } from "@supabase/supabase-js";
import { home, shop, rules } from "./data";
export const db = () => createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
export const addMins = (t, m) => new Date(Date.parse(t + "Z") + m * 60000).toISOString().slice(0, 16);
export const cairoNow = () => new Date().toLocaleString("sv-SE", { timeZone: "Africa/Cairo" }).slice(0, 16).replace(" ", "T");
export const getService = (type, i) => (type === "home" ? home : shop).services[Number(i)];

export async function freeSlots(date, type, service) {
  if (!/^\d{4}-\d\d-\d\d$/.test(date) || !service) return [];
  if (new Date(date + "T00:00Z").getUTCDay() === rules.closedDay) return [];
  const mins = type === "shop" ? rules.shopMins : service.groom ? rules.groomMins : rules.homeMins;
  const travel = type === "home" ? rules.travel : 0;
  const { data, error } = await db().from("bookings").select("block_start,block_end")
    .in("status", ["pending", "approved"])
    .lt("block_start", addMins(date + "T00:00", 2880)).gt("block_end", addMins(date + "T00:00", -1440));
  if (error) throw error;
  const out = [];
  for (let m = rules.open * 60; m + mins <= rules.close * 60; m += rules.step) {
    const start = addMins(date + "T00:00", m);
    const from = addMins(start, -travel), to = addMins(start, mins + travel);
    if (start > cairoNow() && !data.some((b) => from < b.block_end.slice(0, 16) && to > b.block_start.slice(0, 16)))
      out.push({ time: start.slice(11), start, from, to });
  }
  return out;
}
