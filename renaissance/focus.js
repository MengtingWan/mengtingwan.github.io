// Playback keeps the map and the card still. A seal travels from city to city, so the
// reader sees where each event happens and how far it is from the last one.
const eventKinds={
  art:['New artwork','culture','arts'],building:['New building','city','arts'],book:['New writing','book','arts'],
  music:['Music & stage','music','arts'],invention:['Invention','tech','tech'],discovery:['Discovery','spark','tech'],
  learning:['Learning','book','arts'],print:['Printing','print','tech'],war:['War','war','war'],revolt:['Revolt','flame','war'],
  plague:['Plague','skull','grief'],disaster:['Disaster','quake','grief'],hunger:['Hunger','bowl','grief'],
  injustice:['Injustice','chain','grief'],peace:['Peace','treaty','politics'],alliance:['Alliance','links','politics'],
  ruler:['New ruler','crown','politics'],law:['New law','treaty','politics'],money:['Money','coins','industry'],
  trade:['Trade','ship','industry'],craft:['Craft','production','industry'],food:['Food','plain','industry'],
  faith:['Faith','faith','society'],life:['Daily life','people','society'],people:['Population','people','society'],
  journey:['On the move','ship','industry']
};
const kindInks={...subjectInks,war:'#b3261a',grief:'#2e292b'};

// Was this something people made, or something they lived through? The time scale and the
// card both set one against the other.
const madeKinds=new Set(['art','building','book','music','invention','discovery','learning','print','craft']);
const enduredKinds=new Set(['war','revolt','plague','disaster','hunger','injustice']);
function experience(item) {
  const {kind}=eventHeadline(item);
  return madeKinds.has(kind)?'made':enduredKinds.has(kind)?'endured':'other';
}

// The other side of the same moment: a work beside a war, a plague beside a book.
function counterweight(item) {
  const side=experience(item);
  if (side==='other') return null;
  const wanted=side==='made'?'endured':'made';
  const near=moments.filter(m=>playsOnTimeline(m) && Math.abs(m.year-item.year)<=1 && experience(m)===wanted);
  const weight=m=>(m.year===item.year?4:0)+(eventHeadline(m).major?2:0)+(m.city===item.city?1:0);
  return near.sort((a,b)=>weight(b)-weight(a))[0] || null;
}

function closingLine(item) {
  const other=counterweight(item);
  if (!other) return inPowerLine(item);
  const when=other.year===item.year?'The same year':other.year<item.year?'The year before':'The year after';
  return `<span class="in-power meanwhile" data-side="${experience(other)}"><small>${when}</small>${eventHeadline(other).text}</span>`;
}

// Records without a headline of their own fall back on the subject they are filed under.
const kindsBySymbol={culture:'art',city:'building',book:'book',music:'music',tech:'discovery',print:'print',war:'war',
  plague:'disaster',quake:'disaster',treaty:'peace',power:'ruler',economy:'money',production:'craft',life:'food',faith:'faith',people:'life'};

// Second accounts of an event that All Events already plays. City and subject views keep both.
const retold=new Set([
  '1397 Greek lessons for the humanists','1434 A banker returns from exile','1442 From silk ribbons to brocade',
  '1475 A gift of rice for the Este court','1475 Verona contributes to Venice’s war costs','1480 A fleet crosses the strait',
  '1483 The Portinari Altarpiece','1497 The Moon hides a star','1500 Dividing Naples on paper'
]);

function eventHeadline(item) {
  if (item.towns) {
    const [first,...rest]=item.towns.map(t=>t.name);
    return {kind:'print',text:`Printing reaches ${first}${rest.length>1?` and ${rest.length} more towns`:rest.length?` and ${rest[0]}`:''}`};
  }
  if (item.count) {
    const i=population.years.indexOf(item.year);
    return {kind:'people',text:`About ${format(cities.get(item.city).values[i])} people live in ${item.city}`};
  }
  if (item.theme==='quake') return {kind:'disaster',text:item.title.replace('Earthquake in','Earthquake strikes'),major:item.value>=7};
  const entry=headlines[`${item.year} ${item.title}`];
  if (entry) return {kind:entry[0],text:entry[1],major:!!entry[2]};
  return {kind:kindsBySymbol[eventType(item)[1]] || 'life',text:item.title};
}

let exploring=false;
function explore() {
  if (exploring || !visibleBeat()) return;
  exploring=true;
  syncCaption();
}

const sideNoteWidth=note=>note && getComputedStyle(note).getPropertyValue('--side-note')==='1' ? note.offsetLeft+note.offsetWidth : 0;
const besideMap=note=>getComputedStyle(note).getPropertyValue('--side-note').trim()==='2';
const focused=()=>visibleBeat() && parchmentOpen && !exploring && !layerGuide;

