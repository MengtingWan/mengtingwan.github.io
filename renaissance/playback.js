let tour = null;
let playTimer = null;
let cameraFrame = null;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function storyPlayback() {
  return narrative() && ($('#indicator').hidden || $('#indicator').value==='events');
}

function setPlayButton(label,running=false) {
  const button=$('#toggle');
  button.innerHTML=icon(running?'pause':'play')+`<span>${running?'Pause':label.startsWith('Replay')?'Replay':clock?'Resume':'Play'}</span>`;
  button.setAttribute('aria-label',label);
  button.title=label;
  // Moving to the next event stops and starts again at once, so wait to see which it was.
  queueMicrotask(matchMusic);
}

function stop() {
  endPassage();
  clearTimeout(playTimer);
  playTimer=null;
  setPlayButton(clock?'Resume':'Play');
  $('main').classList.remove('clock-running');
  if (!tour) return;
  cancelAnimationFrame(cameraFrame);
  const {closed,view}=tour;
  tour=null;
  map.inert=false;
  card.classList.remove('compact-story');
  $('main').classList.remove('touring','paused','friday-tour');
  $('#tourbar').hidden=$('#up-next').hidden=$('#elapsed').hidden=true;
  $('#up-next').getAnimations().forEach(a=>a.cancel());
  panelClosed=closed;
  renderDetail();
  fit(false);
  if (view.width===map.clientWidth && view.height===map.clientHeight) {
    scale=view.scale;
    left=view.left;
    topEdge=view.top;
  }
  update();
}

function pauseTour() {
  if (!tour || !playTimer) return;
  clearTimeout(playTimer);
  playTimer=null;
  tour.remaining=Math.max(0,tour.remaining-(performance.now()-tour.started)*tour.speed);
  tour.progress?.pause();
  $('main').classList.add('paused');
  $('#period').textContent='Paused';
  setPlayButton('Resume stories');
}

function finishTour() {
  clearTimeout(playTimer);
  playTimer=null;
  tour.progress?.cancel();
  tour.finished=true;
  $('#period').textContent='End of tour';
  $('#elapsed').hidden=true;
  setPlayButton('Replay stories');
  $('#up-next').textContent='Replay from the beginning';
  if (tour.items===fridayStory.items) showFridayPostscript();
}

function runTour() {
  tour.started=performance.now();
  tour.speed=Number($('#pace').value);
  if (tour.progress) {
    tour.progress.playbackRate=tour.speed;
    tour.progress.play();
  }
  $('main').classList.remove('paused');
  $('#period').textContent='Now playing';
  setPlayButton('Pause stories',true);
  playTimer=setTimeout(()=>{
    if (tour.index+1<tour.items.length) showStop(tour.index+1,true);
    else finishTour();
  },tour.remaining/tour.speed);
}

function frameStory(animate=true) {
  cancelAnimationFrame(cameraFrame);
  const detail=$('#detail');
  card.classList.remove('compact-story');
  card.classList.toggle('compact-story',detail.scrollHeight>detail.clientHeight+1);
  const w=map.clientWidth, h=map.clientHeight;
  const padX=Math.min(76,w*.22);
  const padY=Math.min(52,h*.3);
  // Frame the route once. When a small screen cannot fit it, pan only at the edges.
  if (!tour.camera || tour.camera.width!==w || tour.camera.height!==h || tour.camera.items!==tour.items) {
    const points=tour.items.flatMap(m=>m.home?[m.place,cities.get(m.home)]:[m.place||cities.get(m.city)]).map(project);
    const frame=italyWith(points);
    tour.camera={items:tour.items,width:w,height:h,scale:frame.scale,left:frame.left,top:frame.topEdge};
  }
  const camera=tour.camera;
  const [x,y]=project(current.place || cities.get(current.city));
  const [hx,hy]=current.home?project(cities.get(current.home)):[x,y];
  const targetScale=camera.scale;
  const targetLeft=clamp(camera.left,padX-Math.min(x,hx)*targetScale,w-padX-Math.max(x,hx)*targetScale);
  const targetTop=clamp(camera.top,padY-Math.min(y,hy)*targetScale,h-padY-Math.max(y,hy)*targetScale);
  camera.left=targetLeft;
  camera.top=targetTop;
  glideTo(targetLeft,targetTop,targetScale,animate?850/Math.sqrt(Number($('#pace').value)):0);
}

