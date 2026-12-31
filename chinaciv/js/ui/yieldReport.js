// Top-bar reports: click a national stat (population or a yield) for a Civ-style dropdown with its definition,
// what makes it up, and province / city leaderboards.
//
// The first half is pure data (statDefs, buildReport): plain objects from nation.json, states.json, cities.json and
// lenses.json, no DOM, so it is easy to check from the console (`window.__app.reports`). The second half renders.
import { compact, esc, int, money, pct, power, shortZh } from "../format.js";
import { icon, glyph } from "./icon.js";

export const CITY_MIN = 1000000; // cities in per-person rankings
const TOP = 8;
// A related map lens for some reports (shown only when lenses.json has it). These are related measures, not the
// report's own total, and the button says so.
const LENS_FOR = { population: "density", gold: "gdp_per_capita", food: "cropland", science: "colleges", production: null };

const fin = Number.isFinite;
const ratio = (a, b) => (fin(a) && fin(b) && b > 0 ? a / b : null);
export const signedPct = (g, d = 1) => (fin(g) ? `${g >= 0 ? "+" : "−"}${Math.abs(g * 100).toFixed(d)}%` : "–");

// Counts to three significant figures (leaderboards: 1.12M vs 1.11M rather than 1.1M twice).
export function count3(n) {
  if (!fin(n)) return "–";
  const a = Math.abs(n);
  const sig = (d, unit) => (n / d).toFixed(a / d >= 100 ? 0 : a / d >= 10 ? 1 : 2) + unit;
  if (a >= 1e12) return sig(1e12, "T");
  if (a >= 1e9) return sig(1e9, "B");
  if (a >= 1e6) return sig(1e6, "M");
  if (a >= 1e4) return sig(1e3, "K");
  return int(n);
}

export const gw = power;

// Formats a value of a stat by its unit.
export function fmtStat(def, v) {
  if (!fin(v)) return "–";
  if (def.unit === "cny") return money(v);
  if (def.unit === "rate") return pct(v);
  if (def.unit === "mw") return gw(v);
  if (def.unit === "km2") return `${compact(v)} km²`;
  if (def.unit === "count") return int(v);
  return compact(v);
}

// Every top-bar stat in display order: population, then the yields from nation.json.
export function statDefs(nation) {
  const n = nation?.nation || {};
  const yields = (nation?.yields || []).map((y) => ({
    key: y.key, label: y.label, label_zh: y.label_zh,
    name: y.key === "gold" ? `${y.label} (GDP)` : y.label,
    color: y.color, yield: y, unit: y.unit,
    description: y.description || "", description_zh: y.description_zh || "",
    source: y.source || (y.key === "gold" ? nation.gdp_vintage || nation.vintage || "" : nation.vintage || ""),
    value: y.key === "gold" ? n.gdp ?? n.yields?.gold ?? null : n.yields?.[y.key] ?? null,
  }));
  return [
    {
      key: "population", label: "Population", label_zh: "人口", name: "Population", color: "#e8dcc0", iconId: "pop", emoji: "👥",
      unit: "people", description: "Residents of mainland China in the 2020 census.",
      description_zh: "2020年第七次全国人口普查中国大陆常住人口。", source: "7th national census (2020)", value: n.population ?? null,
    },
    ...yields,
  ];
}

// Areas the leaderboards rank: provinces (index into states.json = world.json states) and cities.
function areas(states, cities) {
  const st = (Array.isArray(states) ? states : [])
    .map((o, i) => (o ? { kind: "state", ref: i, name: o.name || o.abbr || "?", sub: shortZh(o.name_zh), o } : null))
    .filter(Boolean);
  const metros = (Array.isArray(cities) ? cities : [])
    .map((c) => ({ kind: "city", ref: c.id, name: c.name, sub: [shortZh(c.name_zh), (c.states || []).join("")].filter(Boolean).join(" · "), o: c }));
  return { st, metros };
}

