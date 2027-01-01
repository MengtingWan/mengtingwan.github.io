const florencePrint = {
  image:'fiorenza',city:'Florence',when:'woodcut c. 1500–1510, view c. 1471–1482',
  title:'The hands that built Florence',
  maker:'The Chain Map · after Francesco Rosselli (facsimile)',
  source:'Palazzo Vecchio Museum',url:'https://artsandculture.google.com/story/bgUhVU6eaWEIJQ',
  credit:'https://commons.wikimedia.org/wiki/File:Gezicht_op_Florence,_bestaande_uit_drie_delen,_RP-P-2018-1197.jpg',
  introduction:'The dome catches the eye first. Start instead with two people standing in the river.'
};

const florenceWalk = [
  {
    title:'Two people, one net', pin:[238,882], frame:[139,716,301,954],
    guide:'M204 891 C222 928 273 922 289 868',
    look:'Follow the curve of the fishing net between the two figures in the Arno.',
    text:'Each holds an end. The print names almost every church, but neither of these two. Follow the river upstream to see what the city sent their way.',
    source:['Carleton College · View with a Chain','https://hist231.hist.sites.carleton.edu/items/show/46'],
    connection:['Florence',1421,'A patent for carrying marble']
  },
  {
    title:'What went downstream', pin:[720,460], frame:[675,355,765,565],
    guide:'M702 478V447L718 451V457L727 458V449H734V473',
    look:'Find the shops on the Ponte Vecchio. The bridge’s name is printed above its three arches.',
    text:'In 1442 officials moved butchers onto this bridge so they could throw waste straight into the Arno. One neighborhood got a cleaner street; another got a dirtier river.',
    source:['Visit Tuscany · Ponte Vecchio','https://www.visittuscany.com/en/attractions/ponte-vecchio/'],
    context:{
      label:'Follow the Arno downstream',back:'Return to the bridge',
      frame:[142,359,794,978],
      guide:'M716 467L699 502 M690 527L677 544 M649 529L615 556 M604 577L554 617 M529 637L489 671 M464 688Q414 727 383 774L341 795 M325 819L281 851 M285 825L281 851 294 855',
      look:'Follow the river from right to left. The gaps are the edges of the three sheets of this facsimile.'
    }
  },
  {
    title:'A name beneath the arches', pin:[418,335], frame:[373,257,461,417],
    guide:'M409 331Q410 325 411 331Q412 325 413 331Q414 325 415 331Q416 325 417 331Q418 325 419 331Q420 325 421 331Q422 325 423 331Q424 325 425 331Q426 325 427 331',
    look:'Find the row of arches below the label “Geinnocenti.”',
    text:'The silk guild oversaw this shelter, and Brunelleschi designed it. Its first child arrived on 5 February 1445 and was named Agata Smeralda. The building offered shelter; keeping infants alive depended on a network of women paid to nurse them.',
    source:['Museo degli Innocenti','https://www.museodeglinnocenti.it/en/museo/storia/'],
    connection:['Florence',1445,'The Innocenti takes in its first child']
  },
  {
    title:'Twenty-seven years for two doors', pin:[467,408], frame:[428,311,509,467], below:true,
    guide:'M457 394L467 379 477 394V418H457Z',
    look:'The small, many-sided building in front of the cathedral is the Baptistery.',
    text:'Lorenzo Ghiberti trained as a goldsmith. His workshop spent 27 years making one pair of gilded bronze doors for this building, long enough for an apprentice to grow into a master before they were done.',
    source:['The Met · The Gates of Paradise','https://www.metmuseum.org/exhibitions/listings/2007/gates-of-paradise'],
    connection:['Florence',1452,'The Gates of Paradise']
  },
  {
    title:'The cost of working at height', pin:[495,281], frame:[436,145,553,406],
    guide:'M478 306Q479 281 491 264L491 245 495 228 499 245 499 264Q511 282 512 308',
    look:'Trace the climb from the round windows to the lantern atop the dome.',
    text:'Workers high on the dome received extra pay, and food was brought up to spare them the climb. In 1422 Nencio di Chello fell from the structure and died. The cathedral accounts record another expense: his funeral.',
    source:['Opera del Duomo · Workers and machines','https://duomo.firenze.it/en/opera-magazine/post/6296/the-construction-site-of-brunelleschi-s-dome-men-and-machines'],
    connection:['Florence',1420,'Work begins on Brunelleschi’s dome']
  },
  {
    title:'Four days to cross the city', pin:[591,354], frame:[450,163,635,484],
    guide:'M478 306Q479 281 491 264L491 245 495 228 499 245 499 264Q511 282 512 308 M579 345H586V301L590 258 595 301V345H603V405H579Z',
    look:'Compare the dome on the left with the palace tower on the right.',
    text:'In May 1504 Michelangelo’s David went from the cathedral workshops to the square by the palace. The diarist Luca Landucci counted more than forty men and fourteen greased beams. The journey took four days.',
    source:['Luca Landucci · Diary account','https://www.jstor.org/stable/23205065'],
    connection:['Florence',1504,'David']
  },
  {
    title:'The person who chose the view', pin:[844,809], frame:[747,658,938,953],
    guide:'M824 804L836 791 845 802 833 823Z',
    look:'At the lower right, someone is drawing the very city you have been exploring.',
    text:'The maker adjusted the view to put the cathedral dome at its center. Go back to the whole print. If a fisher, a nurse or a mason told the story, where would the center be?',
    source:['Berlin · The woodcut','https://search.smb.museum/object/obj-944067'],
    connection:['Florence',1427,'What did a Florentine household own?']
  }
];

