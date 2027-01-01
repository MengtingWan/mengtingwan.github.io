// Visibility belongs to the map; the reader and timeline follow one source.
const inspecting=()=>network()?'abroad':layer==='compare'?'compare':'all';
const eventBackdrop=()=>inspecting()!=='all';
let eventTopic='all';
let eventFilter='all';
let contextEvents=[];
let contextPeriod;
let networkOrigin=null;
let comparisonOrigin=null;
let storyOrigin=null;
const originOf=()=>networkOrigin || comparisonOrigin || storyOrigin;

// Detail views can change the city, year and camera without replacing the reading position.
function mapSnapshot() {
  endPassage(false);
  return {
    layer,subtopic,year,unstarted,current,clock,followingPrint,panelClosed,localCity,
    left,topEdge,scale,manualCamera,fitScale,showChange,referenceYear,
    width:innerWidth,height:innerHeight,scroll:$('#detail').scrollTop,indicator:$('#indicator').value,
    items:onTimeline()?datedRecords():null
  };
}

function rememberNetworkOrigin() {
  if (layer!=='abroad' && !networkOrigin) networkOrigin=comparisonOrigin || mapSnapshot();
}

function leaveNetwork() {
  if (!networkOrigin) return;
  restoreMap(networkOrigin);
}

function restoreMap(origin) {
  stop();
  clock=origin.clock;
  followingPrint=origin.followingPrint;
  switchView(origin.layer,origin.subtopic);
  ({year,unstarted,current,panelClosed,localCity,showChange,referenceYear}=origin);
  $('#indicator').value=origin.indicator;
  manualCamera=true;
  frameChanged=false;
  ({left,topEdge,scale,fitScale}=origin);
  update();
  manualCamera=origin.manualCamera;
  markView();
  if (innerWidth!==origin.width || innerHeight!==origin.height) fit();
  $('#detail').scrollTop=origin.scroll;
  if (clock?.finished) setPlayButton('Replay');
}

function compareEstimates(place,date) {
  if (layer!=='compare') comparisonOrigin=networkOrigin || mapSnapshot();
  resetClock();
  followingPrint=false;
  switchView('compare');
  year=date;
  panelClosed=false;
  current={city:cities.has(place)?place:'Florence'};
  if (anchor.value===current.city) anchor.value=current.city==='Milan'?'Florence':'Milan';
  update();
}

function inspectLayer(key) {
  if (key==='all') openView(eventTopic,eventFilter);
  else openView(key);
}

function connectReader() {
  if (!current || card.hidden || tour) return;
  const detail=$('#detail');
  const thread=threadFor(current);
  if (thread?.record && thread.record!==current) {
    const back=document.createElement('button');
    back.className='thread-return';
    back.innerHTML=`<span><small>${thread.city} · ${thread.year}</small>${thread.title}</span>${icon('next')}`;
    back.onclick=()=>focusMoment(thread.record);
    detail.querySelector('article .source')?.after(back);
  }
  if (layer==='florence') return;
  const city=layer==='abroad'?flowHub:current.city;
  const links=networkSelection().filter(m=>touches(m,city));
  const events=eventBackdrop()?contextEvents:entries;
  const local=events.filter(m=>m.city===city);
  const date=populationDate();
  const populationValue=cities.get(city)?.values[population.years.indexOf(date)];
  const row=document.createElement('div');
  row.className='place-layers';
  function add(key,text,title) {
    const button=document.createElement('button');
    button.dataset.source=key;
    button.textContent=text;
    button.title=title;
    button.disabled=key===inspecting();
    button.onclick=()=>key==='compare'?compareEstimates(city,date):inspectLayer(key);
    row.append(button);
  }
  if (links.length) add('abroad',`${links.length} ${links.length===1?'link':'links'}`,`${city} · ${storySpan}`);
  if (local.length && (eventBackdrop() || storyMap())) {
    add('all',`${local.length} ${local.length===1?'event':'events'}`,`${city} · ${contextPeriod || $('#period').textContent}`);
  }
  if (populationValue!=null) add('compare',`${heatNumber(populationValue)} in ${date}`,`${city} · ${format(populationValue)} residents`);
  if (row.children.length>1) {
    const source=detail.querySelector('article > .source');
    if (source) source.after(row);
    else detail.append(row);
    if (row.querySelector('[data-source="all"]')) detail.querySelector('[data-place-events]')?.remove();
    if (row.querySelector('[data-source="compare"]')) detail.querySelector('.flow-actions [data-cities]')?.remove();
    if (row.querySelector('[data-source="compare"]')) $('#estimate').hidden=true;
  }
}

