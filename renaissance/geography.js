const stateColors = [
  [/Venice/, '#a44329'], [/Papal/, '#c59b26'], [/Florence|Tuscany/, '#934671'],
  [/Savoy|Sardinia/, '#335699'], [/Milan/, '#347663'], [/Naples/, '#36859a'],
  [/Genoa|Pisa/, '#a34135'], [/Aragon|Spain|Iberian/, '#b96931'],
  [/Ottoman/, '#2f735c'], [/France|French/, '#516bae'], [/Hungary/, '#9a615c'],
  [/Habsburg|Austria/, '#8c719c'], [/Swiss|Helvetic/, '#a75a4c']
];

const galley='<image href="ornaments/galley.webp" x="-55" y="-118" width="110" height="122"/>';

// Shared passages are schematic, not reconstructed tracks of individual ships.
const channelPassage=[[-5.3,35.98],[-5.8,35.95],[-6.5,36.1],[-9.4,36.7],[-10,38.8],
  [-9.8,42.6],[-9.8,43.8],[-6.4,48.5],[-5.5,49.7],[-1.05,50.48],[-1.02,50.72],[-1.34,50.81],[-1.4,50.9]];
const messinaPassage=[[9.93,43.12],[9.91,42.47],[11.2,41.7],[14.4,39.9],[15.2,38.5],
  [15.62,38.28],[15.6,38.18],[15.52,37.87],[16.8,37.2],[19,36.2],[21.45,35.8],[22.75,35.8],[23.28,36.1]];
const smyrnaPassage=[[23.28,36.1],[24.4,36.43],[25.4,36.55],[25.64,36.65],[25.91,37.15],[25.78,37.62],
  [26.2,38.28],[26.32,38.49],[26.3,38.74],[26.64,38.77],[26.8,38.43],[27.13,38.43]];