const florenceStory = {
  title:'Florence, 1378–1504',
  items:[
    {
      year:1378,city:'Florence',theme:'life',subject:'Work',
      title:'What does a cathedral owe to a wool worker?',
      text:'The wool merchants’ guild oversaw the cathedral. Many of the people who prepared the wool had no guild and no political voice. In 1378 these workers, the Ciompi, won representation. It was brief.',
      source:'Treccani · Ciompi',url:'https://www.treccani.it/enciclopedia/ciompi/'
    },
    {
      year:1397,city:'Istanbul',theme:'culture',subject:'Learning',
      title:'Reading Plato in Greek',
      text:'Florence’s chancellor invited Manuel Chrysoloras from Constantinople to teach Greek. Scholars who had relied on translations could now study Plato’s own language. A famous revival of ancient learning depended on a living teacher from Byzantium.',
      source:'Britannica · Chrysoloras',url:'https://www.britannica.com/biography/Manuel-Chrysoloras'
    },
    {
      year:1418,city:'Florence',theme:'tech',subject:'Patronage',
      title:'Why did wool merchants need an architect?',
      text:'The wool guild had overseen the cathedral since 1331. Now the builders faced an opening so vast that no one had settled how to cover it. The guild and cathedral officials called a competition, and Brunelleschi’s answer still dominates the skyline.',
      source:'Building the Cathedral in Florence',url:'https://www.jstor.org/stable/24936755'
    },
    {
      year:1425,city:'Geneva',theme:'economy',subject:'Credit',
      title:'A bank follows the fairs',
      text:'The Medici bank set up in Geneva, where an agent had worked since 1420. Merchants at international fairs needed to settle accounts far from home, and a Florentine firm could do business in places Florence never governed.'
    },
    {
      year:1427,city:'Florence',theme:'economy',subject:'Inequality',
      title:'Who could afford to be a patron?',
      text:'Of 9,780 households on Florence’s tax rolls, 137 held nearly a third of the wealth assessed. Another 1,431 had no assessed wealth at all. The means to commission a chapel or a painting lay in very few hands.',
      source:'Brown University · Catasto of 1427',url:'https://cds.library.brown.edu/projects/catasto/newsearch/map.html'
    },
    {
      year:1434,city:'Venice',kind:'rule',theme:'power',subject:'Government',direction:'in',flow:'Cosimo returns',
      title:'A banker returns from exile',
      text:'Cosimo de’ Medici returned from Venice and outmaneuvered his opponents. Florence kept its republican offices; the family influenced the people who filled them. That kind of power is harder to see on a map.',
      source:'Treccani · Firenze',url:'https://www.treccani.it/enciclopedia/firenze/'
    },
    {
      year:1439,city:'Bruges',theme:'economy',subject:'Trade',
      title:'A foothold in Flanders',
      text:'The Medici had relied on other firms to conduct business in Flanders. In March they opened their own branch in Bruges. Remember this connection: decades later, it would bring a remarkable painting back to Florence.'
    },
    {
      year:1466,city:'Lyon',theme:'economy',subject:'Trade',
      title:'The center of trade moves',
      text:'Merchants shifted their business from the fairs of Geneva to those of Lyon. By 1466 the Medici had moved their branch too. Even a powerful bank had to follow the people who came to trade.'
    },
    {
      year:1482,when:'c. 1482',city:'Milan',kind:'art',theme:'culture',subject:'Workshops',direction:'out',flow:'Leonardo da Vinci',
      title:'What Leonardo took to Milan',
      text:'Leonardo learned painting and sculpture in Andrea del Verrocchio’s Florentine workshop. Around 1482 he left for Milan, where the court would put that training to use in works such as The Last Supper.',
      source:'The Metropolitan Museum of Art',url:'https://www.metmuseum.org/it/essays/leonardo-da-vinci-1452-1519'
    },
    {
      year:1483,city:'Bruges',theme:'culture',subject:'Exchange',
      title:'A painting travels the other way',
      text:'In Bruges, Medici banker Tommaso Portinari commissioned a triptych from Hugo van der Goes. Another banker helped pay to ship it to a hospital church in Florence, where artists could now study Flemish oil painting at monumental scale.'
    },
    {
      year:1494,city:'Florence',theme:'power',subject:'Government',
      title:'The city outlasts its ruling family',
      text:'As Charles VIII marched through Italy, Piero de’ Medici lost power and a restored republic created a Great Council. The Medici were gone, but the workshops, guilds and public institutions able to commission art remained.',
      source:'Treccani · Firenze',url:'https://www.treccani.it/enciclopedia/firenze/'
    },
    {
      year:1500,city:'Florence',theme:'people',subject:'Population',
      title:'A smaller city with a long reach',
      text:'Milan and Venice each had nearly twice Florence’s estimated population. A head count misses what crossed city walls: credit, teachers, artworks and people trained in Florentine workshops.',
      source:'E. Buringh · Urban population',url:population.url
    },
    {
      year:1504,city:'Florence',theme:'culture',subject:'Public art',
      title:'A new place for David',
      text:'Michelangelo carved David for the cathedral, but a committee chose the entrance to the seat of government instead. There the young shepherd stood for the republic. Which Florentines had a voice in that republic? More than a century earlier, wool workers had taken that question to the streets.',
      source:'Galleria dell’Accademia di Firenze',url:'https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/'
    }
  ].map(item=>{
    const exchange=abroadEvents.find(m=>m.home==='Florence' && m.year===item.year && m.city===item.city);
    const place=exchange?.place || population.cities.find(c=>c.name===item.city);
    const stop={...exchange,...item,home:'Florence',place};
    if (!place || !stop.url || !stop.source) throw new Error(`Missing evidence for ${item.city}, ${item.year}`);
    return stop;
  })
};

