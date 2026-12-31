// Shared building blocks for the city and province panels (both render into #city-panel).
import { esc, int, money, pct, power, yieldValue } from "../format.js";
import { icon, glyph } from "./icon.js";

const panelEl = () => document.getElementById("city-panel");
const zh = (s) => (s ? ` <span class="zh" lang="zh-Hans">${esc(s)}</span>` : "");

// Yield tiles; `ranks` (optional) adds "#3 of 34" under each.
export function yieldGrid(nation, yields, ranks = null, rankOf = 0, among = "provinces") {
  return nation.yields
    .map((y) => {
      const v = yields?.[y.key];
      const r = ranks?.[y.key];
      const label = y.key === "gold" ? "GDP" : y.label;
      return `<div class="yield-tile" title="${esc(y.label)}${y.key === "gold" ? " (GDP)" : ""}: ${esc(y.description || "")}">
        <div class="ico" style="color:${esc(y.color)}">${glyph(y, 20)}</div>
        <div class="val" style="color:${esc(y.color)}">${yieldValue(y, v)}</div>
        <div class="lbl">${esc(label)}${zh(y.label_zh)}</div>
        ${r ? `<div class="rank" title="Rank among the ${rankOf} ${among} (1 = largest)">#${r} of ${rankOf}</div>` : ""}</div>`;
    })
    .join("");
}

// One "value ▲ China value" row. higherIsGood: true / false / null (neutral).
export function statRow(ic, fallback, label, labelZh, v, nv, fmt, higherIsGood) {
  let cmp = "";
  if (v != null && nv != null && nv !== 0) {
    const ratio = v / nv;
    const level = Math.abs(ratio - 1) < 0.03;
    const cls = level || higherIsGood == null ? "" : (higherIsGood ? ratio >= 1 : ratio <= 1) ? "good" : "bad";
    const arrow = level ? "≈" : ratio > 1 ? "▲" : "▼";
    cmp = `<span class="cmp ${cls}" title="Mainland China: ${esc(fmt(nv))}">${arrow} China ${fmt(nv)}</span>`;
  }
  return `<div class="stat-row"><span class="sl">${icon(ic, fallback, { size: 14 })}${esc(label)}${zh(labelZh)}</span><span><b>${fmt(v)}</b>${cmp}</span></div>`;
}

export function economy(o, n) {
  const year = o.gdp_year ? ` (${o.gdp_year})` : "";
  return `
    ${statRow("y-gold", "💰", `GDP${year}`, "地区生产总值", o.gdp, null, money, null)}
    ${statRow(null, "💴", "GDP per person", "人均GDP", o.gdp_per_capita ?? (o.gdp && o.population ? o.gdp / o.population : null), n.gdp_per_capita, money, true)}
    ${o.area_km2 != null ? statRow(null, "🗺️", "Area on the map", "面积", o.area_km2, null, (x) => `${int(x)} km²`, null) : ""}
    ${o.density != null ? statRow("pop", "👥", "People per km²", "人口密度", o.density, n.population && n.area_km2 ? n.population / n.area_km2 : null, (x) => int(x), null) : ""}`;
}

export function people(o, n) {
  return `
    ${statRow(null, "🧓", "Aged 65 and over", "65岁及以上", o.over65, n.over65, (x) => pct(x), null)}
    ${statRow(null, "🧒", "Aged under 15", "15岁以下", o.under15, null, (x) => pct(x), null)}
    ${statRow(null, "🎓", "University educated", "大学文化程度", o.university, n.university, (x) => pct(x), true)}`;
}

// A short list of names with "and N more".
export function nameList(names, max = 6) {
  if (!names?.length) return "";
  const shown = names.slice(0, max).map((x) => `<li>${esc(x)}</li>`).join("");
  return `<ul class="name-list">${shown}${names.length > max ? `<li class="muted">and ${names.length - max} more</li>` : ""}</ul>`;
}

export function places(o) {
  const parts = [];
  if (o.heritage?.length) parts.push(`<h4>${icon("y-culture", "🏛️", { size: 13 })} World Heritage <span class="zh" lang="zh-Hans">世界遗产</span></h4>${nameList(o.heritage)}`);
  if (o.scenic_5a?.length) parts.push(`<h4>${icon(null, "🏞️", { size: 13 })} 5A scenic areas <span class="zh" lang="zh-Hans">5A级景区</span></h4><ul class="name-list zh-list" lang="zh-Hans">${
    o.scenic_5a.slice(0, 8).map((x) => `<li>${esc(x)}</li>`).join("")}${o.scenic_5a.length > 8 ? `<li class="muted">+${o.scenic_5a.length - 8}</li>` : ""}</ul>`);
  if (o.universities?.total) parts.push(`<div class="stat-row"><span class="sl">${icon("y-science", "🎓", { size: 14 })}Universities &amp; colleges${zh("高等院校")}</span><span><b>${int(o.universities.total)}</b><span class="cmp">${int(o.universities.bachelor)} award bachelor's degrees</span></span></div>`);
  return parts.join("") || `<p class="muted">No World Heritage Site, 5A scenic area or college recorded here.</p>`;
}

const FUEL_ZH = { Coal: "煤电", Hydro: "水电", Gas: "气电", Nuclear: "核电", Wind: "风电", Solar: "光伏", Oil: "油电", Biomass: "生物质", Waste: "垃圾发电", Geothermal: "地热", Storage: "储能", Cogeneration: "热电联产", Other: "其他" };
const FUEL_ICON = { Coal: "🏭", Hydro: "💧", Gas: "⚡", Nuclear: "☢️", Wind: "🌬️", Solar: "☀️", Oil: "🛢️", Biomass: "🌿", Waste: "♻️", Geothermal: "♨️", Storage: "🔋", Other: "•" };

