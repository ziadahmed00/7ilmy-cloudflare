// Phase 3 moves all of this to Supabase (editable from the dashboard).
export const home = {
  services: [
    { name: "Haircut", price: 1550, deposit: 400 },
    { name: "Handmade Cut", price: 1750, deposit: 400 },
    { name: "Handmade Cut – Long Hair", price: 1950, deposit: 400 },
    { name: "Groom Package", price: 2750, deposit: 1000, groom: true },
    { name: "Handmade Groom Package", price: 2950, deposit: 1000, groom: true },
  ],
  beard: 550,
  areas: ["التجمع", "الرحاب", "القطامية", "مدينتي", "مدينة نصر", "مصر الجديدة", "الشروق (+200)"],
};
// Shop prices, separate from home prices.
export const shop = {
  services: [
    { name: "Haircut", price: 450, deposit: 150 },
    { name: "Haircut + Beard", price: 600, deposit: 200 },
    { name: "Hair Treatment", price: 550, deposit: 250 },
    { name: "Handmade Cut", note: "Scissors + Fade", length: "Regular length", price: 500, deposit: 200 },
    { name: "Handmade Cut", note: "Scissors + Fade", length: "Long hair", price: 600, deposit: 300 },
  ],
  mapUrl: "https://maps.app.goo.gl/Bc7xFtKe1nE8q5288",
  hours: "من 2 الظهر لـ 10 بالليل · الأربع إجازة",
};

// Edit these as needed. Times are Cairo time.
export const rules = { open: 14, close: 22, closedDay: 3, step: 30, travel: 45, shopMins: 45, homeMins: 60, groomMins: 150 };
export const instapay = "01554538770";