// The open map: everything above the card, or beside it on short screens.
// While a whole story is planned the window does not change, so it is measured once.
let measured=null;
function openMap() {
  if (measured) return measured.area;
  const note=$('#beat-note'),w=map.clientWidth,h=map.clientHeight;
  if (!focused()) return {x:0,r:w,b:h-20};
  // On a wide screen the sheet stands beside the map, so Italy can use the full height.
  if (besideMap(note)) {
    const near=note.offsetLeft,far=near+note.offsetWidth;
    // A card dragged aside leaves the map where it rests. Only a card left lying over Italy sends the
    // coming events to the free side.
    if (cardSpot && (near>=cardRest || far<=cardRest-PAIR_GAP-.64*h)) return {x:0,r:cardRest,b:h};
    return near>=w-far?{x:0,r:near,b:h}:{x:far,r:w,b:h};
  }
  const inset=sideNoteWidth(note);
  return {x:inset,r:w,b:inset?h:note.offsetTop};
}

// A journey is marked where the event took place: at its end for an arrival, not in the traveler's home town.
const arrives=item=>item.home && cities.has(item.home) && (item.direction==='in' || item.at==='home');
const beatSeat=item=>arrives(item)?cities.get(item.home):item.place || cities.get(item.city);
const beatPlaces=item=>[beatSeat(item),arrives(item)?item.place || cities.get(item.city):item.home && cities.get(item.home)].filter(Boolean).map(project);
function italyFrame() {
  const points=population.cities.map(project),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
}

// Room to breathe on every side, with the most at the top, where the seal stands over its city.
// The foot keeps enough for the city's name, clear of the card's torn edge.
function margins(area=openMap()) {
  const seal=focused();
  return {side:clamp((area.r-area.x)*.09,36,130),top:seal?clamp(area.b*.25,50,162):clamp(area.b*.165,26,108),bottom:clamp(area.b*.1,seal?48:22,58)};
}

// How near Italy stands to the sheet beside it.
const PAIR_GAP=68;
// The map never comes much closer than all of Italy.
const CLOSEST=1.15;
// The card covers the foot of the map, so the drawn edge may rise behind it.
const mapSlack=()=>measured?.slack ?? (focused()?map.clientHeight-openMap().b:0);
function fitFrame([x1,y1,x2,y2],slack=0,tall=map.clientHeight,most=1) {
  const area=openMap(),w=map.clientWidth,h=map.clientHeight;
  const {side,top,bottom}=margins(area);
  const size=Math.max(w/9216,tall/4608,Math.min(most,(area.r-area.x-2*side)/(x2-x1),(area.b-top-bottom)/(y2-y1)));
  // Beside the sheet, the places lean toward it, so the map and the words are read as one.
  const half=(x2-x1)/2*size,mid=(area.x+area.r)/2;
  const gap=Math.min(side,PAIR_GAP)+half;
  const middle=!focused() || !besideMap($('#beat-note'))?mid:area.x?Math.min(mid,area.x+gap):Math.max(mid,area.r-gap);
  return {scale:size,
    left:clamp(middle-(x1+x2)/2*size,w-6656*size,2560*size),
    topEdge:clamp((top+area.b-bottom)/2-(y1+y2)/2*size,h-slack-3072*size,1536*size)};
}

const boundsOf=points=>{
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
};
// Guides and city stories keep the whole of Italy on the map, plus any place beyond it.
function italyWith(points) {
  const [x1,y1,x2,y2]=italyFrame();
  return fitFrame(boundsOf([[x1,y1],[x2,y2],...points]));
}

function inView([x,y],frame) {
  const area=openMap(),sx=frame.left+x*frame.scale,sy=frame.topEdge+y*frame.scale;
  const {side,top,bottom}=margins(area);
  return sx>area.x+side*.9 && sx<area.r-side*.9 && sy>top*.9 && sy<area.b-bottom*.9;
}

