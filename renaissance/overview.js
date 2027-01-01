// The dates are observations, not the boundaries of historical periods.
const silkStudy='https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE';
const loomEstimates=[
  ['Genoa','Genoa and the Ligurian coast',5000],['Lucca','Lucca',2500],
  ['Venice','Venice',2000],['Bologna','Bologna',1500],['Florence','Florence',1000],['Naples','Naples',500]
];
const printCount=date=>printing.places.filter(p=>p.year<=date).length;
const overview=[
  {
    record:['Florence',1411,'Silk gets'],subject:'Silk weaving',
    title:'Florence sets rules for the silk trade',
    text:'Florence’s Por Santa Maria guild represented several trades. In 1411 it issued a separate set of rules for silk, including how merchants employed the people who made the cloth.',
    related:['Florence',1445,'The Innocenti'],caption:'The silk guild’s hospital for children',
    context:['Lucca',1376,'Weaving tools']
  },
  {
    record:['Milan',1442,'From silk'],subject:'Recruitment',
    title:'Milan recruits a specialist from Florence',
    text:'Milanese artisans already made silk ribbons, cords and purses. To introduce the weaving of more elaborate fabrics, the duke contracted with a Florentine, Pietro di Bartolo.',
    exchange:['Florence','Milan',1442],caption:'Pietro di Bartolo’s silk contract',
    note:'The contract documents a particular skill Milan wanted, not the start of silk work in the city.'
  },
  {
    record:['Genoa',1452,'A fine'],subject:'Restrictions on movement',
    title:'Genoa restricts the movement of silk workers',
    text:'The weaver Urbano Trincherio returned from Catalonia to collect equipment for his companions. Genoa set a fine of 400 ducats for leaving or exporting tools without permission, and the same for anyone who helped.',
    related:['Lucca',1376,'Weaving tools'],caption:'An earlier ban on moving silk tools',
    note:'The amount is the penalty set by law, not a record of how much anyone paid.'
  },
  {
    year:1465,city:'Subiaco',subject:'Printing',theme:'tech',
    title:'Printing is recorded in Subiaco',
    text:'The earliest Italian entry in this printing chronology is in a town east of Rome. The following dates mark when printing first appears in the record for each town.',
    caption:'Trace the spread of print from Subiaco',
    source:printing.source,url:printing.url
  },
  {
    record:['Venice',1469,'Five years'],subject:'Printing privileges',
    title:'Venice grants a printer exclusive rights',
    text:'Johann of Speyer brought printing skills to Venice. The government gave him the exclusive right to print books for five years, but he died within months and the privilege lapsed. Other printers soon set up in the city.',
    exchange:['Venice','Speyer',1469],caption:'Johannes prints Pliny’s Natural History',
    source:'Venetian decree · 18 September 1469',url:'https://copyrighthistory.org/cam/tools/request/showRepresentation.php?id=representation_i_1469'
  },
  {
    record:['Treviso',1478,'Arithmetic'],subject:'Commercial arithmetic',
    title:'A textbook for merchants appears in the vernacular',
    text:'The anonymous Treviso Arithmetic explained calculation through commercial problems. Its readers could work through examples in everyday Venetian rather than university Latin.',
    caption:'Where else was printing recorded?',
    source:'History of Information · Arte dell’Abbaco',url:'https://www.historyofinformation.com/detail.php?entryid=380'
  },
  {
    record:['Venice',1494,'Two sides'],subject:'Bookkeeping',
    title:'A merchant’s routine becomes a printed example',
    exchange:['Florence','Bologna',1501],caption:'Pacioli teaches in Bologna',
    text:'Luca Pacioli described how Venetian merchants recorded a debit in one account and a credit in another. His book made an existing practice available to readers beyond the countinghouse.'
  },
  {
    year:1499,city:'San Cesario sul Panaro',subject:'Printing',theme:'tech',
    title:`${printCount(1499)} towns in the printing record`,
    text:'San Cesario sul Panaro, near Modena, is the last Italian town to gain a known book before 1500. In the 34 years since Subiaco, printing had reached places from Piedmont to Sicily and Sardinia.',
    caption:'Compare first printing dates across Italy',
    note:'A first printing date cannot tell us whether a press stayed open, how many books circulated or who could read them.',
    source:printing.source,url:printing.url
  },
  {
    record:['Genoa',1500,'Silk looms'],subject:'Silk production',
    title:'Silk looms in six centers',
    related:['Tolfa',1500,'A banker'],caption:'Mining alum for cloth dyers',
    text:'An early sixteenth-century estimate counts looms, not workers or output. The figure for Genoa includes the surrounding coast.'
  },
  {
    record:['Florence',1546,'Flemish masters'],when:'1545–46',subject:'Tapestry weaving',
    title:'Florence recruits two Flemish weavers',
    text:'Cosimo I employed Jan Rost and Nicolas Karcher to lead tapestry workshops. A century after Milan recruited a Florentine specialist, Florence was hiring Flemish masters for a different craft. Karcher had already worked in Ferrara and Mantua.',
    related:['Naples',1738,'Tapestries'],caption:'A later court tapestry workshop',
    note:'Print could carry instructions, but employers setting up a workshop still sought people with practical experience.',
    source:"Treccani · Arazzo",url:'https://www.treccani.it/enciclopedia/arazzo_%28Enciclopedia-Italiana%29/',
    context:['Milan',1748,'Calculus']
  }
].map(stop=>{
  const record=stop.record && selectedRecords('Renaissance Italy',[stop.record])[0];
  const item={...record,...stop,record};
  if (item.year>=1465 && item.year<=1497) {
    item.place=printing.places.find(p=>p.name===item.city);
    if (!item.place || item.place.year>item.year) throw new Error(`Missing printing record for ${item.city}`);
  }
  if (item.kind==='work') item.theme='production';
  if (item.field==='science') item.theme='tech';
  if (item.url===silkStudy) item.source='Business History Review · Silk manufacturing';
  if (item.context) item.context=selectedRecords('Historical context',[item.context])[0];
  if (item.related) item.related=selectedRecords('Silk & print',[item.related])[0];
  if (item.exchange) {
    const [home,city,date]=item.exchange;
    item.exchange=abroadEvents.find(m=>m.home===home && m.city===city && m.year===date);
    if (!item.exchange) throw new Error(`Missing exchange for ${home}, ${city}, ${date}`);
  }
  return item;
});