export function powerList(o) {
  const rows = Object.entries(o.power_mw || {}).filter(([, v]) => v > 0);
  if (!rows.length) return `<p class="muted">No power plants recorded in the database here.</p>`;
  const max = rows[0][1];
  return rows.map(([f, v]) => `<div class="ind"><span aria-hidden="true">${FUEL_ICON[f] || "•"}</span>
    <span>${esc(f)}${zh(FUEL_ZH[f])}</span><span class="n">${power(v)}</span>
    <div class="bar"><i style="width:${(v / max) * 100}%;background:#c9a45c"></i></div></div>`).join("");
}

// " · ▲ 11.6% since 2010" from growth / growth_years. Empty when growth is missing (null = not measured).
export function growthSpan(o, n = null) {
  if (!Number.isFinite(o?.growth)) return "";
  const yrs = Array.isArray(o.growth_years) && o.growth_years.length === 2 ? o.growth_years : null;
  const p = (g) => `${g >= 0 ? "+" : "−"}${Math.abs(g * 100).toFixed(1)}%`;
  const period = yrs ? `${yrs[0]}–${yrs[1]}` : "";
  const cn = Number.isFinite(n?.growth) ? ` (China ${p(n.growth)})` : "";
  const tip = `Population change ${period} between the censuses: ${p(o.growth)}${cn}`;
  const cls = o.growth >= 0 ? "good" : "bad";
  return ` · <span class="growth ${cls}" title="${esc(tip)}">${o.growth >= 0 ? "▲" : "▼"} ${Math.abs(o.growth * 100).toFixed(1)}%${
    yrs ? ` <span class="since">since ${yrs[0]}</span>` : ""}</span>`;
}

export const popLine = (o, extra = "") =>
  o.population != null
    ? `<div class="cp-pop">${icon("pop", "👥", { size: 16 })} <b>${int(o.population)}</b> people${o.population_year ? ` <span class="muted">(${o.population_year})</span>` : ""}${extra}</div>`
    : "";

/**
 * Fill and show the panel.
 * spec: {kind: "city"|"state", stripe, title, sub, headExtra, sections: [{title, html}], foot, onClose, onPedia, wire(panel)}
 */
export function showPanel(spec) {
  const panel = panelEl();
  panel.dataset.kind = spec.kind;
  panel.setAttribute("aria-label", `${spec.kind === "state" ? "Province" : "City"}: ${spec.title}`);
  panel.innerHTML = `
    <div class="sheet-grip" aria-hidden="true"></div>
    <div class="cp-head">
      <div class="stripe" style="background:${spec.stripe}"></div>
      <button class="icon-btn cp-close" aria-label="Close panel (Esc)" title="Close (Esc)">${icon("close", "✕", { size: 13 })}</button>
      <div class="cp-kind">${spec.kindLabel || (spec.kind === "state" ? "Region · 地区" : "City · 城市")}</div>
      <h2 class="cp-name">${spec.titleHtml ?? esc(spec.title)}</h2>
      ${spec.sub ? `<div class="cp-full">${spec.sub}</div>` : ""}
      ${spec.headExtra || ""}
    </div>
    ${spec.sections.filter(Boolean).map((s) => `<section class="cp-section"><h3>${s.title}</h3>${s.html}</section>`).join("")}
    <div class="cp-foot">${spec.foot || ""} <a href="#" data-pedia>Almanac ›</a></div>`;
  panel.hidden = false;
  panel.scrollTop = 0;
  panel.classList.remove("dragging-sheet");
  panel.style.transform = "";
  document.body.classList.add("panel-open");
  panel.querySelector(".cp-close").onclick = spec.onClose;
  panel.querySelector("[data-pedia]").onclick = (e) => {
    e.preventDefault();
    spec.onPedia?.();
  };
  spec.wire?.(panel);
}

export function hidePanel() {
  const panel = panelEl();
  panel.hidden = true;
  panel.innerHTML = "";
  delete panel.dataset.kind;
  document.body.classList.remove("panel-open");
}

// Bottom-sheet swipe-down to close (mobile). Installed once.
export function installSheetSwipe(onClose) {
  const panel = panelEl();
  let start = null;
  panel.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" || !matchMedia("(max-width: 700px)").matches) return;
    // Only from the grip/head, or anywhere while the sheet is scrolled to the top.
    const fromHead = e.target.closest(".sheet-grip, .cp-head");
    if (!fromHead && panel.scrollTop > 0) return;
    if (e.target.closest("button, a, input")) return;
    start = { y: e.clientY, id: e.pointerId, dy: 0, head: !!fromHead };
  });
  panel.addEventListener("pointermove", (e) => {
    if (!start || e.pointerId !== start.id) return;
    start.dy = Math.max(0, e.clientY - start.y);
    if (start.dy > 6 && (start.head || panel.scrollTop <= 0)) {
      panel.classList.add("dragging-sheet");
      panel.style.transform = `translateY(${start.dy}px)`;
    }
  });
  const end = (e) => {
    if (!start || e.pointerId !== start.id) return;
    const dy = start.dy;
    start = null;
    panel.classList.remove("dragging-sheet");
    panel.style.transform = "";
    if (dy > 80) onClose();
  };
  panel.addEventListener("pointerup", end);
  panel.addEventListener("pointercancel", end);
}
