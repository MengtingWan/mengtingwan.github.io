const portinari=culture.find(m=>m.image==='portinari');
const firstConnection=cityConnections.find(m=>m.home==='Florence' && m.city==='Bruges' && m.year===1483);
let flowHub='Florence';
let lastConnection=firstConnection;
let motionEnabled;

function touches(m,city) {
  return m.home===city || m.city===city;
}

function flowType(m) {
  return connectionsByKind[m.kind];
}

function flowPlace(name,date) {
  return name==='Istanbul' && date<=1453?'Constantinople':name==='Feodosia'?'Caffa':name;
}

function flowPair(m) {
  const names=m.direction==='in'?[m.city,m.home]:[m.home,m.city];
  return names.map(n=>flowPlace(n,m.year));
}

function flowLabel(m) {
  return flowPair(m).join(m.direction==='link'?' & ':m.direction==='both'?' ↔ ':' → ');
}

function networkSelection() {
  const filter=$('#connection').value;
  return cityConnections.filter(m=>inStory(m) && (filter==='all'||flowType(m)===filter));
}

function selectFlow(m,hub) {
  stop();
  flowHub=hub;
  focusMoment(m);
}

function flowDetails(m) {
  const pair=flowLabel(m),hubName=flowPlace(flowHub,m.year);
  const label=$(`#connection option[value="${flowType(m)}"]`).textContent;
  const peer=flowHub===m.home?m.city:m.home;
  const related=entries.filter(other=>other!==m && touches(other,flowHub));
  const paired=related.find(other=>touches(other,peer));
  const others=related.filter(other=>other!==paired);
  const title=m===firstConnection?'A Flemish altarpiece arrives in Florence':m.title;
  const image=m===firstConnection?`<button class="artwork triptych" aria-label="Enlarge the Portinari Altarpiece">
    <img src="works/portinari.webp" alt="Hugo van der Goes, The Portinari Altarpiece"><span>${icon('expand')}</span></button>`:'';
  const local=moments.some(event=>event.city===flowHub && Math.abs(event.year-m.year)<=windows.all);
  return `${image}<article>
    <div class="flow-pair" style="--flow:${eventType(m)[2]}">${pair}<time>${m.when||m.year}</time></div>
    <h3>${title}</h3><p>${m.text}</p>${sourcesOf(m)}${lifeLinks(m)}
    ${paired?`<button class="related paired" data-flow="${cityConnections.indexOf(paired)}">
      <span><small>${paired.year} · ${flowLabel(paired)}</small>${paired.flow}</span>${icon('next')}</button>`:''}
    <div class="flow-actions">
      ${local?`<button data-place-events>${icon('all')}Events in ${hubName}</button>`:''}
      ${cities.has(m.city)&&cities.has(m.home)?`<button data-cities="${closestYear(m.year)}">${icon('people')}Compare</button>`:''}
    </div>
    ${others.length?`<div class="flow-related"><h4>Also linked to ${hubName}</h4>${others.map(other=>`
      <button data-flow="${cityConnections.indexOf(other)}" style="--flow:${eventType(other)[2]}">
        <time>${other.year}</time><span>${other.flow}<small>${flowLabel(other)}</small></span>${icon('next')}
      </button>`).join('')}</div>`:''}
    ${flowHub==='Florence'?`<button class="related" data-florence>Florence, 1378–1504 ${icon('next')}</button>`:''}
    <small class="flow-note">${label} · Lines connect places, not exact routes.</small>
  </article>`;
}

function flowNodes(records=entries) {
  const nodes=new Map();
  for (const m of records) {
    for (const [name,place] of [[m.home,cities.get(m.home)],[m.city,m.place]]) {
      if (!nodes.has(name)) nodes.set(name,{name,place,links:[]});
      nodes.get(name).links.push(m);
    }
  }
  return nodes;
}

