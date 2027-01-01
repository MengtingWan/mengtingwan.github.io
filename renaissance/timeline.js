// The cursor identifies a record, not just a year: several can share a date.
let unstarted=true;
let clock=null;
let parchmentOpen=true;
let rolling=false;
const onTimeline=()=>!tour && narrative() && layer!=='florence' && !dailyQuestion() &&
  !guidedSelection() && ($('#indicator').hidden || $('#indicator').value==='events');
const visibleBeat=()=>!!clock && !tour && panelClosed && layer===clock.source && subtopic===clock.filter && year===clock.item.year;
// Use the closest benchmark, but never carry pre-plague figures past the Black Death.
const populationDate=()=>year<1348?1300:nearestDate(population.years.slice(1),year);
const scienceSelected=()=>layer==='tech' || (layer==='all' && Array.isArray(subtopic) && subtopic.includes('tech'));

function timeWindow(view) {
  if (unstarted) return [storyStart,storyEnd];
  const radius=windows[view]||0;
  if (onTimeline()) return [Math.max(1300,year-2*radius),year];
  return [Math.max(1300,year-radius),view in intervals?intervalEnd(year):Math.min(storyEnd,year+radius)];
}

const printYears=[...new Set(printing.places.map(p=>p.year))].map(date=>{
  const towns=printing.places.filter(p=>p.year===date);
  return {year:date,city:towns[0].name,place:towns[0],theme:'print',towns,
    title:towns.length===1?`Printing recorded in ${towns[0].name}`:`Printing recorded in ${towns.length} more towns`};
});
const censusYears=population.years.map((year,i)=>{
  const observed=population.cities.filter(p=>p.values[i]!=null);
  const city=observed.reduce((a,b)=>a.values[i]>=b.values[i]?a:b);
  return {year,city:city.name,theme:'people',place:city,
    title:`${city.name} · about ${city.values[i].toLocaleString('en-US')} residents`,count:observed.length};
});

// A subject, its seals and its map share one color: violet for people, green for trade, gold for
// culture, blue for print and science. Vermilion is kept for war and black for plague and loss.
const subjectInks={society:'#6a3684',industry:'#0e6854',arts:'#8a5f0e',tech:'#1d4a94',politics:'#575a5e'};
const subjectKinds={
  society:['life'],daily:['life'],farm:['farm'],industry:['trade','finance','farm'],
  economy:['trade','finance'],production:['technology'],tech:['technology','science','letters'],
  arts:['art','letters'],faith:[],politics:['war','rule','treaty'],quake:[]
};

// A combination travels with the view's filter, including in the saved playback cursor.
function activeSubjects(view=layer) {
  if (view==='abroad' && networkOrigin) {
    if (Array.isArray(networkOrigin.subtopic)) return networkOrigin.subtopic;
    const topic=topicFor(networkOrigin.layer);
    return topic==='all'?[]:[topic];
  }
  if (Array.isArray(subtopic)) return subtopic;
  if (view==='abroad' || view==='compare' || view==='print') {
    if (clock) {
      if (Array.isArray(clock.filter)) return clock.filter;
      view=clock.source;
    } else if (Array.isArray(eventFilter)) return eventFilter;
  }
  const topic=topicFor(view);
  return topic==='all'?[]:[topic];
}

function syncSubjects(view) {
  const selected=activeSubjects(view);
  for (const button of document.querySelectorAll('#topics button[data-layer]')) {
    const key=button.dataset.layer;
    button.setAttribute('aria-pressed',String(key==='all'?!selected.length:selected.includes(key)));
  }
}

function subjectLinks() {
  if (layer==='abroad') return networkSelection();
  if (followingPrint) return printingThread(cityConnections);
  const keys=Array.isArray(subtopic)?subtopic:[layer];
  return cityConnections.filter(m=>keys.some(key=>!subjectKinds[key] || subjectKinds[key].includes(m.kind)));
}

function eventConnection() {
  if (layerGuide || unstarted || network()) return null;
  const item=visibleBeat()?clock.item:current;
  return item?.home && cityConnections.includes(item)?item:null;
}

function datedRecords() {
  if (thread) return thread.items;
  if (layer==='abroad') return networkSelection();
  const items=[...selection(),...subjectLinks()];
  const includes=key=>layer===key || (layer==='all' && (!Array.isArray(subtopic) || subtopic.includes(key)));
  if (followingPrint || includes('tech')) items.push(...printYears);
  if (!followingPrint && includes('society')) items.push(...censusYears);
  const wholeStory=layer==='all' && !followingPrint && !Array.isArray(subtopic);
  return items.filter(m=>(layer==='quake' || playsOnTimeline(m)) && !(wholeStory && retold.has(`${m.year} ${m.title}`))).sort(chronological);
}

