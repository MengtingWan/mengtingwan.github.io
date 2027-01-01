// The map shows one long change at a time: where people lived, where plague was reported, where
// armies fought. The story chooses which one leads, unless the reader holds one.
// A value read between two dated figures.
function between(figures,first,step,date) {
  const at=clampUnit((date-first)/(step*(figures.length-1)))*(figures.length-1),i=Math.min(figures.length-2,Math.floor(at));
  return figures[i]+(figures[i+1]-figures[i])*(at-i);
}
function betweenYears(figures,years,date) {
  const i=Math.max(0,Math.min(years.length-2,years.findLastIndex(y=>y<=date)));
  return figures[i]+(figures[i+1]-figures[i])*clampUnit((date-years[i])/(years[i+1]-years[i]));
}
const leaders=(pairs,least,figure=()=>'')=>pairs.filter(([,n])=>n>=least).sort((a,b)=>b[1]-a[1]).slice(0,3)
  .map(([name,n])=>`${flowPlace(name,year)} ${figure(n)}`.trim());

const clampUnit=n=>Math.max(0,Math.min(1,n));

const countLevel=n=>Math.log(1+n)/Math.log(31);
// Plague is shown by how many died, wherever historians can say. A count of reports would grow with the archives.
const tollIn=(from,to,date,span=1)=>date<from?clampUnit(1-(from-date)/.7):clampUnit(span-(date-to));
const sameSpot=(a,b,lat,lon)=>Math.hypot(a-lat,(b-lon)*.7)<.22;
const tollNow=(name,date)=>plagueTolls.filter(([town,,,from,to])=>town===name && date>=from && date<to+3).sort((a,b)=>b[3]-a[3])[0];
// A report comes in as its year arrives and leaves when the last of those years is over.
const counted=(y,date,span)=>y>date?clampUnit(1-(y-date)/.7):clampUnit(span-(date-y));
const spanWords=(date,span,from)=>{
  const first=Math.max(from,date-span+1);
  return first===date?String(date):`${first}–${date}`;
};