function threadFor(item) {
  const target=item?.theme==='print'?item.place:item;
  if (!target) return null;
  return overview.find(stop=>stop.related===target || stop.exchange===target || stop.place===target ||
    (stop.record && stop.city===item.city && stop.year===item.year && stop.record.title===item.title)) ||
    overview.find(stop=>stop.context===item) || null;
}

function printingTrend() {
  const first=dates.print[0], last=printing.places.at(-1).year;
  const x=t=>260*(t-first)/(last-first);
  const y=t=>54-52*presses[t-first]/printing.places.length;
  const path=dates.print.filter(t=>t<=year).map((t,i)=>i?`H${x(t)}V${y(t)}`:`M0 ${y(t)}`).join('');
  return `<figure class="print-trend"><figcaption>Places with recorded printing <b>${printCount(year)}</b></figcaption>
    <svg viewBox="0 0 260 56" aria-hidden="true">
      <path d="M0 54H260M0 28H260M0 2H260" stroke="#d7dfdb" stroke-dasharray="3 3"/>
      <path d="${path}V54H0Z" fill="#d7e7df"/><path d="${path}" stroke="#155754" stroke-width="1.8" fill="none"/>
      <circle cx="${x(year)}" cy="${y(year)}" r="3" fill="#155754"/>
    </svg><small><span>${first}</span><span>${last}</span></small>
    ${link(printing.url,'Printing chronology')}</figure>`;
}

function overviewLink({related,exchange,year,caption}) {
  let target=`data-thread-print="${year}"`, label=`Printing map · ${year}`;
  if (exchange) {
    target=`data-thread-connection="${cityConnections.indexOf(exchange)}"`;
    label=`${flowLabel(exchange)} · ${exchange.year}`;
  } else if (related) {
    target=`data-moment="${moments.indexOf(related)}"`;
    label=`${related.city} · ${related.year}`;
  }
  return `<button class="related" ${target}><span><small>${label}</small>${caption}</span>${icon('next')}</button>`;
}

function overviewDetail(item) {
  const context=item.context;
  return `<h3>${item.title}</h3><p>${item.text}</p>
    ${item.year>=1465 && item.year<=1497?printingTrend():''}
    ${item.year===1500?`<div class="loom-counts">${loomEstimates.map(([,name,count])=>`<div><span>${name}</span><b>${format(count)}</b></div>`).join('')}</div>`:''}
    ${item.note?`<p class="interpretation">${item.note}</p>`:''}
    ${item.url===printing.url?'':sourcesOf(item)}
    ${overviewLink(item)}
    ${context?`<details class="context"><summary>${context.year<item.year?'Earlier':'Later'} · ${context.city}, ${context.year}${icon('next')}</summary>
      <p>${context.text}</p>${link(context.url,context.source)}</details>`:''}`;
}