function setupLayers() {
  setupGuides();
  $('#study-back').onclick=()=>{
    restoreMap(originOf());
    map.focus({preventScroll:true});
  };
  document.addEventListener('keydown',event=>{
    if (event.key!=='Escape' || event.defaultPrevented || $('dialog[open]') || tour) return;
    if ($('#map-key.open')) foldKey(false,true);
    else if (layerGuide) closeGuide();
    else if (originOf()) $('#study-back').click();
    else if (!card.hidden && !$('#close-card').hidden && mainMap()) $('#close-card').click();
    else if (visibleBeat() && parchmentOpen) toggleCaption();
  });
  $('#population-display').onchange=()=>{
    drawPopulation();
    renderMarkers();
    describeLayers();
  };
  $('#map-switches').onchange=()=>{
    drawGeography();
    drawPopulation();
    describeLayers();
    if (layerGuide) refreshGuide(false);
    else renderMarkers();
  };
}

function populationRadius(value) {
  return Math.sqrt(value)*(mobile.matches ? .03 : .047);
}

// Use the same cities at every benchmark, not the changing coverage of a year.
const populationSample=population.cities.filter(city=>city.values.slice(0,dates.compare.length).every(Number.isFinite));
const sampleTotals=dates.compare.map((_,i)=>populationSample.reduce((sum,city)=>sum+city.values[i],0));

function drawPopulationTrend(item) {
  const button=$('#population-trend');
  button.hidden=layer!=='society';
  if (button.hidden) return;
  const city=cities.get(item?.home||item?.city);
  const values=(city?.values||sampleTotals).slice(0,dates.compare.length);
  const title=city?city.name:`${populationSample.length} cities`;
  const years=dates.compare;
  const index=years.indexOf(populationDate());
  const value=values[index],previous=values[index-1];
  const change=value!=null && previous>0?Math.round(100*(value-previous)/previous):null;
  const max=Math.max(...values);
  const points=years.map((t,i)=>[6+(t-storyStart)*188/(years.at(-1)-storyStart),values[i]==null?null:46-40*values[i]/max,i===index]);
  const delta=change==null?'':`${change>0?'+':''}${change}% since ${years[index-1]}`;
  const amount=value==null?'No estimate':format(value);
  const compact=value>=1000000?`${(value/1000000).toFixed(2)}m`:heatNumber(value);
  const description=`${title} · ${amount} in ${years[index]}${delta?' · '+delta:''}`;
  button.innerHTML=`<span class="population-title"><span>Population · </span>${title}</span>
    <span class="population-value">${compact} <small>${years[index]}</small></span>
    <svg viewBox="0 0 200 51" preserveAspectRatio="none" aria-hidden="true">
      <path d="M6 46H194" stroke="#235e7038"/>
      ${lineGraphic(points,'#b9a98b')}
      ${lineGraphic(points.slice(0,index+1),'var(--copper)')}
    </svg>
    <span class="population-caption">${delta||(value==null?'No estimate':'First available estimate')}</span>`;
  button.title=`${description}. ${city?'Open city view':'Compare individual cities'}`;
  button.setAttribute('aria-label',button.title);
  button.onclick=()=>{
    stop();
    if (city) return openCity(city.name);
    year=years[index];
    compareEstimates('Florence',year);
  };

}

function collectContextEvents() {
  if (!eventBackdrop()) {
    contextPeriod=null;
    contextEvents=[];
    return;
  }
  const topic=eventTopic;
  const [from,to]=timeWindow(topic);
  contextEvents=topicRecords(topic,eventFilter).filter(m=>m.year>=from && m.year<=to)
    .sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year));
  contextPeriod=`${from}–${to}`;
}

