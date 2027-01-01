const $ = selector => document.querySelector(selector);
const map = $('#map');
const paper = $('#paper');
const markers = $('#markers');
const cityFont = getComputedStyle(markers).getPropertyValue('--display').trim();
// Labels are measured before they are placed, so place them again in the real type.
document.fonts.ready.then(()=>renderMarkers());
const card = $('aside');
const slider = $('#year');
const themes = {culture:'Art & ideas', life:'Daily life', power:'Politics', people:'Population', plague:'Plague reports', print:'Printing', wheat:'Wheat price',quake:'Earthquake'};
const cities = new Map([...population.cities,...comparisons].map(city => [city.name, city]));
const anchor=$('#anchor');
for (const city of [...cities.keys()].sort((a,b)=>a.localeCompare(b))) anchor.add(new Option(city,city));
anchor.value='Milan';
anchor.onchange=()=>{stop();select(current);if (manualCamera) frameSelection();};
const network = () => layer==='abroad'||layer==='florence';
const regional = () => network()||layer==='compare';
const populationMap = () => layer==='compare';
const mainMap = () => layer!=='florence';
const cityLandscape = () => !network() && !showChange && !beforeHomecoming && (storyMap() || populationMap());
const keyCities=['Florence','Venice','Milan','Rome','Naples','Genoa','Bologna','Palermo'];
const mobile = matchMedia('(max-width:865px)');
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const link = (url, name) => `<a class="source" href="${url}" target="_blank" rel="noopener">${name} ${icon('external')}</a>`;
// A record's own source first, then any others that bear it out.
const sourcesOf=item=>[link(item.url,item.source),...(item.also || []).map(more=>link(more.url,more.source))].join(' ');
const clamp = (n, min, max) => Math.max(min, Math.min(n, max));
const format = n => n.toLocaleString('en-US');
const signed = n => `${n>0?'+':''}${format(n)}`;
let year = 1300;
let layer = 'all';
let current = null;
const narrative = () => layer in windows;
const storyMap = () => narrative() && layer!=='quake';
let entries = [];
let localCity = null;
let panelClosed = true;
let showChange = false;
let scale, fitScale, left, topEdge;
let manualCamera=false;
let referenceYear;
let frameChanged=false;
let beforeHomecoming;

// Web Mercator pixels relative to the northwest corner of tile 60/44 at z7.
function project({lon, lat}) {
  return [1024 + lon * 32768 / 360, 5120 - Math.asinh(Math.tan(lat * Math.PI / 180)) * 32768 / (2 * Math.PI)];
}

const homePoint=cities.get(homecoming.city), squarePoint=cities.get(procession.city);
const [homeX,homeY]=project(homePoint), [squareX,squareY]=project(squarePoint);
const separation=$('#separation');
const radians=Math.PI/180;
const distanceKm=6371*Math.acos(Math.sin(homePoint.lat*radians)*Math.sin(squarePoint.lat*radians)
  +Math.cos(homePoint.lat*radians)*Math.cos(squarePoint.lat*radians)*Math.cos((squarePoint.lon-homePoint.lon)*radians));
separation.innerHTML=`<span>${Math.round(distanceKm)} km<small>straight line</small></span>`;

function followJacopo() {
  stop();
  if (layer!=='all') switchView('all');
  const view={left,topEdge,scale};
  focusMoment(homecoming);
  beforeHomecoming=view;
  $('main').classList.add('home-view');
  separation.hidden=false;
  frameHomecoming();
}

function frameHomecoming() {
  const width=map.clientWidth;
  const height=mobile.matches && card.offsetWidth>=map.clientWidth?
    card.getBoundingClientRect().top-map.getBoundingClientRect().top:map.clientHeight;
  scale=clamp(width*.6/(squareX-homeX),fitScale,3);
  left=width/2-(homeX+squareX)*scale/2;
  topEdge=height/2-(homeY+squareY)*scale/2;
  renderMarkers();
}

function leaveHomecoming() {
  if (!beforeHomecoming) return;
  ({left,topEdge,scale}=beforeHomecoming);
  beforeHomecoming=null;
  $('main').classList.remove('home-view');
  separation.hidden=true;
}

for (const [text, lon, lat, angle, region] of [
  ['Adriatic Sea', 15.05, 43.08, 33], ['Tyrrhenian Sea', 11.85, 39.7, -12],
  ['Ionian Sea', 18.6, 38.2, -30], ['Ligurian Sea', 7.65, 42.91, -6],
  ['Alps', 10.1, 46.77, -4, true], ['Sardinia', 8.94, 40.2, -80, true],
  ['Corsica', 9.08, 42.16, -80, true], ['Sicily', 14.16, 37.39, -7, true]
]) {
  const [x, y] = project({lon, lat});
  const name = document.createElement('span');
  name.className = region ? `landmark region ${text.toLowerCase()}` : 'landmark';
  name.style.cssText = `left:${x}px;top:${y}px;transform:translate(-50%,-50%) rotate(${angle}deg)`;
  if (region) name.textContent=text;
  else {
    name.dataset.sea=text;
    name.innerHTML=seaInscription(text);
  }
  paper.append(name);
}

function cameraHome(europe=layer==='abroad') {
  const w=map.clientWidth,h=map.clientHeight;
  const pad=mobile.matches?Math.min(32,h*.14):48;
  const height=Math.max(80,h-2*pad);
  const s=europe?Math.min((w-44)/2040,height/1670):Math.min((w-46)/1000,height/1140);
  const size=Math.max(w/9216,h/4608,s);
  return {scale:size,left:w/2-(europe?1950:2120)*size,top:h/2-(europe?475:890)*size};
}

// Keep a fixed regional frame until a selected pair actually crosses its edge.
function frameSelection(animate=true) {
  if (!current || !mainMap() || tour || beforeHomecoming) return;
  const links=layer==='abroad';
  const comparison=layer==='compare';
  if (!links && !comparison) {
    if (!manualCamera) {
      const home=cameraHome();
      glideTo(home.left,home.top,home.scale,animate?480:0);
    }
    return;
  }
  const points=[project(current.place || cities.get(current.city))];
  if (links) points.push(project(cities.get(current.home)));
  if (comparison) points.push(project(cities.get(anchor.value)));
  const w=map.clientWidth,h=map.clientHeight;
  const padX=Math.min(w*.18, mobile.matches?42:65);
  const padY=Math.min(h*.24, mobile.matches?32:45);
  // Keep both places clear of the zoom controls.
  const controls=$('#zoom');
  const padRight=controls.offsetWidth && controls.offsetHeight>controls.offsetWidth?Math.max(padX,w-controls.offsetLeft+34):padX;
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const x1=Math.min(...xs),x2=Math.max(...xs),y1=Math.min(...ys),y2=Math.max(...ys);
  const abroad=links || points.some(([x,y])=>x<1500 || x>2800 || y<230 || y>1550);
  const home=manualCamera?{left,top:topEdge,scale}:cameraHome(abroad);
  const size=Math.max(fitScale,Math.min(home.scale,(w-padX-padRight)/Math.max(1,x2-x1),(h-2*padY)/Math.max(1,y2-y1)));
  const x=clamp(w/2+(home.left-w/2)*size/home.scale,padX-x1*size,w-padRight-x2*size);
  const y=clamp(h/2+(home.top-h/2)*size/home.scale,padY-y1*size,h-padY-y2*size);
  glideTo(x,y,size,animate?480:0);
}

function fit(repaint=true) {
  overhang=edgeNow=0;
  if (cardSpot) placeCard();
  cancelGlide();
  manualCamera=false;
  frameChanged=false;
  leaveHomecoming();
  const w = map.clientWidth, h = map.clientHeight;
  if (mainMap()) {
    const home=cameraHome();
    fitScale=Math.max(w/9216,h/4608,Math.min((w-(mobile.matches?64:138))/3680,(h-64)/2620));
    scale=home.scale;
    left=home.left;
    topEdge=home.top;
  }
  if (layer==='florence') {
    const points=florenceStory.items.map(m=>project(m.place));
    const xs=points.map(p=>p[0]), ys=points.map(p=>p[1]);
    const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
    const padding=mobile.matches?70:152;
    scale=fitScale=Math.max(w/9216,h/4608,Math.min((w-138)/(maxX-minX),(h-padding)/(maxY-minY)));
    left=(w-(minX+maxX)*scale)/2;
    topEdge=(h-(minY+maxY)*scale)/2-(mobile.matches?0:12);
    // Florence’s own label hangs below its marker.
    const [,home]=project(cities.get('Florence'));
    topEdge=Math.min(topEdge,h-46-home*scale);
  }
  if (repaint) {
    renderMarkers();
    if (layerGuide) frameGuide(false);
    else if (visibleBeat()) frameBeat(false);
    else frameSelection(false);
  }
}

function skylineRadius(width) {
  return Math.min(width<380?19:width<480?23:38,scale*74);
}

function position() {
  $('#map-tip').hidden=true;
  left = clamp(left,map.clientWidth-overhang-6656*scale,2560*scale);
  topEdge = clamp(topEdge,map.clientHeight-mapSlack()-3072*scale,1536*scale);
  paper.classList.toggle('wide-scale',scale<.3);
  paper.classList.toggle('close-scale',scale>.95);
  if (cityLandscape()) {
    markers.style.setProperty('--town-width',`${2*skylineRadius(map.clientWidth)}px`);
    markers.style.setProperty('--town-ink',clamp((scale-.18)/.10,0,1));
    markers.classList.toggle('distant',scale<=.18);
  }
  if (mainMap()) {
    for (const button of $('#extent').children) {
      const frame=cameraHome(button.dataset.area==='europe');
      button.setAttribute('aria-pressed',String(Math.abs(scale-frame.scale)<.001 && Math.abs(left-frame.left)<1 && Math.abs(topEdge-frame.top)<1));
    }
  }
  paper.style.transform = `translate(${left}px, ${topEdge}px) scale(${scale})`;
  if ($('#flow-lines').childElementCount) positionFlows();
  positionContext();
  drawNeatline();
  if (beforeHomecoming) {
    separation.style.left=`${left+homeX*scale}px`;
    separation.style.top=`${topEdge+homeY*scale}px`;
    separation.style.width=`${Math.hypot(squareX-homeX,squareY-homeY)*scale}px`;
    separation.style.transform=`rotate(${Math.atan2(squareY-homeY,squareX-homeX)}rad)`;
  }
  paper.style.setProperty('--unit',`${1/scale}px`);
  paper.style.setProperty('--inverse',1/scale);
  const latitude=Math.atan(Math.sinh((5120-(map.clientHeight-32-topEdge)/scale)*2*Math.PI/32768));
  const pxPerKm=scale*32768/(40075*Math.cos(latitude));
  const km=[10,20,50,100,200,500,1000].find(n=>pxPerKm*n>=52) || 1000;
  $('#scale').style.width=`${km*pxPerKm}px`;
  $('#scale').textContent=`${km} km`;
  $('#minus').disabled = scale <= fitScale;
  $('#plus').disabled = scale >= 3;
  const width=map.clientWidth,height=map.clientHeight;
  for (const marker of markers.children) {
    const x=left+Number(marker.dataset.x)*scale,y=topEdge+Number(marker.dataset.y)*scale;
    marker.style.left=`${x}px`;
    marker.style.top=`${y}px`;
    if (marker.classList.contains('marker')) marker.hidden=x<0 || y<0 || x>width || y>height;
    if (marker.classList.contains('selected')) {
      $('#city-light').style.left=marker.style.left;
      $('#city-light').style.top=marker.style.top;
    }
  }
  positionCityLinks();
  positionStateNames();
  positionBeat();
  positionLandscapes();
  positionResources();
  markView();
  if (layerGuide) positionGuidePin();
}