function traceNetwork(pins,nodes) {
  const paths=document.querySelectorAll('#flow-lines g[data-flow]');
  let hovered,focused;
  function trace(pin) {
    const name=pin?.dataset.city;
    const peers=new Set(nodes.get(name)?.links.flatMap(m=>[m.home,m.city]));
    for (const path of paths) {
      path.classList.toggle('lit',touches(cityConnections[path.dataset.flow],name));
    }
    for (const point of pins) {
      const city=point.dataset.city;
      point.classList.toggle('network-peer',peers.has(city));
      const label=point.querySelector('.network-place');
      if (label) label.hidden=[hovered,focused].some(p=>p?.dataset.city===city && p.classList.contains('marker'));
    }
  }
  for (const pin of pins) {
    if (!nodes.has(pin.dataset.city)) continue;
    pin.addEventListener('mouseenter',()=>{hovered=pin;trace(pin);});
    pin.addEventListener('mouseleave',()=>{hovered=null;trace(focused);});
    pin.addEventListener('focus',()=>{focused=pin;trace(pin);});
    pin.addEventListener('blur',()=>{focused=null;trace(hovered);});
  }
}

// Population and network names share the same space and never label a town twice.
function labelMapPlaces() {
  if (network()) return;
  const item=eventConnection();
  const nodes=item?flowNodes([item]):new Map();
  // Large towns are always named. Figures wait for the guide.
  const townsVisible=!!activeHeat;
  if (!nodes.size && !townsVisible) return;
  const pins=map.querySelectorAll('button[data-city]');
  if (nodes.size) traceNetwork(pins,nodes);
  if (!onTimeline() || beforeHomecoming) return;

  const frame=map.getBoundingClientRect();
  const controls=[...document.querySelectorAll('#extent,#zoom,#scale,#compass,#cartouche,.windrose,#map-key,#toolbar,#location,#follow-printing,#beat-note:not([inert]),.voyage-note')]
    .map(el=>el.getBoundingClientRect()).filter(r=>r.width);
  const taken=[...controls];
  if (focused()) {
    const [[u,v]]=beatPlaces(clock.item),x=frame.left+left+u*scale,at=topEdge+v*scale,y=frame.top+at;
    taken.push({left:x-28,right:x+28,top:sealHangs(at,x-frame.left)?y+6:y-78,bottom:sealHangs(at,x-frame.left)?y+78:y-6});
  }
  const named=new Set(keyCities),lit=tideTowns(),brightest=Math.max(1,...[...lit.values()].map(town=>town[3]));
  const candidates=[];
  for (const el of [...pins,...map.querySelectorAll('.marker>b,.marker>svg,#landmarks button,#resource-marks button:not([hidden])')]) {
    const box=el.getBoundingClientRect();
    if (!box.width) continue;
    taken.push(box);
    if (el.matches('.marker>b')) named.add(el.parentElement.dataset.city);
    const town=townsVisible && el.parentElement.id==='context-population'?el.dataset.city:null,glow=lit.get(town)?.[3] || 0;
    const people=town?heatTotals.get(town) ?? townSize(townNamed.get(town),heatDate()):0;
    // Towns that matter to the change on show take their places first, then the others by size.
    const residents=glow?1e7*(1+glow/brightest):passage && lit.size?0:people;
    const populationPin=glow>0 || residents>=Math.min(24000,7000/scale);
    if ((!populationPin && !el.matches('.connection-point')) || el.offsetLeft<0 || el.offsetTop<0 || el.offsetLeft>frame.width || el.offsetTop>frame.height) continue;
    const name=el.dataset.city;
    const links=nodes.get(name)?.links || [];
    const x=box.left+box.width/2,y=box.top+box.height/2;
    if (controls.some(r=>x>=r.left && x<=r.right && y>=r.top && y<=r.bottom)) continue;
    const featured=!populationPin && links.includes(item);
    const abroad=!population.cities.some(city=>city.name===name);
    candidates.push({el,name,x,y,featured,abroad,count:links.length,residents});
  }
  candidates.sort((a,b)=>b.featured-a.featured || b.residents-a.residents || b.abroad-a.abroad || b.count-a.count);
  let budget=clamp(Math.round(frame.width*frame.height/55000),4,16);
  let populationBudget=Math.ceil(frame.width*frame.height/18000);
  pointCheck.font=`500 ${mobile.matches?11:12}px ${cityFont}`;
  for (const {el,name,x,y,featured,residents} of candidates) {
    if (named.has(name) || (residents && populationBudget<=0)) continue;
    const text=flowPlace(name,year);
    const figure=tollFigure(name) || (heatTotals.has(name) && showFigures()?format(heatTotals.get(name)):'');
    const half=pointCheck.measureText(say(text)).width*(featured && focused()?.76:.55)+6+(figure?figure.length*3.5+3:0);
    const side=(x<frame.left+frame.width/2?-1:1)*(half+10);
    const positions=[[side,0],[-side,0],[0,-19],[0,19],[side,-15],[-side,-15],[side,15],[-side,15]];
    // The place in question is always named, even in a crowd.
    if (featured) positions.push([0,30],[side+24,0],[-side-24,0],[0,44]);
    if (featured && focused() && name===(arrives(item)?item.home:item.city)) positions.push([0,sealHangs(y-frame.top,x-frame.left)?-19:21,true]);
    for (const [aside,dy,insist] of positions) {
      const dx=insist?clamp(x,frame.left+openMap().x+half+6,frame.right-half-4)-x:aside;
      const l=x+dx-half,r=x+dx+half,t=y+dy-10,b=y+dy+10;
      if (l<frame.left+4 || r>frame.right-4 || t<frame.top+4 || b>frame.bottom-4) continue;
      if (!insist && taken.some(p=>l<p.right && r>p.left && t<p.bottom && b>p.top)) continue;
      // A name that takes its place regardless makes its neighbors give way.
      if (insist) for (const other of map.querySelectorAll('.marker>b:not([hidden])')) {
        const box=other.getBoundingClientRect();
        if (!box.width || l>=box.right || r<=box.left || t>=box.bottom || b<=box.top) continue;
        other.hidden=true;
        other.classList.add('crowded');
      }
      taken.push({left:l,right:r,top:t,bottom:b});
      named.add(name);
      if (residents) populationBudget--;
      const label=document.createElement('span');
      label.className=residents?'population-place':'network-place';
      label.classList.toggle('secondary',!residents && budget--<=0);
      label.classList.toggle('featured',featured);
      label.style.left=`calc(50% + ${dx}px)`;
      label.style.top=`calc(50% + ${dy}px)`;
      label.textContent=text;
      if (figure) label.insertAdjacentHTML('beforeend',`<span class="resident-count" aria-hidden="true">${figure}</span>`);
      el.append(label);
      break;
    }
  }
}

