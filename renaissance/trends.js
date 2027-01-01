const sequence = (from,to,step=1) => Array.from({length:Math.floor((to-from)/step)+1},(_,i)=>from+i*step);
const dates = {
  ...Object.fromEntries(Object.keys(windows).map(key=>[key,sequence(storyStart,storyEnd)])),
  florence:florenceStory.items.map(item=>item.year),
  compare:population.years.filter(y=>y<=storyEnd),
  print:sequence(1465,1500)
};
const grains = {Wheat:wheat,...grainPrices};
const intervals = {wheat:10,plague:10};
const annual = () => intervals[layer]===1;
const decadeEnd = y => Math.min(y+9,storyEnd);
const intervalEnd = y => annual() ? y : decadeEnd(y);
const intervalLabel = y => annual() ? String(y) : `${y}–${decadeEnd(y)}`;
const reports = (place,y) => place.years.filter(t=>t>=y && t<=intervalEnd(y));
const presses = dates.print.map(y=>printing.places.filter(p=>p.year<=y).length);
let crop, prices, epidemics;
let centuryStart = null;

function observationDates(years,step) {
  const first = Math.min(...years), last = Math.min(storyEnd,Math.max(...years));
  return step===1 ? sequence(first,last) : sequence(Math.floor(first/10)*10,last,10);
}

function chooseCrop(name) {
  crop=name;
  const observations=grains[name];
  const step=intervals.wheat;
  dates.wheat=observationDates(Object.values(observations).flatMap(s=>Object.keys(s).map(Number)),step);
  prices=Object.fromEntries(Object.entries(observations).map(([city,series])=>[city,
    dates.wheat.map(y=>{
      if (step===1) return series[y]??null;
      const values=sequence(y,decadeEnd(y)).map(t=>series[t]).filter(Number.isFinite);
      return values.length ? values.reduce((a,b)=>a+b,0)/values.length : null;
    })
  ]));
}

function preparePlague() {
  const step=intervals.plague;
  dates.plague=observationDates(plague.places.flatMap(p=>p.years),step);
  epidemics=dates.plague.map(y=>plague.places.filter(p=>p.years.some(t=>t>=y && t<y+step)).length);
}
preparePlague();
chooseCrop('Wheat');

const indicators = {
  rates:{label:'Real interest rates',title:'Credit in Italy',unit:'Median per decade',lines:[['rates','Real rate']],bounds:[-5,10,20],format:n=>`${n.toFixed(1)}%`},
  gdp:{label:'GDP per person',title:'Output in Italy',unit:'2011 international $',lines:[['gdp','GDP/person']],bounds:[0,1500,3000],format:n=>`$${Math.round(n).toLocaleString('en-US')}`},
  land:{label:'Land per person',title:'Land use in Italy',unit:'Hectares per person',lines:[['farmland','Farmland'],['crops','Cropland']],bounds:[0,.6,1.2],format:n=>`${n.toFixed(2)} ha`}
};

function setIndicator() {
  const choices=layer==='economy' ? ['rates','gdp'] : layer==='farm' ? ['land'] : [];
  $('#indicator').hidden=!choices.length;
  $('#indicator').innerHTML='<option value="events">Events</option>'+choices.map(k=>`<option value="${k}">${indicators[k].label}</option>`).join('');
}

const nearestDate = (years,t) => years.reduce((a,b)=>Math.abs(b-t)<Math.abs(a-t)?b:a);
const seriesColors = () => ['#e0b05e','#8dbba4','#d98a6b'];