function zoom(factor, x = map.clientWidth / 2, y = map.clientHeight / 2, repaint = true) {
  cancelGlide();
  manualCamera=true;
  if (playTimer && !tour) stop();
  explore();
  const next = clamp(scale * factor, fitScale, 3);
  left = x - (x - left) * next / scale;
  topEdge = y - (y - topEdge) * next / scale;
  scale = next;
  position();
  if (repaint) renderMarkers();
}

function place(el, x, y) {
  el.dataset.x = x / scale;
  el.dataset.y = y / scale;
  markers.append(el);
}

function previewPlace(button,name,item,count,town=name) {
  const tip=$('#map-tip');
  const reveal=()=>{
    if (drag || item===current && !card.hidden) return;
    const x=button.offsetLeft, y=button.offsetTop;
    tip.replaceChildren();
    const curve=tideCurve(town);
    const heading=document.createElement('strong');
    heading.textContent=`${name} · ${passage?year:item.year}`;
    const label=document.createElement('span');
    label.textContent=(item.year && item.title && item.theme && eventHeadline(item).text) || item.title || item.label || (item.value==null?'':`${format(item.value)} residents`);
    tip.append(heading);
    if (label.textContent && !passage && !(curve && item.title==='Explore the city')) tip.append(label);
    if (count>1 && !passage) {
      const extra=document.createElement('small');
      extra.textContent=`${count} ${layer==='abroad'?'links':'stories'} in this period`;
      tip.append(extra);
    }
    if (layer==='all' && !curve) {
      const topics=cityTopics(name);
      if (topics.length) {
        const extra=document.createElement('small');
        extra.textContent=topics.map(t=>t.name).join(' · ');
        tip.append(extra);
      }
    }
    if (activeHeat && !curve && cities.has(name) && item.theme!=='people' && !button.closest('#context-population')) {
      const value=document.createElement('small');
      value.textContent=populationLabel(name);
      tip.append(value);
    }
    if (curve) {
      const words=document.createElement('small'),chart=document.createElement('div');
      words.textContent=curve.words;
      tip.append(words);
      if (curve.chart) {
        chart.innerHTML=curve.chart;
        chart.className='tide-chart';
        tip.append(chart);
      }
    }
    if (button.dataset.state) {
      const state=document.createElement('small');
      state.textContent=`${button.dataset.state} · ${boundaryPeriod}`;
      tip.append(state);
    }
    tip.hidden=false;
    tip.style.left=`${clamp(x-tip.offsetWidth/2,8,map.clientWidth-tip.offsetWidth-8)}px`;
    tip.style.top=`${y>tip.offsetHeight+60?y-tip.offsetHeight-54:Math.min(y+38,map.clientHeight-tip.offsetHeight-8)}px`;
  };
  button.onpointerenter=e=>{if (e.pointerType==='mouse') reveal();};
  button.onfocus=()=>{if (button.matches(':focus-visible')) reveal();};
  button.onpointerleave=button.onblur=()=>{tip.hidden=true;};
}

// A place never moves to make room for its label. Only the lettering changes sides.
function placeEvent(button,items,x,y,chosen,landmark,occupied) {
  const item=chosen?current:items[0];
  const name=item.city;
  const links=layer==='all' && !tour && name==='Florence'?florenceLinks():[];
  const mobileView=mobile.matches;
  const large=!cityLandscape() && (landmark || (chosen && !item.loss && layer!=='politics'));
  const extent=large?(mobileView?25:34):7;
  pointCheck.font=cityLandscape()?`500 ${mobileView?11:12}px ${cityFont}`:`600 ${mobileView?large?14:12:large?15:13}px ${cityFont}`;
  const half=pointCheck.measureText(say(name)).width/2+(chosen?10:5)+(links.length?9:0);
  const distance=large?17:15;
  const offset=large?extent+2:10;
  const slots=[[0,distance],[half+offset,0],[-half-offset,0],[0,-extent-13],[half+6,16],[-half-6,16],[0,25],[0,-extent-22]];
  const slot=slots.find(([dx,dy])=>{
    const box={x:x+dx-half,r:x+dx+half,y:y+dy-11,b:y+dy+11};
    if (box.x+left<3 || box.r+left>map.clientWidth-3 || box.y+topEdge<4 || box.b+topEdge>map.clientHeight-4) return false;
    if (occupied.some(b=>b.city!==name && box.x<b.r && box.r>b.x && box.y<b.b && box.b>b.y)) return false;
    occupied.push(box);
    return true;
  });
  const [dx,dy]=slot || slots[0];
  button.classList.add('event',item.loss?'crisis':'discovery');
  if (chosen && visibleBeat() && !layerGuide) button.classList.add('featured-city');
  if (large) button.classList.add('landmark-pin');
  button.dataset.layer=item.loss?'loss':studyFor(item);
  button.setAttribute('aria-label',`${name}: ${items.length} ${items.length===1?'story':'stories'}`);
  const symbol=large ? emblem(name) : '';
  button.innerHTML=`${symbol}<i></i><b style="left:calc(50% + ${dx}px);top:calc(50% + ${dy}px)" ${slot||chosen?'':'hidden'}>${name}</b>`;
  if (links.length) {
    button.querySelector('b').insertAdjacentHTML('beforeend',icon('links'));
    button.setAttribute('aria-label',`${button.getAttribute('aria-label')}, ${links.length} links`);
  }
  place(button,x,y);
}

function heatNumber(value) {
  if (value==null) return '—';
  return value>=1000?`${Number((value/1000).toFixed(1))}k`:String(value);
}