// Top TOP rows by valueOf(o); null values are skipped. opts: {asc, min (population), fmt, exact, subOf}
function rank(list, valueOf, { asc = false, min = 0, fmt = count3, exact = int, subOf = null } = {}) {
  return list
    .filter((r) => !min || (r.o.population ?? 0) >= min)
    .map((r) => ({ r, v: valueOf(r.o) }))
    .filter((x) => fin(x.v))
    .sort((a, b) => (asc ? a.v - b.v : b.v - a.v))
    .slice(0, TOP)
    .map(({ r, v }, i) => ({ rank: i + 1, kind: r.kind, ref: r.ref, name: r.name, sub: subOf ? subOf(r.o) : r.sub, value: v, text: fmt(v), exact: exact ? exact(v) : "" }));
}

/**
 * The report for one stat, as plain data:
 * {key, def, total, totalText, context: [str], definition, definition_zh, source,
 *  breakdown: {title, note, groups: [{title, rows: [{label, value, text, sub, tone, strong, emoji}]}]} | null,
 *  boards: {note, modes: [{id, label, hint, states: [row], metros: [row]}]}, lens: {id, name} | null}
 */
export function buildReport(key, { nation, states, cities, lenses } = {}) {
  const def = statDefs(nation).find((d) => d.key === key);
  if (!def) return null;
  const n = nation.nation || {};
  const { st, metros } = areas(states, cities);
  const fmt = (v) => fmtStat(def, v);
  const rep = {
    key, def, total: def.value, totalText: fmt(def.value), context: [], definition: def.description,
    definition_zh: def.description_zh, source: def.source,
    breakdown: null, boards: { note: "", statesNote: "", modes: [] }, lens: null,
  };
  const lensId = LENS_FOR[key];
  const lens = lensId && Array.isArray(lenses) ? lenses.find((l) => l.id === lensId) : null;
  if (lens) rep.lens = { id: lens.id, name: lens.name || lens.id, unit: lens.unit || "", vintage: "" };
  if (key !== "population" && key !== "gold") {
    rep.boards.statesNote = "Hong Kong and Macao are included; Taiwan has no figures in these sources.";
  }

  if (key === "population") reportPopulation(rep, n, st, metros);
  else if (key === "gold") reportGold(rep, n, st, metros);
  else reportYield(rep, def, n, st, metros, cities || []);
  return rep;
}

function reportPopulation(rep, n, st, metros) {
  const yrs = Array.isArray(n.growth_years) && n.growth_years.length === 2 ? n.growth_years : null;
  if (fin(n.growth) && yrs) rep.context.push(`${signedPct(n.growth)} since the ${yrs[0]} census`);
  if (fin(n.over65)) rep.context.push(`${pct(n.over65)} aged 65 or older`);
  if (fin(n.university)) rep.context.push(`${pct(n.university)} with a university education`);
  const g = (o) => o.growth;
  const sorted = st.map((r) => ({ r, v: g(r.o) })).filter((x) => fin(x.v)).sort((a, b) => b.v - a.v);
  if (sorted.length >= 6) {
    const row = (x) => ({ label: x.r.name, sub: x.r.sub, value: x.v, text: signedPct(x.v), tone: x.v >= 0 ? "good" : "bad" });
    rep.breakdown = {
      title: "Population change 2010–2020, by province",
      groups: [{ title: "Fastest growing", rows: sorted.slice(0, 3).map(row) },
               { title: sorted.at(-1).v < 0 ? "Shrinking" : "Slowest growing", rows: sorted.slice(-3).reverse().map(row) }],
    };
  }
  rep.boards.modes = [
    { id: "abs", label: "Largest", hint: "Provinces: 2020 census. Cities: GDP ÷ GDP per person, same year as their GDP.",
      states: rank(st, (o) => o.population), metros: rank(metros, (o) => o.population) },
    { id: "rel", label: "Densest", hint: "People per km² of the area drawn on the map.",
      states: [], metros: rank(metros, (o) => o.density, { fmt: (v) => `${int(v)}/km²`, exact: (v) => `${int(v)} per km²` }) },
  ];
}

