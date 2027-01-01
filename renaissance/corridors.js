function borderGuide(city) {
  const date=unstarted?1300:year, place=guideCityLocation(city);
  const local=italianStateAt(...project(place),date);
  const state=local?.name || mappedState(place,date);
  const record=politicalHistory.findLast(m=>m.city===city && m.year<=date)
    || markets.find(m=>m.city===city && m.year<=date &&
      ((city==='Livorno' && m.year===1421) || (city==='Trieste' && m.year===1719)));
  const power=powerAt(city,date);
  const facts=[];
  if (power) facts.push([`In power · ${date}`,power.names]);
  if (local?.overlord) facts.push(['Under',local.overlord]);
  let text=state
    ? [power?.note,local?.note].filter(Boolean)[0] || `${city} lay within this state in ${date}. The border does not tell us how much power the city’s own officials held.`
    : `No territory in this reconstruction covers the marked position of ${city}. A gap in the map does not mean the city was independent.`;
  let source=local?'':link('https://github.com/Seshat-Global-History-Databank/cliopatria/tree/04b4e06bb4cce4f4834a057efbd23d4453619256','Seshat · Cliopatria');
  if (rulers[city]) source+=link(rulers[city].url,rulers[city].source);
  // An old episode explains little about the present state of things.
  if (record && (record.localRule || date-record.year<=25)) {
    // An occupation can be known before its end is visible on the timeline.
    const change=record.localRule?.replace(/ until (\d+)/, (end,n)=>Number(n)>date?'':end);
    facts.push([change?`Last change · ${record.year}`:`Event · ${record.year}`,change || record.title]);
    const sentences=record.text.split(/(?<=\.) /);
    const account=change && ['Florence','Milan','Naples','Bologna'].includes(city)
      ? sentences.slice(0,2).join(' '):sentences[0];
    if (date-record.year<=25) text=`${record.year} · ${account}`;
    source+=link(record.url,record.source);
  } else if (date>=1350) {
    const earlier=mappedState(place,date-50);
    if (earlier && earlier!==state) facts.push([`In ${date-50}`,earlier]);
  }
  const flag=stateColor(place,date) || '#a35835';
  const flank=`<path d="M12 79L50 62L96 73L132 63V83H12Z" fill="#ddc99c" stroke="#a88b61"/>
    <path d="M23 79L55 67M33 80L63 69M46 80L69 71M63 80L76 74M17 42H45M29 38H57M64 31H86" fill="none" stroke="#a88b61"/>
    <g transform="translate(79 63) scale(2)">${roofHouse(9,true)}</g>
    <g transform="translate(96 56) scale(2)">${roofHouse(13,false)}</g>
    <path d="M55 82V53H52V46H58V50H64V46H70V50H76V46H81V53H78V82Z" fill="#f7e8c7"/>
    <path d="M55 53H78M55 56H78M61 63V69M71 63V69M66 46V18" fill="none"/>
    <path d="M66 19Q54 14 39 22L47 25L39 33Q52 26 66 30Z" fill="${state?flag:'#f7e8c7'}"/>`;
  const visual=`<svg aria-hidden="true" viewBox="0 0 330 110" fill="#f7e8c7" color="#493525" stroke="#493525" stroke-width="1.15" stroke-linejoin="round">
    <rect width="330" height="110" fill="#fff4d9" stroke="none"/>
    <circle cx="165" cy="57" r="45" fill="#ecc88a" opacity=".54" stroke="none"/>
    ${flank}<g transform="translate(330 0) scale(-1 1)">${flank}</g>
    <g transform="translate(63 -2) scale(3)" stroke-width=".55">${settlementLandmark(city,date)}</g>
    <path d="M16 82H314M38 86H292M57 90H99M108 90H237M251 90H272M127 94H210" fill="none"/>
  </svg>`;
  return {title:state || 'Outside the mapped territories',visual,text,facts,source,note:!state
    ? 'Coverage is regional. Small states and coastal towns can fall outside the simplified outlines.'
        :'Borders inside Italy follow modern provinces, each assigned to the state that held it. They are close, not exact.'};
}