// Reserve each skyline and its lettering before placing secondary towns.
function labelCities(groups) {
  const pins=new Map([...markers.children].map(pin=>[pin.dataset.city,pin]));
  const names=new Set(keyCities);
  if (populationMap()) {
    names.add(current?.city);
    if (layer==='compare') names.add(anchor.value);
  }
  const boxes=[];
  const w=map.clientWidth,h=map.clientHeight;
  const compact=scale<.31 && w>=300 && h>=160;
  const townRadius=scale<=.18?7:skylineRadius(w);
  const note=$('#beat-note:not([inert])');
  for (const control of [$('#zoom'),$('#map-key'),$('#extent'),$('#scale'),$('#cartouche'),note]) {
    if (!control?.offsetWidth) continue;
    boxes.push({x:control.offsetLeft,y:control.offsetTop,r:control.offsetLeft+control.offsetWidth,b:control.offsetTop+control.offsetHeight});
  }
  for (const box of resourceBoxes()) boxes.push({x:box.left,y:box.top,r:box.right,b:box.bottom});
  // A name pushed out from under the event card would float far from its city.
  const covered=(x,y)=>!!note?.offsetWidth && x>note.offsetLeft && x<note.offsetLeft+note.offsetWidth && y>note.offsetTop && y<note.offsetTop+note.offsetHeight;
  const overlaps=box=>boxes.some(p=>box.x<p.r && box.r>p.x && box.y<p.b && box.b>p.y);
  if (focused()) {
    const [u,v]=beatPlaces(clock.item)[0],x=u*scale+left,y=v*scale+topEdge;
    boxes.push(sealHangs(y,x)?{x:x-32,y:y-6,r:x+32,b:y+78}:{x:x-32,y:y-78,r:x+32,b:y+6});
  }
  const points=[...names].filter(name=>cities.has(name)).map(name=>{
    const [u,v]=project(cities.get(name));
    const x=u*scale+left,y=v*scale+topEdge;
    const mark=keyCities.includes(name);
    const featured=!layerGuide && visibleBeat() && (name===clock.item.city || name===clock.item.home);
    const span=mark?townRadius*1.18:7;
    boxes.push({x:x-span,y:y-span,r:x+span,b:y+7});
    return {name,x,y,featured,span};
  });
  pointCheck.font=`600 ${mobile.matches?13:14}px ${cityFont}`;
  // Give a featured smaller town the same choice of label positions as the eight skylines.
  let subject=markers.querySelector('.event.featured-city');
  // A journey's own place may already have a pin from another event. That name becomes the one in question.
  if (focused() && clock.item.home) {
    const seat=arrives(clock.item)?clock.item.home:clock.item.city;
    if (subject?.dataset.city!==seat && !names.has(seat) && pins.has(seat)) {
      subject?.classList.remove('featured-city');
      subject=pins.get(seat);
      subject.classList.add('featured-city');
    }
  }
  // Towns known only from the printing list have no pin of their own.
  if (!subject && focused() && clock.item.towns && !names.has(clock.item.city)) {
    const [x,y]=project(clock.item.place);
    subject=pins.get(clock.item.city) || document.createElement('button');
    subject.className='marker event featured-city';
    subject.innerHTML='<i></i><b></b>';
    subject.lastChild.textContent=clock.item.city;
    Object.assign(subject.dataset,{city:clock.item.city,x,y});
    subject.onclick=()=>openCity(clock.item.city);
    markers.append(subject);
    pins.set(clock.item.city,subject);
    place(subject,x*scale,y*scale);
  }
  if (subject && !names.has(subject.dataset.city)) {
    const x=left+subject.dataset.x*scale,y=topEdge+subject.dataset.y*scale;
    points.push({name:subject.dataset.city,x,y,
      featured:true,span:10,secondary:true});
  }
  // The place in question gets its name first. Others fit around it, or wait for a closer view.
  points.sort((a,b)=>Number(b.featured)-Number(a.featured));
  for (const {name,x,y,featured,span,secondary} of points) {
    let pin=pins.get(name);
    const amount=showResidents()?heatTotals.get(name):null;
    const estimate=activeHeat?populationLabel(name):'';
    const local=groups.get(name)?.[0];
    if (!pin) {
      pin=document.createElement('button');
      pin.className='marker reference';
      pin.classList.toggle('selected',populationMap() && name===current?.city);
      pin.dataset.city=name;
      pin.innerHTML='<i></i><b></b>';
      pin.onclick=()=>openCity(name);
      pin.setAttribute('aria-label',`${name}: city view`);
      previewPlace(pin,name,{year,title:'Explore the city'},1);
      place(pin,x-left,y-topEdge);
    }
    if (!secondary) pin.classList.add('key-city');
    pin.classList.toggle('featured-city',featured);
    if (keyCities.includes(name)) {
      pin.classList.add('engraved-city');
      pin.insertAdjacentHTML('afterbegin',settlement(name,year,amount??null));
      if (layer==='politics' && boundaryPeriod) {
        const state=mappedState(cities.get(name),year);
        if (state) {
          pin.dataset.state=state;
          const pigment=stateColor(cities.get(name),year) || '#887244';
          pin.querySelector('.settlement').insertAdjacentHTML('beforeend',`<path d="M7 19V3" fill="none"/>
            <path d="M7 3Q12 1 19 4L16 7L19 10Q13 7 7 9Z" fill="${pigment}" stroke-width=".85"/>`);
        }
      }
      if (name==='Venice' && visibleBeat() && year===1797 && clock.item.city===name && clock.item.localRule) {
        pin.classList.add('venice-transfer');
      }
      if (name==='Florence' && visibleBeat() && year===1436 && clock.item.city===name) pin.classList.add('dedication');
    }
    const label=pin.querySelector('b');
    const showMark=!secondary && !compact && !mobile.matches && layer!=='all' && !!local && !populationMap();
    if (secondary) pointCheck.font=`500 ${mobile.matches?11:12}px ${cityFont}`;
    const toll=tollFigure(name);
    const measurement=toll?{width:toll.length*8,html:`<span class="resident-count" aria-hidden="true">${toll}</span>`}:
      amount!=null && !secondary && showFigures()?residentMark(amount):null;
    if (featured && visibleBeat()) pointCheck.font=`750 17px ${cityFont}`;
    const nameWidth=pointCheck.measureText(say(name)).width*1.1+(showMark?20:0);
    pointCheck.font=`600 ${mobile.matches?13:14}px ${cityFont}`;
    const width=measurement?.width || 0;
    const half=Math.ceil(Math.max(nameWidth,width)/2)+(featured?14:6);
    const onLeft=secondary?x<w/2:['Milan','Genoa','Florence','Rome','Palermo'].includes(name);
    const side=onLeft?-1:1;
    // Beside the seal, a name has to clear the wax as well as the skyline.
    const d=(half+(featured && focused()?Math.max(span,33):span)+2)*side;
    const above=-span-15;
    function fitLabel(clearance,extra) {
      const beside=[[d,-5],[-d,-5],[0,above-clearance+12]];
      const slots=featured && focused()
        ?[...(sealHangs(y,x)?[]:[[0,19],[0,24]]),...beside,[d,-20],[-d,-20]]
        :[[d,-5],[d,13],[d,-17],...beside,[0,clearance+9],[-d,-17],[-d,17],[0,34],
          [d,-31],[-d,-31],[d,31],[-d,31],[d,-44],[-d,44],[half*side,above],[-half*side,above]];
      return slots.find(([dx,dy])=>{
        const box={x:x+dx-half,r:x+dx+half,y:y+dy-clearance,b:y+dy+clearance+extra};
        if (box.x<14 || box.r>w-14 || box.y<13 || box.b>h-13 || overlaps(box)) return false;
        boxes.push(box);
        return true;
      });
    }
    // The place in question is always named, even in a crowd. Its neighbors then give way.
    function lastResort() {
      const dy=focused() && sealHangs(y,x)?-17:24;
      // Near the side of the map the name slides inward, so none of it is cut off or lies under the buttons.
      let dx=clamp(x,(focused()?openMap().x:0)+half+6,w-half-4)-x;
      const button=[$('#zoom'),$('#map-key'),$('#extent')].find(el=>el.offsetWidth && y+dy+12>el.offsetTop && y+dy-12<el.offsetTop+el.offsetHeight
        && x+dx+half>el.offsetLeft && x+dx-half<el.offsetLeft+el.offsetWidth);
      if (button) {
        const past=x<button.offsetLeft?button.offsetLeft-half-x:x>button.offsetLeft+button.offsetWidth?button.offsetLeft+button.offsetWidth+half-x:dx;
        if (Math.abs(past)<half && x+past>=half && x+past<=w-half) dx=past;
      }
      boxes.push({x:x+dx-half,r:x+dx+half,y:y+dy-12,b:y+dy+12});
      return [dx,dy];
    }
    const inFrame=x>=0 && x<=w && y>=0 && y<=h && !covered(x,y);
    const measuredSlot=inFrame && fitLabel(12,measurement?14:0);
    const slot=measuredSlot || (inFrame && measurement && fitLabel(12,0)) || (featured && inFrame && lastResort());
    const [dx,dy]=slot||[0,21];
    label.hidden=!slot;
    label.style.left=`calc(50% + ${dx}px)`;
    label.style.top=`calc(50% + ${dy}px)`;
    if (secondary) continue;
    label.textContent=name;
    if (showMark) {
      const [,symbol,ink]=eventType(local);
      label.insertAdjacentHTML('beforeend',icon(symbol));
      label.lastElementChild.style.color=ink;
    }
    if (measuredSlot && measurement) label.insertAdjacentHTML('beforeend',measurement.html);
    pin.title=[name,pin.dataset.state,estimate,local?.title].filter(Boolean).join(' · ');
    if (unstarted || !pins.has(name)) pin.onclick=()=>openCity(name);
    pin.setAttribute('aria-label',pin.title+(unstarted||!pins.has(name)?'. Open city view':''));
  }
  for (const pin of pins.values()) {
    if (names.has(pin.dataset.city) || pin===subject) continue;
    const label=pin.querySelector('b');
    if (!label) continue;
    const bounds=label.getBoundingClientRect(),origin=map.getBoundingClientRect();
    if (!bounds.width) continue;
    if (overlaps({x:bounds.left-origin.left,r:bounds.right-origin.left,y:bounds.top-origin.top,b:bounds.bottom-origin.top})) {
      label.hidden=true;
      label.classList.add('crowded');
    }
  }
}

// Compare lettering relative to its pin: the camera already moves the pin itself.
function mapLettering() {
  const places=new Map();
  for (const label of map.querySelectorAll('#markers .marker>b,#context-places .network-place')) {
    if (!label.offsetWidth) continue;
    const pin=label.parentElement;
    places.set(pin.dataset.city,{
      label,pin,color:getComputedStyle(label).color,
      x:label.offsetLeft-pin.offsetWidth/2,y:label.offsetTop-pin.offsetHeight/2
    });
  }
  return places;
}

function settleLettering(previous) {
  const duration=Math.min(540,beatDuration()*.32);
  const timing={duration,easing:'cubic-bezier(.2,.7,.25,1)'};
  for (const [name,{label,pin,color,x,y}] of mapLettering()) {
    const old=previous.get(name);
    const distance=old?Math.hypot(old.x-x,old.y-y):Infinity;
    if (!old) {
      label.animate([{opacity:0},{opacity:1}],timing);
    } else if (distance>1) {
      // A long side change should not sweep the name across its own skyline.
      const travel=Math.min(1,32/distance);
      const translate=`${(old.x-x)*travel}px ${(old.y-y)*travel}px`;
      label.animate([{translate,opacity:travel},{translate:'0 0',opacity:1}],timing);
    }
    if (!old) continue;
    if (old.color!==color) label.animate([{color:old.color},{color}],timing);
    if (old.pin.classList.contains('featured-city') && !pin.classList.contains('featured-city')) {
      pin.querySelector('.settlement')?.animate([{scale:1.14},{scale:1}],timing);
    }
    const roofs=pin.querySelector('.rooftops'),prior=old.pin.querySelector('.rooftops');
    if (roofs && prior && !roofs.isEqualNode(prior)) {
      prior.classList.remove('rooftops');
      roofs.before(prior);
      prior.animate([{opacity:1},{opacity:0}],timing).onfinish=()=>prior.remove();
      roofs.animate([{opacity:0},{opacity:1}],timing);
    }
  }
}

