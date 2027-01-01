const discoveries=new Set(selectedRecords('Discoveries and inventions',[
  ['Padua',1364,'The sky'],['Venice',1450,'Glass'],['Bologna',1497,'The Moon'],
  ['Venice',1499,'A public clock'],['Milan',1539,'Algebra'],['Venice',1609,'Ships visible'],
  ['Venice',1610,'The Starry'],['Bologna',1629,'Geometry'],['Florence',1644,'The weight'],
  ['Florence',1646,'Temperature'],['Florence',1700,'Keys'],['Angera',1776,'Bubbles'],
  ['Bologna',1791,'Electricity'],['Pavia',1800,'A steady']
]));

let litMoment;
function lightCity(item) {
  const light=$('#city-light');
  const eligible=item && !item.loss && (storyMap() || (layer==='print' && item.year===year));
  const key=eligible?`${layer}:${item.city}:${item.year}:${item.title}:${!!tour}`:null;
  if (key===litMoment) return;
  litMoment=key;
  light.replaceChildren();
  light.classList.toggle('discovery',eligible && discoveries.has(item));
  if (!eligible) return;
  light.innerHTML=`<i></i>${discoveries.has(item)?icon('spark').repeat(3):''}`;
}

const cityPortraits={
  Florence:'The guild that oversaw the cathedral traded in wool. Follow the money from its workshops to the banking houses of Bruges, then follow a painting back.',
  Venice:'In the Arsenal, women stitched sails for the fleet. Across the lagoon, glassmakers and printers made things that other cities wanted to buy.',
  Rome:'Pilgrimage brought people to Rome. Feeding them, finding them beds and rebuilding the churches took a city of workers.',
  Naples:'By 1500 Naples had an estimated 125,000 mouths to feed. A change in the price of food could become a political event.',
  Milan:'Silk workers, engineers and artists found work here. The canal that brought boats to the city also watered farms.',
  Bologna:'A lecture could draw a crowd; a printed page could travel farther. Follow the people who taught here and the ideas they sent into the world.'
};

function cityPopulation(place,chartOnly=false) {
  const values=cities.get(place)?.values;
  if (!values?.some(Number.isFinite)) return '';
  const max=Math.max(...values.filter(Number.isFinite));
  const dated=population.years.filter((_,i)=>values[i]!=null);
  const datesWithValues=year>=1348 && dated.some(t=>t>1300)?dated.filter(t=>t>1300):dated;
  const nearest=chartOnly?populationDate():nearestDate(datesWithValues,year);
  const bars=`<div class="city-bars">${population.years.map((date,i)=>{
      const value=values[i];
      const label=value==null?'—':value>=1000?`${value/1000}k`:format(value);
      const title=value==null?`No estimate for ${date}`:date>storyEnd?`About ${format(value)} residents in ${date}`:`Compare ${place} in ${date}: ${format(value)} residents`;
      return `<button data-population="${date}" title="${title}" aria-label="${title}"
        ${value==null || date>storyEnd?'disabled':''} ${date===nearest?'aria-current="true"':''}>
        <b>${label}</b><i style="height:${value==null?0:Math.round(62*value/max)}px"></i><time>${date}</time></button>`;
    }).join('')}</div>`;
  if (chartOnly) return bars;
  return `<section class="city-population">
    <h3>Estimated Residents</h3>
    ${bars}
    <small>${link(population.url,'E. Buringh')} · Select a year to compare cities</small>
  </section>`;
}