function cancelGlide() {
  cancelAnimationFrame(cameraFrame);
  cameraFrame=null;
}

function glideTo(targetLeft,targetTop,targetScale,duration=480) {
  cancelGlide();
  if (left===targetLeft && topEdge===targetTop && scale===targetScale) return void (overhang=edgeNow);
  const start=performance.now(), origin=[left,topEdge,scale];
  if (reducedMotion.matches) duration=0;
  function glide(now) {
    const t=duration ? clamp((now-start)/duration,0,1):1;
    const mix=t*t*(3-2*t);
    left=origin[0]+(targetLeft-origin[0])*mix;
    topEdge=origin[1]+(targetTop-origin[1])*mix;
    scale=origin[2]+(targetScale-origin[2])*mix;
    position();
    if (t<1) cameraFrame=requestAnimationFrame(glide);
    else {
      cameraFrame=null;
      overhang=edgeNow;
      renderMarkers();
    }
  }
  glide(start);
}

function readingDuration(text) {
  return clamp(2000+text.trim().split(/\s+/).length*240,6500,17000);
}

function showStop(index,running) {
  clearTimeout(playTimer);
  playTimer=null;
  tour.progress?.cancel();
  const previous=tour.index==null?null:tour.items[tour.index];
  tour.index=index;
  tour.finished=false;
  $('main').classList.toggle('friday-tour',tour.items===fridayStory.items);
  current=tour.items[index];
  year=current.year;
  const next=tour.items[index+1];
  const gap=previous ? year-previous.year : null;
  $('#elapsed').textContent=gap===null ? '' : gap===0?'That same year':
    `${Math.abs(gap)} ${Math.abs(gap)===1?'year':'years'} ${gap>0?'later':'earlier'}`;
  $('#elapsed').hidden=gap===null;
  $('#tour-count').textContent=`${index+1} / ${tour.items.length}`;
  const upNext=$('#up-next');
  upNext.innerHTML=next
    ? `<span><small>${next.city} · ${next.year}</small>${next.title}</span><strong>Next ${icon('next')}</strong>`
    : tour.items===fridayStory.items
    ? `<span><small>Naples today</small>What became of the Friday meetings?</span>${icon('next')}`
    : `<span><small>Last story</small>Replay from the beginning</span>${icon('play')}`;
  upNext.hidden=false;
  update();
  $('#period').textContent='Paused';
  frameStory();
  tour.remaining=readingDuration(current.text);
  if (!reducedMotion.matches) {
    tour.progress=upNext.animate(
      [{backgroundSize:'0% 3px'},{backgroundSize:'100% 3px'}],
      {duration:tour.remaining,fill:'forwards'}
    );
    tour.progress.pause();
  }
  if (running) runTour();
  else setPlayButton('Resume stories');
}

function startTour(period,cityRoute) {
  clock=null;
  leaveHomecoming();
  const all=selection();
  if (!all.length) return;
  const city=current?.city;
  const local=cityRoute?.items || (storyMap() && !dailyQuestion() && !network() && !guidedSelection() ? all.filter(m=>m.city===city) : []);
  const campaign=period || (layer==='politics' && subtopic==='all' && current?.period);
  const path=campaign ? {title:campaign,items:policy.filter(m=>m.period===campaign)} :
    (layer==='all' || layer==='daily') && !dailyQuestion() &&
    questions.find(q=>q.items.includes(current) && q.items.every(m=>all.includes(m)));
  const route=$('#route');
  route.replaceChildren(new Option(layer==='florence'?florenceStory.title:dailyQuestion()?.title || (guidedSelection()?'Guided paintings':'All places'),'all'));
  if (local.length>1) route.add(new Option(cityRoute?.title||city,'city'));
  if (cityRoute) route.value='city';
  if (path) route.add(new Option(path.title,'path'));
  if (period) route.value='path';
  route.disabled=route.options.length===1;
  tour={
    items:period?path.items:route.value==='city'?local:all,local,all,path,closed:panelClosed,
    view:{width:map.clientWidth,height:map.clientHeight,left,top:topEdge,scale}
  };
  const index=tour.items.indexOf(current);
  const next=index<0 ? tour.items.findIndex(item=>item.year>=year) : index;
  localCity=null;
  panelClosed=false;
  map.inert=true;
  $('main').classList.add('touring');
  $('#tourbar').hidden=false;
  fit(false);
  showStop(period || next<0 || year===dates[layer].at(-1)?0:next,true);
}