function reportGold(rep, n, st, metros) {
  const gdp = (o) => o.gdp ?? o.yields?.gold ?? null;
  if (fin(n.gdp_per_capita)) rep.context.push(`${money(n.gdp_per_capita)} per person`);
  if (n.gdp_year) rep.context.push(`Year ${n.gdp_year}, current yuan (mainland China)`);
  const perPerson = (o) => o.gdp_per_capita ?? ratio(gdp(o), o.population);
  const yearSub = (o) => [shortZh(o.name_zh), o.gdp_year].filter(Boolean).join(" · ");
  rep.boards.modes = [
    { id: "abs", label: "Largest GDP", hint: "Provinces: 2024. Cities: their latest year in the source table (mostly 2022).",
      states: rank(st, gdp, { fmt: money, exact: (v) => money(v) }), metros: rank(metros, gdp, { fmt: money, exact: (v) => money(v), subOf: yearSub }) },
    { id: "rel", label: "Per person", hint: `Cities of ${compact(CITY_MIN)}+ people.`,
      states: rank(st, perPerson, { fmt: money, exact: (v) => money(v) }), metros: rank(metros, perPerson, { fmt: money, exact: (v) => money(v), min: CITY_MIN }) },
  ];
}

const FUEL = { Coal: "🏭", Hydro: "💧", Gas: "⚡", Nuclear: "☢️", Wind: "🌬️", Solar: "☀️", Oil: "🛢️", Biomass: "🌿", Waste: "♻️", Geothermal: "♨️", Storage: "🔋", Other: "•" };

function reportYield(rep, def, n, st, metros, cities) {
  const key = def.key;
  const y = (o) => o.yields?.[key];
  const perM = ratio(rep.total, n.population);
  if (key === "food") {
    if (fin(n.area_km2) && fin(rep.total)) rep.context.push(`${pct(rep.total / n.area_km2)} of the land`);
    if (perM != null) rep.context.push(`${Math.round(perM * 1e6)} m² of farmland per person`);
  } else if (key === "production") {
    if (perM != null) rep.context.push(`${Math.round(perM * 1e6)} W of mapped capacity per person`);
    const byFuel = {};
    for (const c of cities) for (const [f, v] of Object.entries(c.power_mw || {})) byFuel[f] = (byFuel[f] || 0) + v;
    const rows = Object.entries(byFuel).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1])
      .map(([f, v]) => ({ label: f, emoji: FUEL[f] || "•", value: v, text: gw(v) }));
    if (rows.length) rep.breakdown = { title: "Capacity by fuel (plants inside cities)", note: "Wind and solar are undercounted: the database stops in 2021.", groups: [{ rows }] };
  } else if (key === "science") {
    if (perM != null) rep.context.push(`${(perM * 1e6).toFixed(1)} per million people`);
    const bach = cities.reduce((a, c) => a + (c.universities?.bachelor || 0), 0);
    const all = cities.reduce((a, c) => a + (c.universities?.total || 0), 0);
    if (all) rep.breakdown = { title: "By level", groups: [{ rows: [
      { label: "Universities (bachelor's degrees)", sub: "本科", emoji: "🎓", value: bach, text: int(bach) },
      { label: "Vocational colleges", sub: "专科", emoji: "🏫", value: all - bach, text: int(all - bach) },
    ] }] };
  } else if (key === "culture") {
    const a5 = cities.reduce((a, c) => a + (c.scenic_5a?.length || 0), 0);
    const wh = cities.reduce((a, c) => a + (c.heritage?.length || 0), 0);
    rep.breakdown = { title: "What counts", groups: [{ rows: [
      { label: "5A scenic areas", sub: "5A级景区", emoji: "🏞️", value: a5, text: int(a5) },
      { label: "World Heritage Sites", sub: "世界遗产", emoji: "🏛️", value: wh, text: int(wh) },
    ] }] };
  }
  const f = (v) => fmtStat(def, v);
  const per = key === "food" ? (o) => ratio(y(o), o.area_km2 ?? null) : (o) => ratio(y(o), o.population) * 1e6;
  const perFmt = key === "food" ? (v) => pct(v, 0) : key === "production" ? (v) => `${Math.round(v)} W/person` : (v) => `${v.toFixed(1)} per M`;
  const perExact = key === "production" ? (v) => `${v.toFixed(1)} W per person` : perFmt;
  const perVal = key === "production" ? (o) => ratio(y(o), o.population) * 1e6 : per;
  rep.boards.modes = [
    { id: "abs", label: "Most", states: rank(st, y, { fmt: f, exact: f }), metros: rank(metros, y, { fmt: f, exact: f }) },
    {
      id: "rel", label: key === "food" ? "Share of land" : "Per person",
      hint: key === "food" ? "Farmland ÷ the city's area on the map." : `Per million residents; cities of ${compact(CITY_MIN)}+ people.`,
      states: key === "food" ? [] : rank(st, perVal, { fmt: perFmt, exact: perExact }),
      metros: rank(metros, perVal, { fmt: perFmt, exact: perExact, min: key === "food" ? 0 : CITY_MIN }),
    },
  ];
}