function chartFrame(canZoom,years=dates[layer]) {
  const start=years[0], end=years.at(-1);
  const zoom=canZoom && centuryStart!==null && end-start>100;
  if (zoom && (year<centuryStart || year>centuryStart+100)) centuryStart=Math.floor(year/10)*10-50;
  if (zoom) centuryStart=clamp(centuryStart,start,end-100);
  const first=zoom?centuryStart:start, last=zoom?first+100:end;
  const zoomButton=$('#time-zoom');
  zoomButton.hidden=!canZoom || end-start<=100;
  zoomButton.textContent=zoom?'Full range':'100 years';
  zoomButton.setAttribute('aria-pressed',String(zoom));
  zoomButton.title=zoom?'Show the entire timeline':'Focus on a century around this year';
  $('#resolution').hidden=!(layer in intervals);
  for (const button of document.querySelectorAll('#resolution button')) {
    button.setAttribute('aria-pressed',String(Number(button.dataset.step)===intervals[layer]));
  }

  const track=$('#track');
  const w=Math.max(1,track.clientWidth), h=Math.max(1,track.clientHeight);
  const x=t=>(t-first)/(last-first)*w;
  $('#trend').setAttribute('viewBox',`0 0 ${w} ${h}`);
  slider.min=first;
  slider.max=last;
  slider.step=intervals[layer]??1;
  slider.value=year;
  slider.setAttribute('aria-valuetext',layer in intervals ? intervalLabel(year) : String(year));
  $('#cursor').style.left=`${x(year)/w*100}%`;
  $('#earlier').disabled=tour ? tour.index===0 : year===start;
  $('#later').disabled=tour ? tour.index===tour.items.length-1 : year===end;

  const stride=[1,2,5,10,20,25,50,100,200,500].find(s=>s*w/(last-first)>=44)??500;
  const ticks=sequence(Math.ceil(first/stride)*stride,last,stride)
    .filter(t=>x(t)>39 && w-x(t)>39);
  $('#ticks').innerHTML=[first,...ticks,last].map(t=>
    `<span class="${t===year?'current':''}" style="left:${x(t)/w*100}%">${t}</span>`).join('');
  return {first,last,w,h,x,visible:t=>t>=first&&t<=last};
}

function present(frame,{title,unit,caption,rows,foot='',graphic,axis=[],preview}) {
  $('#metric').textContent=title;
  $('#metric').title=title;
  $('#readout').textContent=unit;
  $('#axis').innerHTML=axis.map(([py,label])=>`<span style="top:${py}px">${label}</span>`).join('');
  $('#trend').innerHTML=graphic;
  $('#legend').innerHTML=`<small>${caption}</small>`+rows.map(([color,name,value])=>
    `<div style="--color:${color}"><i></i><span>${name}</span><strong>${value}</strong></div>`).join('')+
    (foot?`<p>${foot}</p>`:'');
  $('#trend').setAttribute('aria-label',[title,unit,caption,...rows.map(([,n,v])=>`${n}: ${v}`),foot].filter(Boolean).join('. '));
  const tip=$('#preview');
  tip.hidden=true;
  slider.onpointermove=e=>{
    if (e.pointerType!=='mouse'||e.buttons) {tip.hidden=true;return;}
    const rect=$('#track').getBoundingClientRect();
    const ratio=clamp((e.clientX-rect.left)/rect.width,0,1);
    const text=preview(frame.first+ratio*(frame.last-frame.first));
    tip.hidden=!text;
    if (!text) return;
    tip.textContent=text;
    const half=tip.offsetWidth/2;
    tip.style.left=`${clamp(ratio*rect.width,half,rect.width-half)}px`;
  };
  slider.onpointerleave=()=>{tip.hidden=true;};
}

function grid(w,axis) {
  return axis.map(([py])=>`<path d="M0 ${py}H${w}" stroke="#c79f5b3d" stroke-dasharray="3 5"/>`).join('');
}

function lineGraphic(points,color) {
  let path='', dots='', pen='M';
  for (const [px,py,active] of points) {
    if (py==null) {pen='M';continue;}
    path+=`${pen}${px},${py}`;
    pen='L';
    dots+=`<circle cx="${px}" cy="${py}" r="${active?4.6:points.length>55?1.6:3}" fill="${color}" stroke="#2a1b15" stroke-width="${active?1.7:1}"/>`;
  }
  return `<path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>${dots}`;
}

