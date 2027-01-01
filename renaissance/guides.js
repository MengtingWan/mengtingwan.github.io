// A layer is a lens on the current map, not a different timeline.
let layerGuide=null;
const guideLayers={
  landscape:'relief',borders:'borders',resources:'resources'
};

function landscapeGuide(index) {
  const place=landscapes[index];
  const [x,y]=project(place);
  const band=climateAt(x,y,true);
  const image=x>200 && x<3896 && y>100 && y<1948?'italy':'europe';
  const bounds=image==='italy'?'x="0" y="0" width="4096" height="2048"':'x="-2560" y="-1536" width="9216" height="4608"';
  return {
    title:{plain:'Farming region',pass:'Mountain crossing',sun:'Climate zone',water:'Lost water'}[place.kind],
    visual:`<svg viewBox="${x-158} ${y-52} 316 104" aria-hidden="true">
      <image href="${image}-terrain.webp" ${bounds}/>
      ${place.kind==='water'?`<g fill="none" stroke-linejoin="round" stroke-linecap="round">${$('#waters').innerHTML.replaceAll(/<title>.*?<\/title>/g,'')}</g>`:`
      <circle cx="${x}" cy="${y}" r="15" fill="#fcf4df" stroke="#78603e"/>
      <use href="#${place.kind}" x="${x-10}" y="${y-10}" width="20" height="20" stroke="#413c27" fill="none" stroke-width="1.5"/>`}
    </svg>`,
    text:place.text,
    facts:band && place.kind!=='water'?[['Climate',band[2]],['Reference period','1901–1930']]:[],
    source:link(place.url,place.source)+(place.kind==='water'?'':' '+link('https://doi.org/10.1038/s41597-023-02549-6','Climate classification')),
    note:place.kind==='water'?'A schematic outline at the scale of this map, drawn over modern relief.':'Modern relief and a fixed climate reference, not a reconstruction of weather or soil fertility in the selected year.'
  };
}

const resourceGroups={ground:'From earth and sea',land:'From field and forest',craft:'From the workshop'};
function resourceGuide(index) {
  const site=resources[index],[x,y]=project(site);
  const image=x>200 && x<3896 && y>100 && y<1948?'italy':'europe';
  const bounds=image==='italy'?'x="0" y="0" width="4096" height="2048"':'x="-2560" y="-1536" width="9216" height="4608"';
  const since=site.from>storyStart,until=site.to<storyEnd;
  return {
    title:`${site.what} · ${site.name}`,
    visual:`<svg viewBox="${x-158} ${y-52} 316 104" aria-hidden="true">
      <image href="${image}-terrain.webp" ${bounds}/>
      <circle cx="${x}" cy="${y}" r="22" fill="#fcf4df" stroke="#78603e"/>
      <svg x="${x-15}" y="${y-15}" width="30" height="30" viewBox="0 0 24 24" stroke="#413024" fill="none" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${resourceDrawings[site.kind]}</svg>
    </svg>`,
    text:site.text,
    facts:[['On the map',since && until?`${site.from}–${site.to}`:since?`From ${site.from}`:until?`Until ${site.to}`:'Throughout']],
    source:link(site.url,site.source),
    note:`${site.dates?site.dates+' ':''}A mark shows what a place was known for, not how much it produced. These are selected examples, and many other places made or grew the same things.`
  };
}

// Collapses that fall between two benchmarks, so neither bar shows them.
const populationLosses=[
  ['Rome',1527,1550,'The benchmarks miss a collapse here: many residents died or fled after the sack of 1527.'],
  ['Venice',1630,1660,'The benchmarks miss a collapse here: the plague of 1630–31 killed tens of thousands of residents.'],
  ['Milan',1630,1660,'The benchmarks miss a collapse here: the plague of 1630 killed a large share of the city.'],
  ['Naples',1656,1680,'The benchmarks miss a collapse here: the plague of 1656 killed a large share of the city.']
];

