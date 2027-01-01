// Every source in the atlas in one list, read from the records themselves so that it cannot fall behind.
const datasets=[
  ['Town populations',population.source,population.url],
  ['Italian boundaries: district outlines','Natural Earth, 1:10m admin-1 states and provinces (public domain)','https://www.naturalearthdata.com/'],
  ['Boundaries beyond Italy','Seshat, Cliopatria (CC BY 4.0)','https://github.com/Seshat-Global-History-Databank/cliopatria/tree/04b4e06bb4cce4f4834a057efbd23d4453619256'],
  ['Plague reports across Europe','Ulf Büntgen & Christian Ginzler (2019), Digitizing historical plague, EnviDat (ODbL 1.0)','https://doi.org/10.16904/envidat.181'],
  ['Battles and sieges','Wikidata (CC0), queried in December 2026, with corrections by hand','https://query.wikidata.org/'],
  ['Artists and scholars at work: places and dates','Wikidata (CC0), queried in December 2026','https://www.wikidata.org/'],
  ['Artists at work: places and dates','Getty Research Institute, Union List of Artist Names (ODC-By 1.0)','https://www.getty.edu/research/tools/vocabularies/ulan/'],
  ['Plague reports in Italy',`${plague.source} (${plague.license})`,plague.url],
  ['The spread of printing',printing.source,printing.url],
  ['Earthquakes','Rovida et al., INGV CPTI15 v4.0 (2022) (CC BY 4.0)','https://doi.org/10.13127/cpti/cpti15.4'],
  ['Grain prices','Bob Allen & Richard Unger, Global Commodity Prices (CC BY-SA 4.0)','https://doi.org/10.34894/IPVXMW'],
  ['Interest rates','Paul Schmelzing (2020), Bank of England Working Paper 845 (OGL v3.0)','https://www.bankofengland.co.uk/working-paper/2020/eight-centuries-of-global-real-interest-rates-r-g-and-the-suprasecular-decline-1311-2018'],
  ['Output per person','Bolt & van Zanden (2024), Maddison Project Database 2023 (CC BY 4.0)','https://doi.org/10.1111/joes.12618'],
  ['Farmland','PBL Netherlands Environmental Assessment Agency, HYDE 3.5 (2025) (CC BY-NC 4.0)','https://doi.org/10.24416/UU01-F45D44'],
  ['Climate','Beck et al. (2023), Köppen-Geiger v3, 1901–1930 (CC BY 4.0)','https://doi.org/10.6084/m9.figshare.21789074'],
  ['Coasts, lakes and rivers','Natural Earth (public domain)','https://www.naturalearthdata.com/'],
  ['Relief','Mapzen terrain tiles: EU-DEM, DGM Österreich, GMTED2010, SRTM and ETOPO1','https://registry.opendata.aws/terrain-tiles/'],
  ['Venetian galley circuits','T. Matthew Ciolek, OWTRAD (2005), after Spufford (2002) (CC BY-NC 2.5)','http://www.ciolek.com/OWTRAD/DATA/tmcXMEm1400.html']
];

// Finds every {source, url} pair inside a set of records, however deep it sits.
function citedIn(data,found=new Map()) {
  if (!data || typeof data!=='object') return found;
  if (typeof data.url==='string' && typeof data.source==='string' && /^https?:/.test(data.url)) found.set(data.url,data.source);
  if (Array.isArray(data.source) && /^https?:/.test(data.source[1])) found.set(data.source[1],data.source[0]);
  for (const value of Object.values(data)) citedIn(value,found);
  return found;
}

function bibliography() {
  const cited=m=>[[m.source || (m.towns?printing.source:population.source),m.url || (m.towns?printing.url:population.url)],...(m.also || []).map(s=>[s.source,s.url])];
  const all=[...new Map([...moments,...abroadEvents,...printYears,...censusYears].map(m=>[`${m.year} ${m.title}`,m])).values()].sort((a,b)=>a.year-b.year);
  const played=m=>inStory(m) && playsOnTimeline(m);
  const events=all.filter(played);
  const listed=data=>[...citedIn(data)].map(([url,source])=>({entries:[[source,url]]}));
  const seen=new Set(all.map(m=>m.url));
  return [
    ['Events on the timeline',events.map(m=>({about:`${m.year} · ${eventHeadline(m).text}`,entries:cited(m)}))],
    ['Other events, in City View',all.filter(m=>!played(m)).map(m=>({about:`${m.year} · ${m.title}`,entries:cited(m)}))],
    ['Data behind the map',datasets.map(([about,source,url])=>({about,entries:[[source,url]]}))],
    ['How many died of plague',tollSources.map(([source,url,about])=>({about,entries:[[source,url]]}))],
    ['Trade: how busy each route and market was',tradeEvidence.map(([source,url,about])=>({about,entries:[[source,url]]}))],
    ['Town populations beyond Europe',townSources.map(([source,url,names])=>({about:names,entries:[[source,url]]}))],
    ['Changes of borders in Italy',italyStateSources.map(s=>({about:s.claim,entries:[[s.source,s.url]]}))],
    ['Resources',resources.map(r=>({about:`${r.what} · ${r.name}`,entries:[[r.source,r.url]]}))],
    ['Who was in power',Object.entries(rulers).map(([city,r])=>({about:city,entries:[[r.source,r.url]]}))],
    ['Guides and background',listed([landscapes,diplomaticRecords,periodWaters,tradeRoutes,populationDisputes,artStudies]).filter(s=>!seen.has(s.entries[0][1]))],
    ['Pictures',[...Object.values(plates),...Object.values(widerPlates),...Object.values(cityViews)]
      .map(p=>({entries:[[`${plateLabel(p)} (${p.licence})`,p.url]]}))],
    ['Reproductions of paintings',works.filter(w=>reproductionURL(w.image)).map(w=>({about:`${w.when || w.year} · ${w.title}`,entries:[['Wikimedia Commons',reproductionURL(w.image)]]}))],
    ['Music',scores.map(s=>({about:scoreName(s),entries:[[`${s.performer} (${s.licence})`,s.url],...(s.also?[['Second part',s.also]]:[])]}))],
    ['Sounds',Object.values(effects).map(e=>({about:e.title,entries:[[`${e.maker} (${e.licence})`,e.url]]}))]
  ];
}

function listSources() {
  const box=$('#source-list');
  if (box.childElementCount) return;
  box.innerHTML=bibliography().map(([title,items])=>`<details><summary>${title} <b>${items.length}</b></summary><ul>${items.map(({about,entries})=>
    `<li>${about?`<span>${escapeText(about)}</span>`:''}${entries.map(([name,url])=>link(url,escapeText(name || new URL(url).hostname))).join(' ')}</li>`).join('')}</ul></details>`).join('');
}

function downloadSources() {
  const text=bibliography().map(([title,items])=>`## ${title}\n\n${items.map(({about,entries})=>
    `- ${about?`${about}: `:''}${entries.map(([name,url])=>`${name || new URL(url).hostname}, ${url}`).join('; ')}`).join('\n')}`).join('\n\n');
  const file=document.createElement('a');
  file.href=URL.createObjectURL(new Blob([`# Renaissance: sources\n\n${text}\n`],{type:'text/markdown'}));
  file.download='renaissance-sources.md';
  file.click();
  setTimeout(()=>URL.revokeObjectURL(file.href),1000);
}

function setupCitations() {
  $('#all-sources').ontoggle=listSources;
  $('#download-sources').onclick=downloadSources;
}