function readingTime(item) {
  if (!item) return 2500;
  const words=say(`${eventHeadline(item).text}`)+' '+say(eventCaption(item));
  return clamp(120*(chinese?words.length/2:words.split(/\s+/).length),1700,4800);
}

function beatDuration() {
  const item=clock?.item;
  const extended=item && (item.flow==='Portinari Triptych' || item.title==='The cathedral dome' || item.localRule || eventHeadline(item).major);
  const duration=extended?3650:2350;
  return (duration+(parchmentOpen?readingTime(item):0)+(clock?.moving?1100:0))/Number($('#clock-speed').value);
}

function chooseSubject(key) {
  if (networkOrigin) leaveNetwork();
  const selected=new Set(activeSubjects());
  if (key==='all') selected.clear();
  else if (!selected.delete(key)) selected.add(key);
  const keys=Object.keys(subjectInks).filter(k=>selected.has(k));
  $('#field').value='all';
  filterTimeline(keys.length===1?keys[0]:'all',keys.length>1?keys:'all',false);
}

function filterTimeline(view,filter,printing) {
  endPassage(false);
  if (layerGuide) closeGuide(false);
  const running=!!playTimer && !tour;
  const beginning=unstarted;
  thread=null;
  const item=clock?.item.year===year?clock.item:current;
  const camera={left,topEdge,scale,manualCamera};
  resetClock();
  followingPrint=printing;
  switchView(view,filter);
  unstarted=beginning;
  panelClosed=true;
  ({left,topEdge,scale}=camera);
  manualCamera=true;
  try {
    const items=datedRecords();
    if (!unstarted) {
      // Some subjects annotate a copy of the same event with a different kind.
      let index=item?.year===year?items.findIndex(m=>recordKey(m)===recordKey(item)):-1;
      if (index<0) index=items.findIndex(m=>m.year===year);
      if (index>=0) return showRecord(items,index,running);
    }
    current=null;
    update(true);
    const next=items.findIndex(m=>m.year>year);
    if (running && next>=0) scheduleRecord(items,next);
  } finally {
    manualCamera=camera.manualCamera;
    markView();
  }
}

function resetClock() {
  stop();
  clock=null;
  setPlayButton('Play');
}

function seekRecord(t) {
  if (networkOrigin?.items) leaveNetwork();
  const items=datedRecords();
  if (!items.length) return changeYear(t);
  const nearest=nearestDate(items.map(m=>m.year),t);
  showRecord(items,items.findIndex(m=>m.year===nearest),false);
}

function restoreClockView() {
  const followed=clock.thread;
  followingPrint=clock.printing;
  if (clock.source!==layer || clock.filter!==subtopic) switchView(clock.source,clock.filter);
  thread=followed;
}

// A nearby marker can predate the cursor when a filter leaves a gap.
function recordIndex(items) {
  const item=visibleBeat()?clock.item:current;
  return item?.year===year?items.indexOf(item):-1;
}

function adjacentIndex(items,index,direction) {
  if (index>=0) return index+direction;
  if (unstarted) return direction>0?0:-1;
  return direction>0?items.findIndex(m=>m.year>=year):items.findLastIndex(m=>m.year<year);
}

function stepRecord(direction) {
  endPassage(false);
  if (networkOrigin?.items) leaveNetwork();
  if (clock && !visibleBeat()) {
    const {items,index}=clock;
    restoreClockView();
    return showRecord(items,clamp(index+direction,0,items.length-1),false);
  }
  const running=!!playTimer;
  const items=datedRecords();
  const next=adjacentIndex(items,recordIndex(items),direction);
  if (next>=0 && next<items.length) showRecord(items,next,running);
}

function toggleClock() {
  if (passage) return endPassage();
  if (playTimer) return stop();
  if (networkOrigin?.items) leaveNetwork();
  if (clock) {
    const {items,index}=clock;
    if (focused() && !clock.finished) return scheduleRecord(items,index+1);
    restoreClockView();
    return showRecord(items,clock.finished?0:index,true);
  }
  const items=datedRecords();
  if (!items.length) return;
  const currentIndex=recordIndex(items);
  const index=currentIndex>=0?currentIndex:adjacentIndex(items,-1,1);
  showRecord(items,Math.max(0,index),true);
}

function showRecord(items,index,running) {
  stop();
  unstarted=false;
  exploring=false;
  const item=items[index];
  const started=!running && clock?.item===item?clock.started:performance.now();
  clock={items,index,item,source:layer,filter:subtopic,printing:followingPrint,thread,started};
  panelClosed=true;
  localCity=null;
  year=item.year;
  current=item;
  if (item.home) flowHub=item.home;
  rolling=running;
  update();
  rolling=false;
  if (!running) {
    setPlayButton('Resume');
    return;
  }
  scheduleRecord(items,index+1);
}