function renderMarkers() {
  const focusCity = document.activeElement.dataset.city;
  const previous=cityLandscape() && !reducedMotion.matches && onTimeline()?mapLettering():null;
  if (visibleBeat()) map.style.setProperty('--ink-delay',`${clock.started-performance.now()}ms`);
  markers.replaceChildren();
  $('#state-names').replaceChildren();
  drawContextMarkers();
  const occupied = [];
  const groups = new Map();
  drawCityLinks();
  $('#map-tip').hidden=true;
  if (layer==='abroad') {
    renderFlows();
    position();
    drawTide();
    if (focusCity) [...markers.children].find(b=>b.dataset.city===focusCity)?.focus({preventScroll:true});
    return;
  }
  for (const item of entries) {
    const key = layer==='quake' ? item : item.city;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  }
  const priority = keyCities;
  const radiusOf = value => activeHeat?4:populationRadius(value);
  if (populationMap() && !showChange) {
    for (const entry of entries) {
      const [x,y] = project(cities.get(entry.city)).map(n => n * scale);
      const r = radiusOf(entry.value);
      occupied.push({x:x-r, r:x+r, y:y-r, b:y+r});
    }
  }
  const names = [...groups.keys()];
  const landmarks=new Set();
  if (storyMap() && !regional()) {
    names.sort((a,b) => (priority.indexOf(a)+1 || 100) - (priority.indexOf(b)+1 || 100));
    names.sort((a,b) => Number(b===current?.city)-Number(a===current?.city));
    const buildings=[];
    for (const name of names) {
      const item=groups.get(name)[0];
      const [x,y]=project(item.place || cities.get(name)).map(n=>n*scale);
      const chosen=current?.city===name;
      const wide=mobile.matches?25:35;
      const large=!activeHeat && layer!=='politics' && (chosen || priority.includes(name) || scale>1.15)
        && !buildings.some(b=>Math.abs(x-b.x)<wide*2 && Math.abs(y-b.y)<59);
      if (large) {
        landmarks.add(name);
        buildings.push({x,y});
      }
      const r=large?wide:6;
      occupied.push({city:name,x:x-r,r:x+r,y:y-(large?wide:6),b:y+6});
    }
  }
  const overlaps = box => occupied.some(b => box.x < b.r && box.r > b.x && box.y < b.b && box.b > b.y);
  if (layer==='florence') {
    const focus=current || entries[0];
    const size=mobile.matches?11:14;
    const boxAt=(place,w,h)=>{
      const [x,y]=project(place).map(n=>n*scale);
      return {x:x-w,r:x+w,y:y-h,b:y+h};
    };
    for (const item of entries) occupied.push(boxAt(item.place,8,8));
    if (focus) names.sort((a,b)=>Number(b===focus.city)-Number(a===focus.city));
    for (const name of names) {
      const items=groups.get(name);
      const item=items.includes(focus)?focus:items.find(m=>m.home===focus?.home)||items[0];
      const [x,y]=project(item.place).map(n=>n*scale);
      const pin=document.createElement('button');
      pin.className=`destination${item===focus?' selected':''}`;
      pin.setAttribute('aria-pressed',String(item===current));
      pin.dataset.city=name;
      const label=name==='Istanbul'&&item.year<1453?'Constantinople':name;
      pin.setAttribute('aria-label',`${name===item.home?name:`${item.home} and ${label}`}: ${item.title}, ${item.year}`);
      pin.title=items.map(m=>`${m.year} · ${m.home} · ${m.title}`).join('\n');
      pointCheck.font=`600 ${size}px ${cityFont}`;
      const half=pointCheck.measureText(say(label)).width/2+8;
      const spots=[[0,-21],[0,21],[half+10,0],[-half-10,0],[half+3,-17],[-half-3,-17],[half+3,17],[-half-3,17]];
      const slot=name===item.home ? [0,22] : spots.find(([dx,dy])=>{
        const box={x:x+dx-half,r:x+dx+half,y:y+dy-10,b:y+dy+10};
        if (overlaps(box) || left+box.x<2 || left+box.r>map.clientWidth-2 || topEdge+box.y<2) return false;
        occupied.push(box);
        return true;
      });
      const [dx,dy]=slot || [0,-22];
      pin.classList.toggle('hub',name===item.home);
      pin.innerHTML=`<b style="left:calc(50% + ${dx}px);top:calc(50% + ${dy}px)" ${slot||item===focus?'':'hidden'}>${label}</b>`;
      const ordered=[...items].sort(chronological);
      pin.onclick=()=>focusMoment(ordered.includes(current)?ordered[(ordered.indexOf(current)+1)%ordered.length]:item);
      const highlight=active=>{
        for (const arc of document.querySelectorAll('#journeys [data-city]')) {
          arc.classList.toggle('hovered',active && arc.dataset.city===name);
        }
      };
      pin.onmouseenter=pin.onfocus=()=>highlight(true);
      pin.onmouseleave=pin.onblur=()=>highlight(false);
      place(pin,x,y);
    }
    drawConnections();
    position();
    drawTide();
    if (focusCity) [...markers.querySelectorAll('button')].find(b=>b.dataset.city===focusCity)?.focus({preventScroll:true});
    return;
  }
  for (const key of names) {
    const items = groups.get(key);
    const name = items[0].city;
    const chosen = !layerGuide && items.includes(current);
    const [x, y] = project(items[0].place || cities.get(name)).map(n => n * scale);
    const button = document.createElement('button');
    button.className = 'marker';
    if (layer==='compare' && name===anchor.value) button.classList.add('anchor');
    button.dataset.city = name;
    button.setAttribute('aria-pressed', String(chosen));
    if (chosen) button.classList.add('selected');
    if (showChange) {
      const {delta,city} = items[0];
      const known = delta != null;
      const r = !delta ? 4 : Math.sqrt(Math.abs(delta)) * (populationMap() ? .079 : 35) * (mobile.matches ? .72 : 1);
      const text = !known ? 'No comparison' : populationMap() ? `${signed(delta)} residents` : `${signed(delta)} g silver / litre`;
      const box = {x:x-40,r:x+40,y:y+r,b:y+r+22};
      const label = current?.city===city || (known && !overlaps(box) && (scale>.95 || occupied.length<10));
      if (label) occupied.push(box);
      button.classList.add('pop','delta',!known?'missing':delta>0?'gain':delta<0?'loss':'flat');
      button.title = `${city} · ${text}`;
      button.setAttribute('aria-label',button.title);
      button.style.setProperty('--radius',`${r}px`);
      button.style.width = button.style.height = `${r*2}px`;
      button.innerHTML = `<span class="bubble" style="inset:calc(50% - var(--radius))">${r>6 ? delta>0?'+':'−' : ''}</span><b ${label?'':'hidden'}>${city}</b>`;
      place(button,x,y);
    } else if (!storyMap() && !populationMap()) {
      const item = items[0];
      const size = layer==='quake' ? 7+(item.value-4)*8 : layer==='print' ? 13 : layer==='plague' ? 10+Math.sqrt(item.value)*5 : 22*Math.sqrt(item.value);
      const half = say(name).length*(chinese?7:4.1)+10;
      const box = {x:x-half,r:x+half,y:y+size/2,b:y+size/2+23};
      const visible = chosen || (!overlaps(box) && (scale>.95 || occupied.length<13) && (layer!=='quake'||item.value>=5.7));
      if (visible) occupied.push(box);
      button.classList.add('pop',layer);
      if (layer==='print' && item.value===year) button.classList.add('new');
      button.title = `${name} · ${item.label}`;
      button.setAttribute('aria-label',button.title);
      button.style.setProperty('--radius',`${size/2}px`);
      button.style.width = button.style.height = `${size}px`;
      button.innerHTML = `<span class="bubble" style="inset:calc(50% - var(--radius))"></span><b ${visible?'':'hidden'}>${name}</b>`;
      place(button,x,y);
    } else if (populationMap()) {
      const value = items[0].value;
      const radius = radiusOf(value);
      button.classList.add('pop');
      button.title = `${name}: ${format(value)} residents`;
      button.setAttribute('aria-label', button.title);
      button.style.setProperty('--radius', `${radius}px`);
      button.style.width = button.style.height = `${radius*2}px`;
      const half = say(name).length * (chinese?7:4) + 8;
      const box = {x:x-half, r:x+half, y:y+radius, b:y+radius+22};
      const label = chosen || button.classList.contains('anchor') || (!overlaps(box) && (occupied.length < entries.length+12 || scale > .95));
      if (label) occupied.push(box);
      button.innerHTML = `<span class="bubble" style="inset:calc(50% - var(--radius))"></span><b ${label ? '' : 'hidden'}>${name}</b>`;
      place(button, x, y);
    } else placeEvent(button,items,x,y,chosen,landmarks.has(name),occupied);
    previewPlace(button,name,items[0],items.length);
    button.onclick = () => {
      stop();
      if (unstarted) return focusMoment(items[0]);
      const index = current?.city === name ? (items.indexOf(current)+1) % items.length : 0;
      const item = items[index];
      if (dailyQuestion()) return focusMoment(item);
      panelClosed=false;
      localCity=storyMap() && items.length>1 ? name : null;
      select(item);
    };
  }
  position();
  placeResources();
  if (cityLandscape()) {
    labelCities(groups);
    position();
  }
  labelMapPlaces();
  nameStates();
  if (layerGuide) markGuideCity();
  drawTide();
  if (previous?.size) settleLettering(previous);
  if (focusCity) [...markers.querySelectorAll('button')].find(b => b.dataset.city === focusCity)?.focus({preventScroll:true});
}

// Editorial parallels, not inferred routes or causal relationships.
const connections = [
  ['Plague and public health', 1347, 1423, 1630],
  ['Who governs?', 1310, 1339, 1395, 1478],
  ['Power in the workplace', 1378, 1387, 1420],
  ['Credit and the city', 1407, 1472, 'Venice 1494'],
  ['Care beyond the household', 1445, 1519, 1545],
  ['The Italian Wars', 'Pisa 1494', 1495, 1499, 1509, 1527],
  ['Looking at the sky', 1497, 1610, 1657],
  ['Books and readers', 1501, 'Venice 1494'],
  ['Art in public places', 1504, 1506, 1339],
  ['Space in the city', 1492, 1516, 1576],
  ['Who could teach?', 1678, 1732],
  ['Life under siege', 1706, 1800, 1509],
  ['Meeting places', 1720, 1778]
].map(([label, ...keys]) => ({
  label, items:keys.map(key => stories.find(s => s.year === key || `${s.city} ${s.year}` === key))
}));

function relatedStory(item) {
  item = item.original || item;
  const group = connections.find(c => c.items.includes(item));
  if (!group) return '';
  const items = group.items.filter(inStory);
  if (items.length<2) return '';
  const next = items[(items.indexOf(item)+1) % items.length];
  return `<button class="related" data-story="${stories.indexOf(next)}"><span><small>${group.label} · ${next.city}, ${next.year}</small>${next.title}</span>${icon('next')}</button>`;
}