// The key keeps the lower left corner. On smaller screens it is one button there.
// On short screens the key moves up, and the zoom buttons hold the lower right corner instead.
// Either way, leave a line above the buttons for the city's name.
const foldedKey=matchMedia('(max-width:1100px),(max-height:560px)'),shortScreen=matchMedia('(max-height:560px)'),foldedNarrow=matchMedia('(max-width:865px)');
function keyCorner(area=openMap()) {
  if (measured && 'corner' in measured) return measured.corner;
  if (shortScreen.matches) {
    const zoom=$('#zoom');
    return zoom.offsetWidth && zoom.offsetTop>map.clientHeight/3?{l:zoom.offsetLeft-30,r:Infinity,t:zoom.offsetTop-34}:null;
  }
  return foldedKey.matches?{l:-Infinity,r:178,t:Math.min(area.b,map.clientHeight-20)-86}:{l:-Infinity,r:438,t:area.b-306};
}
function underButtons([x,y],frame) {
  const sx=frame.left+x*frame.scale,sy=frame.topEdge+y*frame.scale;
  const rects=measured?.buttons || [$('#extent'),$('#zoom')].filter(el=>el.offsetWidth && el.offsetTop<80).map(el=>({l:el.offsetLeft-12,r:el.offsetLeft+el.offsetWidth+12,b:el.offsetTop+el.offsetHeight+12}));
  return rects.find(box=>sx>box.l && sx<box.r && sy<box.b);
}
const blocked=(place,frame)=>underKey(place,frame) || underButtons(place,frame);
function underKey([x,y],frame,corner=keyCorner()) {
  const sx=frame.left+x*frame.scale;
  if (!corner || sx<=corner.l || sx>=corner.r) return false;
  const sy=frame.topEdge+y*frame.scale;
  // A seal that hangs below its city reaches the folded key sooner.
  return sy>corner.t || (foldedKey.matches && !shortScreen.matches && sy+75>corner.t+46 && sealHangs(sy,sx));
}

// Slide the frame, and draw it a little smaller if need be, until every seal stands clear of the key.
// If that is not enough, the drawn edge may rise behind the card. A frame that cannot be cleared comes back as it was.
function clearOfKey(frame,points) {
  const corner=keyCorner(),area=openMap(),w=map.clientWidth,h=map.clientHeight;
  if (!points.some(point=>underKey(point,frame,corner))) return frame;
  const midX=(area.x+area.r)/2,midY=area.b/2;
  for (const slack of new Set([0,mapSlack()])) for (const shrink of [1,.93,.86,.79,.72,.65]) {
    const size=Math.max(w/9216,h/4608,frame.scale*shrink),ratio=size/frame.scale;
    const base={scale:size,left:midX-(midX-frame.left)*ratio,topEdge:midY-(midY-frame.topEdge)*ratio};
    const low=points.filter(point=>underKey(point,base,corner));
    const across=low.map(([x])=>base.left+x*size);
    const aside=corner.r<Infinity?Math.max(0,...across.map(x=>corner.r+4-x)):Math.min(0,...across.map(x=>corner.l-4-x));
    const up=Math.max(0,...low.map(([,y])=>base.topEdge+y*size-corner.t+4));
    for (const [dx,dy] of Math.abs(aside)<=up?[[aside,0],[0,up]]:[[0,up],[aside,0]]) {
      const moved={scale:size,left:clamp(base.left+dx,w-6656*size,2560*size),topEdge:clamp(base.topEdge-dy,h-slack-3072*size,1536*size)};
      if (points.every(point=>inView(point,moved) && !underKey(point,moved,corner))) return moved;
    }
  }
  return frame;
}

// Near an end of the drawn map, a far place cannot slide clear of the card. Draw the map just large enough
// that it can, and no larger, with as much of the way back to Italy in view as will fit.
function reach([[x,y],...others],usual) {
  const area=openMap(),w=map.clientWidth,h=map.clientHeight,{side,top,bottom}=margins(area);
  const size=Math.max(w/9216,h/4608,Math.min(1,Math.max(usual*.8,(w-area.r+side)/(6656-x),(area.x+side)/(2560+x))));
  const [x1,y1,x2,y2]=boundsOf([[x,y],...(others.length?others:[project(cities.get('Rome'))])]);
  const seat=(low,high,middle,n)=>clamp(n*size+(low+high)/2-middle*size,low,high)-n*size;
  return {scale:size,left:clamp(seat(area.x+side,area.r-side,(x1+x2)/2,x),w-6656*size,2560*size),
    topEdge:clamp(seat(top,Math.max(top,area.b-bottom-8),(y1+y2)/2,y),h-mapSlack()-3072*size,1536*size)};
}

// The reader looks at one place. Italy rests beside the card, and every event, near or far, is brought to
// that same part of the window by sliding the map the least it can, at close to its usual size.
function gaze(home) {
  const area=openMap(),{side,top,bottom}=margins(area),[x1,,x2]=italyFrame();
  const low=Math.max(top,area.b-bottom);
  if (!besideMap($('#beat-note'))) return {l:area.x+side*.9,r:area.r-side*.9,t:top*.9,b:low};
  const zone={l:home.left+x1*home.scale-16,r:home.left+x2*home.scale+16,t:top*.9,b:low};
  if (area.x) zone.l=Math.min(zone.l,area.x+side*.7);
  else zone.r=Math.max(zone.r,area.r-side*.7);
  return zone;
}