function tradeGuide(city,index) {
  const place=guideCityLocation(city);
  // Rank named stops first. For other cities compare distances to the drawn
  // segments, not to ports alone: a long sea crossing may have few vertices.
  function proximity(route) {
    if (!place) return 0;
    if (route.name.split(/ · |–/).includes(city)) return -1;
    const [x,y]=project(place);
    let nearest=Infinity, previous;
    for (const [lon,lat] of route.points) {
      const [u,v]=project({lon,lat});
      if (previous) {
        const [a,b]=previous, dx=u-a, dy=v-b;
        const t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy),0,1);
        nearest=Math.min(nearest,Math.hypot(x-a-t*dx,y-b-t*dy));
      }
      previous=[u,v];
    }
    return nearest;
  }
  const shown=tradeRoutes.map((route,i)=>({route,i}))
    .filter(({route})=>route.voyage || unstarted || (route.from<=year && year<=route.to))
    .map(item=>({...item,distance:proximity(item.route)}))
    .sort((a,b)=>a.distance-b.distance);
  const itinerary=route=>route.offMap && !route.voyage?'Lisbon to India':route.name.split(' · ').find(part=>part.includes('–'));
  const choices=shown.map(({route,i})=>[i,route.voyage?`${route.voyage} · ${itinerary(route)}`:itinerary(route),
    route.voyage?'Voyages · All years':route.land?'Overland roads':'Sea lanes']);
  const nearest=shown.find(item=>!item.route.voyage);
  const selected=shown.find(item=>item.i===index) || shown.find(item=>!unstarted && item.route.voyage===year) || nearest;
  const {route,i:routeIndex}=selected;
  const phase=unstarted?null:route.phases?.findLast(([start])=>start<=year);
  const galleyMap=['http://www.ciolek.com/OWTRAD/DATA/tmcXMEm1400.html','Ciolek · Venetian circuits'];
  const alexandria=['https://brill.com/display/book/edcoll/9789004431317/BP000014.xml','Merchants in Alexandria'];
  const cape=['https://eve.fcsh.unl.pt/index.php/en/themes-and-facts/india-run-1500-1640','Portuguese India Run'];
  const smyrna=['https://www.jstor.org/stable/25817747','Italian ports and Smyrna'];
  // In tradeRoutes order: a reading of the itinerary and its evidence.
  // Dated accounts come directly from the same phases as the map ink.
  const passages=[
    {fact:['Junction','Corfu'],sources:[galleyMap,alexandria]},
    {fact:['Crossing','Ionian Sea'],sources:[galleyMap],
      text:'From Corfu, Venetian galleys crossed the Ionian Sea to Syracuse. Sicily connected the Adriatic passage to the western Mediterranean.'},
    {fact:['Passage','Strait of Messina'],sources:[galleyMap],
      text:'Syracuse and Palermo share an island. To sail from one to the other, the galleys rounded Sicily’s northeastern tip at the Strait of Messina.'},
    {fact:['Islands','Sicily and Mallorca'],sources:[galleyMap],
      text:'The crossing from Palermo to Palma linked Sicily to the Balearic Islands. At Palma the western circuit met the route north to England.'},
    {fact:['Port of call','Naples'],sources:[galleyMap],
      text:'Not every convoy from Palermo headed straight for the Balearics. This circuit turned north to Naples before crossing to the coast of Provence.'},
    {fact:['Passage','Strait of Gibraltar'],sources:[['https://doi.org/10.6018/medievalismo.28.345171','Ríos Toledano · Cádiz']],
      text:'Genoese ships called at Málaga on Spain’s Mediterranean coast. To reach Cádiz on the Atlantic, they had to pass through the Strait of Gibraltar.'},
    {fact:['Merchants','Centurione family'],sources:[['https://dialnet.unirioja.es/servlet/articulo?codigo=2900826','Enseñat de Villalonga · Mallorca']],
      text:'To follow trade between Liguria and Mallorca, follow the dealings of the Centurione family of Genoa. Palma was the island port on this crossing.'},
    {fact:['Cargo','Salt via Varzi'],sources:[['https://win.storiain.net/arret/num201/artic3.asp','Veronesi · Pavia’s salt road']],
      text:'Salt from Genoa had to cross the Apennines to reach Pavia. The road through Varzi linked a seaport to an inland market on the far side of the mountains.'},
    {fact:['Crossing','Brenner Pass'],sources:[['https://archiv.hdbg.de/bavaria2003/de/c_vergro/c12_01/text.htm','House of Bavarian History'],['https://www.britannica.com/place/Brenner-Pass','Britannica · Brenner']],
      text:'From Verona, merchants followed the Adige and Isarco valleys toward the Brenner Pass. North of the ridge the freight road descended to Innsbruck on the way to Augsburg.'},
    {fact:['Crossing','St Gotthard Pass'],sources:[['https://www.bazg.admin.ch/it/dazio-grande-gottardo-dogana-storica','Swiss customs · Gotthard'],['https://www.myswitzerland.com/en-gb/experiences/route/viagottardo-7_11/','ViaGottardo']],
      text:'The pass was only one obstacle between Milan and Lucerne. On the northern side, mule trains depended on the Devil’s Bridge to cross the Schöllenen Gorge.'},
    {fact:['Through','Pera on the Bosporus'],sources:[['https://heiup.uni-heidelberg.de/catalog/book/355/chapter/5194','Genoese trade in Crimea'],['https://erdem.gov.tr/tam-metin-pdf/736/eng','Pera and the straits']]},
    {fact:['Return cargo','Wool and cloth'],sources:[['https://journals.openedition.org/histoiremesure/10426','Flanders galleys'],['https://www.jstor.org/stable/24401723','Southampton']]},
    {fact:['Cargo','Pepper for Venice'],sources:[alexandria,phase?.[0]===1501?cape:['https://www.jstor.org/stable/1840697','Pepper shipments']]},
    {fact:['Cargo','Metals and textiles'],sources:[['https://doi.org/10.6082/M1BG2M39','Venetian cargo lists']]},
    {fact:['Beyond the map','Cape of Good Hope'],sources:[cape]},
    {fact:['Cargo','Cloth and colonial goods'],sources:[['https://repository.library.washu.edu/art_sci_etds/1124/','English merchants in Livorno'],['https://www.mulino.it/isbn/9788815240866','Quarantine at Livorno']]},
    {fact:['Return cargo','Silk and mohair'],sources:[smyrna]},
    {fact:['Harbor','Free port from 1719'],sources:[['https://www.treccani.it/enciclopedia/trieste/','Treccani · Trieste'],
      phase?.[0]===1736?['https://www.jstor.org/stable/20731099','Harbor dredging']:['https://www.jstor.org/stable/20731131','Trade with the Levant']]},
    {fact:['Crossing','Semmering Pass'],sources:[['https://austria-forum.org/af/Wissenssammlungen/Damals_in_der_Steiermark/Des_Kaisers_neue_Stra%C3%9Fe_%C3%BCber_den_Semmering','Austria-Forum · Semmering']]}
  ];
  const passage=route.voyage?route:passages[routeIndex];
  const source=route.voyage?link(route.url,route.source):passage.sources.map(ref=>link(...ref)).join('');
  const text=phase?.[2] || passage.text || route.phases[0][2];
  const facts=[route.voyage?['Voyage',String(route.voyage)]:[route.land?'Road shown':'Sea lane shown',`${route.from}–${route.to}`],passage.fact];
  if (selected.distance>=0 && selected===nearest && index!==routeIndex) facts.push(['Nearest route to',city]);
  else if (phase && route.phases.length>1) facts.push(['Phase',`From ${phase[0]}`]);
  const note=route.voyage?route.note:route.offMap?'Only the departure from Lisbon is mapped.'
    :'Dates cover selected examples. A thicker line does not mean more freight.';
  const title=route.name.split(' · ').find(part=>!part.includes('–') && part!=='Lisbon');
  const stops=route.offMap && !route.voyage?['Lisbon','India']:itinerary(route).split('–');
  const ink='var(--copper)';
  const visual=`<svg aria-hidden="true" viewBox="0 0 330 110" fill="#fff4d9" stroke-linejoin="round" stroke-linecap="round">
    <rect width="330" height="110"/>
    <circle cx="165" cy="43" r="34" fill="#f1d59b"/>
    ${route.land?`<g stroke="#73503a" stroke-width="1.3">
      <path d="M91 67L127 35L139 42L161 14L180 35L195 26L236 67Z" fill="#d8b685"/>
      <path d="M143 37L161 14L180 35L166 30L161 36L154 29Z"/>
      <path d="M166 33L177 47M171 34L182 47M197 30L215 51M196 35L206 47M129 39L141 50M131 46L138 52" fill="none"/>
      <path d="M85 69Q112 46 150 59T243 63L238 71H85Z" fill="#ead4a4"/>
      <path d="M90 68Q203 70 166 57T171 46" fill="none" stroke-width="2" stroke-dasharray="1 4"/>
    </g>`:`<path d="M89 64Q98 61 107 64T125 64T143 64M187 64Q196 61 205 64T223 64T241 64M109 70H135M188 70H214M147 78H182" stroke="${ink}" fill="none"/>
      ${route.voyage?'<image href="ornaments/ship.webp" x="138" y="3" width="54" height="76"/>':`<g transform="translate(165 74) scale(.56)">${galley}</g>`}`}
    <path d="M51 65Q82 22 119 39M211 39Q248 22 279 65" stroke="${ink}" fill="none" stroke-width="2" stroke-dasharray="${route.land?'1 5':'6 5'}"/>
    ${[stops[0],stops.at(-1)].map((stop,i)=>`<g transform="translate(${i?279:51} 65)">
      <circle r="6" stroke="${ink}" stroke-width="1.5"/><circle r="2.8" fill="${ink}"/>
      <text y="28" text-anchor="middle" fill="#493525" font-size="13">${stop}</text>
    </g>`).join('')}
  </svg>`;
  return {title,visual,text,facts,source,note,routeIndex,choices};
}