// Dates delimit the examples in Sources, not the lifetimes of the roads or ports.
// Phases describe changes in a particular trade, not total freight on a sea lane.
const tradeRoutes = [
  {from:1400,to:1599,name:'Venice–Corfu · Adriatic passage',ship:4,
    phases:[[1400,'strong','Venetian convoys sailed south before dividing for eastern and western ports.'],
      [1534,'regular','Venetian trade with the eastern Mediterranean outlived the western galley circuits.']],
    points:[[12.35,45.45],[12.7,45.25],[13.6,44.55],[14.85,43.55],[16.2,42.8],[17.9,42.4],[18.75,41.6],[19.1,40.45],[19.48,39.75],[19.6,39.4],[19.92,39.62]]},
  {from:1400,to:1533,name:'Venetian galleys · Corfu–Syracuse',
    points:[[19.92,39.62],[18.7,38.95],[17.5,37.7],[15.3,37.07]]},
  {from:1400,to:1533,name:'Venetian galleys · Syracuse–Palermo',
    points:[[15.3,37.07],[15.53,37.55],[15.55,38.18],[15.66,38.31],[15.42,38.45],[14.35,38.36],[13.38,38.13]]},
  {from:1400,to:1533,name:'Venetian galleys · Palermo–Palma',ship:2,
    points:[[13.38,38.13],[13.33,38.42],[12.05,38.42],[9.65,38.2],[7.77,38.56],[5.3,39],[2.74,39.02],[2.55,39.3],[2.65,39.57]]},
  {from:1400,to:1508,name:'Venetian galleys · Palermo–Naples–Provence',
    points:[[13.38,38.13],[13.3,39.3],[14.28,40.85],[12.7,41.02],[10.46,41.4],[10.07,42.8],[9.46,43.26],[7.3,43.2],[5.7,42.7],[4.85,43.15],[4.2,43.5]]},
  {from:1300,to:1399,name:'Genoese shipping · Genoa–Málaga–Cádiz',ship:5,
    points:[[8.93,44.4],[8.74,43.7],[6.8,42.4],[3.5,41.05],[1.65,39.75],[.85,38.6],[-.45,37.45],[-1.95,36.44],[-3.5,36.36],[-4.42,36.71],[-4.7,36.36],[-5.33,35.98],[-5.75,35.95],[-6.19,36.08],[-6.35,36.4],[-6.29,36.53]]},
  {from:1360,to:1525,name:'Genoese shipping · Genoa–Palma',ship:4,
    points:[[8.93,44.4],[8.46,43.58],[6.5,42.4],[4.64,41.5],[2.38,40.25],[2.1,39.35],[2.58,39.34],[2.65,39.57]]},
  {from:1300,to:1499,name:'Salt road · Genoa–Varzi–Pavia',land:true,
    points:[[8.93,44.4],[9.16,44.52],[9.2,44.59],[9.17,44.68],[9.2,44.82],[9.15,44.88],[9.01,44.99],[9.16,45.18]]},
  {from:1300,to:1750,name:'Brenner Pass · Venice–Augsburg',land:true,
    points:[[12.35,45.45],[12.23,45.49],[11.88,45.41],[11.54,45.55],[10.99,45.44],[10.87,45.63],[11.04,45.89],[11.12,46.07],[11.35,46.5],[11.66,46.72],[11.43,46.9],[11.51,47],[11.4,47.27],[11.26,47.44],[11.1,47.49],[10.9,47.81],[10.9,48.37]]},
  {from:1300,to:1800,name:'Gotthard Pass · Milan–Lucerne',land:true,
    points:[[9.19,45.46],[9.08,45.81],[8.95,46],[9.02,46.19],[8.97,46.36],[8.7,46.48],[8.61,46.53],[8.57,46.56],[8.59,46.64],[8.64,46.88],[8.48,47],[8.31,47.05]]},
  {from:1300,to:1474,name:'Genoa–Pera–Caffa · Black Sea trade',
    phases:[[1300,'strong','Genoese merchants traded through Pera on the Bosporus and Caffa in Crimea.'],
      [1453,'faint','After the fall of Constantinople, passage to Genoese Caffa became more difficult.']],
    points:[[8.93,44.4],...messinaPassage,[24.08,36.9],[24.7,37.13],[24.51,37.64],[24.56,37.98],[25.3,38.6],[25.7,39.85],
      [26.23,40.035],[26.39,40.115],[26.39,40.2],[26.5,40.23],[26.66,40.37],[26.81,40.45],[27.45,40.73],[28.95,40.93],
      [29,41.02],[29.06,41.07],[29.09,41.12],[29.06,41.17],[29.15,41.24],[31,43.1],[34.5,44.25],[35.55,45.05],[35.38,45.03]]},
  {from:1400,to:1532,name:'Palma–Southampton · Flanders galleys',
    phases:[[1400,'regular','The Venetian convoys carried eastern goods north and returned with wool and cloth.']],
    points:[[2.65,39.57],[2.42,38.8],[.7,38.05],[-1.9,36.35],[-4.2,36.3],...channelPassage]},
  {from:1420,to:1599,name:'Corfu–Alexandria · Venetian pepper trade',
    phases:[[1420,'strong','Venetian merchants bought pepper in Alexandria for the voyage home.'],
      [1501,'faint','Imports fell as spices reached Lisbon around Africa, but ships still sailed to Egypt.'],
      [1530,'regular','Spices continued to reach the Mediterranean through the Red Sea.'],
      [1560,'strong','Venetian pepper imports from Alexandria again rivaled those of the 1490s.']],
    points:[[19.92,39.62],[20.2,39.4],[20.05,39.1],[19.7,38.4],[21.1,36.1],[22,35.1],[24.3,34],[27,32.8],[29.92,31.2]]},
  {from:1495,to:1515,name:'Corfu–Beirut · Venetian galleys',
    phases:[[1495,'regular','Venetian cargo lists record metals and textiles carried to Beirut.']],
    points:[[19.92,39.62],[20.2,39.4],[20.05,39.1],[19.55,37.8],[21.35,35.95],[23.2,35.97],[25.9,35.6],[26.6,35.28],[27.3,35.1],[30.8,34.1],[34,33.7],[35.5,33.9]]},
  {from:1500,to:1640,name:'Lisbon · India Run via the Cape',offMap:true,
    phases:[[1500,'strong','Portuguese fleets sailed to Asia around southern Africa, beyond this map.'],
      [1590,'faint','Fewer Portuguese ships returned from Asia during the 1590s.'],
      [1600,'regular','English and Dutch companies also began using the Cape route.']],
    points:[[-9.14,38.71],[-9.6,38.6],[-10.5,36],[-13,32],[-16.8,27.2],[-20,21.8]]},
  {from:1600,to:1796,name:'Livorno–England · Gibraltar passage',
    phases:[[1600,'strong','Livorno became a Mediterranean base for English merchants trading in cloth and colonial goods.'],
      [1665,'regular','London’s plague put shipping under quarantine scrutiny at Livorno.'],
      [1667,'strong','English merchants used Livorno to redistribute cargoes around the Mediterranean.']],
    points:[[10.3,43.55],[9.6,43.45],[8.8,43.45],[7.55,42.65],[4.8,39.6],[3.35,38.7],[1.9,38.2],[-1.7,36.17],[-4,36.27],...channelPassage]},
  {from:1700,to:1800,name:'Livorno–Smyrna · Levant trade',
    phases:[[1700,'strong','Livorno sent cloth to Smyrna, and Ottoman silk and mohair to western markets.']],
    points:[[10.3,43.55],[10.05,43.2],...messinaPassage.slice(1,-1),...smyrnaPassage]},
  {from:1719,to:1800,name:'Trieste–Smyrna · Adriatic trade',
    phases:[[1719,'faint','Trieste became a free port, but its harbor still had little capacity.'],
      [1736,'regular','Dredging made room for more shipping at Trieste.'],
      [1760,'strong','Trieste had become a substantial outlet for trade with the Levant.']],
    points:[[13.77,45.65],[13,45.4],[12.9,44.7],[15.3,43],[17.8,42],[19,40.5],[19.45,38.4],[21.4,36],[22.8,35.9],...smyrnaPassage]},
  {from:1728,to:1800,name:'Trieste–Vienna · Semmering road',land:true,
    phases:[[1728,'regular','A gentler road over the Semmering Pass improved access to the Adriatic.']],
    points:[[13.77,45.65],[14.22,45.77],[14.51,46.05],[15.27,46.23],[15.65,46.56],[15.44,47.07],[15.27,47.42],[15.83,47.64],[16.37,48.21]]},
  {voyage:1492,name:'Palos–Guanahani · Columbus crosses the Atlantic',offMap:true,
    points:[[-6.89,37.23],[-7,37.08],[-8.8,35.4],[-12.6,31.2],[-15.4,28.3],[-16.2,27.85],[-17.1,28.09],[-18.8,28.1],[-29,28.2],[-39.4,27.6]],
    text:'The Genoese mariner Christopher Columbus sailed from Palos. After repairs in the Canaries, his fleet turned west. On 12 October it reached an island its inhabitants called Guanahani.',
    fact:['Last stop before crossing','La Gomera'],source:'Britannica · The first voyage',
    url:'https://www.britannica.com/biography/Christopher-Columbus/The-first-voyage',
    note:'The map ends in the Atlantic. Which of today’s islands was Guanahani remains disputed.'},
  {voyage:1497,name:'Bristol–North America · Caboto sails west',offMap:true,
    points:[[-2.59,51.45],[-2.72,51.5],[-3.15,51.34],[-4.65,51.2],[-8.3,51.1],[-10.9,51.2],[-11.5,52.2],[-20,53],[-39.4,53]],
    text:'Giovanni Caboto, a Venetian citizen known in England as John Cabot, left Bristol seeking a western passage to Asia. He reached the coast of North America.',
    fact:['Departure','Bristol Channel'],source:"Newfoundland and Labrador Heritage · Landfall evidence",
    url:'https://www.heritage.nl.ca/articles/exploration/northern-landfall.php',
    note:'The line suggests a possible departure past Ireland. Caboto’s own account is lost; neither the exact track nor the landfall is known.'}
].filter(route=>(route.voyage || route.from)<=storyEnd);