function evidence(item) {
  const {city, value} = item;
  const evidenceStop=overview.find(stop=>stop.record===item);
  if (evidenceStop) return overviewDetail(evidenceStop);
  if (layer==='florence') return florenceDetail(item);
  if (item.kind) return episodeDetails(item);
  if (item===homecoming) {
    const back=`<button class="related thread" data-moment="${moments.indexOf(procession)}">
      <span><small>Venice · ${procession.year}</small>See the procession again</span>${icon('next')}</button>`;
    return `<h3>${item.title}</h3><p>${item.text}</p>
      <p class="afterword">Fifty-two years later, Bellini painted the moment before Jacopo knew.</p>
      ${sourcesOf(item)} · ${link('https://www.wga.hu/html/b/bellini/gentile/miracl1.html','About the date')}
      ${dailyQuestion()?nextReading(item):back}`;
  }
  if (item.subject || (layer==='daily' && !item.field)) {
    return `<h3>${item.title}</h3><p>${item.text}</p>${sourcesOf(item)}${nextReading(item)}`;
  }
  if (item.field || item.loss) {
    const attribution=item.image===6 ? `<details class="dating"><summary>About the date</summary><p>${link('https://whc.unesco.org/en/list/93','UNESCO')} dates the mural to 1495–1497. Other accounts extend the work into 1498. The timeline uses the later estimate.</p></details>` : '';
    const today=item.image===17 ? ` · ${link('https://piomontedellamisericordia.it/en/the-government/','Fridays today')}` : '';
    return `<h3>${item.title}</h3>${item.maker ? `<div class="maker">${item.maker}</div>`:''}
      <p>${item.text}</p>${sourcesOf(item)}${today}${attribution}${counterpart(item)}`;
  }
  const previous = dates[layer][dates[layer].indexOf(year)-1];
  const delta = item.delta;
  const comparison = delta==null ? '' : `<p class="difference">${delta===0?'Unchanged':populationMap()?`${signed(delta)} residents`:`${signed(delta)} g silver / litre`} since ${previous}${layer==='wheat'&&!annual()?'s':''}</p>`;
  if (layer==='plague') {
    const years = item.place.years;
    const span = years.length===1 ? `This is the only year recorded here.` : `This collection records ${years.length} distinct years here, from ${years[0]} to ${years.at(-1)}.`;
    return `<h3>${item.label}</h3><p>${annual()?'':`Reported in ${reports(item.place,year).join(', ')}. `}${span} These are reports, not death counts.</p>${link(plague.url,'Historical plague records')}`;
  }
  if (layer==='print') {
    const elapsed = value-dates.print[0];
    return `<h3>First recorded printing · ${value}</h3><p>${elapsed ? `${elapsed} years after the earliest entry in this Italian chronology.` : 'Among the first places in this Italian chronology.'} By the end of ${value}, ${presses[dates.print.indexOf(value)]} towns had appeared in the record. This date does not tell us how many people could read or afford a book.</p>${link(item.place.url || printing.url,'Chronology of printing')}`;
  }
  if (layer==='wheat') {
    const records = Object.entries(grains[crop][city]).filter(([y])=>Number(y)>=year && Number(y)<=intervalEnd(year));
    const high = records.reduce((a,b)=>a[1]>b[1]?a:b);
    const context=annual() ? `One gram of silver bought about ${(1/value).toFixed(1)} litres of ${crop.toLowerCase()} in ${city} in ${year}.` :
      `Mean ${crop.toLowerCase()} price for ${records.length} recorded ${records.length===1?'year':'years'} in ${intervalLabel(year)}. The highest annual price in that sample was ${high[1].toFixed(2)} g in ${high[0]}.`;
    return `<h3>${value.toFixed(2)} g of silver per litre</h3>${comparison}<p>${context}</p>${link('https://doi.org/10.34894/IPVXMW','Allen & Unger · Commodity prices')}`;
  }
  if (populationMap()) {
    const values = cities.get(city).values;
    const high = Math.max(...values.slice(0,dates.compare.length));
    const rank = 1+entries.filter(e=>e.value>value).length;
    const other=anchor.value, reference=cities.get(other).values[population.years.indexOf(year)];
    const context=layer==='compare' && other!==city
      ? reference==null ? `There is no estimate for ${other} in ${year}.` :
        `${other} had about ${format(reference)} residents. ${value===reference?'The estimates match.':`That puts ${city} about ${format(Math.abs(value-reference))} ${value>reference?'above':'below'} ${other}.`}`
      : `${city} ranks ${rank} of ${entries.length} towns with estimates for ${year}.`;
    const headline=value==null?'No estimate for this year':`About ${format(value)} residents`;
    const summary=value==null?`The gap in the record for ${city} is not a population of zero.`:context;
    return `<h3>${headline}</h3>${comparison}<p>${summary} The largest estimate for ${city} was ${format(high)} in ${population.years[values.indexOf(high)]}.</p>${link(population.url,'Population estimates · E. Buringh')}
      ${layer==='compare'?populationRows(city,other):''}`;
  }
  const print = printing.places.find(p=>p.name===city && p.year<=year);
  const outbreaks = plague.places.find(p=>p.name===city)?.years.filter(t=>Math.abs(t-year)<=50);
  return `<h3>${item.title}</h3><p>${item.text}</p>${sourcesOf(item)}
    <div class="facts">
      ${print ? `<button data-view="print" data-year="${print.year}">${icon('print')}First print · ${print.year}</button>` : ''}
      ${outbreaks?.length ? `<button data-view="plague" data-year="${Math.floor(outbreaks[0]/10)*10}">${icon('plague')}Plague · ${outbreaks.length} ${outbreaks.length===1?'year':'years'}</button>` : ''}
    </div>${relatedStory(item)}`;
}

function populationRows(city,other) {
  const names=[...new Set([city,other,...keyCities])];
  const index=population.years.indexOf(year);
  const peak=Math.max(...names.map(name=>cities.get(name).values[index]));
  return `<section class="city-comparison"><h4>Estimated residents · ${year}</h4>${names.map(name=>{
    const value=cities.get(name).values[index];
    return `<button data-residents="${name}" aria-pressed="${city===name}" ${value==null?'disabled':''}>
      ${name}<span><i style="width:${value==null?0:value/peak*100}%"></i></span><strong>${value==null?'—':format(value)}</strong></button>`;
  }).join('')}</section>`;
}

function readingList() {
  if (populationMap() && current && current.value==null) return [current,...entries];
  if (localCity) return entries.filter(i=>i.city===localCity).sort(chronological);
  return narrative()?selection():entries;
}
function closeDirectory() {
  $('#directory').hidden=true;
  $('#count').setAttribute('aria-expanded','false');
}

const tableDuties=[
  'Visit the sick','Bury the dead','Visit prisoners','Ransom captives',
  'Help people reluctant to ask','Lodge pilgrims','Manage the funds'
];

function showTableSeat(index) {
  const table=$('#duties');
  table.querySelector('.seat').style.transform=`rotate(${index*360/tableDuties.length}deg)`;
  table.querySelector('small').textContent=`Months ${index*6+1}–${index*6+6}`;
  table.querySelector('strong').textContent=tableDuties[index];
  const next=table.querySelector('button');
  next.innerHTML=index===tableDuties.length-1 ? `New governor ${icon('next')}` : `Six months later ${icon('next')}`;
  next.onclick=()=>{
    pauseTour();
    showTableSeat((index+1)%tableDuties.length);
  };
}

function showFridayPostscript() {
  $('#detail').innerHTML=`<article class="postscript">
    <div class="topic">Naples today</div>
    <h3>They still meet on Fridays.</h3>
    <div class="new-table">${meetingTable(true)}<p>Seven governors, eight seats. A secretary now joins them to record their decisions.</p></div>
    <p>The Pio Monte helps families find support for their children’s education.</p>
    <p class="afterword">On the island of Ischia, the same charity supports a place where children come after school for help with homework and a hot meal.</p>
    <div>${link('https://piomontedellamisericordia.it/sala-del-governo/','The meeting room')} ·
    ${link('https://piomontedellamisericordia.it/en/our-projects-support-and-welcoming/','Family projects')}</div>
    <button data-painting>${icon('culture')} Back to Caravaggio</button>
  </article>`;
  $('#continuation').replaceChildren();
  $('#detail').scrollTop=0;
  if (tour) frameStory(false);
}

function cityTopics(city,radius=windows.all) {
  return [...document.querySelectorAll('nav button:not([data-layer="all"])')].map(button=>{
    const view=button.dataset.layer;
    const records=citySources[view].filter(m=>m.city===city && Math.abs(m.year-year)<=radius && (radius===Infinity || inStory(m)));
    return {view,name:button.textContent.trim(),symbol:button.querySelector('svg').outerHTML,records};
  }).filter(t=>t.records.length);
}

function renderCityTopics(city) {
  const topics=cityTopics(city);
  if (topics.length<2) return;
  const section=document.createElement('div');
  section.className='city-topics';
  section.innerHTML=`<small>${city} · ${Math.max(1300,year-windows.all)}–${Math.min(storyEnd,year+windows.all)}</small>`;
  for (const {view,name,symbol,records} of topics) {
    const button=document.createElement('button');
    button.innerHTML=`${symbol}${name}`;
    button.title=records.map(m=>`${m.year} · ${m.title}`).join('\n');
    button.onclick=()=>{
      if (view==='arts') $('#field').value='all';
      if (view==='daily') questionPicker.value='all';
      switchView(view);
      focusMoment(records.reduce((a,b)=>Math.abs(a.year-year)<=Math.abs(b.year-year)?a:b));
    };
    section.append(button);
  }
  $('#detail article .source')?.after(section);
}

function renderDetail() {
  closeDirectory();
  $('#flow-place').hidden=layer!=='abroad' || !current;
  $('#place-name').hidden=!$('#flow-place').hidden;
  $('#continuation').replaceChildren();
  $('#estimate').hidden=true;
  $('#city-open').hidden=true;
  card.hidden = panelClosed || (!current && entries.length>0);
  if (!current || card.hidden) return;
  const {city, theme} = current;
  if (!tour && theme!=='quake') {
    const place=layer==='florence'?'Florence':layer==='abroad'?flowHub:city;
    $('#city-open').hidden=false;
    $('#city-open').setAttribute('aria-label',`City view: ${flowPlace(place,year)}`);
    $('#city-open').onclick=()=>openCity(place);
  }
  $('#place-name').textContent=layer==='florence'?florenceStory.title:layer==='abroad'?flowHub:city;
  if (layer==='abroad') {
    $('#detail').innerHTML=(current===firstConnection?'':figure(momentPlate(current)))+flowDetails(current);
    $('#detail').scrollTop=0;
    const list=readingList();
    $('#count').disabled=list.length<2;
    $('#count').textContent=`${list.indexOf(current)+1} of ${list.length} links`;
    $('#previous').disabled=$('#forward').disabled=list.length<2;
    return;
  }
  const body = evidence(current);
  const hasTable=current===tableStory;
  const opening=layer==='all' && current===procession;
  const hero = current===overview[0].record ?
    `<figure class="velvet"><img src="works/florence-panel.jpg" alt="A woven pattern in silk and metal thread"><figcaption>${link('https://www.metmuseum.org/art/collection/search/227017','Florentine velvet · 15th century')}</figcaption></figure>` :
    hasTable ?
    `<div id="duties">${meetingTable()}<div><div aria-live="polite"><small></small><strong></strong></div><button></button></div></div>` :
    opening ? `<button class="artwork procession" aria-label="Find the father in ${current.title}"><img src="works/4.webp" alt="${current.title}"><span>Find the father ${icon('expand')}</span></button>` :
    current===homecoming ? `<button class="artwork homecoming" aria-label="Find Jacopo in Bellini’s 1496 painting"><img src="works/large/4.webp" alt="Detail of the father in Bellini’s procession"><span>Venice, 1496 ${icon('expand')}</span></button>` :
    layer==='florence' && current.year===1378 ?
    `<button class="artwork city-print" aria-label="Explore the Florence Chain Map"><img src="works/fiorenza.webp" alt="Florence from across the Arno"><span>Look closer ${icon('expand')}</span></button>` :
    current.image ? `<button class="artwork" aria-label="${artStudies[current.image]?'Look closer at':'Enlarge'} ${current.title}"><img src="works/${current.image}.webp" alt="${current.title}"><span>${artStudies[current.image]?'Look closer ':''}${icon('expand')}</span></button>` :
    regional() || !storyMap() ? '' : figure(momentPlate(current));
  const populationYear=populationDate();
  const pop=cities.get(city)?.values[population.years.indexOf(populationYear)];
  if (pop && storyMap() && !regional()) {
    const estimate=$('#estimate');
    estimate.hidden=false;
    estimate.title=`Estimated population in ${populationYear}: ${format(pop)}. View population history`;
    estimate.setAttribute('aria-label',estimate.title);
    estimate.innerHTML=`${icon('people')} ${format(pop)} · ${populationYear}`;
    estimate.onclick=()=>compareEstimates(city,populationYear);
  }
  const symbol=layer==='faith'||layer==='production'?layer:theme==='wheat'?'life':current.field==='science'?'tech':theme;
  // The page names an event the same way its card does.
  const kind=headlines[`${current.year} ${current.title}`] && eventKinds[eventHeadline(current).kind];
  $('#detail').innerHTML = `${hero}<article>
    <div class="topic" data-layer="${current.loss?'loss':studyFor(current)}"${kind?` style="--theme:${kindInks[kind[2]]}"`:''}>${kind?icon(kind[1])+kind[0]:`${icon(symbol)}${theme==='wheat'?`${crop} price`:current.subject||subjects[current.kind]||fields[current.field]||themes[theme]}`}<time>${current.when||current.year}</time></div>
    ${body}${storyMap()?inPowerLine(current):''}${lifeLinks(current)}${borderHistory(current)}</article>`;
  openPage();
  if (hasTable) showTableSeat(0);
  if (layer==='all' && !tour && current!==homecoming) renderCityTopics(city);
  if (city==='Florence' && layer==='all' && (mobile.matches || activeHeat) && !tour) {
    const links=florenceLinks();
    if (links.length) {
      const strip=document.createElement('div');
      strip.className='nearby-links';
      for (const m of links) {
        const button=document.createElement('button');
        button.innerHTML=connectionLabel(m);
        button.onclick=()=>openConnection(m);
        strip.append(button);
      }
      $('#detail article').append(strip);
    }
  }
  const thread=$('#detail .thread');
  if (current===fridayStory.items.at(-1) && dailyQuestion()===fridayStory) {
    $('#continuation').innerHTML=`<button class="related thread" data-today>
      <span><small>Naples today</small>What became of the Friday meetings?</span>${icon('next')}</button>`;
  } else if (thread) $('#continuation').append(thread);
  const list = readingList();
  if (layer==='florence') {
    const next=list[list.indexOf(current)+1];
    $('#continuation').innerHTML=next
      ? `<button class="related thread" data-chapter><span><small>Next · ${next.year}</small>${next.title}</span>${icon('next')}</button>`
      : `<button class="related thread" data-cities="1500"><span><small>Compare cities · 1500</small>How big was Florence?</span>${icon('next')}</button>`;
  } else if (layer==='all' && city==='Florence') {
    if (thread) $('#detail article').append(thread);
    $('#continuation').innerHTML=`<button class="related thread city-story" data-florence>
      <img src="works/fiorenza.webp" alt=""><span><small>Florence · 1378–1504</small>From wool workers to David</span>${icon('next')}</button>`;
  }
  $('#count').disabled=false;
  $('#count').textContent = list.length===1?'View entry':`${list.indexOf(current)+1} of ${list.length}${localCity?` in ${localCity}`:narrative()?' events':' places'}`;
  $('#previous').disabled = $('#forward').disabled = list.length < 2;
  $('#detail').scrollTop=0;
}