// Room for a far end's own name on every side.
const inSight=(area,side=44)=>({l:area.x+side,r:area.r-side,t:34,b:area.b-40});

// The closest the map can stay to where it rests while all these places are in the reader's gaze and the
// other end of every journey is in sight. Only a long journey draws the map smaller.
function slideTo(seats,ends,home,zone,over=0) {
  const w=map.clientWidth,h=map.clientHeight,area=openMap(),slack=mapSlack(),corner=keyCorner();
  const [x1,y1,x2,y2]=boundsOf(seats),rest=italyFrame();
  const middle=(rest[0]+rest[2])/2,centre=(rest[1]+rest[3])/2;
  const sight=inSight(area,over?30:44);
  let last=null;
  for (const ratio of ends.length?[1,...(over?[1.07,1.15]:[]),.94,.88,.82,.76,.7,.64,.58,.52,.46]:[1,.94,.88,.82,.76]) {
    // As a last resort the map's foot may also end behind the card.
    const size=Math.max((w-over)/9216,(over?h-slack:h)/4608,home.scale*ratio);
    if (size===last) break;
    last=size;
    const across=[Math.max(zone.l-x1*size,w-over-6656*size),Math.min(zone.r-x2*size,2560*size)];
    const down=[Math.max(zone.t-y1*size,h-slack-3072*size),Math.min(zone.b-y2*size,1536*size)];
    for (const [x,y] of ends) {
      across[0]=Math.max(across[0],sight.l-x*size);
      across[1]=Math.min(across[1],sight.r-x*size);
      down[0]=Math.max(down[0],sight.t-y*size);
      down[1]=Math.min(down[1],sight.b-y*size);
    }
    if (across[0]>across[1] || down[0]>down[1]) continue;
    const frame={scale:size,left:clamp(home.left+middle*(home.scale-size),...across),topEdge:clamp(home.topEdge+centre*(home.scale-size),...down)};
    // The key stands in the lower corner. Lift or slide the map clear of it, still within the gaze.
    const places=[...seats,...ends],low=places.filter(place=>underKey(place,frame));
    const high=ends.map(end=>[end,underButtons(end,frame)]).filter(([,box])=>box);
    const settled=at=>!places.some(place=>underKey(place,at)) && !ends.some(end=>underButtons(end,at));
    if (!low.length && !high.length) return overhanging(frame);
    if (high.length && !low.length) {
      const down1=Math.max(...high.map(([[,y],box])=>box.b+1-frame.topEdge-y*size)),right=Math.max(...high.map(([[x],box])=>box.r+1-frame.left-x*size)),leftward=Math.min(...high.map(([[x],box])=>box.l-1-frame.left-x*size));
      for (const [dx,dy] of [[0,down1],[right,0],[leftward,0]]) {
        const moved={scale:size,left:clamp(frame.left+dx,...across),topEdge:clamp(frame.topEdge+dy,...down)};
        if (settled(moved)) return overhanging(moved);
      }
      continue;
    }
    const up=Math.max(...low.map(([,y])=>frame.topEdge+y*size-corner.t+4));
    const aside=corner.r<Infinity?Math.max(...low.map(([x])=>corner.r+4-frame.left-x*size)):Math.min(...low.map(([x])=>corner.l-4-frame.left-x*size));
    for (const [dx,dy] of [[0,up],[aside,0]]) {
      const moved={scale:size,left:clamp(frame.left+dx,...across),topEdge:clamp(frame.topEdge-dy,...down)};
      if (settled(moved)) return overhanging(moved);
    }
  }
  return null;
}

// How far a frame reaches past the drawn map's eastern edge, where the land fades into sand.
function overhanging(frame) {
  const over=map.clientWidth-6656*frame.scale-frame.left;
  return over>.5?{...frame,over}:frame;
}