function renderFlows() {
  const nodes=flowNodes();
  const picker=$('#flow-place');
  picker.replaceChildren(...[...nodes.keys()].map(name=>new Option(flowPlace(name,year),name))
    .sort((a,b)=>a.text.localeCompare(b.text)));
  picker.value=flowHub;
  const direct=new Set(entries.filter(m=>touches(m,flowHub)).flatMap(m=>[m.home,m.city]));
  const ordered=[...nodes.values()].sort((a,b)=>b.links.length-a.links.length);
  const selected=current && (current.home===flowHub?current.city:current.home);
  const priority=n=>n===flowHub?3:n===selected?2:direct.has(n)?1:0;
  ordered.sort((a,b)=>priority(b.name)-priority(a.name));
  const taken=[];
  const w=map.clientWidth,h=map.clientHeight;
  const point=place=>project(place).map(v=>v*scale);
  function reserve(x,y,half,height,allowBackground=false) {
    const box={x:x-half,r:x+half,y:y-height,b:y+height};
    if (left+box.x<4 || left+box.r>w-4 || topEdge+box.y<3 || topEdge+box.b>h-3) return false;
    if (taken.some(p=>!(allowBackground && p.background) && box.x<p.r && box.r>p.x && box.y<p.b && box.b>p.y)) return false;
    taken.push(box);
    return true;
  }
  for (const box of [$('#zoom'),$('#map-key'),$('#scale'),$('#extent')]) {
    if (!box.offsetWidth) continue;
    const x=box.offsetLeft-left,y=box.offsetTop-topEdge;
    taken.push({x:x-4,r:x+box.offsetWidth+4,y:y-4,b:y+box.offsetHeight+4});
  }
  for (const node of ordered) {
    const [x,y]=point(node.place);
    taken.push({x:x-7,y:y-7,r:x+7,b:y+7,background:priority(node.name)<2});
  }
  const links=entries.filter(m=>touches(m,flowHub));
  drawFlowLines(nodes,links);
  for (const {name,place:location,links} of ordered) {
    if (!direct.has(name)) continue;
    const [x,y]=point(location);
    const hub=name===flowHub,active=name===selected;
    const pin=document.createElement('button');
    pin.className=`flow-node${hub?' focus-node':''}${active?' selected':''}${direct.has(name)?' adjacent':''}`;
    if ((hub||active) && current) pin.style.setProperty('--flow',eventType(current)[2]);
    pin.dataset.city=name;
    pin.setAttribute('aria-pressed',String(hub));
    const label=flowPlace(name,year);
    pin.setAttribute('aria-label',`${label}: ${links.length} ${links.length===1?'link':'links'}`);
    const nearest=Math.min(...ordered.filter(n=>n.name!==name).map(n=>{
      const [nx,ny]=point(n.place);
      return Math.hypot(nx-x,ny-y);
    }));
    const diameter=hub?16:active?13:Math.min(12,6+Math.sqrt(links.length)*1.5,Math.max(4,nearest-1));
    pin.style.setProperty('--size',`${diameter}px`);
    pin.style.width=pin.style.height=`${Math.max(4,Math.min(21,nearest*1.4))}px`;
    const textSize=mobile.matches?11:13;
    pointCheck.font=`600 ${textSize}px ${cityFont}`;
    const half=pointCheck.measureText(say(label)).width/2+10;
    const gap=hub?24:21;
    const slots=[[0,gap],[0,-gap],[-half-12,0],[half+12,0],[-half-6,-18],[half+6,-18],[-half-6,18],[half+6,18]];
    if (hub||active) slots.push(...[-32,32].flatMap(dy=>[[0,dy],[-half,dy],[half,dy]]));
    const eligible=hub||active||direct.has(name)||links.length>1||scale>.31;
    const slot=eligible && (slots.find(([dx,dy])=>reserve(x+dx,y+dy,half,hub||active?13:10)) ||
      ((hub||active) && slots.find(([dx,dy])=>reserve(x+dx,y+dy,half,13,true))));
    const [dx,dy]=slot||[0,hub?gap:-gap];
    const show=!!slot;
    pin.innerHTML=`<i></i><b style="left:calc(50% + ${dx}px);top:calc(50% + ${dy}px)" ${show?'':'hidden'}>${label}</b>`;
    pin.onclick=()=>focusNode(name,links);
    const next=nodeConnection(name,links);
    previewPlace(pin,label,{year:next.year,title:`${flowLabel(next)} · ${next.flow}`},links.length);
    place(pin,x,y);
    if (active) labelFlow($('#flow-lines .selected-link .flow-stroke'),current,reserve);
  }
  traceNetwork(markers.querySelectorAll('.flow-node'),nodes);
}