// Each change has one scale: `level` turns a figure into a place on it, `inks` gives the color there, and
// `ticks` are the figures named in the key. The map and its key are both drawn from these.
const tides={
  residents:{name:'Population'},
  culture:{
    name:'Culture',from:1300,title:date=>`Share of Europe’s artists and scholars, ${date}`,
    ticks:[1,3,6,10].map(n=>[`${n}%${n===10?'+':''}`,Math.sqrt(n/10)]),
    // Dusk falls on the map, and the cities where people were painting, writing and arguing light it.
    inks:[[0,26,20,38,.62],[.22,74,52,46,.56],[.5,206,140,50,.5],[.78,255,200,92,.56],[1,255,238,178,.74]],
    lead:date=>leaders(minds.map(([name,,,share])=>[name,between(share,1300,10,date)]),8,n=>`${Math.round(n/10)}%`),
    spots:date=>minds.map(([,lat,lon,share])=>[lat,lon,Math.sqrt(between(share,1300,10,date)/100)]),
    towns:date=>minds.map(([name,lat,lon,share])=>[name,lat,lon,between(share,1300,10,date)]).filter(([,,,n])=>n>=5)
  },
  printing:{
    name:'Printing',from:1450,to:1500,none:'No books are printed in Europe yet',
    title:date=>`Editions printed in each town by ${Math.min(date,1500)}`,
    ticks:[10,100,1000].map(n=>[n===1000?'1,000':String(n),Math.log10(1+n)/3.5]),
    // Ink spreads through the paper as more books are made.
    inks:[[0,74,124,206,0],[.1,70,118,204,.34],[.5,36,84,178,.66],[1,12,36,104,.94]],
    lead:date=>leaders(pressTowns.map(([name,,,,made])=>[name,betweenYears(made,pressYears,date)]),20,n=>format(Math.round(n))),
    spots:date=>pressTowns.filter(([,,,first])=>date>first-.7).map(([,lat,lon,first,made])=>
      [lat,lon,clampUnit((date-first+.7)/.7)*Math.log10(1+Math.max(1,betweenYears(made,pressYears,date)))/3.5]),
    towns:date=>pressTowns.map(([name,lat,lon,,made])=>[name,lat,lon,betweenYears(made,pressYears,date)]).filter(([,,,n])=>n>=1)
  },
  trade:{
    name:'Trade',from:1300,title:date=>`How busy trade was, ${date} (our estimate)`,
    ticks:['local','regional','major','leading'].map((word,i)=>[word,(i+1)/4]),
    inks:[[0,40,140,112,0],[.25,40,140,112,.3],[.5,24,122,96,.52],[.75,14,100,80,.72],[1,4,62,52,.92]],
    lead:date=>leaders(tradeHubs.map(([name,,,rank])=>[name,betweenYears(rank,tradeYears,date)]),3.4),
    towns:date=>tradeHubs.map(([name,lat,lon,rank])=>[name,lat,lon,betweenYears(rank,tradeYears,date)]).filter(([,,,n])=>n>=1.5),
    spots:date=>tradeHubs.map(([,lat,lon,rank])=>[lat,lon,betweenYears(rank,tradeYears,date)/4])
  },
  plague:{
    name:'Plague',from:1347,none:'No plague reports yet',
    title:date=>`Share of residents killed, ${spanWords(date,3,1347)}`,
    ticks:[['1 in 10',10],['1 in 4',25],['half',50]].map(([word,n])=>[word,n/60]),
    inks:[[0,98,90,82,0],[.17,92,82,76,.34],[.42,72,60,60,.54],[.83,42,32,37,.74],[1,26,18,23,.84]],
    // Two towns side by side share their color evenly. A death rate must not add up.
    even:true,
    spots:date=>plagueTolls.map(([,lat,lon,from,to,percent])=>[lat,lon,percent/60*tollIn(from,to,date,3)]),
    towns:date=>plagueTolls.filter(([,,,from,to])=>date>=from && date<to+3).map(([name,lat,lon,,,percent])=>[name,lat,lon,percent]),
    // A full dot where the toll is known, a hollow one where there is only a report.
    now:date=>{
      const known=plagueTolls.filter(([,,,from,to])=>date>=from && date<=to);
      return [...known.map(([,lat,lon])=>[lat,lon]),...plagueReports.filter(([lat,lon,years])=>years.includes(date) &&
        !known.some(([,a,b])=>sameSpot(a,b,lat,lon))).map(([lat,lon])=>[lat,lon,true])];
    },
    tally:(at,date)=>{
      const unknown=at.filter(([,,hollow])=>hollow).length;
      return unknown?`${unknown}${unknown<at.length?' more':''} ${unknown===1?'place':'places'} hit in ${date}, deaths unknown`:at.length?'':`No plague reported in ${date}`;
    }
  },
  war:{
    name:'War',from:1300,
    title:date=>`Battles & sieges within 100 km, ${spanWords(date,10,1300)}`,
    ticks:[1,3,10,30].map(n=>[n===30?'30+':String(n),countLevel(n)]),
    inks:[[0,226,120,84,0],[.2,222,104,70,.42],[.4,208,66,42,.6],[.7,172,30,22,.8],[1,96,8,12,.95]],
    counts:date=>battles.map(([y,lat,lon])=>[lat,lon,counted(y,date,10)]),
    now:date=>battles.filter(([y])=>y===date).map(([,lat,lon])=>[lat,lon]),
    tally:({length:n},date)=>n?`${n} ${n===1?'battle or siege':'battles and sieges'} in ${date}`:`No battle or siege recorded in ${date}`
  }
};

// Which change an event belongs to. Other events leave the map as it is.
const tideOf=(kind,date)=>(kind==='print' || kind==='book') && date>=1455 && date<=1500?'printing':({plague:'plague',war:'war',revolt:'war',people:'residents',art:'culture',building:'culture',music:'culture',
  book:'culture',learning:'culture',money:'trade',trade:'trade',journey:'trade'})[kind];