function scheduleRecord(items,next) {
  $('main').classList.add('clock-running');
  setPlayButton('Pause',true);
  playTimer=setTimeout(()=>{
    if (next<items.length) showRecord(items,next,true);
    else {
      stop();
      clock.finished=true;
      setPlayButton('Replay');
    }
  },beatDuration());
}

function readRecord() {
  if (!clock) return;
  const {item}=clock;
  stop();
  if (item.home) return openConnection(item,item.home);
  if (item.theme==='people'||item.theme==='print') {
    switchView(item.theme==='print'?'print':'compare');
    current={city:item.city};
    panelClosed=false;
    year=item.year;
    update();
  } else focusMoment(item);
}

function recordLabel(m) {
  if (m.home) return flowLabel(m);
  if (m.towns) return `${printCount(m.year)} printing towns`;
  if (m.theme==='people') return `${m.count} Italian cities`;
  return m.city;
}

// A record can belong to several filters. Its specific activity determines the
// ink and the caption used during playback, regardless of the selected filter.
const eventStyle=(title,symbol,subject)=>[title,symbol,subjectInks[subject],subject];
const eventTypes={
  life:eventStyle('Daily life','people','society'),people:eventStyle('Population','people','society'),
  faith:eventStyle('Religion','faith','society'),quake:eventStyle('Earthquake','quake','society'),
  crisis:eventStyle('Crisis','plague','society'),work:eventStyle('Production','production','industry'),
  farm:eventStyle('Food supply','life','industry'),trade:eventStyle('Trade','economy','industry'),
  finance:eventStyle('Banking','economy','industry'),culture:eventStyle('Culture','culture','arts'),
  painting:eventStyle('Painting','culture','arts'),building:eventStyle('Architecture','city','arts'),
  letters:eventStyle('Letters','book','arts'),music:eventStyle('Music','music','arts'),
  technology:eventStyle('Technology','tech','tech'),science:eventStyle('Science','tech','tech'),
  print:eventStyle('Printing','print','tech'),rule:eventStyle('Government','power','politics'),
  treaty:eventStyle('Diplomacy','treaty','politics'),war:eventStyle('Conflict','war','politics')
};

function eventType(item) {
  const kind=item.field || item.kind;
  if (kind==='art') return eventTypes.culture;
  if (kind) return eventTypes[kind];
  if (item.theme==='power') return eventTypes.rule;
  if (item.theme==='quake') return eventTypes.quake;
  if (item.loss) return eventTypes.crisis;
  if (production.includes(item)) return eventTypes.work;
  if (food.includes(item)) return eventTypes.farm;
  if (faith.includes(item)) return eventTypes.faith;
  if (businessKinds[item.year] && item.original) return eventTypes[businessKinds[item.year]];
  return eventTypes[item.theme];
}

function drawHistory() {
  const items=networkOrigin?.items || (visibleBeat()?clock.items:datedRecords());
  const index=recordIndex(items);
  drawPopulationTrend(items[index]);
  const frame=chartFrame(false,dates.all);
  const {x,w,h}=frame;
  const bins=Array.from({length:Math.ceil((storyEnd-storyStart)/5)},()=>[]);
  for (const m of items) bins[Math.min(bins.length-1,Math.floor((m.year-storyStart)/5))].push(m);
  // What people made rises above the line. What they endured hangs below it.
  const count=(bin,side)=>bin.filter(m=>experience(m)===side).length;
  const high=Math.max(1,...bins.map(bin=>bin.length-count(bin,'endured')));
  const low=Math.max(1,...bins.map(bin=>count(bin,'endured')));
  const step=(h-17)/(high+low),base=h-low*step,width=Math.max(1,w/bins.length-1.8);
  const graphic=bins.map((bin,i)=>{
    const date=storyStart+i*5;
    const made=count(bin,'made'),endured=count(bin,'endured'),other=bin.length-made-endured;
    const opacity=(unstarted ? 1 : date>year ? .38 : 1)*(inRenaissance(date)?1:.75);
    const bar=(side,y,n)=>n?`<rect class="${side}" x="${x(date)}" y="${y}" width="${width}" height="${n*step}" opacity="${opacity}"/>`:'';
    return bar('made',base-made*step-1,made)+bar('other',base-(made+other)*step-1,other)+bar('endured',base+1,endured);
  }).join('')+`<path class="waterline" d="M0 ${base}H${w}"/>`;
  const [from,to]=renaissance.map(x);
  const field=`<rect class="renaissance" x="${from}" y="-1" width="${to-from}" height="${h+1}"/>`;
  drawEras(frame);
  // A ruler's edge: a short mark every ten years, a long one every fifty.
  const marks=Array.from({length:Math.floor((storyEnd-storyStart)/10)+1},(_,i)=>storyStart+i*10)
    .map(date=>`<path class="rule${date%50?'':' long'}" d="M${x(date)} ${h}v${date%50?3:6}"/>`).join('');
  const item=items[index];
  const title=unstarted?(followingPrint?'The spread of printing':'Events by date'):item?`${eventType(item)[0]} · ${recordLabel(item)}`:`Records near ${year}`;
  present(frame,{title,unit:'',caption:'',graphic:field+graphic+marks,rows:[],preview:t=>{
    if (!items.length) return '';
    const m=items.reduce((a,b)=>Math.abs(a.year-t)<=Math.abs(b.year-t)?a:b);
    return `${m.year} · ${eventKinds[eventHeadline(m).kind][0]} · ${eventHeadline(m).text}`;
  }});
  $('#period').textContent=unstarted || index<0?`${items.length} records`:`${index+1} / ${items.length}`;
  $('#period').title=unstarted || index<0?'':`Event ${index+1} of ${items.length}`;
  const next=items[adjacentIndex(items,index,1)];
  $('#earlier').disabled=adjacentIndex(items,index,-1)<0;
  $('#later').disabled=!next;
  $('#toggle').disabled=!items.length;
  if (!clock && !next && items.length) setPlayButton('Replay');
  $('#later').title=next?`Next · ${next.year} · ${eventHeadline(next).text}`:'End of timeline';
}