function drawBenchmarks(frame,id) {
  const {w,h,x}=frame;
  const {title,unit,lines,bounds,format:show}=indicators[id];
  const y=n=>h-9-(h-14)*(n-bounds[0])/(bounds.at(-1)-bounds[0]);
  const years=Object.keys(benchmarks[lines[0][0]]).map(Number).filter(y=>y<=storyEnd);
  const date=t=>id==='rates'?Math.floor(t/10)*10:t<years[0]||t>years.at(-1)?null:nearestDate(years,t);
  const label=t=>id==='rates'?`${Math.max(1314,t)}–${t+9}`:String(t);
  const selected=date(year), hasValue=years.includes(selected);
  const axis=bounds.map(n=>[y(n),n]);
  let graphic=grid(w,axis);
  if (id==='rates') graphic+=`<path d="M0 ${y(0)}H${w}" stroke="#e5efe775"/>`;
  const rows=lines.map(([key,name],i)=>{
    const values=benchmarks[key], color=seriesColors()[i];
    graphic+=lineGraphic(years.map(t=>[x(id==='rates'?t+4.5:t),y(values[t]),t===selected]),color);
    return [color,name,hasValue?show(values[selected]):'—'];
  });
  graphic+=selection().map(m=>`<path d="M${x(m.year)} ${h-4}v5" stroke="${m===current?'#ffd178':'#93b2ae'}" stroke-width="2"/>`).join('');
  present(frame,{title,unit,graphic,axis,rows,
    caption:hasValue?(id==='rates'?'':'Nearest · ')+label(selected):'No estimate',
    foot:'Historical estimates',
    preview:t=>{
      const point=date(t);
      return years.includes(point) && [label(point),...lines.map(([key,name])=>`${name} ${show(benchmarks[key][point])}`)].join(' · ');
    }});
}

function drawMoments(frame) {
  const {first,last,w,h,x,visible}=frame;
  const items=(tour?.items || selection()).filter(m=>visible(m.year));
  const split=layer==='all'||layer==='politics';
  const accent=palettes[layer][1], gold='#ffd078', red='#ff9281', teal='#7cd6c9';
  const radius=windows[layer], focus=current||entries[0];
  const title=panelClosed && focus===procession && layer==='all' ? 'Venice · A father in the crowd' :
    focus?`${focus.year} · ${focus.title}`:`No records near ${year}`;
  const a=x(Math.max(first,year-radius)), b=x(Math.min(last,year+radius));
  // Preserve the full chronology while marking the overview's period of interest.
  const overviewBand=first===storyStart && last===storyEnd && !tour ?
    `<rect x="${x(renaissance[0])}" width="${x(renaissance[1])-x(renaissance[0])}" height="${h}" fill="#ffffff" opacity=".065"/>
     <path d="M${x(renaissance[0])} 0V${h}M${x(renaissance[1])} 0V${h}" stroke="#fff5d9" stroke-opacity=".35" stroke-dasharray="2 3"/>`:'';
  let graphic=overviewBand+`<rect x="${a}" width="${b-a}" height="${h}" fill="var(--accent)" opacity=".09"/>`;
  const axis=[];
  const categories=layer==='politics'
    ? [[accent,'Government',m=>!m.kind||m.kind==='rule'],[gold,'Treaties',m=>m.kind==='treaty'],[red,'War',m=>m.kind==='war']]
    : [[gold,'Culture',m=>!m.loss&&m.theme==='culture'],[teal,'Civic life',m=>!m.loss&&m.theme!=='culture'],[red,'Crises',m=>m.loss]];
  const rows=split?categories.map(([c,name,test])=>[c,name,entries.filter(test).length]):
    [[accent,layer==='arts'?'Works':layer==='abroad'?'Links':'Events',entries.length],[teal,'Places',new Set(entries.map(e=>e.city)).size]];
  // Each column is a real count. Stack events above the baseline, crises below.
  const span=last-first===100?2:10;
  const bins=Array.from({length:50},()=>[0,0,0]);
  for (const item of items) {
    const index=Math.min(49,Math.floor((item.year-first)/span));
    bins[index][split?categories.findIndex(([, ,test])=>test(item)):0]++;
  }
  const high=Math.max(1,...bins.map(([n,m])=>n+m)), low=Math.max(0,...bins.map(v=>v[2]));
  const step=(h-10)/(high+low);
  const base=5+high*step;
  const width=w/bins.length;
  bins.forEach((bin,i)=>{
    let top=base;
    bin.forEach((n,j)=>{
      if (!n) return;
      if (j<2) top-=n*step;
      const color=split?categories[j][0]:accent;
      graphic+=`<rect x="${i*width+1}" y="${j===2?base+1:top}" width="${Math.max(1,width-2)}" height="${Math.max(1,n*step-.6)}" rx="1.4" fill="${color}" opacity=".91"/>`;
    });
  });
  graphic+=`<path d="M0 ${base}H${w}" stroke="#fffae799"/>`;
  axis.push([5,high]);
  if (low && low*step>13) axis.push([h-4,low]);
  if (tour) {
    const count=items.filter(m=>m.year===year).length;
    present(frame,{title:`${focus.city} · ${year}`,unit:'',graphic,axis,
      caption:'Story sequence',rows:[[accent,'This year',count],[teal,'Remaining',tour.items.length-tour.index-1]],
      foot:tour.items.length>1?`${tour.items[0].year}–${tour.items.at(-1).year}`:'',
      preview:t=>{
        const m=items.reduce((a,b)=>Math.abs(b.year-t)<Math.abs(a.year-t)?b:a);
        return `${m.year} · ${m.title}`;
      }});
    return;
  }
  present(frame,{title,unit:focus?.city||'',graphic,rows,axis,
    caption:`${Math.max(storyStart,year-radius)}–${Math.min(storyEnd,year+radius)}`,
    foot:last-first===100?'2-year intervals':'10-year intervals',
    preview:t=>{
      if (!items.length) return '';
      const m=items.reduce((a,b)=>Math.abs(b.year-t)<Math.abs(a.year-t)?b:a);
      return `${m.year} · ${m.title}`;
    }});
}

