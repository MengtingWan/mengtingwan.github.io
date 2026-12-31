// The Almanac: what every number means and exactly where it comes from.
import { resolveTables } from "../terrain.js";
import { esc } from "../format.js";
import { parseHex, luminance } from "../color.js";
import { icon, glyph } from "./icon.js";

const COVER_ICON = { forest_deciduous: "l-forest", forest_evergreen: "l-forest", forest_mixed: "l-forest", cropland: "l-farmland", pasture: "l-farmland", urban: "l-developed" };
// Glyph colour that reads on a resource medallion (dark on light faces such as nuclear yellow or silver).
const inkOn = (hex) => {
  try { return /^#[0-9a-f]{6}$/i.test(hex || "") && luminance(parseHex(hex)) > 0.4 ? "#1c1710" : "#f8f0d8"; } catch { return "#f8f0d8"; }
};
const CATEGORY = { energy: "Energy", mineral: "Minerals", agri: "Agriculture" };

export function initPedia(data) {
  const modal = document.getElementById("pedia");
  const card = modal.querySelector(".modal-card");
  const nav = document.getElementById("pedia-nav");
  const body = document.getElementById("pedia-body");
  const srcName = (id) => data.sources?.find((s) => s.id === id)?.title || id || "";
  let restoreFocus = null;

  const h2 = (ic, fb, text) => `<h2>${icon(ic, fb, { size: 24 })}<span>${esc(text)}</span></h2>`;
  const zhp = (t) => `<p class="zh-block" lang="zh-Hans">${esc(t)}</p>`;
  const zhs = (t) => (t ? ` <span class="zh" lang="zh-Hans">${esc(t)}</span>` : "");

  const pages = {
    "About this map": () => `
      ${h2("pedia", "📖", "About this map")}
      <p>This is the real China, drawn like a strategy game. Nothing is invented: every tile, city and number comes
      from public data, listed under <i>Sources</i>.</p>
      ${zhp("这是用真实数据绘制的策略游戏风格中国地图。没有虚构的内容：每一个地块、城市和数字都来自公开数据，来源列在“Sources”页。")}
      <h4>How it's built</h4>
      <p>China is projected (Albers equal-area, standard parallels 25°N and 47°N) and cut into
      ${data.world.grid.cols}×${data.world.grid.rows} hexes, each ${data.world.grid.radius * 2} km corner to corner. Each hex
      belongs to the province and prefecture under most of its area. Terrain comes from elevation samples and satellite
      land cover inside each hex.</p>
      <p><b>Cities</b> are China's prefecture-level divisions (prefecture-level cities, autonomous prefectures, leagues and
      prefectures), plus the four municipalities, Hong Kong and Macao. Like a metro area, each covers its urban core and
      the counties around it, which is how China's statistics count them. The banner stands at the seat of government.</p>
      ${zhp("城市指地级行政区（地级市、自治州、盟、地区），以及四个直辖市和香港、澳门。与都市区类似，每个城市包括市区及所辖县，这也是统计数据的口径。城市旗标位于政府驻地。")}
      <h4>Borders and scope</h4>
      <p class="muted">Outlines follow the standard map of China as published by Alibaba Cloud DataV. Where a border is
      disputed, the map does not redraw it but marks the area with grey hatching (switch: Map › Disputed areas); hover one
      to see who administers it and who claims it. These are Aksai Chin and the Shaksgam Valley (administered by China,
      claimed by India), Arunachal Pradesh / South Tibet and several small Himalayan valleys (administered by India,
      claimed by China), and areas along the Bhutan border including Doklam. The Diaoyu / Senkaku Islands, the Paracel
      and Spratly Islands and other South China Sea features are disputed too, but are far smaller than a hex and are not
      drawn. Taiwan has been governed separately since 1949 and its status is disputed; it is shown by name, without
      statistics. National totals are mainland China, as the National Bureau of Statistics publishes them; Hong Kong and
      Macao use their own statistics (converted to yuan).</p>
      ${zhp("边界依据阿里云DataV发布的标准中国地图。有争议的地区不改画边界，而以灰色斜线标出（开关：地图 › 争议地区），悬停可查看实际管辖方与主张方。钓鱼岛、西沙、南沙等岛屿远小于一个六边形格，未绘出。台湾自1949年起分治，地位存在争议，地图仅标名称，不显示统计。")}
      <h4>Controls</h4>
      <p>Drag or arrow keys / WASD to pan · scroll, +/– or double-click to zoom · click a city or a province to open it ·
      / or ⌘K to search (English or 中文) · L to cycle lenses · R to show or hide resources · ? for all shortcuts · Esc to close.</p>
      <p>The address bar always holds a link to what you're looking at (lens, selection and view); use <i>Share</i> to copy it
      or to download a picture.</p>`,
    Yields: () => `
      ${h2("y-production", "⚙️", "Yields")}
      <p>Civilization's yields mapped onto real measures. China publishes no open city table of jobs by industry, so each
      yield is a different real measure: what the land feeds, what powers industry, the economy, places of learning and
      places of culture. <b>Gold is GDP</b>.</p>
      ${zhp("将《文明》系列的产出对应到真实数据：耕地、电力、GDP、高校与名胜。")}
      <table>${data.nation.yields.map((y) => `<tr><td class="ic" style="color:${esc(y.color)}">${glyph(y, 26)}</td><td><b style="color:${esc(y.color)}">${esc(y.label)}${y.key === "gold" ? " (GDP)" : ""}</b>${zhs(y.label_zh)}<br>${esc(y.description)}${y.description_zh ? `<span class="zh-block" lang="zh-Hans">${esc(y.description_zh)}</span>` : ""}</td></tr>`).join("")}</table>
      <h4>Population</h4>
      <p>A city's population is its GDP ÷ its GDP per person, both from the same year, so the two always match. Province
      populations come from the 2020 census.</p>`,
    Provinces: () => `
      ${h2("terrain", "🗺️", "Provinces")}
      <p>Click any land hex without a city to open its province, autonomous region, municipality or special administrative
      region. A province's GDP is the official provincial figure (${esc(data.nation.gdp_vintage || "")}), not the sum of its
      cities; its other yields add up its cities. Population, age and education come from the 2020 census, and growth
      compares it with the 2010 census.</p>
      ${zhp("点击没有城市的陆地格可打开所在省级行政区。省级GDP为官方数据；其余产出为所辖城市之和。人口、年龄与教育数据来自2020年第七次全国人口普查。")}
      <p><b>Ranks</b> ("#3 of 34") compare the 34 regions on the map; 1 is the largest. Taiwan has no figures in
      these sources, so it is not ranked.</p>
      ${data.states ? "" : `<p class="muted">This data build has no states.json, so province panels show names and cities only.</p>`}`,
    Terrain: () => {
      const t = data.w?.tables || resolveTables(data.world.tables);
      const hasCover = Array.isArray(data.world.cover);
      const row = (x) => `<tr><td class="nm">${x.color ? `<span class="swatch" style="background:${esc(x.color)}"></span>` : ""}${
        COVER_ICON[x.key] ? icon(COVER_ICON[x.key], "", { size: 15 }) + " " : ""}<b>${esc(x.name)}</b></td><td>${esc(x.rule || "")}</td></tr>`;
      return `
      ${h2("terrain", "🗺️", "Terrain")}
      <p>Each hex averages the ETOPO1 elevation samples inside it. Relief comes from the mean elevation and roughness
      (standard deviation) of those samples, tuned so the Tibetan Plateau reads as high rolling land with alpine ranges
      rather than solid peaks; shading comes from elevation differences with neighbouring hexes, lit from the north-west.
      Land cover is from the MODIS satellites (IGBP classes).</p>
      <h4>${icon("l-forest", "🌲", { size: 16 })} Land cover</h4>
      ${hasCover
        ? `<p>The base colour of each hex is its dominant land-cover group: the largest group among the land samples inside it.
           Small symbols show the mix: trees scale with the forest share, and fields, reeds, shrubs and grass tufts mark farmland,
           wetland, scrub and grassland.</p>
           <table>${t.cover.filter((x) => x.id > 0).map(row).join("")}</table>`
        : `<p class="muted">This data build has no land-cover layer yet; land is coloured by elevation.</p>`}
      <h4>Relief</h4>
      <table>${t.relief.map(row).join("")}</table>
      <h4>${icon("r-hydro", "💧", { size: 16 })} Water</h4>
      <table>${t.water.filter((x) => x.id > 0).map(row).join("")}</table>
      <h4>Beyond the borders</h4>
      <p class="muted">Neighbouring countries are drawn under a light fog: they are shown for context and not mapped in
      detail.</p>`;
    },
    Lenses: () => `
      ${h2("layers", "▤", "Lenses")}
      <p>Lenses recolour the map by one measure. Each lens says where its values come from: measured on the hex itself
      (population, elevation, land cover, earthquakes), the city that holds most of the hex (GDP per person, colleges), or
      the province (census figures, the same across the whole province).</p>
      ${zhp("视图（Lens）按某一指标为地图着色。数值来源分三层：六边形格本身、所属城市，或所属省份。")}
      <p>The legend shows how many hexes fall at each value. Hover or drag on it to show only that range on the map.</p>
      ${(data.lenses.groups || [{ id: null, name: "" }]).map((g) => {
        const ls = data.lenses.lenses.filter((l) => !g.id || l.group === g.id);
        if (!ls.length) return "";
        return `${g.name ? `<h3 class="grp">${icon(`g-${g.id}`, "", { size: 16 })} ${esc(g.name)}${zhs(g.name_zh)}</h3>` : ""}${ls.map((l) => `
          <div class="lens-entry"><div class="le-ic">${glyph(l, 26)}</div><div>
          <h4>${esc(l.name)}${zhs(l.name_zh)}</h4><p>${esc(l.description)}${l.description_zh ? `<span class="zh-block" lang="zh-Hans">${esc(l.description_zh)}</span>` : ""}
          <i class="le-ramp" style="background:linear-gradient(90deg, ${(l.ramp || []).map(esc).join(",")})"></i>
          <span class="muted">Scale: ${esc(l.scale)}, ${l.domain[0].toLocaleString()}–${l.domain[1].toLocaleString()} ${esc(l.unit)}${
            l.higher_is === "good" ? " · higher is better" : l.higher_is === "bad" ? " · higher is worse" : ""}${l.source ? " · " + esc(srcName(l.source)) : ""}</span></p></div></div>`).join("")}`;
      }).join("")}`,
    Resources: () => {
      const r = data.resources;
      if (!r?.types?.length) return `${h2("resources", "⛏️", "Resources")}<p class="muted">This data build has no resources layer.</p>`;
      const count = new Map();
      for (const it of r.items || []) count.set(it.type, (count.get(it.type) || 0) + 1);
      const cats = [...new Set(r.types.map((t) => t.category || "other"))];
      return `
      ${h2("resources", "⛏️", "Resources")}
      <p>Resources mark China's biggest power plants on the tiles where they are, from WRI's Global Power Plant Database.
      Only meaningful sites are shown: each type's threshold is in its description. The database stops in 2021, so newer
      wind and solar farms are missing. When zoomed out, a hex shows its
      highest-ranked resource; zoom in to see more. Press <b>R</b> to show or hide them.</p>
      ${cats.map((c) => `<h4>${esc(CATEGORY[c] || c)}</h4><table class="res-table">
        <tr><th></th><th>Type</th><th>What counts</th><th>Sites</th></tr>
        ${r.types.filter((t) => (t.category || "other") === c).map((t) => `<tr>
          <td class="ic"><span class="res-ic" style="background:${esc(t.color || "#24384f")};color:${inkOn(t.color)}">${glyph(t, 20)}</span></td>
          <td class="nm"><b>${esc(t.name)}</b>${zhs(t.name_zh)}${t.unit ? `<br><span class="muted">value in ${esc(t.unit)}</span>` : ""}</td>
          <td>${esc(t.description || "")}${t.description_zh ? `<span class="zh-block" lang="zh-Hans">${esc(t.description_zh)}</span>` : ""}<span class="muted">Source: ${esc(srcName(t.source))}</span></td>
          <td class="num">${count.get(t.id) || 0}</td></tr>`).join("")}</table>`).join("")}`;
    },
    Sources: () => `
      ${h2("pedia", "📖", "Sources")}
      ${data.sources.map((s) => `
        <h4>${esc(s.title)}</h4>
        <p>${esc(s.description)}<br>
        <span class="muted">${esc(s.publisher)} · ${esc(s.license)}${s.vintage ? " · " + esc(s.vintage) : ""} ·
        <a href="${esc(s.homepage)}" target="_blank" rel="noopener">homepage</a></span></p>
        <table>${(s.files || []).map((f) => `<tr><td><code>${esc(f.url)}</code></td><td class="muted" style="white-space:nowrap">${esc((f.retrieved || "").slice(0, 10))}<br>${((f.bytes || 0) / 1e6).toFixed(1)} MB</td></tr>`).join("")}</table>`).join("")}`,
  };

  const show = (name) => {
    if (!pages[name]) name = "About this map";
    body.innerHTML = pages[name]();
    body.scrollTop = 0;
    nav.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.page === name;
      b.classList.toggle("active", on);
      b.setAttribute("aria-current", on ? "page" : "false");
    });
  };
  nav.innerHTML = `<div class="hd">Almanac</div>` + Object.keys(pages).map((p) => `<button data-page="${esc(p)}">${esc(p)}</button>`).join("");
  nav.onclick = (e) => {
    const b = e.target.closest("button[data-page]");
    if (b) show(b.dataset.page);
  };
  const close = () => {
    if (modal.hidden) return;
    modal.hidden = true;
    if (restoreFocus && document.contains(restoreFocus)) restoreFocus.focus();
    restoreFocus = null;
  };
  modal.onclick = (e) => {
    if (e.target === modal || e.target.closest("[data-close]")) close();
  };
  // Keep Tab inside the dialog.
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    const f = [...card.querySelectorAll("button, a[href], [tabindex]:not([tabindex='-1'])")].filter((x) => x.offsetParent);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  return {
    open(page = "About this map") {
      if (modal.hidden) restoreFocus = document.activeElement;
      show(page);
      modal.hidden = false;
      (nav.querySelector("button.active") || card.querySelector("[data-close]"))?.focus();
    },
    close,
    get isOpen() {
      return !modal.hidden;
    },
  };
}