const tidePlans=new WeakMap();
// Read ahead, so that the map changes subject at a few well-chosen points and not with every card.
function tidePlan(items) {
  if (tidePlans.has(items)) return tidePlans.get(items);
  const wants=items.map(m=>tideOf(eventHeadline(m).kind,m.year)),plan=[];
  let lead='residents',held=0;
  wants.forEach((want,i)=>{
    const ahead=wants.slice(i,i+8),count=name=>ahead.filter(w=>w===name).length*(name==='culture'?.6:name==='trade'?.85:name==='printing'?1.1:1);
    if (want==='plague' && lead!=='plague') [lead,held]=['plague',0];
    else if (held>=(lead==='plague'?2:lead==='war'?6:12)) {
      const [best]=Object.keys(tides).filter(name=>name!=='plague').sort((a,b)=>count(b)-count(a));
      // Change only for something the coming events really are about, and only when one of them is here.
      if (best!==lead && want===best && count(best)>=2.4 && count(best)>count(lead)*1.2) [lead,held]=[best,0];
      else if (lead==='plague') [lead,held]=['residents',3];
    }
    held++;
    plan.push(lead);
  });
  tidePlans.set(items,plan);
  return plan;
}

let passage=null;
// The change the reader is holding, or 'story' to let the events choose.
let tideHeld='story';
function leadingTide() {
  if (passage) return passage.name;
  if (layerGuide?.kind==='population' || !activeHeat) return 'residents';
  if (tideHeld!=='story') return tideHeld;
  // The event keeps its map while its full account is open.
  if (clock && !unstarted && clock.item.year===year) return tidePlan(clock.items)[clock.index];
  if (!card.hidden && headlines[`${current?.year} ${current?.title}`]) return tideOf(eventHeadline(current).kind,year) || tideNamed || 'residents';
  // Between events, a chosen subject brings its own map.
  const subjects=unstarted?[]:activeSubjects(),topic=subjects.length===1 && tideOf({arts:'art',industry:'trade',politics:'war',tech:'print'}[subjects[0]],year);
  return topic || 'residents';
}

let tideShown=null,tideDate=null,tideFrame=null;
const tideInks=new Map();
function inkTable(name) {
  if (tideInks.has(name)) return tideInks.get(name);
  const {inks}=tides[name],table=new Uint8ClampedArray(1024);
  for (let i=0;i<256;i++) {
    const level=i/255,k=Math.max(1,inks.findIndex(([at])=>at>=level)),[from,...low]=inks[k-1],[to,...high]=inks[k];
    for (let c=0;c<4;c++) table[i*4+c]=(low[c]+(high[c]-low[c])*(level-from)/(to-from))*(c===3?255:1);
  }
  tideInks.set(name,table);
  return table;
}

const field=document.createElement('canvas');
[field.width,field.height]=[576,288];
function paintTide(name,date) {
  const canvas=$('#tide-wash'),context=canvas.getContext('2d'),{width,height}=field,{spots,counts,even}=tides[name];
  const total=new Float32Array(width*height),weight=even && new Float32Array(width*height),sum=even && new Float32Array(width*height);
  function spread(lat,lon,reach,add,level) {
    const [x,y]=project({lat,lon}),cx=(x+2560)/16-.5,cy=(y+1536)/16-.5;
    const right=Math.min(width-1,cx+reach),bottom=Math.min(height-1,cy+reach);
    for (let row=Math.max(0,Math.ceil(cy-reach));row<=bottom;row++) for (let col=Math.max(0,Math.ceil(cx-reach));col<=right;col++) {
      const far=Math.hypot(col-cx,row-cy)/reach;
      if (far>=1) continue;
      const at=row*width+col;
      if (!even) {
        total[at]+=add(far);
        continue;
      }
      const near=Math.exp(-5*far*far)*(1-far**6),share=near**6;
      total[at]=Math.max(total[at],near);
      weight[at]+=share;
      sum[at]+=share*Math.min(1,level);
    }
  }
  // Battles add up. One counts in full nearby, by half at 100 km and not at all beyond 170.
  if (counts) for (const [lat,lon,n] of counts(date)) {
    if (n>.01) spread(lat,lon,170*32768/40075/Math.cos(lat*Math.PI/180)/16,far=>{
      const t=clampUnit((far-.18)/.82);
      return n*(1-t*t*(3-2*t));
    });
  }
  // A city's own figure sets its color. Neighbors run together without adding up.
  else for (const [lat,lon,level] of spots(date)) {
    if (level>.03) spread(lat,lon,name==='printing'?11:15,far=>(Math.min(1,level)*Math.exp(-5*far*far)*(1-far**6))**4,level);
  }
  const table=inkTable(name),brush=field.getContext('2d'),image=brush.createImageData(width,height),colors=new Uint32Array(table.buffer);
  const pixels=new Uint32Array(image.data.buffer);
  for (let i=0;i<total.length;i++) {
    if (!total[i] && name!=='culture') continue;
    const level=counts?countLevel(total[i]):even?total[i]*sum[i]/weight[i]:Math.sqrt(Math.sqrt(total[i]));
    pixels[i]=colors[Math.min(255,Math.round(level*255))];
  }
  brush.putImageData(image,0,0);
  context.globalCompositeOperation='copy';
  context.drawImage(field,0,0,canvas.width,canvas.height);
  if (name!=='culture') {
    context.globalCompositeOperation='destination-in';
    context.drawImage(landMask(),0,0,canvas.width,canvas.height);
  }
  context.globalCompositeOperation='source-over';
}