function stepPlayback(direction) {
  if (onTimeline()) return stepRecord(direction);
  if (tour) {
    const next=tour.index+direction;
    if (tour.items===fridayStory.items && !tour.finished && next===tour.items.length) return finishTour();
    if (next>=0 && next<tour.items.length) showStop(next,!!playTimer);
  } else {
    stop();
    move(direction);
  }
}

function togglePlayback() {
  if (layerGuide) closeGuide(false);
  if (!tour && (clock || onTimeline())) return toggleClock();
  if (tour) {
    if (playTimer) pauseTour();
    else if (tour.finished) showStop(0,true);
    else runTour();
    return;
  }
  if (playTimer) return stop();
  if (storyPlayback()) return startTour();
  const years=dates[layer];
  if (year===years.at(-1)) changeYear(years[0]);
  setPlayButton('Pause timeline',true);
  const delay=populationMap()?1600:1100/Number($('#pace').value);
  function advance() {
    move(1);
    if (year===years.at(-1)) stop();
    else playTimer=setTimeout(advance,delay);
  }
  playTimer=setTimeout(advance,delay);
}

function setupPlayback() {
  $('#toggle').onclick=togglePlayback;
  $('#earlier').onclick=()=>stepPlayback(-1);
  $('#later').onclick=()=>stepPlayback(1);
  $('#exit-tour').onclick=()=>{stop();$('#toggle').focus();};
  $('#up-next').onclick=()=>{
    if (tour.index===tour.items.length-1 && (tour.finished || tour.items!==fridayStory.items)) showStop(0,true);
    else stepPlayback(1);
  };
  $('#route').onchange=e=>{
    const running=!!playTimer;
    tour.items=e.target.value==='city'?tour.local:e.target.value==='path'?tour.path.items:tour.all;
    tour.index=null;
    const index=tour.items.indexOf(current);
    const nearest=nearestDate(tour.items.map(item=>item.year),year);
    showStop(index>=0?index:tour.items.findIndex(item=>item.year===nearest),running);
  };
  $('#pace').onchange=()=>{if (playTimer) {pauseTour();runTour();}};
  $('#detail').addEventListener('click',e=>{
    if (e.target.closest('a,summary')) pauseTour();
  });
  document.addEventListener('visibilitychange',()=>{
    if (!document.hidden) return;
    tour?pauseTour():stop();
  });
  document.addEventListener('keydown',e=>{
    if (!tour && !$('dialog[open]') && !e.defaultPrevented && !e.target.closest('button,a,summary,input,select')) {
      if (e.code==='Space') {e.preventDefault();togglePlayback();}
      else if (e.target!==map && (e.key==='ArrowLeft'||e.key==='ArrowRight')) stepPlayback(e.key==='ArrowRight'?1:-1);
    }
    if (!tour || e.defaultPrevented || $('dialog[open]')) return;
    if (e.key==='Escape') {e.preventDefault();stop();$('#toggle').focus();}
    else if (e.target.closest('select,input,dialog')) return;
    else if (e.code==='Space' && !e.target.closest('button,a,summary')) {e.preventDefault();togglePlayback();}
    else if (e.key==='ArrowLeft'||e.key==='ArrowRight') {
      e.preventDefault();
      stepPlayback(e.key==='ArrowRight'?1:-1);
    }
  });
}