function openCity(initial,chosen=current) {
  stop();
  const dialog=$('#city-view'), picker=$('#city-picker'), overview=$('#city-overview');
  const events=$('#city-events'), connections=$('#city-connections'), topic=$('#city-topic');
  const list=$('#city-list'), play=$('#city-play');
  const local=moments.filter(m=>m.theme!=='quake');
  const places=new Set([...local.map(m=>m.city),...cityConnections.flatMap(m=>[m.home,m.city])]);
  const other=new Set([initial,...cities.keys(),...printing.places.map(p=>p.name),...plague.places.map(p=>p.name)]);
  for (const name of places) other.delete(name);
  function cityGroup(title,names) {
    const group=document.createElement('optgroup');
    group.label=title;
    group.append(...[...names].sort((a,b)=>a.localeCompare(b)).map(name=>new Option(name,name)));
    return group;
  }
  picker.replaceChildren(cityGroup('Cities with stories',places),cityGroup('Additional records',other));
  picker.value=initial;

  function inspect() {
    const place=picker.value;
    const records=local.filter(m=>m.city===place);
    const links=cityConnections.filter(m=>m.home===place||m.city===place);
    const press=printing.places.find(p=>p.name===place);
    const reports=plague.places.find(p=>p.name===place)?.years;
    const topics=cityTopics(place,Infinity);
    const highlights=records.filter(m=>discoveries.has(m));
    const groups=new Map([['all',records],['Discoveries & inventions',highlights]]);
    for (const t of topics) {
      groups.set(t.name,records.filter(m=>t.records.some(r=>r.year===m.year && r.title===m.title)));
    }
    topic.replaceChildren(...[...groups].filter(([,items])=>items.length)
      .map(([name,items])=>new Option(name==='all'?'All Topics':`${name} (${items.length})`,name)));
    play.hidden=true;
    const populationChart=cityPopulation(place);
    const opening=place===initial && links.includes(chosen);
    const hasList=records.length||links.length;
    dialog.classList.toggle('single',!hasList);
    overview.innerHTML=`${figure(cityPlate(place))}
      <div class="city-facts">
        ${cityPortraits[place]?`<p>${cityPortraits[place]}</p>`:''}
        ${populationChart}
        ${highlights.length?`<button data-discoveries>${icon('spark')}Discoveries &amp; Inventions <b>${highlights.length}</b>${icon('next')}</button>`:''}
        ${press?`<button data-press>${icon('print')}First recorded printing <b>${press.year}</b>${icon('next')}</button>`:''}
        ${reports?.length?`<details class="city-plague"><summary>${icon('plague')}Plague reports <b>${reports.length} ${reports.length===1?'year':'years'}</b>${icon('next')}</summary>
          <p>Years with a report, not a death toll. ${link(plague.url,'Source')}</p>
          ${reports.map(date=>`<button data-report="${date}" ${date>storyEnd?'disabled':''}>${date}</button>`).join('')}</details>`:''}
        ${place==='Florence'?`<button data-walk>${icon('all')}Explore the Chain Map ${icon('next')}</button>`:''}
      </div>`;
    overview.onclick=e=>{
      const button=e.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-discoveries')) {
        topic.value='Discoveries & inventions';
        showList(false);
        topic.focus({preventScroll:true});
        $('.city-filters').scrollIntoView({block:'start'});
        return;
      }
      dialog.close();
      if (button.hasAttribute('data-walk')) return openArt(florencePrint);
      if (button.hasAttribute('data-population')) {
        return compareEstimates(place,Number(button.dataset.population));
      } else if (button.hasAttribute('data-press')) {
        switchView('print');
        year=press.year;
      } else {
        switchView('plague');
        intervals.plague=1;
        preparePlague();
        year=Number(button.dataset.report);
      }
      panelClosed=false;
      current={city:place};
      update();
    };
    overview.scrollTop=0;
    $('.city-body').scrollTop=0;
    if (!hasList) return;
    events.hidden=!records.length;
    events.textContent=`Events · ${records.length}`;
    connections.hidden=!links.length;
    connections.textContent=`Connections · ${links.length}`;

    function showList(connected) {
      events.setAttribute('aria-pressed',String(!connected));
      connections.setAttribute('aria-pressed',String(connected));
      topic.hidden=connected||topic.options.length<2;
      const items=connected?links:groups.get(topic.value);
      const active=items.includes(chosen)?chosen:items.reduce((a,b)=>Math.abs(a.year-year)<Math.abs(b.year-year)?a:b);
      const playable=items.filter(inStory);
      play.hidden=playable.length<(connected?1:2);
      play.innerHTML=connected?`Map Connections ${icon('next')}`:icon('play')+(topic.value==='all'?'Play City':`Play ${playable.length}`);
      play.title=connected?`Explore connections with ${place}`:`Play ${playable.length} events in ${place}`;
      play.onclick=()=>{
        if (connected) {
          const open=items[[...list.querySelectorAll('details')].findIndex(row=>row.open)];
          const selected=[open,active,playable[0]].find(m=>m && inStory(m));
          dialog.close();
          return openConnection(selected,place);
        }
        dialog.close();
        switchView('all');
        focusMoment(playable[0]);
        startTour(null,{items:playable,title:topic.value==='all'?place:`${place} · ${topic.value}`});
      };
      list.replaceChildren(...items.map(m=>{
        const row=document.createElement('details');
        row.name='city-event';
        const partner=connected?(m.home===place?m.city:m.home):'';
        const mark=discoveries.has(m)?`<span class="city-spark" title="Discovery or invention">${icon('spark')}</span>`:'';
        row.innerHTML=`<summary><time>${m.year}</time><span>${partner?`<small>${partner}</small>`:''}${m.title}</span>${mark}${icon('next')}</summary>
          <div>${m.image?`<img src="works/${m.image}.webp" alt="${m.title}">`:''}<p>${m.text}</p>
          ${sourcesOf(m)}${inStory(m)?`<button>Show on Map ${icon('next')}</button>`:''}</div>`;
        if (inStory(m)) row.querySelector('button').onclick=()=>{
          dialog.close();
          if (connected) openConnection(m,place);
          else {
            switchView('all');
            litMoment=null;
            focusMoment(m);
          }
        };
        row.open=m===active;
        return row;
      }));
      const later=items.findIndex(m=>!inStory(m));
      if (later>=0) {
        const heading=document.createElement('h3');
        heading.textContent=`Later history · after ${storyEnd}`;
        list.children[later].before(heading);
      }
      const selected=list.querySelector('[open]');
      list.scrollTop=selected.offsetTop-46;
    }
    events.onclick=topic.onchange=()=>showList(false);
    connections.onclick=()=>showList(true);
    showList(!records.length||opening);
  }
  picker.onchange=inspect;
  $('#city-close').onclick=()=>dialog.close();
  dialog.showModal();
  inspect();
}