function describeLayers() {
  const rows=[];
  for (const button of document.querySelectorAll('button[data-guide]')) {
    button.disabled=!!tour || !mainMap() || !!beforeHomecoming;
  }
  $('#border-date').textContent=boundaryPeriod && `· ${boundaryPeriod}`;
  if (contextPeriod) rows.push(`<span class="event-key">Events · ${contextPeriod}</span>`);
  if (!unstarted && !followingPrint && layer==='tech' && year>=1465) rows.push(`<span class="press-key">${printCount(year)} ${printCount(year)===1?'town':'towns'} with printing by ${year}</span>`);
  rows.push(...tideKey());
  $('#layer-key').innerHTML=rows.join('');
  $('#layer-key').hidden=!rows.length;
  $('#scene').style.setProperty('--key-height',`${$('#map-key').offsetHeight}px`);
}

function contextPin(container,place,name,label,action) {
  const pin=document.createElement('button');
  const [x,y]=project(place);
  pin.dataset.x=x;
  pin.dataset.y=y;
  pin.dataset.city=name;
  pin.title=label;
  pin.setAttribute('aria-label',label);
  // Every city is also in City View, so minor dots stay out of the tab order.
  pin.dataset.minor=String(container.id==='context-population');
  pin.onclick=action;
  container.append(pin);
  return pin;
}

function drawContextMarkers() {
  const people=$('#context-population'),places=$('#context-places');
  people.replaceChildren();
  places.replaceChildren();
  // Towns are part of the map itself, whichever change is laid over it.
  if (activeHeat && !populationMap()) {
    const date=populationDate(),index=population.years.indexOf(date);
    const lit=tideTowns(),shaded=heatDate();
    for (const [name,lat,lon] of lit.values()) {
      if (cities.get(name)?.values[index]!=null || keyCities.includes(name)) continue;
      const pin=contextPin(people,{lat,lon},name,flowPlace(name,year),()=>cities.has(name) && openCity(name));
      previewPlace(pin,flowPlace(name,year),{year,title:''},1,name);
    }
    for (const [name,lat,lon,figures] of townCounts) {
      if (passage || lit.has(name) || cities.get(name)?.values[index]!=null) continue;
      const size=townSize(townNamed.get(name),shaded);
      if (size<20000 || keyCities.includes(name)) continue;
      const figure=figures[townYears.indexOf(date)];
      const text=`${flowPlace(name,year)} · ${figure>0?`${format(figure)} residents · ${date}`:`About ${format(Math.round(size/1000)*1000)} residents, estimated`}`;
      contextPin(people,{lat,lon},name,text,()=>cities.has(name) && openCity(name)).title=text;
    }
    for (const city of cities.values()) {
      const value=city.values[index];
      if (value==null || (cityLandscape() && keyCities.includes(city.name))) continue;
      const pin=contextPin(people,city,city.name,`${flowPlace(city.name,year)} · ${format(value)} residents · ${date}`,()=>{
        openCity(city.name);
      });
      previewPlace(pin,flowPlace(city.name,year),{year:date,title:`About ${format(value)} residents`},1);
    }
  }
  const item=eventConnection();
  const relation=selectedRelation();
  const lines=$('#flow-lines');
  lines.toggleAttribute('hidden',!item && !relation && layer!=='abroad');
  if (relation) {
    drawDiplomaticTie(relation);
  } else if (item) {
    const links=[item];
    const nodes=flowNodes(links);
    drawFlowLines(nodes,links,item.home);
    for (const {place,name,links:local} of nodes.values()) {
      contextPin(places,place,name,`${name} · ${local[0].year} · ${local[0].flow}`,
        ()=>openConnection(local[0],name)).className='connection-point';
    }
  } else if (layer!=='abroad') lines.replaceChildren();
  const seen=new Set();
  for (const m of contextEvents) {
    if (seen.has(m.city)) continue;
    seen.add(m.city);
    const pin=contextPin(places,m.place||cities.get(m.city),m.city,`${m.city} · ${m.year} · ${m.title}`,()=>{
      switchView(eventTopic,eventFilter);
      focusMoment(m);
    });
    pin.className='event-point';
    previewPlace(pin,m.city,m,1);
  }
}

function positionContext() {
  const width=map.clientWidth,height=map.clientHeight;
  for (const container of [$('#context-population'),$('#context-places')]) {
    for (const pin of container.children) {
      const x=left+pin.dataset.x*scale,y=topEdge+pin.dataset.y*scale;
      pin.style.left=`${x}px`;
      pin.style.top=`${y}px`;
      pin.tabIndex=pin.dataset.minor!=='true' && x>=0 && y>=0 && x<=width && y<=height?0:-1;
    }
  }
}