function select(item) {
  leaveHomecoming();
  $('main').classList.toggle('opening',unstarted);
  if (layerGuide && !panelClosed) closeGuide(false);
  current = item;
  if (layer==='abroad' && item) {
    lastConnection=item;
    if (!touches(item,flowHub)) flowHub=item.home;
  }
  const fitBefore=!manualCamera;
  const before=map.clientWidth, height=map.clientHeight;
  renderDetail();
  describeLayers();
  connectReader();
  const changedSize=before!==map.clientWidth || height!==map.clientHeight;
  if (fitBefore && (frameChanged || changedSize)) {
    const previous={scale,left,topEdge};
    const transition=frameChanged && !changedSize && !!item && (activeHeat || regional());
    fit(false);
    if (transition) ({scale,left,topEdge}=previous);
  }
  frameChanged=false;
  syncCaption();
  if (layerGuide) refreshGuide();
  else if (visibleBeat()) renderForBeat();
  else renderMarkers();
  lightCity(visibleBeat()?clock.item:item);
  drawBeat();
  drawTrend();
  $('#metric').disabled=visibleBeat()||!current || !panelClosed;
  if (layerGuide || visibleBeat() || unstarted) return;
  if (mainMap() && !tour && !beforeHomecoming && (regional() || activeHeat || cityLandscape())) {
    if (!manualCamera || layer==='abroad') frameSelection();
    return;
  }
  if (!item || panelClosed || tour || layer==='abroad') return;
  const pin = $('#markers .selected');
  const x = pin.offsetLeft, y = pin.offsetTop;
  const lower=mobile.matches && card.offsetWidth>=map.clientWidth ? card.getBoundingClientRect().top-map.getBoundingClientRect().top-30 : map.clientHeight-39;
  left += clamp(x,54,map.clientWidth-54)-x;
  topEdge += clamp(y,42,lower)-y;
  position();
}

function focusMoment(item) {
  if (!inStory(item)) return openCity(item.city,item);
  stop();
  if (followingPrint && !printingRecord(item)) followingPrint=false;
  unstarted=false;
  localCity=null;
  panelClosed=false;
  year = item.year;
  if (!selection().includes(item)) {
    switchView(layer==='politics' && policy.includes(item) ? 'politics' : 'all');
  }
  current = item;
  if (manualCamera && mainMap() && !regional()) {
    const [x,y]=project(item.place || cities.get(item.city));
    if (x*scale+left<30 || x*scale+left>map.clientWidth-30 || y*scale+topEdge<30 || y*scale+topEdge>map.clientHeight-30) {
      manualCamera=false;
    }
  }
  update();
}

function update(follow=false) {
  if (follow) localCity=null;
  dates.daily=dailyQuestion()?.items.map(m=>m.year) || dates.all;
  applyPalette();
  $('main').dataset.lens=topicFor(layer);
  $('#question').hidden = layer!=='daily';
  $('#connection').hidden=layer!=='abroad';
  $('#flow-filters').hidden=$('#flow-motion').hidden=layer!=='abroad';
  for (const button of $('#flow-filters').children) button.setAttribute('aria-pressed',String(button.dataset.type===$('#connection').value));
  $('#inside-florence').hidden=layer!=='florence';
  $('#anchor-label').hidden=layer!=='compare';
  map.setAttribute('aria-label',`${regional()?'Europe and the Mediterranean':'Italy'}. Drag or use arrow keys to pan. Use plus and minus to zoom.`);
  $('#extent').hidden=!mainMap();
  $('#field').hidden = layer!=='arts';
  $('#crop').hidden = layer!=='wheat';
  const previous = dates[layer].indexOf(year)-1;
  $('#change').hidden = !populationMap() && layer!=='wheat';
  $('#change').disabled = previous<0;
  if ($('#change').hidden || previous<0) showChange = false;
  $('#change').setAttribute('aria-pressed',String(showChange));
  $('#change').textContent = showChange ? 'Show levels' : 'Show change';
  if (populationMap()) {
    const i = population.years.indexOf(year);
    entries = [...cities.values()].map(c => ({city:c.name, value:c.values[i], year, theme:'people'}))
      .filter(e => e.value !== null).sort((a,b) => b.value-a.value);
  } else if (layer==='plague') {
    entries = plague.places.map(place=>{
      const value = reports(place,year).length;
      return {city:place.name,place,value,year:intervalLabel(year),theme:layer,label:annual()?`Plague reported in ${year}`:`${value} ${value===1?'year':'years'} with reports`};
    }).filter(e=>e.value).sort((a,b)=>b.value-a.value);
  } else if (layer==='print') {
    entries = printing.places.filter(p=>p.year<=year).map(place=>({
      city:place.name,place,value:place.year,year:place.year,theme:layer,label:`First print in ${place.year}`
    })).sort((a,b)=>b.value-a.value);
  } else if (layer==='wheat') {
    entries = Object.entries(prices).map(([city,series])=>{
      const value = series[dates.wheat.indexOf(year)];
      return {city,value,year:intervalLabel(year),theme:layer,label:`${value?.toFixed(2)} g silver / litre`};
    }).filter(e=>e.value!=null).sort((a,b)=>b.value-a.value);
  } else {
    const selected=selection();
    entries = layer==='abroad' && visibleBeat()?[clock.item]:nearby(selected);
    if (follow || !entries.includes(current)) current = entries[0];
    if (layer==='abroad' && current) year=current.year;
  }
  if (populationMap() || layer==='wheat') {
    for (const item of entries) {
      const baseline = (populationMap() ? cities.get(item.city).values : prices[item.city])[previous];
      if (baseline!=null) item.delta = item.value - baseline;
    }
    if (showChange) entries.sort((a,b)=>Math.abs(b.delta||0)-Math.abs(a.delta||0));
  }
  if (!entries.includes(current)) {
    const city=current?.city;
    const missing=populationMap() && !showChange &&
      (layer==='compare'?cities.has(city):population.cities.some(p=>p.name===city));
    current=entries.find(e=>e.city===city) || (missing?{city,value:null,year,theme:'people',label:'No estimate'}:entries[0]);
  }
  if (unstarted || (visibleBeat() && !entries.includes(clock.item))) current=null;
  $('output').textContent = unstarted?storySpan:year;
  $('#period').textContent = dailyQuestion()||layer==='florence'?`Story ${readingList().indexOf(current)+1} of ${entries.length}` :layer==='abroad' ? `${entries.length} ${entries.length===1?'link':'links'}` :
    narrative() ? `${entries.length} ${entries.length===1?'event':'events'} in view` :
    layer==='print' ? `${entries.length} towns` :
    populationMap() ? `${entries.length} cities` : annual()?'Single year':intervalLabel(year);
  $('#pin-key').innerHTML = showChange ? `<i class="up">+</i> Increase &nbsp; <i class="down">−</i> Decrease · since ${dates[layer][previous]}${layer==='wheat'&&!annual()?'s':''}` : {
    all:`Events · ${Math.max(1300,year-15)}–${Math.min(storyEnd,year+15)}`,
    abroad:`${storySpan} · Dashed lines are later than ${year}`,
    florence:'Florence’s network · 1378–1504',
    compare:'Circle area · estimated residents',
    arts:`Selected works · ${Math.max(1300,year-25)}–${Math.min(storyEnd,year+25)}`,
    society:`Society · ${Math.max(1300,year-30)}–${Math.min(storyEnd,year+30)}`,
    industry:`Economy · ${Math.max(1300,year-25)}–${Math.min(storyEnd,year+25)}`,
    tech:`Science & invention · ${Math.max(1300,year-30)}–${Math.min(storyEnd,year+30)}`,
    politics:'Events within 15 years',
    economy:`Money & trade · ${Math.max(1300,year-25)}–${Math.min(storyEnd,year+25)}`,
    production:`Work & industry · ${Math.max(1300,year-30)}–${Math.min(storyEnd,year+30)}`,
    faith:`Faith & worship · ${Math.max(1300,year-30)}–${Math.min(storyEnd,year+30)}`,
    farm:`Food & farming · ${Math.max(1300,year-45)}–${Math.min(storyEnd,year+45)}`,
    daily:dailyQuestion()?.title || `Daily life · ${Math.max(1300,year-30)}–${Math.min(storyEnd,year+30)}`,
    quake:`Mw 4+ · ${Math.max(1300,year-5)}–${Math.min(storyEnd,year+5)}`,
    plague:annual()?`${entries.length} ${entries.length===1?'town':'towns'} reporting plague`:`${entries.length} towns · years with reports`,
    print:`${entries.filter(e=>e.value===year).length} new in ${year} · gold marks new towns`,
    wheat:`${entries.length} ${entries.length===1?'market':'markets'} · grams of silver per litre`
  }[layer];
  if (layer==='abroad' && visibleBeat()) $('#pin-key').textContent=`Connections · ${year}`;
  drawGeography();
  drawPopulation();
  collectContextEvents();
  select(current);
  updateThread();
  if (!entries.length) {
    const nearest = narrative() ? [...selection()].sort((a,b)=>Math.abs(a.year-year)-Math.abs(b.year-year))[0] : null;
    const closest=annual()?nearestDate(dates[layer].filter((_,i)=>layer==='plague'?epidemics[i]:Object.values(prices).some(s=>s[i]!=null)),year):null;
    $('#place-name').textContent='No records';
    $('#detail').innerHTML = `<article><h3>No records in this interval</h3>${nearest ?
      `<button class="related" data-nearest="${nearest.year}"><span><small>Nearest entry · ${nearest.year}</small>${nearest.title}</span>${icon('next')}</button>` :
      closest?`<button class="related" data-nearest="${closest}">Nearest observation · ${closest} ${icon('next')}</button>`:
      '<p>A gap in the sources does not tell us what happened. Move the timeline to a date with observations.</p>'}</article>`;
    $('#count').textContent = 'No records';
    $('#count').disabled=true;
    $('#previous').disabled = $('#forward').disabled = true;
  }
  followMusic();
  soundEvent();
  drawThread();
}