// Include the two domestic connections in the same map as the cross-border records.
const cityConnections=[...abroadEvents,...florenceStory.items.filter(m=>m.city==='Milan'||m.city==='Venice')].sort(chronological);
function florenceLinks() {
  return nearby(cityConnections.filter(m=>inStory(m) && touches(m,'Florence'))).slice(0,3);
}

function connectionLabel(item) {
  const [a,b]=flowPair(item);
  const direction=['link','both'].includes(item.direction)?'With':a==='Florence'?'To':'From';
  return `<strong>${direction} ${a==='Florence'?b:a}</strong> <time>${item.when||item.year}</time><small>${item.flow}</small>`;
}

function openConnection(item,hub='Florence') {
  if ($('#connection').value!==flowType(item)) $('#connection').value='all';
  flowHub=hub;
  switchView('abroad');
  focusMoment(item);
}

// A link that leaves the current map ends at the frame, not at a false city pin.
function drawCityLinks() {
  const overlay=$('#city-links');
  const links=layer==='all' && current?.city==='Florence' && !tour && !card.hidden ? florenceLinks() : [];
  overlay.hidden=!links.length || mobile.matches || !!activeHeat || !!eventConnection();
  overlay.replaceChildren();
  if (overlay.hidden) return;
  const paths=document.createElementNS('http://www.w3.org/2000/svg','svg');
  paths.setAttribute('aria-hidden','true');
  overlay.append(paths);
  for (const item of links) {
    const path=document.createElementNS(paths.namespaceURI,'path');
    paths.append(path);
    const button=document.createElement('button');
    button.innerHTML=connectionLabel(item);
    button.title=item.title;
    button.onclick=()=>openConnection(item);
    overlay.append(button);
  }
}