function populationGuide(city) {
  const date=populationDate(),index=population.years.indexOf(date);
  const values=cities.get(city)?.values;
  const amount=values?.[index],prior=values?.[index-1];
  const name=flowPlace(city,year);
  const facts=[['Estimate year',String(date)]];
  if (prior!=null) facts.push([`In ${population.years[index-1]}`,format(prior)]);
  let text=`The series has no estimate for ${name} in ${date}. A gap does not mean the city was empty.`;
  if (amount!=null) {
    text=`This is the urban population of ${name}, not the surrounding countryside.`;
    if (prior>0) {
      const change=Math.round((amount-prior)/prior*100);
      text=change?`${name} had about ${format(Math.abs(amount-prior))} ${change>0?'more':'fewer'} residents than in ${population.years[index-1]}.`
        :`The two estimates for ${name} are about the same.`;
      facts.push(['Change',`${signed(change)}%`]);
    }
  }
  const dispute=populationDisputes[city]?.[date];
  if (dispute) {
    facts.push(['Other estimates',dispute.range]);
    text+=` ${dispute.note}`;
  }
  const hidden=populationLosses.find(([place,from,to])=>place===city && year>=from && year<=to);
  if (hidden) text+=` ${hidden[3]}`;
  return {
    title:amount==null?'No estimate for this year':`About ${format(amount)} residents`,
    visual:cityPopulation(city,true) || figure(cityPlate(city)),text,facts,
    source:link(population.url,'E. Buringh · Urban populations')+(dispute?' '+link(dispute.url,dispute.source):''),
    note:'Deeper color marks places where more people lived in cities. It does not include the countryside. Figures are rounded estimates; a city without one has no estimate for that date. Select a bar to compare cities in that year.'
  };
}

function selectedRelation() {
  return layerGuide?.kind==='borders' && $('#borders').checked ? layerGuide.relation : null;
}

function drawDiplomaticTie(record) {
  const [x,y]=project(cities.get(record.a)),[u,v]=project(cities.get(record.b));
  const d=`M${x} ${y}Q${(x+u)/2} ${(y+v)/2-Math.hypot(u-x,v-y)*.18} ${u} ${v}`;
  $('#flow-lines').innerHTML=`<g class="diplomatic-tie" data-kind="${record.kind}">
    <path class="flow-halo" d="${d}"/><path class="flow-stroke" d="${d}"/>
  </g>`;
}

function showDiplomacy(city,related) {
  const records=diplomaticRecords.filter(r=>(r.a===city || r.b===city) && r.from<=(unstarted?storyEnd:year))
    .sort((a,b)=>b.to-a.to || b.from-a.from);
  if (!records.includes(layerGuide.relation)) layerGuide.relation=null;
  const heading=document.createElement('h4');
  heading.textContent=unstarted?`Diplomatic history · ${storySpan}`:'Diplomatic history';
  related.append(heading);
  if (!records.length) {
    const empty=document.createElement('small');
    empty.textContent=unstarted?'No diplomatic records here in this selection.':`No diplomatic records here through ${year} in this selection.`;
    related.append(empty);
    return;
  }
  for (const r of records) {
    const row=document.createElement('details');
    const ongoing=!unstarted && r.from<r.to && r.to>=year;
    const date=ongoing?`Since ${r.from}`:r.from===r.to?r.from:`${r.from}–${r.to}`;
    row.name='diplomatic-history';
    row.dataset.kind=r.kind;
    row.innerHTML=`<summary><span>${r.kind} · ${date}</span><strong>${r.title}</strong>${icon('next')}</summary>
      <p><b>${r.parties}</b> ${r.text}</p>${link(r.url,r.source)}`;
    row.open=layerGuide.relation===r;
    row.ontoggle=()=>{
      if (!row.isConnected || layerGuide?.kind!=='borders' || row.open===(layerGuide.relation===r)) return;
      layerGuide.relation=row.open?r:null;
      renderMarkers();
      frameGuide();
    };
    related.append(row);
  }
}

function guideCityLocation(city) {
  return cities.get(city) || cityConnections.find(m=>m.city===city)?.place ||
    moments.find(m=>m.city===city && m.place)?.place || printing.places.find(p=>p.name===city) ||
    plague.places.find(p=>p.name===city) || shocks.find(m=>m.city===city)?.place;
}

function positionGuidePin() {
  for (const pin of [$('#guide-pin'),$('#guide-partner')]) {
    if (pin.hidden) continue;
    pin.style.left=`${left+pin.dataset.x*scale}px`;
    pin.style.top=`${topEdge+pin.dataset.y*scale}px`;
  }
}