// Where the map stands for each event, chosen for the story as a whole. Every move costs something, and more
// when it is long or held for only an event or two.
const weight={move:1,brief:.6,small:.6,far:.5};
let framePlan={};
function plannedFrame(items,index) {
  const area=openMap();
  const key=[map.clientWidth,map.clientHeight,area.x,area.r,area.b].join();
  if (framePlan.items!==items || framePlan.key!==key) {
    measured={area,slack:mapSlack()};
    measured.corner=keyCorner();
    measured.buttons=[$('#extent'),$('#zoom')].filter(el=>el.offsetWidth && el.offsetTop<80).map(el=>({l:el.offsetLeft-12,r:el.offsetLeft+el.offsetWidth+12,b:el.offsetTop+el.offsetHeight+12}));
    // On the smallest screens all of Italy fits only if the map's foot may end behind the card.
    const whole=fitFrame(italyFrame()),[,top,,bottom]=italyFrame();
    const tight=(bottom-top)*whole.scale>area.b-60;
    const home=tight?fitFrame(italyFrame(),mapSlack(),map.clientHeight-mapSlack()):whole,places=items.map(beatPlaces),zone=gaze(home);
    if (tight) Object.assign(zone,{t:10,b:area.b-10});
    const inGaze=([x,y],frame)=>{
      const sx=frame.left+x*frame.scale,sy=frame.topEdge+y*frame.scale;
      return sx>=zone.l && sx<=zone.r && sy>=zone.t && sy<=zone.b && !underKey([x,y],frame);
    };
    const sight=inSight(area);
    const inView=([x,y],frame)=>{
      const sx=frame.left+x*frame.scale,sy=frame.topEdge+y*frame.scale;
      return sx>=sight.l && sx<=sight.r && sy>=sight.t && sy<=sight.b && !blocked([x,y],frame);
    };
    const athome=places.map(([seat,...ends])=>inGaze(seat,home) && ends.every(end=>inView(end,home)));
    // best[i] is the calmest way to show the first i events.
    const best=[{cost:0}];
    const offer=(from,to,frame)=>{
      const small=Math.max(0,1-frame.scale/home.scale),[u,v]=project(cities.get('Rome'));
      const away=Math.min(1,Math.hypot(frame.left+u*frame.scale-home.left-u*home.scale,frame.topEdge+v*frame.scale-home.topEdge-v*home.scale)/map.clientWidth*2);
      const cost=best[from].cost+weight.move+weight.far*away+(to-from<3?weight.brief:0)+(to-from)*weight.small*small;
      if (!(best[to]?.cost<=cost)) best[to]={cost,from,frame};
    };
    for (let from=0;from<items.length;from++) {
      for (let to=from;to<items.length && athome[to];to++) offer(from,to+1,home);
      const seats=[],ends=[];
      for (let to=from;to<Math.min(items.length,from+30);to++) {
        seats.push(places[to][0]);
        ends.push(...places[to].slice(1));
        const frame=slideTo(seats,ends,home,zone);
        if (frame) offer(from,to+1,frame);
        else {
          if (to===from) {
            // A journey too long for that lets its marker stand anywhere on the open map.
            const open={l:area.x+50,r:area.r-50,t:Math.min(zone.t,92),b:zone.b};
            let whole=slideTo(seats,ends,home,open);
            // Only then may the map's eastern edge show, and as little of it as will do.
            for (let over=60;!whole && over<map.clientWidth*.3;over+=40) whole=slideTo(seats,ends,home,zone,over) || slideTo(seats,ends,home,open,over);
            offer(from,to+1,whole || slideTo(seats,[],home,zone) || clearOfKey(reach(places[to],home.scale),seats));
          }
          break;
        }
      }
    }
    const frames=[];
    for (let to=items.length;to>0;to=best[to].from) for (let i=best[to].from;i<to;i++) frames[i]=best[to].frame;
    framePlan={items,key,home,frames};
    measured=null;
  }
  return framePlan.frames[index] || framePlan.home;
}

