// Ortak ayarlar: müşteri sistemi (Supabase). Bu anahtar herkese açık (publishable) anahtardır; gizli anahtar burada yoktur.
export const SB_URL = "https://rswmioobyzhbxsalscmd.supabase.co";
export const SB_KEY = "sb_publishable_Ulr04WRD8_dZkNsc0nClyg_0VoaLbKw";
export const PAKET = {
  site:   { ad: "Web sitesi",            kur: 20000, ay: 1000 },
  ai:     { ad: "ChatGPT görünürlüğü",   kur: 5000,  ay: 500 },
  reklam: { ad: "Instagram ve Facebook reklamı", oran: 0.3 },
};
export const SITE_DURUM = { yapilmadi: "Henüz başlanmadı", hazirlaniyor: "Hazırlanıyor", onay_bekliyor: "Onayınızı bekliyor", yayinda: "Yayında" };
export const TIP = { yeni: "Yeni", aktif: "Aktif", eski: "Eski", iptal: "İptal" };
export const tl = n => (n == null ? "—" : Number(n).toLocaleString("tr-TR") + " TL");
export const tarih = d => (d ? new Date(d).toLocaleDateString("tr-TR", { day: "numeric", month: "long", year: "numeric" }) : "—");
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

export function hesapla(paketler = [], butce = 0) {
  let kur = 0, ay = 0;
  if (paketler.includes("site")) { kur += PAKET.site.kur; ay += PAKET.site.ay; }
  if (paketler.includes("ai")) { kur += PAKET.ai.kur; ay += PAKET.ai.ay; }
  if (paketler.includes("reklam")) ay += Math.round((butce || 0) * PAKET.reklam.oran);
  return { kur, ay };
}

// Ödeme günü verilmişse bir sonraki ödeme tarihi (ay sonunu aşarsa ayın son günü)
export function sonrakiOdeme(gun, bugun = new Date()) {
  if (!gun) return null;
  const y = bugun.getFullYear(), m = bugun.getMonth();
  const ayGun = (yy, mm) => new Date(yy, mm + 1, 0).getDate();
  let d = new Date(y, m, Math.min(gun, ayGun(y, m)));
  if (d < new Date(y, m, bugun.getDate())) d = new Date(y, m + 1, Math.min(gun, ayGun(y, m + 1)));
  return d;
}
export const donemBu = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