function markGuideCity() {
  $('#guide-pin').hidden=$('#guide-partner').hidden=true;
  const {kind,city}=layerGuide;
  if (['landscape','trade','resources'].includes(kind)) return;
  const labels=[...map.querySelectorAll('#markers button>b,.population-place')];
  function mark(name,pin) {
    const named=labels.find(label=>label.parentElement.dataset.city===name && label.offsetWidth && !label.hidden);
    if (named) {
      named.parentElement.classList.add('guide-focus');
      return;
    }
    const [x,y]=project(guideCityLocation(name));
    pin.dataset.x=x;
    pin.dataset.y=y;
    pin.textContent=flowPlace(name,year);
    pin.hidden=false;
  }
  mark(city,$('#guide-pin'));
  const r=selectedRelation();
  if (r) mark(r.a===city?r.b:r.a,$('#guide-partner'));
  positionGuidePin();
}

const nearestLandscape=city=>nearestOf(landscapes,city);
function nearestResource(city) {
  const near=nearestOf(resources.filter(resourceShown),city,resources);
  return near<0?0:near;
}
function nearestOf(places,city,all=places) {
  if (!places.length) return -1;
  const [x,y]=project(guideCityLocation(city));
  const distance=place=>{
    const [u,v]=project(place);
    return Math.hypot(u-x,v-y);
  };
  return all.indexOf(places.reduce((best,p)=>distance(p)<distance(best)?p:best));
}

function guideContent() {
  const {kind,city,index}=layerGuide;
  if (kind==='landscape') return landscapeGuide(index);
  if (kind==='resources') return resourceGuide(index);
  if (kind==='population') return populationGuide(city);
  if (kind==='trade') return tradeGuide(city,index);
  return borderGuide(city);
}

function guideRelated() {
  const {kind,city}=layerGuide;
  const related=$('#guide-related');
  related.replaceChildren();
  if (kind==='borders') return showDiplomacy(city,related);
  function row(prefix,title,choose) {
    const button=document.createElement('button');
    button.innerHTML=`<span>${prefix}</span><span>${title}</span>${icon('next')}`;
    button.onclick=()=>{
      choose();
      $('#guide-picker').focus({preventScroll:true});
    };
    related.append(button);
  }
  if (kind==='population') {
    const index=population.years.indexOf(populationDate());
    const top=population.cities.filter(p=>p.values[index]!=null)
      .sort((a,b)=>b.values[index]-a.values[index]).slice(0,3);
    for (const p of top) {
      if (p.name!==city) row(p.name,format(p.values[index]),()=>chooseGuideCity(p.name));
    }
  }
  if (related.childElementCount) {
    const heading=document.createElement('h4');
    heading.textContent=`Other large cities · ${populationDate()}`;
    related.prepend(heading);
  }
}

function drawGuide() {
  const data=guideContent();
  const {kind,city}=layerGuide;
  const picker=$('#guide-picker');
  let choices,value=city;
  if (kind==='landscape') {
    choices=landscapes.map((place,i)=>[i,place.name]);
    value=layerGuide.index;
  } else if (kind==='trade' || kind==='resources') {
    const groups=new Map();
    const listed=data.choices || Object.entries(resourceGroups).flatMap(([group,title])=>resources.flatMap((site,i)=>site.group===group?[[i,`${site.what} · ${site.name}`,title]]:[]));
    for (const [id,label,category] of listed) {
      if (!groups.has(category)) {
        const group=document.createElement('optgroup');
        group.label=category;
        groups.set(category,group);
      }
      groups.get(category).append(new Option(label,id));
    }
    picker.replaceChildren(...groups.values());
    if (kind==='resources') value=layerGuide.index;
    else {
      value=data.routeIndex;
      if (layerGuide.index!==value) layerGuide.index=null;
      layerGuide.routeIndex=value;
    }
  } else {
    const names=new Set([city,...cities.keys()]);
    choices=[...names].map(n=>[n,flowPlace(n,year)]).sort((a,b)=>a[1].localeCompare(b[1]));
  }
  picker.setAttribute('aria-label',kind==='trade'?'Route or voyage':kind==='landscape'?'Landscape site':kind==='resources'?'Resource':'City');
  if (choices) picker.replaceChildren(...choices.map(([id,label])=>new Option(label,id)));
  picker.value=value;
  $('#population-display').hidden=kind!=='population';
  $('#guide-show').textContent=kind==='resources'?'Keep these on the map':'Show Layer on Map';
  $('#guide-show').hidden=!guideLayers[kind] || $(`#${guideLayers[kind]}`).checked;
  $('#guide-heading').textContent={population:'Population',trade:'Routes & Voyages',landscape:'Landscape',borders:'States & Diplomacy',resources:'Resources'}[kind];
  $('#guide-date').textContent=kind==='landscape'?'Terrain & Climate':
    kind==='trade'?tradeRoutes[value].voyage || (unstarted?storySpan:year):year;
  $('#guide-plate').innerHTML=data.visual;
  $('#guide-title').textContent=data.title;
  $('#guide-text').textContent=data.text;
  $('#guide-facts').innerHTML=data.facts.map(([key,value])=>`<dt>${key}</dt><dd>${value}</dd>`).join('');
  guideRelated();
  const action=$('#guide-action');
  const label=kind==='population'?'Compare Populations':kind==='borders'?'City View':'';
  action.hidden=!label || (kind==='population' && !cities.has(city));
  action.innerHTML=label+icon('next');
  $('#guide-evidence').open=false;
  $('#guide-evidence summary span').textContent=data.source?'Sources & Notes':'Reading the map';
  $('#guide-note').textContent=data.note+(kind==='borders'?' Select a dated entry to connect the parties’ representative cities. A treaty or encounter is not evidence of a lasting alliance.':'');
  $('#guide-source').innerHTML=data.source;
  $('#guide-body').scrollTop=0;
}