function closestYear(n) {
  return population.years.reduce((a,b) => Math.abs(b-n) < Math.abs(a-n) ? b : a);
}

function changeYear(n) {
  unstarted=false;
  year = dates[layer].reduce((a,b) => Math.abs(b-n)<Math.abs(a-n) ? b : a);
  update(true);
}

const heatTotals = new Map();
let activeHeat;
const showResidents=()=>!!activeHeat && (layerGuide?.kind==='population' || tideHeld!=='none');

// Figures are for reading, so they appear with the Population guide and are written in full.
const showFigures=()=>layerGuide?.kind==='population' && $('#population-figures').checked;
function residentMark(amount) {
  return {width:format(amount).length*7,html:`<span class="resident-count" aria-hidden="true">${format(amount)}</span>`};
}

function populationLabel(name) {
  const index=population.years.indexOf(activeHeat);
  const amount=heatTotals.get(name);
  if (amount==null) return `No estimate for ${activeHeat}`;
  const previous=cities.get(name).values[index-1];
  const delta=previous>0?` · ${signed(Math.round(100*(amount/previous-1)))}% since ${population.years[index-1]}`:'';
  return `${format(amount)} residents in ${activeHeat}${delta}`;
}
function drawPopulation() {
  const previous=activeHeat;
  activeHeat=mainMap() && !showChange ? populationDate() : null;
  $('#population-display').disabled=!activeHeat;
  $('main').classList.toggle('heat-map',cityLandscape() || !!activeHeat);
  $('#tour-heat').hidden=!showResidents();
  $('#pin-key').hidden=cityLandscape() || layer==='abroad';
  if (previous===activeHeat) return;
  heatTotals.clear();
  if (!activeHeat) return;
  const index=population.years.indexOf(activeHeat);
  for (const city of cities.values()) {
    if (city.values[index]!=null) heatTotals.set(city.name,city.values[index]);
  }
  $('#tour-heat').textContent=`Urban Population · ${activeHeat}`;
}
function switchView(view,filter='all') {
  thread=null;
  if (layerGuide) closeGuide(false);
  if (view==='abroad') {
    rememberNetworkOrigin();
    followingPrint=false;
  } else if (layer==='abroad') {
    networkOrigin=null;
    $('#connection').value='all';
  }
  if (view!=='all' || layer!=='all') unstarted=false;
  cancelGlide();
  leaveHomecoming();
  stop();
  localCity=null;
  const topic=topicFor(view);
  const views=viewGroups[topic] || [];
  const isFilter=view==='politics'||(view==='economy' && filter!=='all');
  const previousLayer=layer;
  if (view!=='compare') comparisonOrigin=null;
  if (view!=='florence') storyOrigin=null;
  if (view==='compare' && previousLayer!=='compare') referenceYear=year;
  layer=view;
  $('#study-back').hidden=!originOf();
  $('#toolbar').hidden=view==='all';
  if (inspecting()==='all') {
    eventTopic=storyMap() && !guidedSelection()?layer:'all';
    eventFilter=filter;
  }
  $('main').classList.toggle('flow-map',view==='abroad');
  $('main').classList.toggle('subject-map',['society','industry','tech','politics','arts','faith','production','economy','farm','plague','quake','print'].includes(view));
  $('main').classList.toggle('population-map',view==='compare');
  setPlayButton(clock?'Resume':'Play');
  $('main').classList.toggle('florence',layer==='florence');
  subtopic=filter;
  syncSubjects(view);
  $('#views').hidden=!views.length || !!originOf();
  const active=isFilter?filter:view==='florence'?'abroad':view;
  $('#views').innerHTML=views.map(([key,label])=>`<button data-mode="${key}" aria-pressed="${key===active}">${label}</button>`).join('');
  const picker=$('#view-picker');
  picker.hidden=topic==='all'||!views.length||!!comparisonOrigin;
  picker.replaceChildren(...views.map(([key,label])=>new Option(label==='All'?'All records':label,key)));
  picker.value=active;
  if (view!==previousLayer || !isFilter) setIndicator();
  if (view!==previousLayer) {
    if (!mainMap() || previousLayer==='florence') fit(false);
    else frameChanged=true;
  }
}
function openView(view,filter) {
  if (view==='abroad') rememberNetworkOrigin();
  if (view==='florence' && layer!=='florence') storyOrigin=mapSnapshot();
  const fromComparison=layer==='compare';
  if (fromComparison && view!=='compare' && closestYear(referenceYear)===year) year=referenceYear;
  if (!mobile.matches || view==='abroad') panelClosed=false;
  const place=layer==='abroad'?flowHub:current?.home || current?.city;
  const home=view==='abroad' && layer!=='abroad' ? place : null;
  if (view==='compare' && layer==='abroad' && current) {
    const peer=flowHub===current.home?current.city:current.home;
    if (cities.has(peer) && cities.has(flowHub)) anchor.value=peer;
    current={city:cities.has(flowHub)?flowHub:peer};
  } else if (view==='compare' && !cities.has(place)) {
    current={city:'Florence'};
  } else if (view==='compare' && place===anchor.value) {
    anchor.value=place==='Milan'?'Florence':'Milan';
  }
  if (view==='daily') questionPicker.value='all';
  switchView(view,filter);
  if (view==='florence') {
    panelClosed=false;
    changeYear(florenceStory.items[0].year);
    return;
  }
  if (home) {
    const matches=nearby(selection()).filter(item=>touches(item,home));
    const local=fromComparison && matches.includes(lastConnection) && touches(lastConnection,anchor.value)
      && closestYear(lastConnection.year)===closestYear(year)?lastConnection:matches[0];
    if (local) {
      flowHub=home;
      current=local;
      update();
      return;
    }
  }
  if (place && storyMap() && layer!=='abroad') {
    const local=nearby(selection()).filter(item=>item.city===place);
    if (local.length) {
      current=local.includes(current)?current:local[0];
      localCity=local.length>1?place:null;
      update();
      return;
    }
  }
  changeYear(year);
}
for (const button of document.querySelectorAll('#topics nav button')) {
  button.onclick = () => chooseSubject(button.dataset.layer);
}
const questionPicker=$('#question');
questionPicker.add(new Option('All questions','all'));
questions.forEach((q,i)=>questionPicker.add(new Option(q.title,i)));
questionPicker.onchange=()=>{
  resetClock();
  const path=dailyQuestion();
  if (path) focusMoment(path.items[0]);
  else {stop();update(true);}
};
function chooseView(mode) {
  followingPrint=false;
  clock=null;
  if (layer==='politics') openView(layer,mode);
  else if (mode==='trade'||mode==='finance') openView('economy',mode);
  else openView(mode);
}
$('#view-picker').onchange=e=>chooseView(e.target.value);
$('#views').onclick = e=>{
  const button=e.target.closest('button');
  if (!button) return;
  chooseView(button.dataset.mode);
  $('#views [aria-pressed=true]').focus({preventScroll:true});
};
$('#indicator').onchange=()=>{resetClock();update();};
$('#crop').onchange=e=>{stop();chooseCrop(e.target.value);changeYear(year);};
$('#field').onchange=()=>{
  resetClock();
  if ($('#field').value==='guided') focusMoment(guidedWorks[0]);
  else {stop();update(true);}
};
$('#connection').onchange=()=>{
  resetClock();
  const matches=nearby(networkSelection());
  if (!matches.includes(current)) current=matches.find(m=>touches(m,flowHub)) || matches[0];
  update();
};
$('#resolution').onclick=e=>{
  const button=e.target.closest('[data-step]');
  if (!button) return;
  stop();
  intervals[layer]=Number(button.dataset.step);
  if (layer==='plague') preparePlague();
  else chooseCrop(crop);
  changeYear(!annual()?Math.floor(year/10)*10:year);
};
$('#time-zoom').onclick = () => {
  stop();
  centuryStart=centuryStart===null ? clamp(Math.floor(year/10)*10-50,1300,1700) : null;
  drawTrend();
};
$('#change').onclick = () => { showChange=!showChange; update(); };
map.addEventListener('pointermove',e=>{ if (!drag && e.pointerType==='mouse') inspectMap(e); });
map.addEventListener('pointerup',e=>{ if (e.pointerType==='touch' && !e.target.closest('button')) inspectMap(e); });
map.addEventListener('pointerleave',e=>{
  if (e.pointerType==='touch' && $('#routes .hovered')) return;
  $('#location').hidden=true;
  $('#states .hovered')?.classList.remove('hovered');
  $('#routes .hovered')?.classList.remove('hovered');
});
slider.oninput = () => {
  const chosenYear=Number(slider.value);
  resetClock();
  if (onTimeline()) return seekRecord(chosenYear);
  changeYear(chosenYear);
};
slider.onkeydown = event => {
  if (!event.key.startsWith('Arrow')) return;
  event.preventDefault();
  stop();
  const direction = ['ArrowRight','ArrowUp'].includes(event.key) ? 1 : -1;
  if (onTimeline()) stepPlayback(direction);
  else if (narrative() && !dailyQuestion() && layer!=='florence') changeYear(year+direction);
  else move(direction);
};
$('#inside-florence').onclick=()=>openArt(florencePrint);
$('#continuation').onclick = $('#detail').onclick = e => {
  const exchange=e.target.closest('[data-thread-connection]');
  if (exchange) {
    const m=cityConnections[Number(exchange.dataset.threadConnection)];
    openConnection(m,touches(m,current.city)?current.city:m.home);
    return;
  }
  const print=e.target.closest('[data-thread-print]');
  if (print) {
    const city=current.city;
    switchView('print');
    year=Number(print.dataset.threadPrint);
    current={city};
    panelClosed=false;
    update();
    return;
  }
  const residents=e.target.closest('[data-residents]');
  if (residents) {
    stop();
    if (anchor.value===residents.dataset.residents) anchor.value=current.city;
    select(entries.find(item=>item.city===residents.dataset.residents));
    if (manualCamera) frameSelection();
    return;
  }
  const flow=e.target.closest('[data-flow]');
  if (flow) return selectFlow(cityConnections[Number(flow.dataset.flow)],flowHub);
  if (e.target.closest('[data-place-events]')) {
    openView('all');
    panelClosed=false;
    select(current);
    return;
  }
  if (e.target.closest('.triptych')) return openArt(portinari);
  if (!tour && e.target.closest('a,summary')) stop();
  if (e.target.closest('[data-today]')) return showFridayPostscript();
  if (e.target.closest('[data-painting]')) {
    renderDetail();
    if (tour) frameStory(false);
    return;
  }
  if (e.target.closest('[data-florence]')) return openView('florence');
  if (e.target.closest('[data-chapter]')) return step(1);
  const series=e.target.closest('[data-series]');
  if (series) {
    switchView('politics');
    startTour(series.dataset.series);
    return;
  }
  const cityPair=e.target.closest('[data-cities]');
  if (cityPair) {
    if (layer==='florence') anchor.value='Milan';
    if (layer!=='abroad') year=Number(cityPair.dataset.cities);
    openView('compare');
    return;
  }
  const compare=e.target.closest('[data-compare]');
  if (compare) {stop();changeYear(Number(compare.dataset.compare));return;}
  const nearest=e.target.closest('[data-nearest]');
  if (nearest) {stop();changeYear(Number(nearest.dataset.nearest));return;}
  if (e.target.closest('.artwork')) {
    if (e.target.closest('.procession,.homecoming')) openArt(procession,artStudies[4].details.findIndex(d=>d.opening));
    else openArt(e.target.closest('.city-print')?florencePrint:current);
    return;
  }
  const moment = e.target.closest('[data-moment]');
  if (moment) {
    if (moment.hasAttribute('data-question')) {
      questionPicker.value=moment.dataset.question;
      switchView('daily');
    }
    focusMoment(moments[Number(moment.dataset.moment)]);
    return;
  }
  const related = e.target.closest('[data-story]');
  if (related) {
    const original = stories[Number(related.dataset.story)];
    const matches = moments.filter(m=>m.year===original.year && m.city===original.city);
    focusMoment(matches.find(m=>m.original===original) || matches.find(m=>m.field!=='music') || matches[0]);
    return;
  }
  const button = e.target.closest('[data-year]');
  if (button) {
    year=Number(button.dataset.year);
    openView(button.dataset.view);
  }
};
function move(direction) {
  if (narrative()) {
    const metric = $('#indicator');
    const series = metric.hidden ? null : indicators[metric.value];
    const steps = series ? Object.keys(benchmarks[series.lines[0][0]]).map(Number) : selection().map(s=>s.year);
    const years = steps.filter(t=>(t-year)*direction>0);
    changeYear(direction>0?Math.min(...years,storyEnd):Math.max(...years,1300));
    return;
  }
  changeYear(dates[layer][dates[layer].indexOf(year)+direction] ?? year);
}
setupPlayback();
function step(n) {
  stop();
  if (localCity) {
    const list=readingList();
    select(list[(list.indexOf(current)+n+list.length)%list.length]);
    return;
  }
  if (narrative()) {
    const all = selection();
    focusMoment(all[(all.indexOf(current)+n+all.length)%all.length]);
    return;
  }
  const list=readingList();
  select(list[(list.indexOf(current) + n + list.length) % list.length]);
}
$('#previous').onclick = () => step(-1);
$('#forward').onclick = () => step(1);
$('#close-card').onclick = () => {
  if (networkOrigin) return leaveNetwork();
  if (originOf()) return restoreMap(originOf());
  stop();
  if (clock && layer!==clock.source && ['compare','print','plague'].includes(layer)) {
    restoreClockView();
    year=clock.item.year;
    current=clock.item;
    panelClosed=true;
    update();
    return;
  }
  localCity=null;
  panelClosed=true;
  select(current);
  map.focus({preventScroll:true});
};
$('#metric').onclick=()=>{
  stop();
  panelClosed=false;
  select(current);
};
$('#count').onclick=()=>{
  if (!$('#directory').hidden) return closeDirectory();
  stop();
  const list=readingList();
  const directory=$('#directory');
  directory.replaceChildren(...list.map(item=>{
    const button=document.createElement('button');
    const text=document.createElement('span');
    const date=document.createElement('time');
    date.textContent=item.year;
    text.textContent=layer==='abroad'?`${flowLabel(item)} · ${item.flow}`:
      (localCity?'':`${item.city} · `)+(item.title||item.label||`${format(item.value)} residents`);
    button.append(date,text);
    button.setAttribute('aria-current',String(item===current));
    button.onclick=()=>{
      if (narrative() && !localCity) focusMoment(item);
      else select(item);
      $('#count').focus();
    };
    return button;
  }));
  directory.hidden=false;
  $('#count').setAttribute('aria-expanded','true');
  const active=directory.querySelector('[aria-current=true]');
  active.scrollIntoView({block:'center'});
  active.focus({preventScroll:true});
};
document.addEventListener('keydown',e=>{
  if (e.key==='Escape' && !$('#directory').hidden) {
    e.preventDefault();
    closeDirectory();
    $('#count').focus();
  }
});
$('#data-note').innerHTML = `Each estimate shows its benchmark year; k means thousands. The chart joins estimates as a visual guide, not annual observations. Select a city to compare it with two others. ${population.note} ${link(population.url,population.source)}`;
$('#plague-note').textContent = `${plague.source}. ${plague.note} Towns are counted once per decade, regardless of the number of reports. No reports does not mean no plague. `;
$('#plague-note').insertAdjacentHTML('beforeend',`${link(plague.url,'EnviDat')} · <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL</a> · <a href="plague.js" download>Download adapted database</a>`);
$('#print-note').textContent = `${printing.source}. ${printing.note} ${printing.license} `;
$('#print-note').insertAdjacentHTML('beforeend',link(printing.url,'Atlas of Early Printing'));
$('#about').onclick = () => { stop(); $('dialog').showModal(); };
$('#close-notes').onclick = () => $('dialog').close();
$('dialog').addEventListener('click',event=>{
  const {left,right,top,bottom}=$('dialog').getBoundingClientRect(),{clientX:x,clientY:y}=event;
  if (event.target===$('dialog') && (x<left || x>right || y<top || y>bottom)) $('dialog').close();
});
$('dialog').onkeydown = e => { if (e.key==='Escape') $('dialog').close(); };
$('#close-art').onclick = () => $('#gallery').close();
$('#plus').onclick = () => zoom(1.4);
$('#minus').onclick = () => zoom(1/1.4);
$('#reset').onclick=()=>mainMap() && !layerGuide && visibleBeat()?returnToStory():fit();
// Glide back to the event in hand, and let the story lead the map again.
function returnToStory() {
  cancelGlide();
  manualCamera=exploring=false;
  syncCaption();
  renderForBeat();
  sealTrip=null;
  markEventState(clock.item);
  frameBeat();
  markView();
}
// Once the reader has moved the map, the way back is lit.
function markView() {
  $('#reset').classList.toggle('adrift',manualCamera && !layerGuide && !passage);
}
$('#extent').onclick=e=>{
  const button=e.target.closest('[data-area]');
  if (!button) return;
  stop();
  explore();
  const frame=cameraHome(button.dataset.area==='europe');
  manualCamera=true;
  glideTo(frame.left,frame.top,frame.scale);
};
let wheelRest;
map.onwheel = e => {
  e.preventDefault();
  const bounds=map.getBoundingClientRect();
  // Reposition on every tick; rebuild labels once the wheel comes to rest.
  zoom(Math.exp(-e.deltaY*.002),e.clientX-bounds.left,e.clientY-bounds.top,false);
  clearTimeout(wheelRest);
  wheelRest=setTimeout(renderMarkers,120);
};
let drag;
map.onpointerdown = e => {
  if (playTimer && !tour) stop();
  if (e.button !== 0 || e.target.closest('button,.flow-hit')) return;
  cancelGlide();
  map.setPointerCapture(e.pointerId);
  drag = {id:e.pointerId, x:e.clientX-left, y:e.clientY-topEdge};
};
map.onpointermove = e => {
  if (e.pointerId !== drag?.id) return;
  manualCamera=true;
  explore();
  left = e.clientX-drag.x;
  topEdge = e.clientY-drag.y;
  position();
};
map.onlostpointercapture = () => { drag = null; renderMarkers(); };
map.onkeydown = e => {
  if (e.key === '+' || e.key === '=') zoom(1.4);
  if (e.key === '-') zoom(1/1.4);
  if (e.key.startsWith('Arrow')) {
    e.preventDefault();
    cancelGlide();
    manualCamera=true;
    if (playTimer && !tour) stop();
    explore();
    left += ({ArrowRight:-55, ArrowLeft:55}[e.key] || 0);
    topEdge += ({ArrowDown:-55, ArrowUp:55}[e.key] || 0);
    renderMarkers();
  }
};
mobile.addEventListener('change', () => {
  if (layerGuide || tour || unstarted || passage || visibleBeat()) return;
  panelClosed=mobile.matches && layer!=='abroad';
  select(current);
});
window.addEventListener('resize',()=>{
  if (beforeHomecoming) frameHomecoming();
  else if (passage) {
    ({left,topEdge,scale}=wideFrame());
    renderMarkers();
  } else fit();
  if (tour) frameStory(false);
  drawTrend();
});
// On a phone the title page has the screen to itself. When it closes, the controls arrive and the map is measured again.
let titled=true;
new ResizeObserver(()=>{
  if (!titled || (unstarted && !$('#cartouche').hidden)) return;
  titled=false;
  fit();
  drawTrend();
}).observe(map);
setupFlows();
setupLandscapes();
setupResources();
setupLayers();
setupTimeline();
setupCard();
setupMusic();
setupThreads();
setupCitations();
setupTides();
setupLanguage();
switchView('all');
fit();
update();
