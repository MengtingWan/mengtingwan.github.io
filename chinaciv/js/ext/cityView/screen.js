// The city screen (China): a docked dashboard (a bottom sheet on phones) with the header, Yields, Economy & land,
// Places (World Heritage, 5A scenic areas, colleges), Power (mapped plants and the fuel mix) and Compare (the cities
// closest in population). Plain HTML strings; render(el, model, handlers) fills `el`. Names are English with the
// Chinese alongside; descriptions carry a short Chinese line where it helps.
import { esc, int, pct, power, shortZh } from "../../format.js";
import { compact, money, popShort, yieldValue } from "./fmt.js";
import { icon, glyph } from "../../ui/icon.js";
import { css } from "../../color.js";
import { isCapital } from "../../world.js";
import { bar } from "./charts.js";
import { rankCount, resourceValue, LAND } from "./model.js";

const TABS = [
  ["yields", "Yields", "y-production"],
  ["economy", "Economy", "y-gold"],
  ["places", "Places", "y-culture"],
  ["power", "Power", "resources"],
  ["compare", "Compare", "layers"],
];

const zh = (s) => (s ? ` <span class="zh" lang="zh-Hans">${esc(s)}</span>` : "");
const rankCache = new WeakMap();
function countOf(cities, key) {
  let m = rankCache.get(cities);
  if (!m) rankCache.set(cities, (m = new Map()));
  if (!m.has(key)) m.set(key, rankCount(cities, key));
  return m.get(key);
}

function rankBadge(rank, of, label) {
  if (rank == null) return "";
  const tier = rank <= 10 ? "gold" : rank <= 50 ? "silver" : "bronze";
  return `<div class="cv-rank ${tier}" title="${esc(`${label}: #${rank} of ${of} cities (1 = highest)`)}">
    <span class="cv-medal">#${rank}</span><span class="cv-rank-l">${esc(label)}</span></div>`;
}

// --- header --------------------------------------------------------------------------------------------------------
function header(m) {
  const c = m.city;
  const cities = m.cityList;
  const col = css(m.stateRGB);
  const chips = m.states.map((s) => {
    const st = m.stateRows?.[s.index];
    const label = `${esc(s.name)}${st?.name_zh ? zh(shortZh(st.name_zh)) : ""}`;
    return s.index >= 0
      ? `<button class="chip" data-state="${s.index}" title="Open ${esc(s.name)}">${label}</button>`
      : `<span class="chip">${label}</span>`;
  }).join("");
  const perCap = c.gdp_per_capita ?? (c.gdp != null && c.population ? c.gdp / c.population : null);
  const r = c.ranks || {};
  const N = (k) => countOf(cities, k);
  const kind = [c.kind, c.kind_zh].filter(Boolean).map(esc).join(" · ");
  return `
  <div class="sheet-grip cv-grip" aria-hidden="true"></div>
  <header class="cv-head" style="--sc:${col}">
    <div class="cv-ribbon" aria-hidden="true"></div>
    <button class="icon-btn cv-close" data-close aria-label="Close the City View (Esc)" title="Back to the map (Esc)">${icon("close", "✕", { size: 13 })}</button>
    <div class="cv-kind">City View · ${kind}</div>
    <div class="cv-title">
      <div class="cv-crest" aria-hidden="true"><span>${esc(popShort(c.population))}</span></div>
      <div class="cv-tt">
        <h2 class="cv-name" tabindex="-1">${isCapital(c) ? `<span class="cv-cap" title="National capital">★</span> ` : ""}${esc(c.name)}${zh(c.name_zh)}</h2>
        <div class="cv-full">${esc(c.full || "")}${c.province_capital ? " · provincial capital 省会" : ""}</div>
        ${chips ? `<div class="chips">${chips}</div>` : ""}
      </div>
    </div>
    <div class="cv-headline">
      <div class="cv-big"><span class="lbl">${icon("pop", "👥", { size: 13 })} Population${c.population_year ? ` ${c.population_year}` : ""}</span><b>${int(c.population)}</b></div>
      <div class="cv-big"><span class="lbl">${icon("y-gold", "💰", { size: 13 })} GDP${c.gdp_year ? ` ${c.gdp_year}` : ""}</span><b>${money(c.gdp)}</b>${
        perCap != null ? `<span class="cv-sub">${money(perCap)} per person</span>` : ""}</div>
    </div>
    <div class="cv-ranks" aria-label="Ranks among ${cities.length} cities">
      ${rankBadge(r.population, N("population"), "Population")}
      ${rankBadge(r.gdp, N("gdp"), "GDP")}
      ${rankBadge(r.gdp_per_capita, N("gdp_per_capita"), "GDP / person")}
    </div>
  </header>
  <nav class="cv-tabs" aria-label="City View sections">
    ${TABS.map(([id, label, ic]) => `<button type="button" data-tab="${id}">${icon(ic, "•", { size: 14 })}<span>${label}</span></button>`).join("")}
  </nav>`;
}