function trendData() {
  if (layer==='plague') return {title:'Towns reporting plague',unit:annual()?'Per year':'Per decade',type:'bars',
    series:[{name:'Towns',values:epidemics}]};
  if (layer==='print') return {title:'Spread of printing',unit:'Cumulative',type:'step',
    series:[{name:'Towns',values:presses}]};
  const grain=layer==='wheat';
  const defaults=grain?(crop==='Wheat'?['Modena','Pisa','Naples','Milan']:Object.keys(prices)):
    layer==='compare'?[anchor.value,'Milan','Paris','London']:['Naples','Milan','Florence'];
  const names=[...new Set([current?.city,...defaults].filter(Boolean))];
  const series=names.slice(0,3).map(name=>({name,values:grain?prices[name]:cities.get(name).values.slice(0,dates.compare.length)}));
  return grain ? {title:`${crop} prices`,unit:'g silver / litre',series} : {title:'City populations',unit:'Estimated residents',series};
}

function drawSeries(frame) {
  const {w,h,x,visible}=frame;
  const {title,unit,series,type}=trendData();
  const years=dates[layer], index=years.indexOf(year);
  const max=Math.max(...series.flatMap(s=>s.values));
  const step=max>1000?50000:max>5?10:.5;
  const peak=Math.ceil(max/step)*step;
  const y=n=>h-4-(h-9)*n/peak;
  const pretty=n=>n==null?'—':layer==='wheat'?n.toFixed(2):n>=1000?`${n/1000}k`:n;
  const axis=[0,peak/2,peak].map(n=>[y(n),pretty(n)]);
  const colors=seriesColors();
  const paths=series.map(({values},i)=>{
    const color=colors[i];
    if (type==='bars') {
      const width=Math.max(1,w/(frame.last-frame.first)*intervals.plague*.79);
      return values.map((v,j)=>!v||!visible(years[j])?'':`<rect x="${x(years[j])-width/2}" y="${y(v)}" width="${width}" height="${y(0)-y(v)}" rx="${Math.min(1.6,width/3)}" fill="${color}" opacity="${j===index?1:.72}"/>`).join('');
    }
    if (type==='step') {
      const path=values.map((n,j)=>j?`H${x(years[j])}V${y(n)}`:`M0 ${y(n)}`).join('');
      return `<path d="${path}V${y(0)}H0Z" fill="${color}" opacity=".14"/><path d="${path}" stroke="${color}" fill="none" stroke-width="2"/>${values[index]==null?'':`<circle cx="${x(year)}" cy="${y(values[index])}" r="4" fill="${color}"/>`}`;
    }
    return lineGraphic(years.flatMap((t,j)=>visible(t)?[[x(t),values[j]==null?null:y(values[j]),j===index]]:[]),color);
  });
  const values=series[0].values, previous=values[index-1], value=values[index];
  let foot='';
  if (type==='bars') foot=`Series peak: ${max} · ${years[values.indexOf(max)]}${annual()?'':'s'}`;
  else if (type==='step') foot=`${value-(previous||0)} first recorded in ${year}`;
  else if (previous && value!=null) {
    const percent=Math.round((value/previous-1)*100);
    foot=`${series[0].name} ${percent>0?'+':''}${percent}% since ${years[index-1]}${layer==='wheat'&&!annual()?'s':''}`;
  }
  const label=t=>layer in intervals?intervalLabel(t):String(t);
  present(frame,{title,unit,axis,graphic:grid(w,axis)+paths.reverse().join(''),caption:label(year),foot,
    rows:series.map((s,i)=>[colors[i],s.name,pretty(s.values[index])]),
    preview:t=>{
      const nearest=nearestDate(years,t), i=years.indexOf(nearest);
      return [label(nearest),...series.map(s=>`${s.name} ${pretty(s.values[i])}`)].join(' · ');
    }});
}