// A dot for each place hit in the year itself, over the color of the years behind it.
function markNow(name,date) {
  const at=name && tides[name].now?.(Math.floor(date+.001)) || [];
  const draw=places=>places.map(([lat,lon])=>`M${project({lat,lon}).map(n=>n.toFixed(1)).join(' ')}h0`).join('');
  const [rim,dot,hole]=$('#tide-dots').children;
  for (const path of [rim,dot]) path.setAttribute('d',draw(at));
  hole.setAttribute('d',draw(at.filter(([,,hollow])=>hollow)));
}

// Where a change has places of its own, those are the ones the map names.
function tideTowns() {
  const name=activeHeat?leadingTide():'residents',at=tides[name]?.towns;
  if (!at) return new Map();
  if (!passage) return new Map(at(year).map(town=>[town[0],town]));
  // Over three centuries the same names stay put: every town that ever stood out.
  const peaks=new Map();
  for (let date=passage.from;date<=passage.to;date+=10) for (const town of at(date)) {
    if (!(peaks.get(town[0])?.[3]>=town[3])) peaks.set(town[0],town);
  }
  return new Map([...peaks].sort((a,b)=>b[1][3]-a[1][3]).slice(0,26));
}

// The same lanes as the route layer, plus the northern ones, drawn as wide as they were busy.
function paintLanes(date) {
  const lanes=$('#tide-routes');
  if (date==null) return lanes.replaceChildren();
  if (!lanes.childElementCount) {
    lanes.innerHTML=tradeTides.map(({name,points,land})=>{
      const known=tradeRoutes.find(route=>route.name===name);
      return points || known?tradePath({name:'·',points:points || known.points,land:land ?? known.land,offMap:known?.offMap}):'<g></g>';
    }).join('');
    for (const extra of lanes.querySelectorAll('.route-hit,circle,.route-ship')) extra.remove();
  }
  tradeTides.forEach(({traffic},i)=>{
    const busy=betweenYears(traffic,tradeYears,date);
    lanes.children[i].style.cssText=`--busy:${busy.toFixed(2)};opacity:${clampUnit(busy*.45).toFixed(2)}`;
  });
}

let landSheet=null;
function landMask() {
  if (landSheet) return landSheet;
  const wide=$('#climate-wash').width;
  landSheet=document.createElement('canvas');
  [landSheet.width,landSheet.height]=[768,384];
  const context=landSheet.getContext('2d'),image=context.createImageData(768,384);
  for (let row=0;row<384;row++) for (let col=0;col<768;col++) {
    image.data[4*(row*768+col)+3]=climateGrid[4*row*wide+4*col]?255:0;
  }
  context.putImageData(image,0,0);
  return landSheet;
}

function settleTide(name,date) {
  tideDate=date;
  paintTide(name,date);
  markNow(name,date);
  if (name==='trade') paintLanes(date);
  const label=$('#tide-year');
  if (label) label.textContent=tides[name].title(Math.floor(date+.001));
  const lead=$('#tide-lead');
  if (lead) lead.textContent=leadLine(name,date);
}