function frameGuide(animate=true) {
  const {kind,city,index}=layerGuide;
  const relation=selectedRelation();
  const points=kind==='trade'?tradeRoutes[layerGuide.routeIndex].points.map(([lon,lat])=>project({lon,lat})):
    kind==='landscape'?[project(landscapes[index])]:kind==='resources'?[project(resources[index])]:
    relation?[project(cities.get(relation.a)),project(cities.get(relation.b))]:[project(guideCityLocation(city))];
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);
  const w=map.clientWidth,h=map.clientHeight;
  const padX=tradeRoutes[layerGuide.routeIndex]?.voyage?12:Math.min(52,w*.15);
  const padY=Math.min(60,h*.2);
  const home=cameraHome(false);
  // A drained lake is small. Move in close enough to see its shore.
  const close=kind==='landscape' && landscapes[index].kind==='water'?1.5:0;
  const {origin}=layerGuide;
  if (kind!=='trade' && !close && !(origin.manualCamera && origin.scale>home.scale*1.05)) {
    const frame=italyWith(points);
    return glideTo(frame.left,frame.topEdge,frame.scale,animate?420:0);
  }
  const size=Math.max(fitScale,Math.min(Math.max(home.scale,origin.scale,close),
    (w-padX*2)/Math.max(1,x2-x1),(h-padY*2)/Math.max(1,y2-y1)));
  glideTo((w-(x1+x2)*size)/2,(h-(y1+y2)*size)/2,size,animate?420:0);
}

function refreshGuide(animate=true) {
  if (layerGuide.kind==='trade') {
    if (layerGuide.year!==year && tradeRoutes[layerGuide.index]?.voyage) layerGuide.index=null;
    layerGuide.year=year;
  }
  drawGuide();
  const {kind,routeIndex}=layerGuide;
  drawTradeRoutes();
  $('#routes .inspected')?.classList.remove('inspected');
  if (kind==='trade') $('#routes').children[routeIndex]?.classList.add('inspected');
  renderMarkers();
  describeLayers();
  frameGuide(animate);
}

// Opened from the key, the guide starts with the route that carried the most.
function busiestRoute() {
  if (tradeRoutes.some(route=>route.voyage===year)) return null;
  const load=route=>{
    const known=tradeTides.find(t=>t.name===route.name);
    return known?betweenYears(known.traffic,tradeYears,year):0;
  };
  const open=tradeRoutes.filter(route=>!route.voyage && (unstarted || (route.from<=year && year<=route.to)));
  return open.length?tradeRoutes.indexOf(open.reduce((a,b)=>load(b)>load(a)?b:a)):null;
}