function nodeConnection(name,links) {
  return name===flowHub?links[(links.indexOf(current)+1)%links.length]:
    links.find(m=>touches(m,flowHub))||links[0];
}

function focusNode(name,links) {
  selectFlow(nodeConnection(name,links),name);
}

function labelFlow(path,m,reserve) {
  const length=path.getTotalLength();
  if (length*scale<68) return;
  const caption=document.createElement('span');
  caption.className='flow-caption';
  caption.style.setProperty('--flow',eventType(m)[2]);
  caption.innerHTML=`<time>${m.year}</time>${m.flow}`;
  markers.append(caption);
  const half=caption.offsetWidth/2+5;
  for (const t of [.36,.64,.25,.75]) {
    const p=path.getPointAtLength(length*t);
    const x=p.x*scale,y=p.y*scale;
    for (const side of [-1,1]) {
      const center=x+side*(half+16);
      if (!reserve(center,y,half,15)) continue;
      caption.classList.toggle('east',side>0);
      place(caption,center,y);
      return;
    }
  }
  caption.remove();
}

function drawFlowLines(nodes,records,hub=flowHub) {
  const svg=$('#flow-lines');
  svg.replaceChildren();
  const featured=visibleBeat()?clock.item:current;
  const pairs=new Map();
  for (const m of records) {
    const id=[m.home,m.city].sort().join('|');
    const existing=pairs.get(id);
    if (!existing || m===featured || (existing!==featured && existing.year>year && m.year<=year)) pairs.set(id,m);
  }
  const priority=m=>m===featured?2:touches(m,hub)?1:0;
  const point=name=>project(nodes.get(name).place);
  for (const m of [...pairs.values()].sort((a,b)=>priority(a)-priority(b))) {
    const [x1,y1]=point(m.direction==='in'?m.city:m.home);
    const [x2,y2]=point(m.direction==='in'?m.home:m.city);
    const dx=x2-x1,dy=y2-y1;
    const bend=Math.sign(dx||1)*.19;
    const cx=(x1+x2)/2+dy*bend,cy=(y1+y2)/2-dx*bend;
    const d=`M${x1},${y1} Q${cx},${cy} ${x2},${y2}`;
    const group=document.createElementNS(svg.namespaceURI,'g');
    group.dataset.flow=cityConnections.indexOf(m);
    group.setAttribute('class',['background-link','neighbor-link','selected-link'][priority(m)]);
    group.style.setProperty('--flow',eventType(m)[2]);
    let marks='';
    if (priority(m) && m.direction!=='link' && (m===featured || Math.hypot(dx,dy)*scale>42)) {
      const angle=Math.atan2(dy,dx)*180/Math.PI;
      const midX=(x1+2*cx+x2)/4,midY=(y1+2*cy+y2)/4;
      marks=`<g transform="translate(${midX} ${midY}) rotate(${angle})"><path class="direction" d="M-5 -4L4 0L-5 4L-3 0Z${m.direction==='both'?'M-8 -4L-17 0L-8 4L-10 0Z':''}"/></g>`;
      if (motionEnabled && !reducedMotion.matches && m===featured) {
        const seconds=visibleBeat() && m===featured?beatDuration()/1000:clamp(Math.hypot(dx,dy)/650,2.8,6).toFixed(2);
        for (const reverse of m.direction==='both'?[false,true]:[false]) {
          const trail=m===featured && Math.hypot(dx,dy)*scale>75;
          for (let i=trail?5:0;i>=0;i--) {
            const elapsed=visibleBeat()?(performance.now()-clock.started)/1000:0;
            const begin=svg.getCurrentTime()-elapsed+i*seconds*.012;
            marks+=`<circle class="traveler" visibility="hidden" opacity="${1-i*.17}">
              <set attributeName="visibility" to="visible" begin="${begin}s" dur="${seconds*.88}s"/>
              <animateMotion path="${d}" dur="${seconds*.88}s" begin="${begin}s" ${reverse?'keyPoints="1;0" keyTimes="0;1" calcMode="linear"':''}/></circle>`;
          }
        }
      }
    }
    if (!unstarted && m.year>year && m!==featured) group.classList.add('forthcoming');
    group.innerHTML=`<path class="flow-halo" d="${d}"/><path class="flow-stroke" d="${d}"/>${marks}
      <path class="flow-hit" d="${d}"><title>${m.year} · ${flowLabel(m)} · ${m.flow}</title></path>`;
    group.onclick=()=>{
      const city=touches(m,hub)?hub:m.home;
      if (layer==='abroad') selectFlow(m,city);
      else openConnection(m,city);
    };
    svg.append(group);
  }
}