function tradePath(route) {
  const coords=route.points.map(([lon,lat])=>project({lon,lat}));
  const bends=coords.slice(1,-1).map(([x,y],i)=>{
    const [nx,ny]=coords[i+2];
    return `Q${x} ${y} ${(x+nx)/2} ${(y+ny)/2}`;
  }).join(' ');
  const d=`M${coords[0]} ${bends} L${coords.at(-1)}`;
  const ship=route.ship?`<g class="route-ship" transform="translate(${coords[route.ship]})">${galley}</g>`:'';
  const ends=route.offMap?[coords[0]]:[coords[0],coords.at(-1)];
  const [port,destination]=route.name.split(' · ')[0].split('–');
  const labels=route.voyage?`
    <g transform="translate(${coords[0]})"><text class="voyage-note" text-anchor="end" x="-5" y="-9">${port}</text></g>
    <g transform="translate(${coords.at(-1)})"><text class="voyage-note" x="16" y="-9">← Toward ${destination}</text></g>`:'';
  return `<g class="${route.voyage?'voyage':route.land?'land-route':'sea-route'}">
    <path class="route-ink" d="${d}"/>
    ${ends.map(([x,y])=>`<circle cx="${x}" cy="${y}"/>`).join('')}
    <path class="route-hit" d="${d}"/>
    ${ship}${labels}</g>`;
}

function drawTradeRoutes() {
  const routes=$('#routes');
  if (!routes.childElementCount) {
    routes.innerHTML=tradeRoutes.map(tradePath).join('');
  }
  tradeRoutes.forEach((route,i)=>{
    const group=routes.children[i],hit=group.querySelector('.route-hit');
    const active=route.voyage?(!unstarted && route.voyage===year) || layerGuide?.routeIndex===i:
      unstarted || (route.from<=year && year<=route.to);
    group.classList.remove('hovered');
    group.toggleAttribute('hidden',!active);
    if (!active) return hit.removeAttribute('data-name');
    const phase=unstarted?null:route.phases?.findLast(([start])=>start<=year);
    group.dataset.weight=route.voyage?'strong':phase?.[1] || 'regular';
    hit.dataset.name=`${route.name} · ${route.voyage || `${route.from}–${route.to}`}`+(phase?`\n${phase[2]}`:'');
  });
}

