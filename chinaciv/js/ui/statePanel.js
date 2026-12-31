import { css } from "../color.js";
import { esc, popShort, shortZh } from "../format.js";
import { isCapital } from "../world.js";
import { yieldGrid, economy, people, popLine, growthSpan, showPanel } from "./infoPanel.js";

const KIND_ZH = { province: "省", "autonomous region": "自治区", municipality: "直辖市", "special administrative region": "特别行政区", "separately governed": "分治地区" };
const cap = (s) => (s ? s[0].toUpperCase() + s.slice(1) : "");

/**
 * Opens the panel for province `idx` (index into world.json states / states.json).
 * ctx: {w, nation, states (states.json or null), cities, onClose, onPedia, onCity(city)}
 */
export function openStatePanel(idx, ctx) {
  const { w, nation } = ctx;
  const n = nation.nation;
  const geo = w.raw.states[idx] || {};
  let st = ctx.states?.[idx];
  if (st && geo.fips && st.fips && st.fips !== geo.fips) st = ctx.states.find((s) => s.fips === geo.fips);
  st = st || { ...geo };
  const name = st.name || geo.name || "Region";
  const abbr = st.abbr || geo.abbr || "";
  const count = ctx.states?.length || w.raw.states.length;
  const kind = st.kind || geo.kind || "province";

  const cities = (ctx.cities || []).filter((c) => (c.states || []).includes(abbr)).slice(0, 8);
  const cityRows = cities.length
    ? `<div class="city-list">${cities
        .map((c) => `<button class="city-row" data-city="${esc(c.id)}" title="${esc(c.full || c.name)}">
            <span class="cr-name">${isCapital(c) ? "★ " : c.province_capital ? "☆ " : ""}${esc(c.name)} <span class="zh" lang="zh-Hans">${esc(shortZh(c.name_zh))}</span></span>
            <span class="cr-pop">${c.population ? popShort(c.population) : ""}</span><span class="cr-go" aria-hidden="true">›</span></button>`)
        .join("")}</div>`
    : `<p class="muted">No cities with statistics in this data build.</p>`;

  const hasEcon = st.population != null || st.gdp != null;
  showPanel({
    kind: "state",
    kindLabel: `${esc(cap(kind))} · ${esc(KIND_ZH[kind] || "地区")}`,
    stripe: css(w.stateColor[idx] || [190, 190, 190]),
    title: name,
    titleHtml: `${esc(name)} <span class="zh" lang="zh-Hans">${esc(st.name_zh || geo.name_zh || "")}</span>`,
    sub: `${esc(abbr)}${st.abbr_zh ? ` · ${esc(st.abbr_zh)}` : ""}${st.cities ? ` · ${st.cities} cities` : ""}`,
    headExtra: hasEcon ? popLine(st, growthSpan(st, n)) : "",
    sections: [
      st.yields && hasEcon && { title: `Yields · rank among regions <span class="zh" lang="zh-Hans">产出</span>`, html: `<div class="yield-grid">${yieldGrid(nation, st.yields, st.ranks, count, "regions on the map")}</div>` },
      hasEcon && { title: `Economy <span class="zh" lang="zh-Hans">经济</span>`, html: economy(st, n) },
      st.over65 != null && { title: `People · 2020 census <span class="zh" lang="zh-Hans">人口普查</span>`, html: people(st, n) },
      { title: `Biggest cities <span class="zh" lang="zh-Hans">主要城市</span>`, html: cityRows },
      st.note && { title: "About", html: `<p class="muted">${esc(st.note)}</p>${st.note_zh ? `<p class="muted zh-block" lang="zh-Hans">${esc(st.note_zh)}</p>` : ""}` },
    ],
    foot: hasEcon
      ? `GDP ${esc(st.gdp_year || "")} (${kind === "special administrative region" ? "local statistics converted to yuan" : "NBS"}); population from the ${st.population_year === 2020 ? "2020 census" : "GDP tables"}. Ranks are among the ${count} regions on the map.`
      : "",
    onClose: ctx.onClose,
    onPedia: ctx.onPedia,
    wire(panel) {
      panel.querySelectorAll("[data-city]").forEach((b) => {
        b.onclick = () => {
          const c = ctx.cities.find((x) => x.id === b.dataset.city);
          if (c) ctx.onCity(c);
        };
      });
    },
  });
}
