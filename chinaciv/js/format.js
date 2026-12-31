export function compact(n) {
  if (n == null || Number.isNaN(n)) return "–";
  const a = Math.abs(n);
  if (a >= 1e12) return (n / 1e12).toFixed(a >= 1e13 ? 1 : 2) + "T";
  if (a >= 1e9) return (n / 1e9).toFixed(a >= 1e11 ? 0 : 1) + "B";
  if (a >= 1e6) return (n / 1e6).toFixed(a >= 1e8 ? 0 : 1) + "M";
  if (a >= 1e3) return (n / 1e3).toFixed(a >= 1e5 ? 0 : 1).replace(/\.0$/, "") + "K";
  return String(Math.round(n));
}

// Money is Chinese yuan (renminbi). `dollars` keeps its name for older callers: it prints whole yuan.
export const money = (n) => (n == null ? "–" : "¥" + compact(n));
export const dollars = (n) => (n == null ? "–" : "¥" + Math.round(n).toLocaleString("en-US"));
export const yuan = dollars;
export const int = (n) => (n == null ? "–" : Math.round(n).toLocaleString("en-US"));
export const pct = (x, d = 1) => (x == null ? "–" : (x * 100).toFixed(d) + "%");

/** Megawatts as a short power figure: 850 MW, 13 GW, 1.45 TW. */
export function power(mw) {
  if (mw == null || Number.isNaN(mw)) return "–";
  const g = mw / 1000;
  if (g >= 1000) return `${(g / 1000).toFixed(2)} TW`;
  if (g >= 1) return `${g >= 100 ? Math.round(g) : g.toFixed(1)} GW`;
  return `${Math.round(mw)} MW`;
}

export function yieldValue(y, v) {
  if (v == null || Number.isNaN(v)) return "–";
  if (y.unit === "cny" || y.unit === "usd") return money(v);
  if (y.unit === "mw") return power(v);
  if (y.unit === "km2") return `${compact(v)} km²`;
  return compact(v);
}

/** A short Chinese name for compact display: 广州市 → 广州, 广东省 → 广东, 新疆维吾尔自治区 → 新疆, 香港特别行政区 → 香港. */
export function shortZh(s) {
  if (!s) return "";
  const t = String(s)
    .replace(/特别行政区$/, "")
    .replace(/(壮族|回族|维吾尔)?自治区$/, "")
    .replace(/省$/, "");
  return t.length > 2 ? t.replace(/市$/, "") : t;
}

/** "English 中文" as HTML: the Chinese in a lighter span (lang zh-Hans). */
export const bi = (en, zh, short = true) =>
  `${esc(en)}${zh ? ` <span class="zh" lang="zh-Hans">${esc(short ? shortZh(zh) : zh)}</span>` : ""}`;

export function popShort(n) {
  if (n >= 1e7) return Math.round(n / 1e6) + "M";
  if (n >= 1e6) return (n / 1e6).toFixed(1) + "M";
  return Math.round(n / 1e3) + "K";
}

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