// If a dragged card would cover a place, move the map the shortest way that shows them all beside it.
function clearOfCard(frame,places) {
  const note=$('#beat-note');
  if (!cardSpot || !focused() || !besideMap(note)) return frame;
  const w=map.clientWidth,h=map.clientHeight,{top}=margins();
  const l=note.offsetLeft-44,r=note.offsetLeft+note.offsetWidth+44,t=note.offsetTop-34,b=note.offsetTop+note.offsetHeight+92;
  const clear=at=>places.every(([x,y])=>{
    const u=at.left+x*at.scale,v=at.topEdge+y*at.scale;
    return u>8 && u<w-8 && v>8 && v<h-8 && (u<=l+12 || u>=r-12 || v<=t || v>=b);
  });
  if (clear(frame)) return frame;
  const [x1,y1,x2,y2]=boundsOf(places),rooms=[[40,l,top*.9,h-44],[r,w-40,top*.9,h-44],[40,w-40,top*.9,t],[40,w-40,b,h-44]];
  for (const over of [0,80,160,260,380,520]) for (const ratio of [1,.9,.8,.7,.6,.5,.42]) {
    const size=Math.max((w-over)/9216,h/4608,frame.scale*ratio),found=[];
    for (const [a,c,d,e] of rooms) {
      const across=[Math.max(a-x1*size,w-over-6656*size),Math.min(c-x2*size,2560*size)];
      const down=[Math.max(d-y1*size,h-3072*size),Math.min(e-y2*size,1536*size)];
      if (across[0]>across[1] || down[0]>down[1]) continue;
      const from=[frame.left+(x1+x2)/2*(frame.scale-size),frame.topEdge+(y1+y2)/2*(frame.scale-size)];
      const to={scale:size,left:clamp(from[0],...across),topEdge:clamp(from[1],...down)};
      if (!places.some(place=>underKey(place,to))) found.push({...overhanging(to),far:Math.hypot(to.left-from[0],to.topEdge-from[1])});
    }
    if (found.length) return found.sort((p,q)=>p.far-q.far)[0];
  }
  if (places.length<2) return frame;
  // Too long for any one side of the card: its two ends may stand on either side of it.
  for (const over of [0,120,260,400]) for (const ratio of [1,.9,.8,.7,.6,.5,.42]) {
    const size=Math.max((w-over)/9216,h/4608,frame.scale*ratio),from=[frame.left+(x1+x2)/2*(frame.scale-size),frame.topEdge+(y1+y2)/2*(frame.scale-size)];
    let best=null;
    for (let x=w-over-6656*size;x<=2560*size;x+=24) for (let y=h-3072*size;y<=1536*size;y+=24) {
      const to={scale:size,left:x,topEdge:y,far:Math.hypot(x-from[0],y-from[1])};
      if (to.far<(best?.far ?? Infinity) && clear(to) && !places.some(place=>underKey(place,to))) best=to;
    }
    if (best) return {...overhanging(best),far:best.far};
  }
  return clearOfCard(frame,places.slice(0,1));
}

function beatCamera() {
  const places=beatPlaces(clock.item);
  return clearOfCard(storyCamera(),manualCamera?places.slice(0,1):places);
}
function storyCamera() {
  if (!manualCamera) return plannedFrame(clock.items,clock.index);
  // The reader chose this view. Shift it only as far as it takes to show the place.
  const area=openMap(),to={left,topEdge,scale};
  const [[x,y]]=beatPlaces(clock.item);
  const sx=left+x*scale,sy=topEdge+y*scale;
  const {side,top,bottom}=margins(area);
  to.left+=clamp(sx,area.x+side,area.r-side)-sx;
  to.topEdge+=clamp(sy,top,area.b-bottom)-sy;
  return clearOfKey(to,beatPlaces(clock.item).slice(0,1));
}

// Letter the map for where it is going, so names do not reshuffle on arrival.
function renderForBeat() {
  cancelGlide();
  planSeal();
  if (exploring) return renderMarkers();
  const from={left,topEdge,scale},to=beatCamera();
  overhang=Math.max(overhang,to.over || 0);
  ({left,topEdge,scale}=to);
  renderMarkers();
  ({left,topEdge,scale}=from);
  position();
}

let overhang=0,edgeNow=0;
const mapMoves=to=>Math.hypot(to.left-left,to.topEdge-topEdge)>2 || Math.abs(to.scale/scale-1)>.005;
const moveTime=()=>Math.min(1500,beatDuration()*.4);
function frameBeat(animate=true) {
  if (layerGuide) return;
  if (!exploring) {
    const to=beatCamera();
    // Keep the edge it is leaving until the glide is over.
    overhang=Math.max(edgeNow,to.over || 0);
    edgeNow=to.over || 0;
    clock.moving=mapMoves(to);
    if (sealTrip) {
      if (animate) sealTrip.start=performance.now();
      else sealTrip=null;
    }
    glideTo(to.left,to.topEdge,to.scale,animate?moveTime():0);
  }
  positionBeat();
}

// The seal's own position, in map units. It outlives each event so it can travel to the next.
let sealSpot=null;
let sealTrip=null;
// On its way the seal crosses the window in a straight line, so it stays in sight even while the map moves.
function sealPosition() {
  const [[u,v]]=beatPlaces(clock.item),target=[left+u*scale,topEdge+v*scale];
  if (!sealTrip) return target;
  const t=clamp((performance.now()-sealTrip.start)/sealTrip.duration,0,1);
  if (t===1) {
    sealTrip=null;
    return target;
  }
  const mix=t*t*t*(t*(6*t-15)+10);
  return sealTrip.from.map((n,i)=>n+(sealTrip.to[i]-n)*mix);
}

function positionBeat() {
  if (!visibleBeat()) return;
  const [[u,v]]=beatPlaces(clock.item);
  $('#city-light').style.left=`${left+u*scale}px`;
  $('#city-light').style.top=`${topEdge+v*scale}px`;
  if (focused()) placeSeal();
}