// --- yields --------------------------------------------------------------------------------------------------------
function yields(m) {
  const c = m.city;
  const n = m.nation;
  const rows = n.yields.map((y) => {
    const v = c.yields?.[y.key];
    const r = c.ranks?.[y.key];
    const of = countOf(m.cityList, y.key);
    return `<div class="cv-yitem" title="${esc(y.description || "")}">
      <span class="cv-med" style="--bg:#20303f;color:${esc(y.color)}">${glyph(y, 16)}</span>
      <span class="cv-yname"><b>${esc(y.key === "gold" ? "Gold (GDP)" : y.label)}</b>${zh(y.label_zh)}<small>${esc(shortDef(y))}</small></span>
      <span class="cv-yval" style="color:${esc(y.color)}">${yieldValue(y, v)}${r ? `<small>#${r} of ${of}</small>` : ""}</span>
    </div>`;
  }).join("");
  return `
  <section class="cv-sec" id="cv-ylist" data-sec="yields" aria-labelledby="cv-h-yields">
    <h3 id="cv-h-yields">${icon("y-production", "⚙️", { size: 15 })}Yields${zh("产出")}</h3>
    <div class="cv-ylist">${rows}</div>
  </section>`;
}

const SHORT_DEF = {
  food: "Cropland inside the city (MODIS)",
  production: "Power-plant capacity (WRI database)",
  gold: "Gross domestic product, current yuan",
  science: "Universities and colleges",
  culture: "5A scenic areas + World Heritage Sites",
};
const shortDef = (y) => SHORT_DEF[y.key] || "";

// --- economy & land ------------------------------------------------------------------------------------------------
function economy(m) {
  const c = m.city, n = m.nation.nation;
  const perCap = c.gdp_per_capita ?? (c.gdp != null && c.population ? c.gdp / c.population : null);
  const ratio = perCap != null && n.gdp_per_capita ? perCap / n.gdp_per_capita : null;
  const nDensity = n.population && n.area_km2 ? n.population / n.area_km2 : null;
  const land = landMix(m);
  return `
  <section class="cv-sec" id="cv-economy" data-sec="economy" aria-labelledby="cv-h-economy">
    <h3 id="cv-h-economy">${icon("y-gold", "💰", { size: 15 })}Economy &amp; land${zh("经济与土地")}</h3>
    <p class="cv-lead">${ratio != null ? `Output per person is <b>${ratio >= 1 ? `${ratio.toFixed(1)}×` : `${pct(ratio, 0)} of`}</b> the national average (${money(n.gdp_per_capita)}).` : ""}</p>
    <div class="cv-stats">
      <div class="cv-stat"><span>GDP per person${zh("人均GDP")}</span><b>${money(perCap)}</b></div>
      <div class="cv-stat"><span>Area on the map${zh("面积")}</span><b>${c.area_km2 != null ? `${int(c.area_km2)} km²` : "–"}</b></div>
      <div class="cv-stat"><span>People per km²${zh("人口密度")}</span><b>${c.density != null ? int(c.density) : "–"}</b>${nDensity ? `<small>China ${int(nDensity)}</small>` : ""}</div>
      <div class="cv-stat"><span>Farmland${zh("耕地")}</span><b>${c.cropland_km2 != null ? `${compact(c.cropland_km2)} km²` : "–"}</b>${
        c.cropland_km2 != null && c.area_km2 ? `<small>${pct(c.cropland_km2 / c.area_km2, 0)} of the land</small>` : ""}</div>
    </div>
    ${land}
    <p class="cv-note">GDP and population are ${esc(c.gdp_year || "")} statistics; population = GDP ÷ GDP per person. Land use is
      from MODIS satellite land cover over the city's hexes.</p>
  </section>`;
}

function landMix(m) {
  const w = m.landW;
  if (!w?.pct || !m.footprint.length) return "";
  const keys = { built: ["developed"], farm: ["crop"], forest: ["forest"], open: ["grass", "shrub", "wetland", "barren"] };
  const tot = {};
  let all = 0;
  for (const cell of m.footprint) {
    for (const [g, ks] of Object.entries(keys)) {
      const v = ks.reduce((a, k) => a + (w.pct[k]?.[cell] || 0), 0);
      tot[g] = (tot[g] || 0) + v;
      all += v;
    }
  }
  if (!all) return "";
  const label = { built: ["Built-up", "建成区", "#8a8378"], farm: ["Farmland", "耕地", "#c2b84e"], forest: ["Forest", "森林", "#43703f"], open: ["Grass, scrub & bare land", "草地与荒地", "#a9b35a"] };
  return `<div class="cv-landbar" aria-label="Land use">${Object.entries(tot).filter(([, v]) => v > 0).map(([g, v]) =>
    `<i style="flex:${v};background:${label[g][2]}" title="${esc(label[g][0])} ${pct(v / all, 0)}"></i>`).join("")}</div>
    <div class="cv-landkey">${Object.entries(tot).filter(([, v]) => v / all >= 0.01).map(([g, v]) =>
      `<span><i style="background:${label[g][2]}"></i>${esc(label[g][0])}${zh(label[g][1])} ${pct(v / all, 0)}</span>`).join("")}</div>`;
}

// --- places --------------------------------------------------------------------------------------------------------
function places(m) {
  const c = m.city;
  const wh = (c.heritage || []).map((x) => `<li>${esc(x)}</li>`).join("");
  const a5 = (c.scenic_5a || []).map((x) => `<li>${esc(x)}</li>`).join("");
  const u = c.universities;
  return `
  <section class="cv-sec" id="cv-places" data-sec="places" aria-labelledby="cv-h-places">
    <h3 id="cv-h-places">${icon("y-culture", "🏛️", { size: 15 })}Places${zh("名胜与高校")}</h3>
    ${wh ? `<h4>World Heritage Sites${zh("世界遗产")}</h4><ul class="name-list">${wh}</ul>` : ""}
    ${a5 ? `<h4>5A scenic areas${zh("国家5A级旅游景区")}</h4><ul class="name-list zh-list" lang="zh-Hans">${a5}</ul>` : ""}
    ${u?.total ? `<h4>Universities &amp; colleges${zh("高等院校")}</h4>
      <p class="cv-lead"><b>${int(u.total)}</b> regular higher-education institutions, ${int(u.bachelor)} of them awarding bachelor's
      degrees (本科) and ${int(u.total - u.bachelor)} vocational colleges (专科).</p>` : ""}
    ${!wh && !a5 && !u?.total ? `<p class="muted cv-note">No World Heritage Site, 5A scenic area or college is recorded in this city.</p>` : ""}
  </section>`;
}

// --- power ---------------------------------------------------------------------------------------------------------
const FUEL_ZH = { Coal: "煤电", Hydro: "水电", Gas: "气电", Nuclear: "核电", Wind: "风电", Solar: "光伏", Oil: "油电", Biomass: "生物质", Waste: "垃圾发电", Storage: "储能", Cogeneration: "热电联产", Other: "其他" };

function powerSec(m) {
  const c = m.city;
  const list = m.sites.map((s, k) => {
    const t = s.type;
    const val = resourceValue(s.item, t, compact);
    return `<button type="button" class="cv-site" data-site="${k}" title="Fly to ${esc(s.item.name)}">
      <span class="cv-med" style="--bg:${esc(t?.color || "#3a4a5e")}">${glyph(t, 16)}</span>
      <span class="cv-site-t"><b>${esc(s.item.name)}</b><small>${esc(t?.name || s.item.type)}${t?.name_zh ? ` · ${esc(t.name_zh)}` : ""}</small></span>
      <span class="cv-site-v">${esc(val)}<i aria-hidden="true">›</i></span>
    </button>`;
  }).join("");
  const fuels = Object.entries(c.power_mw || {}).filter(([, v]) => v > 0);
  const max = fuels.length ? fuels[0][1] : 1;
  const mix = fuels.map(([f, v]) => `<div class="cv-fuel"><span>${esc(f)}${zh(FUEL_ZH[f])}</span><em>${power(v)}</em>${bar(v / max, "#c9a45c")}</div>`).join("");
  return `
  <section class="cv-sec" id="cv-power" data-sec="power" aria-labelledby="cv-h-power">
    <h3 id="cv-h-power">${icon("resources", "⚡", { size: 15 })}Power${zh("电力")}</h3>
    ${m.sites.length ? `<p class="cv-lead">${m.sites.length} mapped site${m.sites.length === 1 ? "" : "s"}. Click one to fly there.</p><div class="cv-sites">${list}</div>` : ""}
    ${mix ? `<h4>All plants in the database, by fuel${zh("按燃料")}</h4><div class="cv-fuels">${mix}</div>`
      : `<p class="muted cv-note">No power plants recorded in the database for this city.</p>`}
    <p class="cv-note">WRI Global Power Plant Database (to 2021): newer wind and solar farms are often missing.</p>
  </section>`;
}

// --- compare -------------------------------------------------------------------------------------------------------
const COMPARE = [
  ["Population", (c) => c.population, (v) => popShort(v)],
  ["GDP / person", (c) => c.gdp_per_capita ?? (c.gdp != null && c.population ? c.gdp / c.population : null), money],
  ["Colleges", (c) => c.yields?.science, (v) => int(v)],
  ["Culture", (c) => c.yields?.culture, (v) => int(v)],
];

export function compareTable(m) {
  const rows = [m.city, ...m.peers];
  const max = COMPARE.map(([, f]) => Math.max(...rows.map((c) => Math.abs(f(c) ?? 0))) || 1);
  return `<div class="cv-cmp" role="table" aria-label="${esc(m.city.name)} and its peers">
    <div class="cv-cmp-r cv-cmp-h" role="row"><span role="columnheader">City</span>${COMPARE.map(([l]) => `<span role="columnheader">${esc(l)}</span>`).join("")}</div>
    ${rows.map((c, k) => `<div class="cv-cmp-r${k === 0 ? " me" : ""}" role="row">
      <span role="cell">${k === 0 ? `<b class="cv-cmp-n">${esc(c.name)}</b>` : `<button type="button" class="cv-cmp-n" data-peer="${esc(c.id)}" title="Open ${esc(c.full || c.name)} in the City View">${esc(c.name)}</button>`}<small>${esc(shortZh(c.name_zh))}</small></span>
      ${COMPARE.map(([, f, fmt], j) => {
        const v = f(c);
        const col = k === 0 ? "#ecd08e" : "#8fa6bd";
        return `<span role="cell"><em>${v == null ? "–" : esc(fmt(v))}</em>${bar(v == null ? 0 : Math.abs(v) / max[j], col)}</span>`;
      }).join("")}
    </div>`).join("")}
  </div>`;
}

function compare(m) {
  return `
  <section class="cv-sec" id="cv-compare" data-sec="compare" aria-labelledby="cv-h-compare">
    <h3 id="cv-h-compare">${icon("layers", "⚖️", { size: 15 })}Compare${zh("同等规模城市")}</h3>
    <p class="cv-lead">The ${m.peers.length} cities closest in population. Click one to open it.</p>
    <div data-compare>${compareTable(m)}</div>
  </section>`;
}

function footer(m) {
  return `<div class="cv-foot">Sources: statistical bureaus' GDP (via Wikipedia), MODIS land cover, WRI power plants, the Ministry
    of Education's college list, the 5A list and UNESCO. Ranks are among all ${m.cityList.length} cities on the map.
    <a href="#" data-pedia>Almanac ›</a></div>`;
}

/**
 * Scrolls the dock to a section (its tab id, e.g. "places").
 */
export function goToSection(el, id) {
  const sec = el?.querySelector(`[data-sec="${id}"]`);
  if (!sec) return false;
  const nav = el.querySelector(".cv-tabs");
  el.scrollTop = Math.max(0, sec.offsetTop - (nav?.offsetHeight || 0) - 4);
  el.onscroll?.();
  return true;
}

/**
 * Fill the dock. handlers: {onClose, onState(idx), onPeer(id), onSite(site), onSiteHover(site|null), onPedia}
 */
export function render(el, m, h) {
  el.classList.add("cv-dock");
  el.style.setProperty("--sc", css(m.stateRGB));
  el.innerHTML = header(m) + yields(m) + economy(m) + places(m) + powerSec(m) + compare(m) + footer(m);
  el.scrollTop = 0;

  el.querySelector("[data-close]").onclick = () => h.onClose();
  el.querySelectorAll("[data-state]").forEach((b) => (b.onclick = () => h.onState(+b.dataset.state)));
  el.querySelector("[data-pedia]").onclick = (e) => { e.preventDefault(); h.onPedia(); };

  el.querySelectorAll("[data-site]").forEach((b) => {
    const s = m.sites[+b.dataset.site];
    b.onclick = () => h.onSite(s);
    b.onmouseenter = b.onfocus = () => h.onSiteHover(s);
    b.onmouseleave = b.onblur = () => h.onSiteHover(null);
  });

  el.querySelector("[data-compare]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-peer]");
    if (b) h.onPeer(b.dataset.peer);
  });

  const nav = el.querySelector(".cv-tabs");
  const tabs = [...el.querySelectorAll("[data-tab]")];
  const secs = tabs.map((t) => el.querySelector(`[data-sec="${t.dataset.tab}"]`));
  tabs.forEach((t, k) => (t.onclick = () => {
    const top = secs[k].offsetTop - nav.offsetHeight - 4;
    el.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }));
  const spy = () => {
    const y = el.scrollTop + nav.offsetHeight + 24;
    let k = 0;
    secs.forEach((s, j) => { if (s.offsetTop <= y) k = j; });
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 4) k = secs.length - 1;
    tabs.forEach((t, j) => t.classList.toggle("on", j === k));
  };
  el.onscroll = spy;
  spy();
}

export { LAND };