function openGuide(kind,index=null) {
  if (originOf()) restoreMap(originOf());
  stop();
  cancelGlide();
  const origin=layerGuide?.origin || {left,topEdge,scale,fitScale,manualCamera,year,clock,hidden:card.hidden,width:innerWidth,height:innerHeight};
  const place=layerGuide?.city || current?.home || current?.city || clock?.item.home || clock?.item.city;
  let city=place && guideCityLocation(place)?place:'Florence';
  // Open on a city that has a figure to show.
  if (kind==='population') {
    const i=population.years.indexOf(populationDate());
    if (!cities.get(city)?.values[i]) city=population.cities.reduce((a,b)=>a.values[i]>=b.values[i]?a:b).name;
  }
  if (kind==='landscape' && index==null) index=nearestLandscape(city);
  if (kind==='resources' && index==null) index=nearestResource(city);
  if (kind==='trade' && index==null) index=busiestRoute();
  layerGuide={kind,origin,city,index,year};
  card.hidden=true;
  $('#layer-guide').hidden=false;
  $('main').dataset.guide=kind;
  for (const button of document.querySelectorAll('button[data-guide]')) {
    button.setAttribute('aria-expanded',String(button.dataset.guide===kind));
  }
  syncCaption();
  fit(false);
  refreshGuide(false);
  $('#guide-picker').focus({preventScroll:true});
}

function closeGuide(focus=true) {
  if (!layerGuide) return;
  const {origin,kind}=layerGuide;
  layerGuide=null;
  cancelGlide();
  const trigger=$(`button[data-guide="${kind}"]`);
  trigger.setAttribute('aria-expanded','false');
  $('#layer-guide').hidden=true;
  $('#guide-pin').hidden=true;
  $('#guide-partner').hidden=true;
  delete $('main').dataset.guide;
  $('#routes .inspected')?.classList.remove('inspected');
  if (kind==='trade') drawTradeRoutes();
  const same=origin.clock===clock && origin.year===year;
  if (same) card.hidden=origin.hidden;
  syncCaption();
  if (innerWidth!==origin.width || innerHeight!==origin.height) fit();
  else {
    ({left,topEdge,scale,fitScale,manualCamera}=origin);
    renderMarkers();
    if (!same && visibleBeat()) frameBeat(false);
  }
  describeLayers();
  if (focus) trigger.focus({preventScroll:true});
}

function chooseGuideCity(city) {
  layerGuide.city=city;
  layerGuide.relation=null;
  layerGuide.index=layerGuide.kind==='landscape'?nearestLandscape(city):layerGuide.kind==='resources'?nearestResource(city):null;
  refreshGuide();
}

function setupGuides() {
  for (const button of document.querySelectorAll('button[data-guide]')) {
    button.onclick=()=>layerGuide?.kind===button.dataset.guide?closeGuide():openGuide(button.dataset.guide);
  }
  $('#close-guide').onclick=()=>closeGuide();
  $('#guide-show').onclick=()=>{
    $(`#${guideLayers[layerGuide.kind]}`).click();
    $('#guide-picker').focus({preventScroll:true});
  };
  $('#guide-picker').onchange=e=>{
    if (!['landscape','trade','resources'].includes(layerGuide.kind)) return chooseGuideCity(e.target.value);
    layerGuide.index=Number(e.target.value);
    refreshGuide();
  };
  $('#layer-guide').onclick=e=>{
    const bar=e.target.closest('[data-population]');
    if (!bar && !e.target.closest('#guide-action')) return;
    const {kind,city}=layerGuide;
    closeGuide(false);
    if (kind==='population') compareEstimates(city,bar?Number(bar.dataset.population):populationDate());
    else if (kind==='borders') openCity(city);
  };
  map.addEventListener('click',e=>{
    if (!layerGuide) return;
    const pin=e.target.closest('button[data-city]');
    if (!pin) {
      if (layerGuide.kind==='trade' && !e.target.closest('button')) {
        const point=new DOMPoint(e.clientX,e.clientY).matrixTransform($('#overlay').getScreenCTM().inverse());
        const route=tradeRouteAt(point)?.parentElement;
        if (route) {
          layerGuide.index=[...$('#routes').children].indexOf(route);
          refreshGuide();
        }
      }
      return;
    }
    e.stopPropagation();
    const city=pin.dataset.city;
    if (guideCityLocation(city)) chooseGuideCity(city);
  },true);
}
