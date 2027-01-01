const guidedWorks=culture.filter(m=>artStudies[m.image] && inStory(m)).sort(chronological);
const guidedSelection=()=>layer==='arts' && $('#field').value==='guided';

function openArt(item,initialDetail=-1) {
  if (tour) pauseTour();
  else stop();
  const gallery=$('#gallery'), stage=$('#painting'), image=$('#art-image');
  const plane=$('#art-plane'), points=$('#art-points'), guide=$('#art-guide');
  const trace=$('#art-trace'), overview=$('#art-overview'), viewport=$('#art-overview span');
  const list=$('#art-details'), note=$('#art-note'), strip=$('#art-strip');
  const pointers=new Map();
  const walk=item===florencePrint;
  const maxZoom=walk?14:8;
  const whole=walk?'Whole print':'Whole image';
  const play=$('#walk-play'), stops=$('#walk-stops');
  let progress;
  let reveal, revealTrace;
  let work, study, selected=-1, ready=false, guides=true, context=false;
  let zoom=1, x=0, y=0;

  function playLabel(running) {
    play.innerHTML=running ? `${icon('pause')}Pause` : `${icon('play')}Play`;
  }

  function pauseWalk() {
    if (progress?.playState==='running') {
      progress.pause();
      playLabel(false);
    }
  }

  function resetWalk() {
    progress?.cancel();
    progress=null;
    playLabel(false);
  }

  function playWalk() {
    if (!ready || !gallery.open) return;
    if (progress?.playState==='running') return pauseWalk();
    if (selected<0) focus(0);
    if (!progress) {
      const detail=study.details[selected];
      const text=context?detail.context.look:`${detail.look} ${detail.text}`;
      const duration=readingDuration(text)/Number($('#pace').value);
      const frames=reducedMotion.matches ? [] : [{transform:'scaleX(0)'},{transform:'scaleX(1)'}];
      progress=$('#walk-progress').animate(frames,{duration,fill:'forwards'});
      progress.onfinish=()=>{
        if (!gallery.open) return;
        if (detail.context && !context) toggleContext();
        else step(1);
        if (selected>=0) playWalk();
      };
    } else progress.play();
    playLabel(true);
  }

  function setupWalk() {
    play.disabled=true;
    play.onclick=playWalk;
    playLabel(false);
    stops.replaceChildren(...florenceWalk.map(({title,pin:[x,y],frame:[left,,right]},i)=>{
      const button=document.createElement('button');
      button.title=title;
      button.setAttribute('aria-label',`${i+1}. ${title}`);
      const width=right-left;
      const crop=document.createElement('img');
      crop.src=`works/${item.image}.webp`;
      crop.alt='';
      crop.style.width=`${100000/width}%`;
      crop.style.transform=`translate(-${x/10}%,-${y/10}%)`;
      button.append(crop);
      button.onclick=()=>focus(i);
      return button;
    }));
    gallery.addEventListener('pointerdown',interact);
    document.addEventListener('visibilitychange',pauseWalk);
  }

  function interact(e) {
    if (!play.contains(e.target)) pauseWalk();
  }

  function toggleContext() {
    resetWalk();
    context=!context;
    const detail=study.details[selected];
    const view=context?detail.context:detail;
    note.querySelector('.look').textContent=view.look;
    note.querySelector('.print-context').innerHTML=(context?detail.context.back:detail.context.label)+icon('next');
    trace.querySelector('path').setAttribute('d',view.guide);
    frameDetail(true);
  }

  function dimensions() {
    const w=stage.clientWidth, h=stage.clientHeight;
    const ratio=Math.min(w/image.naturalWidth,h/image.naturalHeight);
    return {w,h,width:image.naturalWidth*ratio,height:image.naturalHeight*ratio};
  }

  function guideVisibility() {
    guide.hidden=!study;
    guide.setAttribute('aria-pressed',String(guides));
    points.hidden=!ready || !guides || zoom>1 || selected>=0;
    trace.style.display=guides && selected>=0 ? '' : 'none';
  }

  function render(animate=false) {
    if (!ready) return;
    reveal?.cancel();
    revealTrace?.cancel();
    const {w,h,width,height}=dimensions();
    const bound=(value,space)=>space>=0 ? space/2 : clamp(value,space,0);
    x=bound(x,w-width*zoom);
    y=bound(y,h-height*zoom);
    stage.classList.toggle('moving',animate);
    stage.classList.toggle('magnified',zoom>1);
    plane.style.width=`${width}px`;
    plane.style.height=`${height}px`;
    plane.style.transform=`translate(${x}px,${y}px) scale(${zoom})`;
    trace.style.setProperty('--stroke',`${1.8/zoom}px`);
    points.style.cssText=`left:${x}px;top:${y}px;width:${width}px;height:${height}px`;
    overview.hidden=zoom===1;
    const fraction=(n,total)=>`${clamp(n/total,0,1)*100}%`;
    viewport.style.left=fraction(-x,width*zoom);
    viewport.style.top=fraction(-y,height*zoom);
    viewport.style.width=fraction(w,width*zoom);
    viewport.style.height=fraction(h,height*zoom);
    $('#art-out').disabled=zoom===1;
    $('#art-in').disabled=zoom===maxZoom;
    guideVisibility();
  }

  function frameDetail(animate) {
    if (!ready) return;
    const detail=study?.details[selected];
    const {w,h,width,height}=dimensions();
    // Fit the whole subject, including the surrounding objects the text refers to.
    const [left,top,right,bottom]=(context?detail.context.frame:detail?.frame) || [0,0,1000,1000];
    const fit=Math.min(w*1000/(width*(right-left)),h*1000/(height*(bottom-top)));
    zoom=detail ? clamp(fit,1,maxZoom) : 1;
    x=w/2-width*zoom*(left+right)/2000;
    y=h/2-height*zoom*(top+bottom)/2000;
    render(animate);
  }

  function connectToMap(detail) {
    const connection=detail?.connection || study?.connection;
    const destination=connection
      ? moments.find(m=>m.city===connection[0] && m.year===connection[1] && m.title===connection[2])
      : walk ? null : work;
    const button=$('#art-map');
    button.hidden=!destination || destination===item || destination===current;
    if (button.hidden) return;
    const label=destination===homecoming?'52 years earlier':destination===work?'View on the map':'Related story';
    const title=destination===homecoming?'Follow Jacopo home':destination.title;
    button.innerHTML=`<span><small>${label} · ${destination.city}, ${destination.year}</small>${title}</span>${icon('next')}`;
    button.onclick=()=>{
      gallery.close();
      if (destination===homecoming) followJacopo();
      else focusMoment(destination);
    };
  }

  function focus(index,animate=true) {
    selected=index;
    context=false;
    const detail=study?.details[index];
    gallery.classList.toggle('father',!!detail?.opening);
    if (walk) {
      resetWalk();
      for (const [i,button] of [...stops.children].entries()) {
        button.setAttribute('aria-pressed',String(i===index));
      }
    }
    connectToMap(detail);
    const source=detail?.source || study?.source;
    $('#caption').innerHTML=[link(work.url,work.source),...(source?[link(source[1],source[0])]:[]),
      walk?link(work.credit,'Rijksmuseum · CC0'):link(reproductionURL(work.image),'Public domain · Commons')].join(' ');
    $('#art-position').textContent=detail ? `${index+1} of ${study.details.length} · All details` : 'Choose a detail';
    $('#art-position').disabled=!detail;
    $('#art-prev').disabled=!detail;
    const nextLabel=study && index===study.details.length-1?whole:'Next detail';
    $('#art-next').title=nextLabel;
    $('#art-next').setAttribute('aria-label',nextLabel);
    list.hidden=!!detail;
    note.hidden=!detail;
    if (detail) {
      note.innerHTML=`<h3>${detail.title}</h3><p class="look">${detail.look}</p><p>${detail.text}</p>`;
      trace.querySelector('path').setAttribute('d',detail.guide);
      if (detail.context) {
        const button=document.createElement('button');
        button.className='print-context';
        button.innerHTML=detail.context.label+icon('next');
        button.onclick=toggleContext;
        note.append(button);
      }
    } else {
      note.replaceChildren();
      for (const pin of points.children) pin.classList.remove('highlight');
      for (const row of list.children) row.classList.remove('highlight');
    }
    if (list.hidden && list.contains(document.activeElement)) $('#art-position').focus({preventScroll:true});
    $('#art-reading').scrollTop=0;
    frameDetail(animate);
    if (detail && guides && animate && !reducedMotion.matches) {
      trace.animate([{opacity:0},{opacity:1}],{delay:420,duration:350,fill:'backwards'});
    }
  }

  function magnify(factor,px=stage.clientWidth/2,py=stage.clientHeight/2,dx=0,dy=0) {
    if (!ready) return;
    const target=clamp(zoom*factor,1,maxZoom);
    if (target===1 && selected>=0) return focus(-1);
    x=px+dx-(px-x)*target/zoom;
    y=py+dy-(py-y)*target/zoom;
    zoom=target;
    render();
  }

  function addDetail({pin:[px,py],title,below},i) {
    const pin=document.createElement('button');
    pin.style.cssText=`left:${px/10}%;top:${py/10}%`;
    pin.classList.toggle('below',below || py<185);
    pin.textContent=i+1;
    pin.setAttribute('aria-label',`Detail ${i+1}: ${title}`);
    const row=document.createElement('button');
    row.innerHTML=`<i>0${i+1}</i><strong>${title}</strong>${icon('next')}`;
    row.onclick=pin.onclick=()=>{
      focus(i);
      $('#art-position').focus({preventScroll:true});
    };
    pin.onmouseenter=pin.onfocus=()=>row.classList.add('highlight');
    pin.onmouseleave=pin.onblur=()=>row.classList.remove('highlight');
    row.onmouseenter=row.onfocus=()=>pin.classList.add('highlight');
    row.onmouseleave=row.onblur=()=>pin.classList.remove('highlight');
    points.append(pin);
    list.append(row);
  }

  function show(next,index=-1) {
    work=next;
    study=walk ? {details:florenceWalk} : artStudies[work.image];
    ready=false;
    pointers.clear();
    gallery.classList.toggle('guided',!!study);
    $('#art-place').textContent=`${work.city} · ${work.when}`;
    $('#art-title').textContent=work.title;
    $('#art-maker').textContent=work.maker;
    $('#art-error').hidden=true;
    for (const button of strip.children) button.setAttribute('aria-pressed',String(button.dataset.id===String(work.image)));
    list.replaceChildren();
    points.replaceChildren();
    if (walk) {
      const intro=document.createElement('p');
      intro.textContent=work.introduction;
      list.append(intro);
    }
    overview.hidden=true;
    overview.querySelector('img').src=`works/${work.image}.webp`;
    if (study) study.details.forEach(addDetail);
    else {
      const description=document.createElement('p');
      description.textContent=work.text;
      list.append(description);
    }
    focus(index,false);
    guideVisibility();
    plane.hidden=true;
    image.alt=work.title;
    image.onload=()=>{
      ready=true;
      if (walk) {
        play.disabled=false;
        for (const crop of stops.querySelectorAll('img')) crop.src=image.src;
      }
      plane.hidden=false;
      frameDetail(false);
      if (index>=0 && selected===index && !reducedMotion.matches) {
        const {w,h,width,height}=dimensions();
        const start=`translate(${(w-width)/2}px,${(h-height)/2}px) scale(1)`;
        reveal=plane.animate([{transform:start},{transform:plane.style.transform}],
          {delay:320,duration:1350,easing:'cubic-bezier(.45,0,.15,1)',fill:'backwards'});
        revealTrace=trace.animate([{opacity:0},{opacity:1}],{delay:1550,duration:320,fill:'backwards'});
      }
    };
    image.onerror=()=>{
      const error=$('#art-error');
      error.hidden=false;
      if (image.dataset.large==='true') {
        error.textContent='Large image unavailable. Showing the map preview.';
        image.dataset.large='false';
        image.src=`works/${work.image}.webp`;
      } else error.textContent='Image unavailable. Open the source link for the original.';
    };
    image.dataset.large=String(!!study);
    image.src=`works/${study?'large/':''}${work.image}.webp`;
  }

  gallery.classList.toggle('walk',walk);
  $('#art-fit span').textContent=whole;
  stage.setAttribute('aria-label',`${walk?'Print':'Painting'}. Click or pinch to zoom, drag to pan. Press G for guides, 0 to reset.`);
  strip.hidden=walk;
  $('#walk-controls').hidden=!walk;
  if (walk) setupWalk();
  else strip.replaceChildren(...[item,...guidedWorks.filter(m=>m!==item)].map(entry=>{
    const button=document.createElement('button');
    button.dataset.id=entry.image;
    button.title=`${entry.city} · ${entry.title}`;
    button.innerHTML=`<img src="works/${entry.image}.webp" alt="${entry.title}">`;
    button.onclick=()=>show(entry);
    return button;
  }));
  function step(direction) {
    if (!study) return;
    const index=selected+direction;
    focus(index>=study.details.length?-1:Math.max(-1,index));
  }
  $('#art-next').onclick=()=>step(1);
  $('#art-prev').onclick=()=>step(-1);
  $('#art-fit').onclick=$('#art-position').onclick=()=>focus(-1);
  $('#art-in').onclick=()=>magnify(1.5);
  $('#art-out').onclick=()=>magnify(1/1.5);
  guide.onclick=()=>{guides=!guides;guideVisibility();};
  function recenter(e) {
    if (!ready) return;
    const rect=overview.getBoundingClientRect();
    const px=clamp((e.clientX-rect.left)/rect.width,0,1);
    const py=clamp((e.clientY-rect.top)/rect.height,0,1);
    const {w,h,width,height}=dimensions();
    x=w/2-px*width*zoom;
    y=h/2-py*height*zoom;
    render();
  }
  overview.onpointerdown=e=>{
    overview.setPointerCapture(e.pointerId);
    recenter(e);
  };
  overview.onpointermove=e=>{if(overview.hasPointerCapture(e.pointerId)) recenter(e);};
  overview.onclick=e=>{if (!e.detail) frameDetail(true);};
  function handleKey(e) {
    if (!gallery.open || e.metaKey||e.ctrlKey||e.altKey) return;
    if (walk && e.code==='Space' && !e.target.closest('button,a')) playWalk();
    else if (e.key==='Escape') gallery.close();
    else if (e.key==='ArrowRight'||e.key==='ArrowLeft') step(e.key==='ArrowRight'?1:-1);
    else if (e.key==='+'||e.key==='='||e.key==='-') {
      pauseWalk();
      magnify(e.key==='-'?1/1.5:1.5);
    }
    else if (e.key==='0') focus(-1);
    else if (e.key.toLowerCase()==='g' && study) guide.click();
    else if (study && /^[1-9]$/.test(e.key) && Number(e.key)<=study.details.length) focus(Number(e.key)-1);
    else return;
    e.preventDefault();
  }
  stage.onwheel=e=>{
    e.preventDefault();
    pauseWalk();
    const rect=stage.getBoundingClientRect();
    magnify(Math.exp(-e.deltaY*.002),e.clientX-rect.left,e.clientY-rect.top);
  };
  stage.onpointerdown=e=>{
    if (!ready || e.button!==0 || e.target.closest('button') || pointers.size>=2) return;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,moved:false});
    if (pointers.size===2) pointers.forEach(p=>p.moved=true);
  };
  stage.onpointermove=e=>{
    const p=pointers.get(e.pointerId);
    if (!p) return;
    const dx=e.clientX-p.x, dy=e.clientY-p.y;
    if (!p.moved && Math.hypot(dx,dy)<4) return;
    p.moved=true;
    const other=[...pointers.values()].find(q=>q!==p);
    if (other) {
      // Keep the painting beneath the midpoint as the two fingers move apart.
      const before=Math.hypot(p.x-other.x,p.y-other.y);
      const after=Math.hypot(e.clientX-other.x,e.clientY-other.y);
      const rect=stage.getBoundingClientRect();
      if (before>0) magnify(after/before,(p.x+other.x)/2-rect.left,(p.y+other.y)/2-rect.top,dx/2,dy/2);
    } else {
      x+=dx;
      y+=dy;
      render();
    }
    p.x=e.clientX;
    p.y=e.clientY;
  };
  stage.onpointerup=e=>{
    const p=pointers.get(e.pointerId);
    pointers.delete(e.pointerId);
    if (!p || p.moved) return;
    const rect=stage.getBoundingClientRect();
    if (zoom===1) magnify(2.5,e.clientX-rect.left,e.clientY-rect.top);
    else focus(-1);
  };
  stage.onpointercancel=stage.onlostpointercapture=e=>pointers.delete(e.pointerId);
  gallery.showModal();
  let stageWidth=stage.clientWidth, stageHeight=stage.clientHeight;
  const resize=new ResizeObserver(()=>{
    if (stageWidth===stage.clientWidth && stageHeight===stage.clientHeight) return;
    stageWidth=stage.clientWidth;
    stageHeight=stage.clientHeight;
    frameDetail(false);
  });
  gallery.onclose=()=>{
    resize.disconnect();
    reveal?.cancel();
    revealTrace?.cancel();
    progress?.cancel();
    gallery.removeEventListener('pointerdown',interact);
    document.removeEventListener('visibilitychange',pauseWalk);
    document.removeEventListener('keydown',handleKey);
  };
  document.addEventListener('keydown',handleKey);
  show(item,initialDetail);
  resize.observe(stage);
}