// ---------------------------------------------------------------------------------------------------------------
// DOM

const defIcon = (def, size) => (def.yield ? glyph(def.yield, size) : icon(def.iconId, def.emoji, { size }));
const zhSpan = (s) => (s ? ` <span class="zh" lang="zh-Hans">${esc(s)}</span>` : "");

function barsHtml(bd, expanded) {
  const all = bd.groups.flatMap((g) => g.rows);
  const max = Math.max(0, ...all.map((r) => Math.abs(r.value)));
  let shown = 0;
  const limit = bd.collapseAfter && !expanded ? bd.collapseAfter : Infinity;
  const groups = bd.groups
    .map((g) => {
      const rows = g.rows
        .filter(() => shown++ < limit)
        .map((r) => {
          const w = max > 0 ? (Math.abs(r.value) / max) * 100 : 0;
          const ic = r.iconId || r.emoji ? `<span class="yr-bic" aria-hidden="true">${icon(r.iconId, r.emoji, { size: 15 })}</span>` : "";
          const tip = [r.full || r.label, r.sub, r.text].filter(Boolean).join(" · ");
          return `<div class="yr-bar${r.strong ? " strong" : ""}${ic ? "" : " noic"}" title="${esc(tip)}">
            ${ic}<span class="yr-bl">${esc(r.label)}${r.sub ? ` <span class="muted">${esc(r.sub)}</span>` : ""}</span>
            <span class="yr-bv${r.tone ? " " + r.tone : ""}">${esc(r.text)}</span>
            <span class="yr-track"><i class="${r.tone || ""}" style="width:${w.toFixed(1)}%"></i></span></div>`;
        })
        .join("");
      if (!rows) return "";
      return `${g.title ? `<h4>${esc(g.title)}</h4>` : ""}${rows}`;
    })
    .join("");
  const more = bd.collapseAfter && all.length > bd.collapseAfter
    ? `<button class="yr-more" data-more aria-expanded="${expanded}">${expanded ? "Show fewer" : `Show all ${all.length}`}</button>` : "";
  return groups + more;
}

function boardHtml(rows) {
  if (!rows?.length) return `<p class="muted yr-empty">No data.</p>`;
  const max = Math.max(0, ...rows.map((r) => Math.abs(r.value)));
  return `<ol class="yr-list">${rows
    .map((r) => {
      const w = max > 0 ? (Math.abs(r.value) / max) * 100 : 0;
      const tip = `Open ${r.name}${r.exact && r.exact !== r.text ? ` (${r.exact})` : ""}`;
      return `<li><button class="yr-row" data-kind="${r.kind}" data-ref="${esc(r.ref)}" title="${esc(tip)}">
        <span class="yr-rk">${r.rank}</span>
        <span class="yr-nm">${esc(r.name)}${r.sub ? ` <span class="muted">${esc(r.sub)}</span>` : ""}</span>
        <span class="yr-v">${esc(r.text)}</span>
        <span class="yr-track"><i style="width:${w.toFixed(1)}%"></i></span></button></li>`;
    })
    .join("")}</ol>`;
}