function positionFlows() {
  const svg=$('#flow-lines');
  svg.setAttribute('viewBox',`${-left/scale} ${-topEdge/scale} ${map.clientWidth/scale} ${map.clientHeight/scale}`);
  svg.style.setProperty('--inverse',1/scale);
}

function setupFlows() {
  motionEnabled=!reducedMotion.matches;
  const picker=$('#connection'),filters=$('#flow-filters'),motion=$('#flow-motion');
  $('#flow-place').onchange=e=>{
    const name=e.target.value;
    focusNode(name,entries.filter(m=>touches(m,name)));
  };
  for (const option of picker.options) {
    const button=document.createElement('button');
    button.dataset.type=option.value;
    button.textContent=option.value==='all'?'All':option.textContent;
    button.onclick=()=>{picker.value=option.value;picker.onchange();};
    filters.append(button);
  }
  function motionLabel() {
    motion.disabled=reducedMotion.matches;
    motion.setAttribute('aria-pressed',String(motionEnabled));
    motion.title=motionEnabled?'Pause flow animation':'Animate flows';
    motion.setAttribute('aria-label',motion.title);
    motion.innerHTML=icon(motionEnabled?'pause':'play')+'<span>Flow</span>';
  }
  motion.onclick=()=>{
    motionEnabled=!motionEnabled;
    motionLabel();
    renderMarkers();
  };
  reducedMotion.addEventListener('change',()=>{
    motionEnabled=!reducedMotion.matches;
    motionLabel();
    if (layer==='abroad' || eventConnection()) renderMarkers();
  });
  motionLabel();
}