function drawQuestion(frame,question) {
  const {w,h,x}=frame;
  const baseline=h/2;
  const name=m=>layer==='florence'&&m.city==='Istanbul'?'Constantinople':m.city;
  const label=m=>`${m.year} · ${name(m)}`;
  const index=question.items.indexOf(current);
  const activeX=x(year);
  const color=palettes[layer][1];
  let graphic=`<path d="M0 ${baseline}H${w}" stroke="#c79f5b66"/><path d="M0 ${baseline}H${activeX}" stroke="${color}" stroke-width="2"/>`;
  const positions=[[],[]];
  question.items.forEach((m,i)=>{
    const px=x(m.year), row=i%2;
    const py=baseline+(row?10:-10);
    const ink=i<=index?'#dcb672':'#a08c6e';
    graphic+=`<circle cx="${px}" cy="${baseline}" r="${i===index?6:4}" fill="${ink}" stroke="#2a1b15" stroke-width="1.5"/>`;
    const half=say(name(m)).length*(chinese?5.5:3.3);
    const tx=clamp(px,half,w-half);
    if (positions[row].some(edge=>tx-half<edge+9)) return;
    positions[row].push(tx+half);
    graphic+=`<text x="${tx}" y="${py+(row?10:0)}" text-anchor="middle" fill="${ink}" font-size="11">${name(m)}</text>`;
  });
  present(frame,{title:question.title,unit:'',caption:label(current),rows:[[color,'Stories',question.items.length],[seriesColors()[1],'Places',new Set(question.items.map(m=>m.city)).size]],graphic,
    preview:t=>{
      const m=question.items.reduce((a,b)=>Math.abs(b.year-t)<Math.abs(a.year-t)?b:a);
      return `${label(m)} · ${m.title}`;
    }});
}

function drawTrend() {
  $('#population-trend').hidden=true;
  $('#later').removeAttribute('title');
  $('#toggle').disabled=false;
  $('main').classList.toggle('chronology',onTimeline());
  $('#clock-speed').hidden=!onTimeline();
  if (onTimeline()) return drawHistory();
  const selector=$('#indicator');
  const benchmark=!selector.hidden && selector.value!=='events';
  const question=layer==='florence' ? florenceStory : tour?.path && tour.items===tour.path.items ? tour.path : dailyQuestion();
  const frame=chartFrame(!tour && !question && !benchmark && (narrative()||annual()),question?.items.map(m=>m.year));
  if (question) drawQuestion(frame,question);
  else if (benchmark) drawBenchmarks(frame,selector.value);
  else if (narrative()) drawMoments(frame);
  else drawSeries(frame);
}