/**
 * Wire the top-bar buttons (rendered by topbar.js with data-report="<key>") to the dropdown #yield-report.
 * opts: {nation, states, cities, lenses (array), lensVintage, onState(index), onCity(city), onLens(lensId)}
 */
export function initYieldReports(opts) {
  const bar = document.getElementById("yields");
  const pop = document.getElementById("yield-report");
  const none = { open() {}, close() {}, toggle() {}, get isOpen() { return false; }, build: () => null };
  if (!bar || !pop) return none;
  const data = { nation: opts.nation, states: opts.states, cities: opts.cities, lenses: opts.lenses, lensVintage: opts.lensVintage };
  const cityById = new Map((opts.cities || []).map((c) => [String(c.id), c]));
  const cache = new Map();
  const build = (key) => {
    if (!cache.has(key)) cache.set(key, buildReport(key, data));
    return cache.get(key);
  };
  let current = null; // {key, btn, rep}
  let tab = opts.states?.length ? "states" : "metros"; // remembered across reports
  let mode = "abs";
  let expanded = false;

  const buttons = () => [...bar.querySelectorAll("[data-report]")];
  const isMobile = () => matchMedia("(max-width: 700px)").matches;

  function position() {
    if (!current) return;
    const top = document.getElementById("topbar")?.getBoundingClientRect().bottom ?? 40;
    pop.style.top = Math.round(top) + (isMobile() ? 0 : 6) + "px";
    if (isMobile()) {
      pop.style.left = "";
      return;
    }
    const r = current.btn.getBoundingClientRect();
    const w = pop.offsetWidth || 440;
    const left = Math.max(8, Math.min(innerWidth - w - 8, r.left - 14));
    pop.style.left = Math.round(left) + "px";
  }

  function render() {
    const { rep } = current;
    const def = rep.def;
    const modes = rep.boards.modes;
    if (!modes.some((m) => m.id === mode)) mode = modes[0]?.id || "abs";
    const m = modes.find((x) => x.id === mode);
    const hasStates = modes.some((x) => x.states.length), hasMetros = modes.some((x) => x.metros.length);
    if (tab === "states" && !hasStates && hasMetros) tab = "metros";
    pop.style.setProperty("--yc", def.color || "var(--gold-bright)");
    pop.innerHTML = `
      <div class="yr-head">
        <span class="yr-ic" style="color:${esc(def.color)}">${defIcon(def, 26)}</span>
        <div class="yr-titles"><div class="yr-kind">National report · 全国概览</div><h2 id="yr-title">${esc(def.name)}${zhSpan(def.label_zh)}</h2></div>
        <button class="icon-btn yr-close" aria-label="Close report (Esc)" title="Close (Esc)">${icon("close", "✕", { size: 12 })}</button>
      </div>
      <div class="yr-total"><b style="color:${esc(def.color)}">${esc(rep.totalText)}</b>
        ${rep.context.length ? `<ul class="yr-ctx">${rep.context.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : ""}</div>
      ${rep.definition ? `<p class="yr-def">${esc(rep.definition)}${rep.definition_zh ? `<span class="zh-block" lang="zh-Hans">${esc(rep.definition_zh)}</span>` : ""}</p>` : ""}
      ${rep.source ? `<div class="yr-src">Source: ${esc(rep.source)}</div>` : ""}
      ${rep.breakdown ? `<section class="yr-sec"><h3>${esc(rep.breakdown.title)}</h3>
        ${rep.breakdown.note ? `<p class="yr-note">${esc(rep.breakdown.note)}</p>` : ""}
        <div class="yr-bars">${barsHtml(rep.breakdown, expanded)}</div></section>` : ""}
      ${modes.length ? `<section class="yr-sec"><h3>Leaderboards</h3>
        <div class="yr-controls">
          <div class="yr-tabs" role="tablist" aria-label="Areas">
            <button role="tab" id="yr-tab-states" data-tab="states" aria-controls="yr-board" aria-selected="${tab === "states"}" tabindex="${tab === "states" ? 0 : -1}" ${hasStates ? "" : "disabled"}>Provinces</button>
            <button role="tab" id="yr-tab-metros" data-tab="metros" aria-controls="yr-board" aria-selected="${tab === "metros"}" tabindex="${tab === "metros" ? 0 : -1}" ${hasMetros ? "" : "disabled"}>Cities</button>
          </div>
          ${modes.length > 1 ? `<div class="yr-modes" role="group" aria-label="Ranking">${modes
            .map((x) => `<button data-mode="${x.id}" aria-pressed="${x.id === mode}">${esc(x.label)}</button>`).join("")}</div>` : ""}
        </div>
        <p class="yr-note yr-hint">${esc(hintText(m))}</p>
        <div id="yr-board" role="tabpanel" aria-labelledby="yr-tab-${tab}">${boardHtml(m?.[tab])}</div></section>` : ""}
      ${rep.lens ? `<div class="yr-foot"><p class="yr-note yr-lens-note">Related measure, not this total: ${esc(rep.lens.unit || rep.lens.name)}${rep.lens.vintage ? ` (${esc(rep.lens.vintage)})` : ""}.</p>
        <button class="btn yr-lens" data-lens="${esc(rep.lens.id)}">${icon("layers", "🗺️", { size: 14 })}Related map: ${esc(rep.lens.name)} lens</button></div>` : ""}
`;
  }

  // The ranking's hint, plus (on the States tab) which states are ranked.
  function hintText(m) {
    const parts = [m?.hint || ""];
    if (tab === "states" && current.rep.boards.statesNote) parts.push(current.rep.boards.statesNote);
    return parts.filter(Boolean).join(" ");
  }

  // Re-render the leaderboard only (keeps focus on the control that changed it).
  function renderBoard() {
    const m = current.rep.boards.modes.find((x) => x.id === mode);
    pop.querySelectorAll("[data-tab]").forEach((b) => {
      const on = b.dataset.tab === tab;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    pop.querySelectorAll("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.mode === mode)));
    const hint = pop.querySelector(".yr-hint");
    if (hint) hint.textContent = hintText(m);
    const board = pop.querySelector("#yr-board");
    if (board) {
      board.setAttribute("aria-labelledby", `yr-tab-${tab}`);
      board.innerHTML = boardHtml(m?.[tab]);
    }
  }

  function open(key, btn) {
    const rep = build(key);
    if (!rep) return;
    if (current && current.btn !== btn) current.btn.setAttribute("aria-expanded", "false");
    if (!current || current.key !== key) {
      expanded = false;
      mode = "abs"; // each report opens on its main ranking; the States / Metros tab is remembered
    }
    current = { key, btn, rep };
    for (const b of buttons()) b.classList.toggle("open", b === btn);
    btn.setAttribute("aria-expanded", "true");
    pop.setAttribute("aria-labelledby", "yr-title");
    render();
    pop.hidden = false;
    pop.scrollTop = 0;
    position();
    // Keep the anchor visible when the bar has scrolled (narrow screens).
    btn.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    pop.focus({ preventScroll: true });
  }

  function close(restoreFocus = true) {
    if (!current) return;
    const { btn } = current;
    btn.setAttribute("aria-expanded", "false");
    btn.classList.remove("open");
    current = null;
    pop.hidden = true;
    pop.innerHTML = "";
    if (restoreFocus && document.contains(btn)) btn.focus();
  }

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-report]");
    if (!btn) return;
    if (current?.btn === btn) close();
    else open(btn.dataset.report, btn);
  });

  pop.addEventListener("click", (e) => {
    const t = e.target.closest("button");
    if (!t || !current) return;
    if (t.classList.contains("yr-close")) return close();
    if (t.dataset.tab) {
      tab = t.dataset.tab;
      return renderBoard();
    }
    if (t.dataset.mode) {
      mode = t.dataset.mode;
      return renderBoard();
    }
    if (t.hasAttribute("data-more")) {
      expanded = !expanded;
      const bars = pop.querySelector(".yr-bars");
      if (bars) bars.innerHTML = barsHtml(current.rep.breakdown, expanded);
      pop.querySelector("[data-more]")?.focus();
      return;
    }
    if (t.dataset.lens) {
      const id = t.dataset.lens;
      close();
      return opts.onLens?.(id);
    }
    if (t.dataset.kind === "state") {
      close(false);
      return opts.onState?.(Number(t.dataset.ref));
    }
    if (t.dataset.kind === "city") {
      const city = cityById.get(t.dataset.ref);
      if (!city) return close();
      close(false);
      return opts.onCity?.(city);
    }
  });

  // The report is a non-modal popover that logically follows its stat button: Shift+Tab from its first control
  // goes back to the button, Tab past its last control closes it and moves on to whatever follows the button.
  const FOCUSABLE = "button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])";
  const visible = (el) => el.getClientRects().length > 0 && !el.closest("[hidden]");
  pop.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || e.altKey || e.ctrlKey || e.metaKey || !current) return;
    const inside = [...pop.querySelectorAll(FOCUSABLE)].filter(visible);
    const first = inside[0], last = inside.at(-1);
    if (e.shiftKey && (e.target === pop || e.target === first)) {
      e.preventDefault();
      current.btn.focus();
    } else if (!e.shiftKey && (e.target === last || !inside.length)) {
      const all = [...document.querySelectorAll(FOCUSABLE)].filter((el) => visible(el) && !pop.contains(el));
      const next = all[all.indexOf(current.btn) + 1];
      e.preventDefault();
      close(!next);
      next?.focus();
    }
  });
  // From the button, Tab goes into the open report rather than to the next stat.
  bar.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || e.shiftKey || e.altKey || e.ctrlKey || e.metaKey || !current || e.target !== current.btn) return;
    const first = [...pop.querySelectorAll(FOCUSABLE)].find(visible);
    if (!first) return;
    e.preventDefault();
    first.focus();
  });
  // Focus moving anywhere else (search via "/" or Cmd+K, the share button, Tab elsewhere) closes the report, so
  // only one popover is ever open.
  document.addEventListener("focusin", (e) => {
    if (current && !pop.contains(e.target) && e.target !== current.btn) close(false);
  });

  // Tabs: arrow keys move between them (WAI-ARIA tabs pattern).
  pop.addEventListener("keydown", (e) => {
    const t = e.target.closest?.("[role=tab]");
    if (!t || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    const tabs = [...pop.querySelectorAll("[role=tab]:not([disabled])")];
    let i = tabs.indexOf(t);
    if (i < 0 || tabs.length < 2) return;
    i = e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    e.preventDefault();
    tab = tabs[i].dataset.tab;
    renderBoard();
    tabs[i].focus();
  });

  document.addEventListener("pointerdown", (e) => {
    if (current && !pop.contains(e.target) && !e.target.closest?.("[data-report]")) close(false);
  });
  window.addEventListener("resize", position);
  bar.addEventListener("scroll", position, { passive: true });
  document.getElementById("topbar")?.addEventListener("scroll", position, { passive: true });

  return {
    open(key) {
      const btn = buttons().find((b) => b.dataset.report === key);
      if (btn) open(key, btn);
    },
    close,
    toggle(key) {
      if (current?.key === key) close();
      else this.open(key);
    },
    build,
    get isOpen() { return !!current; },
    get key() { return current?.key ?? null; },
  };
}