// Round each side of a shared border identically and pin multi-state junctions.
function smoothRing(points,neighbors) {
  const corners=points.map((point,i)=>{
    if (neighbors.get(point).size!==2) return point;
    const [x,y]=point.split(',').map(Number);
    const toward=other=>{
      const [u,v]=other.split(',').map(Number);
      const t=Math.min(.5,14/Math.hypot(u-x,v-y));
      return `${(x+(u-x)*t).toFixed(2)},${(y+(v-y)*t).toFixed(2)}`;
    };
    return `${toward(points.at(i-1))}Q${point} ${toward(points[(i+1)%points.length])}`;
  });
  return `M${corners.join('L')}Z`;
}

let drawnTerritories=[];
let boundaryPeriod='';

// Which districts changed hands since the map was last drawn. A long jump would
// light up half the peninsula, so only a step between nearby records is marked.
function markBoundaryChanges(previous,next,elapsed) {
  const change=$('#territory-change');
  change.getAnimations().forEach(animation=>animation.cancel());
  change.replaceChildren();
  if (!previous.size || !elapsed || elapsed>25 || (!visibleBeat() && !tour)) return;
  for (const [unit,state] of next) {
    const before=previous.get(unit);
    if (!before || before.family===state.family) continue;
    const delta=document.createElementNS(change.namespaceURI,'path');
    delta.setAttribute('d',italyUnits[unit]);
    delta.setAttribute('fill',state.color);
    change.append(delta);
  }
  if (!change.childElementCount || reducedMotion.matches) return;
  change.animate([{opacity:.34},{opacity:.28,offset:.45},{opacity:0}],{duration:Math.min(1900,beatDuration()*.85)});
}

function borderNeighbors(rings) {
  const neighbors=new Map();
  for (const points of rings) {
    points.forEach((point,i)=>{
      if (!neighbors.has(point)) neighbors.set(point,new Set());
      neighbors.get(point).add(points.at(i-1)).add(points[(i+1)%points.length]);
    });
  }
  return neighbors;
}

// The sources store closed M…Z rings with the first vertex repeated at the end.
const pathRings=path=>path.match(/M[^Z]+Z/g).map(ring=>ring.slice(1,-1).split(' ').slice(0,-1));
function smoothTerritories(items) {
  const shapes=items.map(item=>({...item,rings:pathRings(item.d)}));
  const neighbors=borderNeighbors(shapes.flatMap(s=>s.rings));
  return shapes.map(({rings,...item})=>({...item,d:rings.map(points=>smoothRing(points,neighbors)).join('')}));
}

let drawnYear=null;
let drawnUnits=new Map();
let statesOnMap=[];

function drawBoundaries() {
  const abroad=$('#states'),italy=$('#italian-states');
  const shown=$('#borders').checked;
  for (const group of [abroad,italy]) group.classList.toggle('political',layer==='politics' || subtopic.includes?.('politics') || layerGuide?.kind==='borders');
  boundaryPeriod=shown?String(year):'';

  const active=shown?territories.filter(([from,to])=>from<=year && year<=to):[];
  if (active.length!==drawnTerritories.length || active.some((t,i)=>t!==drawnTerritories[i])) {
    abroad.replaceChildren(...smoothTerritories(active.map(([, ,name,d])=>({name,d}))).map(({name,d})=>{
      const path=document.createElementNS(abroad.namespaceURI,'path');
      path.dataset.name=name;
      path.setAttribute('d',d);
      path.setAttribute('fill',stateColors.find(([pattern])=>pattern.test(name))?.[1] || '#887244');
      return path;
    }));
    drawnTerritories=active;
  }

  if (!$('#italy-cutout').hasAttribute('d')) $('#italy-cutout').setAttribute('d',Object.values(italyUnits).join(''));
  const states=shown?italianStates(year):[];
  const units=new Map(states.flatMap(state=>state.units.map(unit=>[unit,state])));
  if (drawnYear!==year) markBoundaryChanges(drawnUnits,units,drawnYear===null?0:Math.abs(year-drawnYear));
  drawnYear=shown?year:null;
  drawnUnits=units;
  const same=states.length===statesOnMap.length && states.every((s,i)=>s.key===statesOnMap[i].key && s.d===statesOnMap[i].d);
  if (same) return;
  statesOnMap=states;
  // Hand-colored maps carried a band of wash just inside each border.
  italy.innerHTML=smoothTerritories(states).map(({key,d,color},i)=>`<g style="--ink:${color}">
    <clipPath id="state-${i}"><path d="${d}"/></clipPath>
    <path class="state-wash" d="${d}" data-key="${key}"/>
    <path class="state-band" d="${d}" clip-path="url(#state-${i})"/>
    <path class="state-line" d="${d}"/></g>`).join('');
}

const stateRule=state=>state.name+(state.overlord?` · ${state.overlord}`:'');

