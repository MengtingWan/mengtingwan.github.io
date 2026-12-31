import { css } from "../color.js";
import { esc, shortZh } from "../format.js";
import { isCapital } from "../world.js";
import { yieldGrid, economy, places, powerList, popLine, showPanel, hidePanel } from "./infoPanel.js";

/**
 * The quick city panel (a prefecture-level city, municipality or SAR).
 * ctx: {w, nation, cities, onClose, onPedia, onState(stateIndex)}
 */
export function openCityPanel(city, ctx) {
  const { w, nation } = ctx;
  const n = nation.nation;
  const owner = city.cell != null ? w.raw.owner[city.cell] : -1;
  const col = css(w.stateColor[owner] || [190, 190, 190]);
  const count = ctx.cities?.length || 0;

  const states = (city.states || [])
    .map((abbr) => ({ abbr, i: w.raw.states.findIndex((s) => s.abbr === abbr) }))
    .map(({ abbr, i }) => {
      const s = w.raw.states[i];
      const label = s ? `${esc(s.name)} <span class="zh" lang="zh-Hans">${esc(shortZh(s.name_zh))}</span>` : esc(abbr);
      return i >= 0 && ctx.onState
        ? `<button class="chip" data-state="${i}" title="Open ${esc(s.name)}">${label}</button>`
        : `<span class="chip">${label}</span>`;
    })
    .join("");
  const badges = [
    isCapital(city) ? `<span class="chip cap" title="National capital">★ Capital · 首都</span>` : "",
    city.province_capital ? `<span class="chip" title="Seat of the provincial government">☆ Provincial capital · 省会</span>` : "",
  ].join("");

  showPanel({
    kind: "city",
    kindLabel: `${esc(city.kind || "City")}${city.kind_zh ? ` · ${esc(city.kind_zh)}` : ""}`,
    stripe: col,
    title: city.name,
    titleHtml: `${isCapital(city) ? `<span class="cap" title="National capital">★</span> ` : ""}${esc(city.name)} <span class="zh" lang="zh-Hans">${esc(city.name_zh || "")}</span>`,
    sub: `${esc(city.full || "")}<div class="chips">${states}${badges}</div>`,
    headExtra: popLine(city),
    sections: [
      { title: `Yields <span class="zh" lang="zh-Hans">产出</span>`, html: `<div class="yield-grid">${yieldGrid(nation, city.yields, city.ranks, count, "cities")}</div>` },
      { title: `Economy &amp; land <span class="zh" lang="zh-Hans">经济与土地</span>`, html: economy(city, n) },
      { title: `Places <span class="zh" lang="zh-Hans">名胜与高校</span>`, html: places(city) },
      { title: `Power plants <span class="zh" lang="zh-Hans">电厂装机</span>`, html: powerList(city) },
    ],
    foot: `GDP and population: ${esc(city.gdp_year || "")} statistics (population = GDP ÷ GDP per person). Ranks are among ${count} cities.`,
    onClose: ctx.onClose,
    onPedia: ctx.onPedia,
    wire(panel) {
      panel.querySelectorAll("[data-state]").forEach((b) => (b.onclick = () => ctx.onState(+b.dataset.state)));
    },
  });
}

export const closeCityPanel = hidePanel;