function positionCityLinks() {
  const overlay=$('#city-links');
  if (overlay.hidden) return;
  const [fx,fy]=project(cities.get('Florence'));
  const x=left+fx*scale, y=topEdge+fy*scale;
  const w=map.clientWidth,h=map.clientHeight;
  const visible=x>=0 && x<=w && y>=0 && y<=h;
  overlay.style.visibility=visible?'':'hidden';
  if (!visible) {
    for (const label of markers.querySelectorAll('.behind-link')) label.classList.remove('behind-link');
    return;
  }
  const placed=[];
  const links=florenceLinks();
  links.forEach((item,i)=>{
    const [px,py]=project(item.home==='Florence'?item.place:cities.get(item.home));
    const dx=(px-fx)*scale,dy=(py-fy)*scale;
    const ex=x+dx,ey=y+dy;
    const outside=ex<0||ex>w||ey<0||ey>h;
    const path=overlay.firstChild.children[i], button=overlay.children[i+1];
    const bx=outside?(dx<0?12:w-156):clamp(ex+(dx<0?-186:42),12,w-156);
    const limit=bx<300?h-154:h-65;
    const ideal=outside?y+dy/Math.hypot(dx,dy)*w*.45:ey-22;
    const slots=Array.from({length:Math.max(1,Math.floor(limit/54))},(_,j)=>12+j*54);
    const by=slots.filter(y0=>placed.every(p=>Math.abs(p.bx-bx)>150||p.by!==y0))
      .sort((a,b)=>Math.abs(a-ideal)-Math.abs(b-ideal))[0]??12;
    placed.push({bx,by});
    const endX=outside?bx+72:ex,endY=outside?by+22:ey;
    const bend=outside?-.2:.12;
    path.setAttribute('d',`M${x} ${y} Q${(x+endX)/2+(endY-y)*bend} ${(y+endY)/2-(endX-x)*bend} ${endX} ${endY}`);
    button.style.transform=`translate(${bx}px,${by}px)`;
  });
  const bounds=map.getBoundingClientRect();
  for (const label of markers.querySelectorAll('.marker:not(.selected) b:not([hidden])')) {
    const r=label.getBoundingClientRect();
    label.classList.toggle('behind-link',placed.some(({bx,by})=>
      r.left<bounds.left+bx+148 && r.right>bounds.left+bx-4 &&
      r.top<bounds.top+by+52 && r.bottom>bounds.top+by-4));
  }
}

function florenceDetail(item) {
  const row=(label,amount,value)=>`<div><span>${label}</span><strong>${value}</strong></div>
    <div class="measure"><i style="width:${amount}%"></i></div>`;
  let visual='';
  if (item.year===1427) {
    visual=`<div class="comparison"><small>The 137 wealthiest households</small>${row('Share of households',1.4,'1.4%')}${row('Share of assessed wealth',29.8,'29.8%')}</div>`;
  } else if (item.year===1500) {
    const values=['Florence','Milan','Venice','Naples'].map(city=>[city,cities.get(city).values[population.years.indexOf(1500)]]);
    const max=Math.max(...values.map(([,n])=>n));
    visual=`<div class="comparison">${values.map(([city,n])=>row(city,100*n/max,format(n))).join('')}</div>`;
  }
  const guild=item.year===1378?` · ${link('https://www.britannica.com/topic/Florence-Cathedral-Italy','Florence Cathedral')}`:'';
  return `<h3>${item.title}</h3>${visual}<p>${item.text}</p>${sourcesOf(item)}${guild}`;
}
