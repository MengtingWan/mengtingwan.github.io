// Period detail: what was afloat, who held office, and how historians divide the centuries.
const eras=[
  [1300,1399,'Prologue','City-states, Giotto and Dante, then the Black Death.'],
  [1400,1493,'Early Renaissance','Five powers dominate: Milan, Venice, Florence, the papacy and Naples.'],
  [1494,1559,'Italian Wars','France, Spain and the Empire fight for Italy until the peace of Cateau-Cambrésis.'],
  [1560,1600,'Late Renaissance','Spain holds Milan, Naples, Sicily and Sardinia.'],
  [1601,1633,'Epilogue','Caravaggio, early opera and the trial of Galileo.']
];

function drawEras(frame) {
  const strip=$('#eras');
  pointCheck.font=`italic 700 13px ${getComputedStyle(strip).getPropertyValue('--title')}`;
  strip.replaceChildren(...eras.map(([from,to,name,text])=>{
    const span=document.createElement('span');
    const start=frame.x(from),end=Math.min(frame.w,frame.x(to+1));
    span.style.left=`${start}px`;
    span.style.width=`${end-start}px`;
    // Leave a name out rather than cut it short.
    if (pointCheck.measureText(say(name)).width+12<=end-start) span.textContent=name;
    span.title=`${name} · ${from}–${to}. ${text}`;
    span.classList.toggle('aside',!inRenaissance(from));
    span.classList.toggle('current',!unstarted && year>=from && year<=to);
    return span;
  }));
}

// Offices change hands within a year, so a changeover names both holders.
function powerAt(city,date) {
  if (typeof rulersAt!=='function') return null;
  const terms=rulersAt(city,date);
  if (!terms.length) return null;
  return {names:terms.map(t=>t.name).join(', then '),note:terms.findLast(t=>t.note)?.note || ''};
}

function inPowerLine(item) {
  const power=!item.place && powerAt(item.city,item.year);
  return power?`<span class="in-power"><small>In power</small>${power.names}</span>`:'';
}

// Oared galleys carried the early trade. Full-rigged ships followed.
function drawVessel() {
  const src=unstarted || year<1470?'ornaments/galley.webp':'ornaments/ship.webp';
  const ship=$('.ornament.caravel');
  if (ship.getAttribute('src')!==src) ship.src=src;
}

// The border counts degrees of longitude and latitude, as printed maps did, and it moves
// with the map. Dark and light lengths alternate.
const border=9;
function drawNeatline() {
  const w=map.clientWidth,h=map.clientHeight,n=border;
  const perDegree=32768/360*scale;
  const step=[.25,.5,1,2,5,10].find(d=>d*perDegree>=26) || 10;
  const lonAt=x=>((x-left)/scale-1024)*360/32768;
  const latAt=y=>Math.atan(Math.sinh((5120-(y-topEdge)/scale)*2*Math.PI/32768))*180/Math.PI;
  let bars='';
  const run=(from,to,length,at,cut)=>{
    for (let d=Math.floor(from/step)*step;d<to;d+=step) {
      if (Math.round(d/step)%2) continue;
      const a=clamp(at(d),n,length-n),b=clamp(at(d+step),n,length-n);
      if (Math.abs(b-a)>.5) bars+=cut(Math.min(a,b),Math.max(a,b));
    }
  };
  run(lonAt(0),lonAt(w),w,d=>left+project({lon:d,lat:0})[0]*scale,(a,b)=>`M${a} 3H${b}V${n-2}H${a}ZM${a} ${h-n+2}H${b}V${h-3}H${a}Z`);
  run(latAt(h),latAt(0),h,d=>topEdge+project({lon:0,lat:d})[1]*scale,(a,b)=>`M3 ${a}V${b}H${n-2}V${a}ZM${w-n+2} ${a}V${b}H${w-3}V${a}Z`);
  const [ground,degrees,edge]=$('#neatline').children;
  ground.setAttribute('d',`M0 0H${w}V${h}H0ZM${n} ${n}V${h-n}H${w-n}V${n}Z`);
  degrees.setAttribute('d',bars);
  edge.setAttribute('d',`M2.5 2.5H${w-2.5}V${h-2.5}H2.5ZM${n-1.5} ${n-1.5}H${w-n+1.5}V${h-n+1.5}H${n-1.5}ZM${n+2.5} ${n+2.5}H${w-n-2.5}V${h-n-2.5}H${n+2.5}Z`);
}