// Near the top edge, or below the map's buttons, the seal hangs under its city instead of standing over it.
function sealHangs(y,x) {
  if (y<96) return true;
  if (shortScreen.matches) return false;
  return foldedNarrow.matches?y<134 && (x<184 || x>map.clientWidth-184):y<148 && x<425;
}
function placeSeal() {
  const [x,y]=sealPosition();
  sealSpot=[(x-left)/scale,(y-topEdge)/scale];
  const seal=$('#beat-seal'),veil=$('#focus-veil');
  seal.style.left=`${x}px`;
  seal.style.top=`${y}px`;
  seal.classList.toggle('below',sealHangs(y,x));
  veil.style.setProperty('--spot-x',`${x}px`);
  veil.style.setProperty('--spot-y',`${y}px`);
}

// Wax spreads unevenly past the edge of the die.
const sealingWax=`<svg class="wax" viewBox="0 0 64 64" aria-hidden="true">
  <path class="pool" d="M33 2.4C41 1.2 47.6 5 52.6 9.8S62 21 61.4 29.6 61.6 45 54.4 52.4 41.6 60.6 38.4 61.4C35.6 63.5 34 68 32 77 30.2 68 28.6 63.6 25.6 61.4S17 60.6 10.4 54 2.6 42.2 2.9 33 4 17.4 10 11 24.6 3.6 33 2.4Z"/>
  <circle class="die" cx="32" cy="32" r="22.5"/><path class="shine" d="M9.5 24Q14 12 25.5 8.5"/></svg>`;

function sendSeal(symbol,major) {
  const seal=$('#beat-seal');
  seal.innerHTML=`<span class="seal">${sealingWax}${icon(symbol)}</span>`;
  seal.classList.toggle('major',!!major);
  if (sealTrip) requestAnimationFrame(function travel() {
    if (!sealTrip || !focused()) return;
    placeSeal();
    if (sealTrip) requestAnimationFrame(travel);
  });
}

// Set out before anything redraws, from wherever the seal is now.
function planSeal() {
  const from=sealSpot;
  sealTrip=null;
  $('main').style.setProperty('--arrive','0ms');
  if (!from || !focused() || reducedMotion.matches) return;
  const [[u,v]]=beatPlaces(clock.item),frame=exploring?{left,topEdge,scale}:beatCamera();
  const here=[left+from[0]*scale,topEdge+from[1]*scale],to=[frame.left+u*frame.scale,frame.topEdge+v*frame.scale];
  const distance=Math.hypot(to[0]-here[0],to[1]-here[1]);
  clock.moving=mapMoves(frame);
  if (distance<2 && !clock.moving) return;
  sealTrip={from:here,to,start:performance.now(),duration:clock.moving?moveTime():Math.min(clamp(420+distance*1.2,500,1150),beatDuration()*.3)};
  $('main').style.setProperty('--arrive',`${sealTrip.duration*(clock.moving?.8:.6)}ms`);
}

// The card can be dragged aside. Only the card moves, and it stays where it is put.
let cardSpot=null,cardHeld=null,cardRest=0;
function placeCard() {
  const note=$('#beat-note');
  note.style.inset=note.style.margin='';
  $('#card-home').hidden=!cardSpot || !besideMap(note);
  if (!cardSpot || !besideMap(note)) return;
  cardRest=note.offsetLeft;
  const w=map.clientWidth,h=map.clientHeight;
  note.style.margin='0';
  note.style.inset=`${clamp(cardSpot[1]*h,14,Math.max(14,h-note.offsetHeight-14))}px auto auto ${clamp(cardSpot[0]*w,14,w-note.offsetWidth-14)}px`;
}
// Names that were under the card can show again. The map itself does not stir.
function settleCard() {
  placeCard();
  if (!passage) renderMarkers();
}
function setupCard() {
  const note=$('#beat-note');
  note.addEventListener('pointerdown',event=>{
    if (event.button || !besideMap(note) || event.target.closest('#dismiss-event,#card-home')) return;
    cardHeld={id:event.pointerId,x:event.clientX,y:event.clientY,left:note.offsetLeft,top:note.offsetTop,moved:false};
  });
  note.addEventListener('pointermove',event=>{
    if (event.pointerId!==cardHeld?.id) return;
    // The button was let go beyond the card's edge.
    if (!(event.buttons & 1)) return drop();
    const dx=event.clientX-cardHeld.x,dy=event.clientY-cardHeld.y;
    if (!cardHeld.moved) {
      if (Math.hypot(dx,dy)<6) return;
      cardHeld.moved=true;
      note.setPointerCapture(event.pointerId);
      note.classList.add('held');
      note.dataset.dragged='true';
    }
    cardSpot=[(cardHeld.left+dx)/map.clientWidth,(cardHeld.top+dy)/map.clientHeight];
    placeCard();
  });
  function drop() {
    const moved=cardHeld?.moved;
    cardHeld=null;
    note.classList.remove('held');
    // The click that ends a drag comes first, then the card answers again.
    setTimeout(()=>delete note.dataset.dragged);
    if (!moved) return;
    settleCard();
    $('#toggle').focus({preventScroll:true});
  }
  note.addEventListener('pointerup',drop);
  note.addEventListener('pointercancel',drop);
  note.addEventListener('lostpointercapture',()=>cardHeld && drop());
  // A drag ends over the card, and must not open it.
  note.addEventListener('click',event=>{
    if (!note.dataset.dragged) return;
    event.stopPropagation();
    event.preventDefault();
  },true);
  $('#beat-grip').ondblclick=$('#card-home').onclick=()=>{
    const x=sealTrip?sealTrip.to[0]:$('#beat-seal').offsetLeft;
    cardSpot=null;
    settleCard();
    // The map may have moved on while the card was away. It follows only if the card would now hide the place.
    if (focused() && x>note.offsetLeft-40 && x<note.offsetLeft+note.offsetWidth+40) returnToStory();
    $('#toggle').focus({preventScroll:true});
  };
  window.addEventListener('resize',placeCard,true);
}