// Name each state inside its own land, giving way to cities and sea lettering.
function nameStates() {
  const layer=$('#state-names');
  settleLanguage();
  layer.replaceChildren();
  paper.classList.toggle('states-named',statesOnMap.length>0 && scale>=.3);
  if (!statesOnMap.length || network() || beforeHomecoming || scale<.3) return;
  const frame=map.getBoundingClientRect();
  const taken=[...map.querySelectorAll('#markers b:not([hidden]),#markers .settlement,#landmarks button:not([hidden]),#resource-marks button:not([hidden]),.landmark,.population-place,.network-place'),
    ...document.querySelectorAll('#extent,#zoom,#follow-printing,#cartouche,#beat-note:not([inert]),#map-key')]
    .map(el=>el.getBoundingClientRect()).filter(r=>r.width)
    .map(r=>({x:r.left-frame.left-7,r:r.right-frame.left+7,y:r.top-frame.top-2,b:r.bottom-frame.top+2}));
  const labelled=new Set([...map.querySelectorAll('#markers b:not([hidden]),.population-place,.network-place')].map(b=>b.parentElement.dataset.city));
  const w=map.clientWidth,h=map.clientHeight;
  const inside=(state,x,y)=>{
    if (!outlines.has(state.d)) outlines.set(state.d,new Path2D(state.d));
    return pointCheck.isPointInPath(outlines.get(state.d),x,y,'evenodd');
  };
  for (const state of [...statesOnMap].sort((a,b)=>b.area-a.area)) {
    const full=clamp(Math.sqrt(state.area)*scale*.085,9.5,14);
    const [u,v]=state.label;
    const cx=left+u*scale,cy=topEdge+v*scale;
    const own=(x,y)=>inside(state,(x-left)/scale,(y-topEdge)/scale);
    let spot,size,lines,half,tall;
    // Try the full title first, then a smaller hand, then the short name.
    for (const [text,hand] of [[state.name,full],[state.name,9.5],[state.short,9.5]]) {
      if (text===state.short && labelled.has(text)) break;
      size=hand;
      const words=text.split(' ');
      lines=chinese?[text]:words.length>2?[words.slice(0,-1).join(' '),words.at(-1)]:words;
      pointCheck.font=`600 ${size}px ${cityFont}`;
      half=Math.max(...lines.map(line=>pointCheck.measureText(say(line).toUpperCase()).width+say(line).length*size*.13))/2;
      tall=lines.length*size*.62;
      search: for (let reach=0;reach<=190;reach+=9) {
        const turns=reach?16:1;
        for (let i=0;i<turns;i++) {
          const x=cx+Math.cos(i*Math.PI/8)*reach,y=cy+Math.sin(i*Math.PI/8)*reach;
          if (x-half<16 || x+half>w-16 || y-tall<16 || y+tall>h-16) continue;
          if (taken.some(b=>x-half<b.r && x+half>b.x && y-tall<b.b && y+tall>b.y)) continue;
          // Lettering may overhang a coast a little, but its body stays on its own land.
          if (!own(x,y) || !own(x-half*.55,y) || !own(x+half*.55,y)) continue;
          spot={x,y};
          break search;
        }
      }
      if (spot) break;
    }
    if (!spot) continue;
    taken.push({x:spot.x-half-6,r:spot.x+half+6,y:spot.y-tall,b:spot.y+tall});
    const name=document.createElement('span');
    name.innerHTML=lines.join('<br>');
    name.dataset.x=(spot.x-left)/scale;
    name.dataset.y=(spot.y-topEdge)/scale;
    name.style.cssText=`left:${spot.x}px;top:${spot.y}px;font-size:${size}px;--ink:${state.color}`;
    layer.append(name);
  }
}

function positionStateNames() {
  for (const name of $('#state-names').children) {
    name.style.left=`${left+name.dataset.x*scale}px`;
    name.style.top=`${topEdge+name.dataset.y*scale}px`;
  }
}

// Köppen-Geiger classes share a wash where their seasonal patterns are similar.
const climateBands=[
  [1,3,'Tropical','#699760',.25],
  [4,4,'Hot desert','#f6c47f',.78],
  [5,5,'Cold desert','#e5b67f',.68],
  [6,7,'Semi-arid steppe','#dca451',.53],
  [8,10,'Mediterranean · dry summers','#ddbe66',.27],
  [11,13,'Temperate · dry winters','#b4ac66',.22],
  [14,16,'Temperate · no dry season','#699860',.22],
  [17,20,'Cold · dry summers','#a1977e',.25],
  [21,24,'Cold · dry winters','#8d928c',.25],
  [25,28,'Cold · no dry season','#7795a3',.23],
  [29,30,'Tundra or ice','#e1edf1',.43]
];
const climateGrid=new Uint8Array(3072*1536);
function paintClimate() {
  const canvas=$('#climate-wash');
  const context=canvas.getContext('2d');
  const image=context.createImageData(canvas.width,canvas.height);
  const runs=atob(climateRuns);
  const palette=Array.from({length:31},(_,code)=>climateBands.find(([low,high])=>code>=low && code<=high));
  let cursor=0;
  for (let i=0;i<runs.length;i+=2) {
    const pair=runs.charCodeAt(i)*256+runs.charCodeAt(i+1);
    const code=pair&31,end=cursor+(pair>>5);
    if (code) {
      const band=palette[code];
      const rgb=parseInt(band[3].slice(1),16);
      climateGrid.fill(climateBands.indexOf(band)+1,cursor,end);
      for (let j=cursor;j<end;j++) {
        image.data[j*4]=rgb>>16;
        image.data[j*4+1]=(rgb>>8)&255;
        image.data[j*4+2]=rgb&255;
        image.data[j*4+3]=band[4]*255;
      }
    }
    cursor=end;
  }
  if (cursor!==climateGrid.length) throw new Error('Incomplete climate grid');
  context.putImageData(image,0,0);
}