// The year runs on the map itself, so the change can be watched and not only compared.
function drawTide() {
  const name=leadingTide(),shown=!!activeHeat && name!=='none' && (name!=='residents' || showHeat()),wash=$('#tide-wash');
  const main=$('main'),before=main.dataset.tide;
  main.dataset.tide=shown?name:'';
  markTides(name,shown);
  drawHeat(shown && name==='residents');
  const lanes=shown && name==='trade';
  if (!lanes) paintLanes(null);
  else if (tideShown===name && !$('#tide-routes').childElementCount) paintLanes(tideDate);
  if (!shown || name==='residents') {
    cancelAnimationFrame(tideFrame);
    wash.classList.remove('shown');
    markNow(null);
    tideShown=tideDate=null;
    if (before!==main.dataset.tide) describeLayers();
    return;
  }
  const until=year;
  if (tideShown===name && tideDate===until) return;
  let since=tideShown===name?tideDate:Math.min(until,Math.max(tides[name].from,until-(name==='plague'?4:name==='war'?1:name==='printing'?8:30)));
  // Only playback runs through the years between. A reader who picks a year sees that year at once.
  if (!rolling && Math.abs(until-since)>3) since=until;
  cancelAnimationFrame(tideFrame);
  tideShown=name;
  tideDate=since;
  describeLayers();
  wash.classList.add('shown');
  if (passage) return settleTide(name,year);
  if (reducedMotion.matches || Math.abs(until-since)<.01) return settleTide(name,until);
  const start=performance.now(),span=Math.abs(until-since),duration=name==='plague' && span>2?Math.min(5200,1300*Math.min(span,4)):Math.min(2600,500+span*70);
  tideFrame=requestAnimationFrame(function run(now) {
    const t=clampUnit((now-start)/duration);
    settleTide(name,t===1?until:since+(until-since)*t);
    if (t<1) tideFrame=requestAnimationFrame(run);
  });
}

function leadLine(name,date) {
  const {now,tally}=tides[name],at=Math.floor(date+.001);
  if (tally) return tally(now(at),at);
  const names=tides[name].lead?.(date) || [];
  return names.length?`Most: ${names.join(', ')}`:'';
}

function tideKey() {
  const name=$('main').dataset.tide;
  if (!name || name==='residents') return heatKey();
  const {title,inks,ticks,none}=tides[name],date=Math.floor((tideDate ?? year)+.001);
  if (none && date<tides[name].from) return [`<span class="heat-key none-key"><b>${none}</b></span>`];
  const bar=inks.map(([at,r,g,b,a])=>`rgb(${r} ${g} ${b}/${a}) ${100*at}%`).join();
  return [`<span class="heat-key tide-key ${name}"><b id="tide-year">${title(date)}</b><i style="background:linear-gradient(90deg,${bar})"></i>${ticks.map(([word,at])=>
    `<small${at>.97?' class="end"':''} style="left:${(100*Math.min(1,at)).toFixed(1)}%">${word}</small>`).join('')}<em id="tide-lead">${leadLine(name,date)}</em></span>`];
}

// Lisbon to Constantinople and Lübeck to Sicily, with sea to spare below for the key.
function wideFrame() {
  const [west,north]=project({lat:55.4,lon:-11}),[east,south]=project({lat:34.4,lon:30.5});
  const w=map.clientWidth,h=map.clientHeight,size=Math.max(w/9216,h/4608,Math.min(w/(east-west),h/(south-north)));
  return {scale:size,left:w/2-(west+east)/2*size,topEdge:h/2-(north+south)/2*size};
}