function syncCaption() {
  const active=visibleBeat() && !layerGuide;
  const main=$('main'),note=$('#beat-note');
  if (cardSpot && !cardHeld) placeCard();
  if (active) {
    const {kind}=eventHeadline(clock.item);
    main.dataset.tone=eventKinds[kind][2];
    main.style.setProperty('--event-color',kindInks[eventKinds[kind][2]]);
    main.style.setProperty('--beat-time',`${beatDuration()}ms`);
  }
  note.inert=!active || !parchmentOpen;
  $('#show-event').hidden=!active || parchmentOpen;
  main.classList.toggle('show-beat',active);
  main.classList.toggle('focused',focused());
  $('#scene').style.setProperty('--foot',`${Math.max(20,map.clientHeight-openMap().b)}px`);
  if (!focused()) sealSpot=sealTrip=null;
  if (!focused()) $('#italian-states .here')?.classList.remove('here');
}

// Only the state where the event happens carries color.
function markEventState(item) {
  $('#italian-states .here')?.classList.remove('here');
  const state=focused() && italianStateAt(...project(beatSeat(item)),year);
  const shape=state && $(`#italian-states [data-key="${state.key}"]`)?.parentElement;
  if (!shape) return;
  const [x,y]=project(beatSeat(item));
  shape.style.setProperty('--from-x',`${x}px`);
  shape.style.setProperty('--from-y',`${y}px`);
  shape.classList.add('here');
}

function drawBeat() {
  const card=$('#beat-card');
  $('.beat-ring')?.remove();
  if (!visibleBeat()) return;
  const {item}=clock;
  const {kind,text,major}=eventHeadline(item);
  const [label,symbol]=eventKinds[kind];
  const where=item.home?flowLabel(item):item.count||item.towns?.length>1?'Italy':item.towns?item.city:recordLabel(item);
  const sentence=eventCaption(item);
  card.innerHTML=`<span class="picture">${cardPlate(item)}</span>
    <span class="caption">
      <span class="what">${icon(symbol)}${label}</span><span class="when"><time>${item.year}</time> ${where}</span>
      <strong class="headline">${text}</strong>
      <span class="caption-text"></span>${closingLine(item)}
    </span>`;
  card.querySelector('.caption-text').textContent=sentence;
  // Hold the frame back until its picture is ready, and fetch the next ones early.
  const picture=card.querySelector('.picture'),image=picture.querySelector('img');
  if (image && !image.complete) {
    picture.classList.add('loading');
    image.decode().catch(()=>{}).then(()=>picture.classList.remove('loading'));
  }
  for (const next of clock.items.slice(clock.index+1,clock.index+4)) {
    const plate=momentPlate(next);
    if (plate) new Image().src=plate.src;
  }
  card.dataset.kind=kind;
  card.classList.toggle('major',!!major);
  card.setAttribute('aria-label',`${label}, ${item.year}, ${where}. ${text}. ${sentence} Read more`);
  const ring=document.createElement('span');
  ring.className=`beat-ring${item.localRule?' transfer':''}`;
  ring.innerHTML=eventGesture(eventType(item)[1]);
  $('#city-light').append(ring);
  markEventState(item);
  sendSeal(symbol,major);
  frameBeat();
}