function drawTimeEvidence() {
  const ink=$('#overview-evidence');
  ink.replaceChildren();
  if (!onTimeline() || unstarted || year<1465 || (!scienceSelected() && !clock?.item.towns)) return;
  for (const town of printing.places) {
    if (town.year>year) continue;
    const [x,y]=project(town);
    const point=document.createElementNS(ink.namespaceURI,'circle');
    point.setAttribute('cx',x);
    point.setAttribute('cy',y);
    point.setAttribute('class',town.year===year?'press-place first-press':'press-place');
    ink.append(point);
  }
}

// These marks accent a place, without implying a radius of damage or influence.
function eventGesture(symbol) {
  const gestures={
    war:'<path class="advance" d="M-41 -23L-7 -4M-41 -17L-12 -1M-25 -20L-7 -4L-29 -8"/><path class="advance" d="M41 23L7 4M41 17L12 1M25 20L7 4L29 8"/>',
    treaty:'<path class="trace" pathLength="1" d="M-38 14Q-22 27 0 14T38 14M-30 18l-5 -12M-23 19l-5 -12M30 18l5 -12M23 19l5 -12"/>',
    // An armillary sphere: meridian, equator, tropics and the band of the ecliptic.
    tech:'<g class="orbit" transform="rotate(23)"><circle r="31"/><path d="M0 -40V-31M0 31V40"/><ellipse rx="31" ry="8"/><path d="M-27 -15Q0 -8 27 -15M-27 15Q0 22 27 15"/><g transform="rotate(-23)"><ellipse rx="31" ry="10"/><ellipse rx="28" ry="7.5" stroke-width=".8"/></g></g>',
    culture:'<path class="trace" pathLength="1" d="M-31 15C-7 -44 46 -27 17 6S-25 19 -8 -3S38 -9 23 19"/>',
    city:'<path class="trace" pathLength="1" d="M-26 3H26M-19 3V-11Q-19 -30 0 -38Q19 -30 19 -11V3M-25 -11H25M0 -43V-7"/>',
    quake:'<path class="trace" pathLength="1" d="M-42 9L-16 3L-12 -5L-7 13L0 -22L7 8L15 -4L19 3L41 -6"/>',
    plague:'<circle class="veil" r="22" stroke-width="8" stroke-dasharray="1 3"/>',
    power:'<path class="trace" pathLength="1" d="M0 -23L19 -17V1Q17 17 0 25Q-17 17 -19 1V-17Z"/>'
  };
  const mark=gestures[symbol];
  return mark?`<svg class="gesture" viewBox="-45 -45 90 90" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round">${mark}</svg>`:'';
}

function toggleCaption() {
  if (!visibleBeat()) return;
  parchmentOpen=!parchmentOpen;
  exploring=false;
  syncCaption();
  renderForBeat();
  markEventState(clock.item);
  frameBeat();
  $(parchmentOpen?'#beat-card':'#show-event').focus({preventScroll:true});
}

function setupTimeline() {
  $('#beat-card').onclick=readRecord;
  $('#dismiss-event').onclick=$('#show-event').onclick=toggleCaption;
  $('#clock-speed').onchange=()=>{
    if (clock && playTimer) showRecord(clock.items,clock.index,true);
  };
}