// One change on its own, from its first year to its last, with the stories put aside.
function watchCenturies() {
  if (passage) return endPassage();
  if (tideHeld==='none') tideHeld='story';
  const chosen=leadingTide();
  stop();
  foldKey(false);
  passage={
    name:chosen,from:Math.max(storyStart,tides[chosen].from || 1300),to:tides[chosen].to || storyEnd,
    year,view:{left,topEdge,scale},byHand:manualCamera
  };
  $('main').classList.add('passing');
  $('#beat-note').inert=true;
  cancelGlide();
  manualCamera=true;
  year=passage.from;
  tideShown=tideDate=null;
  ({left,topEdge,scale}=wideFrame());
  renderMarkers();
  drawBoundaries();
  position();
  namePassage();
  const start=performance.now(),{from,to,name}=passage,pace=name==='printing'?280:85;
  let last=null;
  function run(now) {
    if (!passage) return;
    let date=Math.min(to,from+(now-start)/pace);
    if (reducedMotion.matches && date<to) date=Math.max(from,Math.floor(date/10)*10);
    if (date!==last) {
      const turned=Math.floor(date)!==Math.floor(last ?? -1);
      last=date;
      if (name!=='residents') settleTide(name,date);
      if (turned) {
        year=Math.floor(date);
        $('output').textContent=year;
        refreshResources();
        $('#cursor').style.left=`${(year-storyStart)/(storyEnd-storyStart)*100}%`;
        if (name==='residents') {
          if (!showHeat()) return endPassage();
          drawHeat(true);
          describeLayers();
        }
        if (year%5===0 || name==='war') drawBoundaries();
      }
    }
    if (date<to) passage.frame=requestAnimationFrame(run);
    else passage.rest=setTimeout(endPassage,4200);
  }
  passage.frame=requestAnimationFrame(run);
}

function endPassage(redraw=true) {
  if (!passage) return;
  const {frame,rest,view,byHand}=passage;
  cancelAnimationFrame(frame);
  clearTimeout(rest);
  year=passage.year;
  ({left,topEdge,scale}=view);
  manualCamera=byHand;
  passage=null;
  tideShown=tideDate=null;
  $('main').classList.remove('passing');
  namePassage();
  queueMicrotask(matchMusic);
  if (redraw!==false) update();
}

function namePassage() {
  const button=$('#tide-run'),words=passage?'Stop and go back to the story':'Watch it change, year by year';
  button.innerHTML=`${icon(passage?'pause':'play')}<span>${passage?'Stop':'See all years'}</span>`;
  button.title=words;
  button.setAttribute('aria-label',words);
  if (!passage) return setPlayButton(clock?.finished?'Replay':clock?'Resume':'Play');
  // One thing is running, so the main button stops that one thing.
  const main=$('#toggle');
  main.innerHTML=`${icon('pause')}<span>Stop</span>`;
  main.title=words;
  main.setAttribute('aria-label',words);
}

// The share who died, written beside a town's name while the plague map is up.
const tollFigure=name=>{
  const toll=$('main').dataset.tide==='plague' && !passage && tollNow(name,year);
  return toll?`${toll[5]}%`:'';
};

// A town's own part in the change, for the note that appears over it.
function tideCurve(name) {
  const main=$('main').dataset.tide;
  if (main==='plague') {
    const toll=tollNow(name,year),place=townNamed.get(name);
    if (toll) return {words:`About ${toll[5]} in 100 residents died of plague, ${toll[3]===toll[4]?toll[3]:`${toll[3]}–${toll[4]}`}`};
    return place && plagueReports.some(([lat,lon,years])=>years.includes(year) && sameSpot(lat,lon,place[1],place[2]))?{words:`Plague in ${year}, deaths unknown`}:null;
  }
  const row=(main==='culture'?minds:main==='printing'?pressTowns:main==='trade'?tradeHubs:[]).find(r=>r[0]===name);
  if (!row) return null;
  const at=main==='culture'?date=>between(row[3],1300,10,date):main==='trade'?date=>betweenYears(row[3],tradeYears,date):
    date=>date<row[3]?0:betweenYears(row[4],pressYears,date);
  const [from,to]=main==='printing'?[1450,1500]:[storyStart,storyEnd];
  const dates=Array.from({length:41},(_,i)=>from+(to-from)*i/40),values=dates.map(at);
  const high=Math.max(...values,main==='culture'?20:main==='trade'?4:50);
  const x=date=>(date-from)/(to-from)*150,y=n=>31-28*n/high,now=Math.min(to,Math.max(from,year));
  const line=values.map((n,i)=>`${x(dates[i]).toFixed(1)} ${y(n).toFixed(1)}`).join('L');
  const share=at(now)/10;
  const words=main==='culture'?share<.5?'Few known artists or scholars':`About ${Math.round(share)} in 100 of Europe’s known artists and scholars`:
    main==='printing'?at(now)<1?'No known printing yet':`About ${format(Math.max(1,Math.round(at(now))))} known editions`:
    ['Little known trade','A local market','A regional market','A major market','Among Europe’s busiest markets'][Math.round(at(now))];
  return {words,chart:`<svg class="tide-curve" viewBox="0 0 150 34" aria-hidden="true"><path class="under" d="M0 31L${line}L150 31Z"/><path d="M${line}"/><circle cx="${x(now)}" cy="${y(at(now))}" r="3"/></svg><i>${from}</i><i>${to}</i>`};
}