function climateAt(x,y,includeHidden=false) {
  if (!includeHidden && !$('#relief').checked) return;
  const col=Math.floor((x+2560)/3),row=Math.floor((y+1536)/3);
  if (col<0 || col>=3072 || row<0 || row>=1536) return;
  return climateBands[climateGrid[row*3072+col]-1];
}

function setupLandscapes() {
  paintClimate();
  for (const [kind,title] of [['sun','Climate zones'],['plain','Farming regions'],['pass','Mountain passes'],['water','Lost waters']]) {
    for (const [i,place] of landscapes.entries()) {
      if (place.kind!==kind) continue;
      const pin=document.createElement('button');
      pin.className=kind;
      pin.dataset.place=i;
      pin.innerHTML=icon(kind);
      pin.title=`${title}: ${place.name}`;
      pin.setAttribute('aria-label',pin.title);
      pin.onclick=()=>openGuide('landscape',i);
      $('#landmarks').append(pin);
    }
  }
  $('#relief').addEventListener('change',()=>{
    const style=$('#relief').checked?'terrain':'engraved';
    $('#italy-relief').src=`italy-${style}.webp`;
    $('#regional').src=`europe-${style}.webp`;
  });
}

// What a place was known for: a small ink drawing and one word. No color, so it never competes with the map's own measure.
const resourceShown=site=>unstarted || (year>=site.from && year<=site.to);
const resourcesVisible=()=>mainMap() && !tour && !network() && !beforeHomecoming && ($('#resources').checked || layerGuide?.kind==='resources');
function setupResources() {
  for (const [i,site] of resources.entries()) {
    const pin=document.createElement('button');
    pin.dataset.site=i;
    pin.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${resourceDrawings[site.kind]}</svg><b>${site.what}</b><i></i>`;
    pin.title=`${site.what} · ${site.name}`;
    pin.setAttribute('aria-label',pin.title);
    pin.onclick=()=>openGuide('resources',i);
    $('#resource-marks').append(pin);
  }
  $('#resources').addEventListener('change',()=>{ if (!layerGuide) renderMarkers(); });
}

// A dot marks the exact place. Its drawing stands on it, or close by on a fine line where a city is in the way.
// Positions depend on the zoom alone, so the marks hold still while the story moves on. Where the map is too
// small for them all, the lesser places keep only their dots.
let resourcePlan={};
function planResources() {
  const size=Math.round(scale*250)/250,key=[size,chinese,mobile.matches].join();
  if (resourcePlan.key===key) return resourcePlan.spots;
  const taken=[],spots=[],points=resources.map(site=>project(site).map(n=>n*size));
  const radius=size<=.18?7:skylineRadius(map.clientWidth)*1.18;
  for (const name of keyCities) {
    const [x,y]=project(cities.get(name)).map(n=>n*size);
    taken.push([x-radius,y-radius,x+radius,y+7]);
  }
  points.forEach(([x,y],i)=>taken.push([x-5,y-5,x+5,y+5,i]));
  pointCheck.font='italic 400 13.5px "Cardo",serif';
  resources.forEach((site,i)=>{
    const [x,y]=points[i],half=Math.max(15,(pointCheck.measureText(say(site.what)).width)/2+3);
    const fits=(dx,dy)=>!taken.some(([l,t,r,b,own])=>own!==i && x+dx-half<r && x+dx+half>l && y+dy-14<b && y+dy+29>t);
    // Seen from this far, drawings would only hide the cities.
    if (size<.172) return spots[i]=null;
    let best=fits(0,0)?{dx:0,dy:0,far:0}:null;
    if (!best) for (let dy=-52;dy<=44;dy+=4) for (let dx=-half-28;dx<=half+28;dx+=4) {
      const gapX=Math.max(0,Math.abs(dx)-half),gapY=dy>0?Math.max(0,dy-14):Math.max(0,-dy-29),far=Math.hypot(gapX,gapY);
      if (far<5 || far>26 || far+Math.abs(dx)*.05>=(best?.far ?? Infinity) || !fits(dx,dy)) continue;
      best={dx,dy,far:far+Math.abs(dx)*.05};
    }
    spots[i]=best;
    if (best) taken.push([x+best.dx-half,y+best.dy-14,x+best.dx+half,y+best.dy+29]);
  });
  resourcePlan={key,spots};
  return spots;
}

function placeResources() {
  const marks=$('#resource-marks');
  marks.hidden=!resourcesVisible();
  marks.dataset.now=resources.map(site=>Number(resourceShown(site))).join('');
  if (marks.hidden) return;
  const spots=planResources(),chosen=layerGuide?.kind==='resources'?layerGuide.index:null;
  for (const pin of marks.children) {
    const i=Number(pin.dataset.site),active=i===chosen,spot=spots[i] || (active?{dx:0,dy:-34}:null);
    pin.setAttribute('aria-pressed',String(active));
    pin.hidden=!active && !resourceShown(resources[i]);
    pin.classList.toggle('only-dot',!spot);
    pin.classList.toggle('on-spot',!!spot && !spot.dx && !spot.dy);
    const {dx,dy}=spot || {dx:0,dy:0},line=Math.max(0,Math.hypot(dx,dy)-15);
    pin.dataset.dx=dx;
    pin.dataset.dy=dy;
    pin.style.setProperty('--dx',`${-dx}px`);
    pin.style.setProperty('--dy',`${-dy}px`);
    pin.style.setProperty('--line',`${dy<-15 && Math.abs(dx)<20?Math.max(0,-dy-29):line}px`);
    pin.style.setProperty('--turn',`${Math.atan2(dy,dx)}rad`);
  }
  positionResources();
}

// The ground the drawings and their words stand on, for the names that come after them.
function resourceBoxes() {
  const marks=$('#resource-marks');
  if (marks.hidden) return [];
  const frame=map.getBoundingClientRect();
  return [...marks.children].filter(pin=>!pin.hidden && !pin.matches('.only-dot')).map(pin=>{
    const r=pin.getBoundingClientRect();
    return {left:r.left-frame.left,right:r.right-frame.left,top:r.top-frame.top,bottom:r.bottom-frame.top};
  });
}

// Over the years, marks come and go in the year a place begins or ends.
function refreshResources() {
  const now=resources.map(site=>Number(resourceShown(site))).join('');
  if (now===$('#resource-marks').dataset.now) return;
  placeResources();
}

function positionResources() {
  const marks=$('#resource-marks');
  if (!resourcesVisible()) marks.hidden=true;
  if (marks.hidden) return;
  for (const pin of marks.children) {
    if (pin.hidden) continue;
    const [u,v]=project(resources[pin.dataset.site]);
    pin.style.left=`${left+u*scale+Number(pin.dataset.dx)}px`;
    pin.style.top=`${topEdge+v*scale+Number(pin.dataset.dy)}px`;
  }
}

function positionLandscapes() {
  const marks=$('#landmarks');
  const reading=layerGuide?.kind==='landscape';
  // Farming and mountain signs belong to the Landscape guide. The rest of the time the relief is enough.
  marks.hidden=!reading || !$('#relief').checked;
  if (marks.hidden) return;
  settleLanguage();
  const obstacles=[];
  const origin=map.getBoundingClientRect();
  for (const node of markers.querySelectorAll('.key-city,.settlement,b:not([hidden])')) {
    const rect=node.getBoundingClientRect();
    if (rect.width) obstacles.push({x:rect.left-origin.left-11,y:rect.top-origin.top-11,r:rect.right-origin.left+11,b:rect.bottom-origin.top+11});
  }
  const w=map.clientWidth,h=map.clientHeight;
  for (const pin of marks.children) {
    const place=landscapes[pin.dataset.place];
    const [u,v]=project(place);
    const x=left+u*scale,y=topEdge+v*scale;
    const active=reading && Number(pin.dataset.place)===layerGuide.index;
    pin.hidden=(!reading && (place.kind==='water' || (visibleBeat() && place.kind==='plain'))) ||
      x<10 || y<10 || x>w-10 || y>h-10 ||
      (!active && obstacles.some(box=>x>box.x && x<box.r && y>box.y && y<box.b));
    pin.setAttribute('aria-pressed',String(active));
    pin.style.left=`${x}px`;
    pin.style.top=`${y}px`;
  }
}

function drawGeography() {
  $('#climate-wash').hidden=!$('#relief').checked;
  $('#location').hidden=true;
  $('#journeys').style.display=layer==='florence'?'block':'none';
  paper.classList.toggle('wider',regional());
  if (followingPrint && onTimeline()) drawPrintingThread();
  else drawTimeEvidence();
  drawPeriodWaters($('#waters'),unstarted?null:year);
  drawBoundaries();
  drawVessel();
  drawTradeRoutes();
}

function drawConnections() {
  const paths=[], hubs=new Set();
  const focus=current || entries[0];
  const links=florenceStory.items.filter((item,i,all)=>item.home!==item.city &&
    (item===focus || (item.city!==focus?.city && i===all.findIndex(m=>m.city===item.city))));
  for (const item of links.sort((a,b)=>Number(a===focus)-Number(b===focus))) {
    const [x1,y1]=project(cities.get(item.home));
    const [x2,y2]=project(item.place);
    const bend=Math.min(280,Math.hypot(x2-x1,y2-y1)*.18);
    const d=`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2-bend} ${x2} ${y2}`;
    if (item===focus) paths.push(`<path class="halo" d="${d}"/>`);
    paths.push(`<path class="${item===focus?'featured':item.year>year?'future':''}" data-city="${item.city}" d="${d}"/>`);
    hubs.add(item.home);
  }
  for (const name of hubs) {
    const [x,y]=project(cities.get(name));
    paths.push(`<circle cx="${x}" cy="${y}" r="16" class="${name===focus?.home?'origin':''}"/>`);
  }
  $('#journeys').innerHTML=paths.join('');
}

function tradeRouteAt(point) {
  const hits=[...$('#routes').querySelectorAll('[data-name]')]
    .filter(el=>el.isPointInStroke(point) && getComputedStyle(el.closest('#routes>g')).display!=='none');
  if (hits.length<2) return hits[0];
  // Broad touch targets can overlap near a shared port. Prefer the closer stroke.
  const paths=hits.map(el=>new Path2D(el.getAttribute('d')));
  pointCheck.save();
  for (const width of [2,5,8]) {
    pointCheck.lineWidth=width/scale;
    const index=paths.findIndex(path=>pointCheck.isPointInStroke(path,point.x,point.y));
    if (index>=0) {
      pointCheck.restore();
      return hits[index];
    }
  }
  pointCheck.restore();
  return hits[0];
}

function inspectMap(event) {
  const note = $('#location');
  const svg = $('#overlay');
  const point = new DOMPoint(event.clientX,event.clientY).matrixTransform(svg.getScreenCTM().inverse());
  const onLink=event.target.closest('.flow-hit,button');
  const held=!onLink && $('#borders').checked ? italianStateAt(point.x,point.y,year) : null;
  const target=onLink?null:tradeRouteAt(point) ||
    (!held && [...svg.querySelectorAll('#states [data-name]')].reverse().find(el=>el.isPointInFill(point)));
  const route=target?.closest('#routes g');
  const oldRoute=$('#routes .hovered');
  if (oldRoute!==route) {
    oldRoute?.classList.remove('hovered');
    route?.classList.add('hovered');
  }
  const band=onLink?null:climateAt(point.x,point.y);
  note.hidden = !target && !band && !held;
  const state=target?.closest('#states path') || (!route && held?$(`#italian-states [data-key="${held.key}"]`):null);
  const territory=!route && held?`${stateRule(held)} · ${year}`:state?`${target.dataset.name} · ${boundaryPeriod}`:target?.dataset.name;
  note.classList.toggle('route-note',!!route);
  note.textContent=route?territory:[territory,band && `${band[2]} · 1901–1930`].filter(Boolean).join('  /  ');
  const previous=$(':is(#states,#italian-states) .hovered');
  if (previous!==state) {
    previous?.classList.remove('hovered');
    state?.classList.add('hovered');
  }
}