function holdTide(key) {
  const running=!!passage;
  if (running) endPassage();
  tideHeld=key;
  foldKey(false,true);
  // Choosing another change while one is running starts that one from the beginning.
  if (running && tides[key]) return watchCenturies();
  renderMarkers();
  describeLayers();
}

// On a small screen the key folds to one button. The keyboard follows it in and out.
function foldKey(open,follow=false) {
  const key=$('#map-key'),now=$('#tide-now'),was=key.classList.contains('open');
  key.classList.toggle('open',open);
  now.setAttribute('aria-expanded',String(open));
  if (!follow || was===open) return;
  (open?$('#tide-list [aria-pressed=true]') || $('#tide-list button'):now).focus({preventScroll:true});
}

let tideNamed=null,newsTimer=null;
function markTides(name,shown) {
  $('#tide-pick').hidden=$('#tide-now').hidden=!activeHeat;
  $('#tide-run').hidden=name==='none';
  $('#estimates').hidden=!shown || name!=='residents';
  $('#follow-route').hidden=!shown || name!=='trade';
  const held=tideHeld!=='story';
  for (const choice of $('#tide-list').children) {
    const on=shown && choice.dataset.tide===name,[button,off]=choice.children;
    button.setAttribute('aria-pressed',String(on));
    button.title=on && held?'On the map until you change it':'Keep this on the map';
    off.hidden=!on;
  }
  const story=$('#tide-story'),words=held?'Follow the story':'Following the story';
  story.setAttribute('aria-pressed',String(!held));
  if (story.dataset.words!==words) story.textContent=story.dataset.words=words;
  const now=$('#tide-now');
  if (now.dataset.name!==name) {
    now.dataset.name=name;
    now.firstElementChild.textContent=tides[name]?.name || 'Plain map';
  }
  if (unstarted || !shown || tideNamed===name) return;
  const first=tideNamed===null;
  tideNamed=name;
  if (!first && !held && !passage) announceTide(name);
}

// The map changes subject by itself, so it says so.
function announceTide(name) {
  const news=$('#tide-news'),key=$('#map-key');
  news.textContent=`Now showing: ${tides[name].name}`;
  key.classList.remove('changed');
  void key.offsetWidth;
  key.classList.add('changed');
  clearTimeout(newsTimer);
  newsTimer=setTimeout(()=>key.classList.remove('changed'),4200);
}

function setupTides() {
  $('#tide-run').onclick=watchCenturies;
  namePassage();
  $('#tide-list').innerHTML=Object.entries(tides).map(([key,{name}])=>`<span data-tide="${key}"><button>${name}</button><button class="tide-off" title="Take this off the map" aria-label="Take this off the map" hidden>×</button></span>`).join('');
  $('#tide-list').onclick=event=>{
    const button=event.target.closest('button');
    // A name keeps its map in place. The cross beside the lit one leaves the plain map.
    if (button) holdTide(button.matches('.tide-off')?'none':button.parentElement.dataset.tide);
  };
  $('#tide-story').onclick=()=>holdTide('story');
  $('#tide-now').onclick=()=>foldKey(true,true);
  document.addEventListener('pointerdown',event=>{
    if (!event.target.closest('#map-key')) foldKey(false);
  });
}