const pointCheck = document.createElement('canvas').getContext('2d');
const outlines = new Map();

function mappedState(place, date) {
  const [x,y] = project(place);
  const local=italianStateAt(x,y,date);
  if (local) return local.name;
  for (const [start,end,name,path] of territories) {
    if (date<start || date>end) continue;
    if (!outlines.has(path)) outlines.set(path,new Path2D(path));
    if (pointCheck.isPointInPath(outlines.get(path),x,y,'evenodd')) return name;
  }
}

function stateColor(place,date) {
  const local=italianStateAt(...project(place),date);
  if (local) return local.color;
  const name=mappedState(place,date);
  return name && stateColors.find(([pattern])=>pattern.test(name))?.[1];
}

function borderHistory(item) {
  if (item.localRule) return `<div class="boundary"><small>${item.city} · ${item.year} · Local rule</small>${item.localRule}</div>`;
  if (layer!=='politics'||!$('#borders').checked) return '';
  const place=item.place || cities.get(item.city);
  const then=year>=1350?year-50:year+50;
  const nowName=mappedState(place,year);
  if (!nowName) return '';
  const thenName=mappedState(place,then);
  const compare=thenName && thenName!==nowName
    ? `<button class="boundary-link" data-compare="${then}">${then} · ${thenName} ${icon('next')}</button>` : '';
  return `<div class="boundary"><small>On the map in ${year}</small>${nowName}${compare}</div>`;
}
