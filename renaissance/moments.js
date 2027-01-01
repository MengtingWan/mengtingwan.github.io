const fields = {
  painting:'Painting',building:'Architecture & sculpture',letters:'Literature & thought',
  music:'Music & theatre',science:'Science'
};
const culture = [...works,...ideas].map(item=>({
  ...item,theme:'culture',place:item.lat!=null ? {lat:item.lat,lon:item.lon} : undefined
}));
// The catalogue names its epicentral areas in Italian. These are the ones the map labels.
const quakeRegions={
  'Lazio-Molise':'southern Lazio and Molise','Appennino centro-meridionale':'the southern Apennines',
  'Sicilia sud-orientale':'southeastern Sicily','Calabria centrale':'central Calabria','Crotonese':'the Crotone area',
  'Sannio':'the Sannio hills','Irpinia-Basilicata':'Irpinia and Basilicata','Valnerina':'the Nera valley',
  'Aquilano':'the L’Aquila area','Maiella':'the Maiella mountains','Ionio settentrionale':'the northern Ionian Sea',
  'Calabria meridionale':'southern Calabria','Capitanata':'northern Apulia','Vallo di Diano':'the Vallo di Diano',
  'Gargano':'the Gargano','Alpi Giulie':'the Julian Alps','Pianura lombarda':'the Lombard plain',
  'Alpes Niçoises':'the Alps above Nice','Alta Valtiberina':'the upper Tiber valley','Anconetano':'the Ancona area',
  'Appennino anconetano':'the Apennines near Ancona','Appennino bolognese':'the Apennines near Bologna',
  'Appennino emiliano':'the Emilian Apennines','Appennino forlivese':'the Apennines near Forlì',
  'Appennino laziale-abruzzese':'the Apennines of Lazio and Abruzzo','Appennino lucano':'the Apennines of Basilicata',
  'Appennino marchigiano':'the Apennines of the Marche','Appennino modenese':'the Apennines near Modena',
  'Appennino pistoiese':'the Apennines near Pistoia','Appennino settentrionale':'the northern Apennines',
  'Appennino tosco-emiliano':'the Apennines between Tuscany and Emilia',
  'Appennino tosco-romagnolo':'the Apennines between Tuscany and Romagna',
  'Appennino umbro-marchigiano':'the Apennines between Umbria and the Marche',
  'Appenzell, Bludenz-Vorarlberg':'Appenzell and Vorarlberg','Aretino':'the Arezzo area','Ascolano':'the Ascoli area',
  'Asolano':'the Asolo area','Bacino di Gubbio':'the Gubbio basin',
  'Bassa Engadina, Ftan':'Ftan, in the lower Engadine','Bassa Murgia':'the lower Murge',
  'Beneventano':'the Benevento area','Berna, Frutigen':'Frutigen, near Bern','Bolognese':'the Bologna area',
  'Bresciano':'the Brescia area','Cagliese':'the Cagli area','Carinthia, Villach':'Villach, in Carinthia',
  'Casentino':'the Casentino valley','Casertano':'the Caserta area','Cassinese':'the Cassino area',
  'Catanzarese':'the Catanzaro area','Colli Albani':'the Alban Hills','Colline Metallifere':'the Metalliferous Hills',
  'Costa anconetana':'the coast near Ancona','Costa croata settentrionale':'the northern Croatian coast',
  'Costa pesarese':'the coast near Pesaro','Costa pugliese centrale':'the central Apulian coast',
  'Crete Senesi':'the clay hills near Siena','Cuneese':'the Cuneo area','Emilia occidentale':'western Emilia',
  'Emilia orientale':'eastern Emilia','Etna - Area sommitale':'the summit of Etna',
  'Etna - Nicolosi':'Nicolosi, on Etna','Etna - Versante orientale':'the eastern slope of Etna',
  'Fabrianese':'the Fabriano area','Faentino':'the Faenza area','Ferrarese':'the Ferrara area',
  'Fiorentino':'the Florence area','Firenze':'Florence','Forlivese':'the Forlì area','Frignano':'the Frignano hills',
  'Friuli-Slovenia':'Friuli and Slovenia','Garda settentrionale':'northern Lake Garda','Garfagnana':'the Garfagnana',
  'Genova':'Genoa','Genovese':'the Genoa area','Golfo di Manfredonia':'the Gulf of Manfredonia',
  'Golfo di Patti':'the Gulf of Patti','Grigioni, Region Praettigau':'the Prättigau, in Graubünden',
  'Ionio meridionale':'the southern Ionian Sea','Isole Pontine':'the Pontine Islands',
  'Istria settentrionale':'northern Istria','Italia nord-orientale':'northeastern Italy','L\'Aquila':'L’Aquila',
  'Langhe':'the Langhe hills','Lazio settentrionale':'northern Lazio','Liguria occidentale':'western Liguria',
  'Livornese':'the Livorno area','Lunigiana':'the Lunigiana','Maceratese':'the Macerata area',
  'Mantovano':'the Mantua area','Marsica':'the Marsica','Maurienne':'the Maurienne valley',
  'Modenese':'the Modena area','Modenese-Reggiano':'the area of Modena and Reggio',
  'Monti Iblei settentrionali':'the northern Hyblaean Mountains','Monti Martani':'the Martani Mountains',
  'Monti Nebrodi':'the Nebrodi Mountains','Monti Peloritani':'the Peloritani Mountains',
  'Monti Pisani':'the Pisan Hills','Monti Reatini':'the Reatini Mountains',
  'Monti Simbruini':'the Simbruini Mountains','Monti Tiburtini':'the Tiburtini Hills',
  'Monti della Laga':'the Laga Mountains','Monti di Avella':'the Avella Mountains','Mugello':'the Mugello valley',
  'Oltrepò Pavese':'the Pavia hills south of the Po','Padova':'Padua','Parmense':'the Parma area',
  'Pavese':'the Pavia area','Penisola Sorrentina':'the Sorrento peninsula',
  'Penisola sorrentina':'the Sorrento peninsula','Pianura Padana':'the Po plain',
  'Pianura Veneta':'the Venetian plain','Pianura emiliana':'the Emilian plain',
  'Pianura padano-veneta':'the Po and Venetian plains','Pistoiese':'the Pistoia area','Pizzo Calabro':'Pizzo',
  'Pollino':'the Pollino mountains','Pordenonese':'the Pordenone area',
  'Prealpi Friulane':'the foothills of the Friulian Alps',
  'Prealpi bergamasche':'the foothills of the Alps near Bergamo','Queyras':'the Queyras valley',
  'Ragusano':'the Ragusa area','Ravennate':'the Ravenna area','Reatino':'the Rieti area',
  'Reggiano':'the area of Reggio Emilia','Reggio di Calabria':'Reggio Calabria','Reggio nell\'Emilia':'Reggio Emilia',
  'Riminese':'the Rimini area','Riviera Ligure':'the Ligurian Riviera','Sabina':'the Sabine hills',
  'Salento':'the Salento','Salernitano':'the Salerno area','Sannio-Irpinia':'Sannio and Irpinia',
  'Sardegna meridionale':'southern Sardinia','Senese':'the Siena area',
  'Sicilia centro-settentrionale':'north-central Sicily','Sicilia nord-orientale':'northeastern Sicily',
  'Sicilia orientale':'eastern Sicily','Sicilia settentrionale':'northern Sicily',
  'Sila Piccola':'the southern Sila mountains','Siracusa':'Syracuse','Slovenia occidentale':'western Slovenia',
  'Stretto di Messina':'the Strait of Messina','Stretto di Sicilia':'the Strait of Sicily',
  'Subappennino dauno':'the Daunian foothills of Apulia','Tavoliere delle Puglie':'the plain of northern Apulia',
  'Teramano':'the Teramo area','Ternano':'the Terni area','Tirol, Hall':'Hall, in Tyrol',
  'Tirol, Innsbruck':'Innsbruck, in Tyrol','Tirreno meridionale':'the southern Tyrrhenian Sea',
  'Val Chisone':'the Chisone valley','Val Pellice':'the Pellice valley','Val d\'Agri':'the Agri valley',
  'Val d\'Orcia':'the Orcia valley','Val di Noto':'the Val di Noto','Val di Paglia':'the Paglia valley',
  'Val di Pesa':'the Pesa valley','Val di Susa':'the Susa valley','Val di Taro':'the Taro valley',
  'Valdarno superiore':'the upper Arno valley','Valdelsa':'the Elsa valley','Valle Scrivia':'the Scrivia valley',
  'Valle Stura':'the Stura valley','Valle Umbra':'the Umbrian valley','Valle del Crati':'the Crati valley',
  'Valle del Metauro':'the Metauro valley','Valle dell\'Aniene':'the Aniene valley',
  'Vallese, Ardon':'Ardon, in Valais','Vallese, Brig-Naters':'Brig, in Valais',
  'Vallese, Mittelwallis':'central Valais','Valli Giudicarie':'the Giudicarie valleys',
  'Valli di Lanzo':'the Lanzo valleys','Vaud, Aigle':'Aigle, in Vaud','Vaud, Château-d\'Oex':'Château-d’Oex, in Vaud',
  'Venezia':'Venice','Vibonese':'the area of Vibo Valentia','Viterbese':'the Viterbo area','Vulture':'Monte Vulture'
};
const shocks = earthquakes.map(([date,area,lat,lon,value])=>[date,quakeRegions[area]||area,lat,lon,value]).map(([date,region,lat,lon,value])=>({
  city:region.replace(/^the /,'').replace(/^./,c=>c.toUpperCase()), year:Number(date.slice(0,4)), when:date, place:{lat,lon},value,
  theme:'quake',loss:true,title:`Earthquake in ${region}`,label:`Mw ${value.toFixed(1)} · ${date}`,
  text:`The Italian earthquake catalogue places the epicentre near ${lat.toFixed(2)}° N, ${lon.toFixed(2)}° E. Its estimated magnitude is ${value.toFixed(1)}. Historical magnitudes are reconstructions, not instrumental readings.`,
  url:'https://doi.org/10.13127/cpti/cpti15.4',source:'INGV · CPTI15'
}));
const crises = [
  [1348,'Florence','The Black Death reaches Florence','Boccaccio set the opening of the Decameron in a city where the routines of caring for the sick and burying the dead had broken down. His storytellers leave for the countryside.','The_Decameron'],
  [1525,'Pavia','A king taken prisoner','An army sent to relieve Pavia defeated the French who were besieging it. Francis I, king of France, was taken captive on the battlefield.','Battle_of_Pavia'],
  [1530,'Florence','The republic falls','After months of siege Florence surrendered to imperial forces. Michelangelo, who had designed fortifications for the republic, found himself on the losing side.','Siege_of_Florence_(1529–1530)'],
  [1576,'Venice','A church promised during plague','As the epidemic spread, the senate vowed a church to the Redeemer. Palladio designed it on the Giudecca. Venetians still cross the water in procession each July.','Il_Redentore'],
  [1631,'Naples','Vesuvius erupts','The eruption that began on 16 December destroyed towns around the volcano. People sought refuge in Naples as ash fell on the city.','1631_eruption_of_Mount_Vesuvius'],
  [1656,'Naples','Plague sweeps Naples','An epidemic spread through the capital and much of the kingdom. The city lost about half of its people.','Naples_Plague'],
  [1693,'Catania','A city rebuilt after disaster','The earthquake of 11 January destroyed much of Catania. Planners laid out wider, straighter streets in the rebuilding that followed.','1693_Sicily_earthquake']
].map(([year,city,title,text,page])=>({year,city,title,text,theme:'life',loss:true,source:'Historical account',url:`https://en.wikipedia.org/wiki/${page}`}));
cite(crises);
const crisisYears = new Set([1347,1478,1493,1495,1499,1509,1511,1516,1527,1630,1647,1706,1764,1796,1800]);
const covered = new Set(['Siena 1339','Venice 1494','Bologna 1497','Venice 1501','Florence 1504','Padua 1545','Padua 1678','Milan 1778']);
const subjects = {
  war:'War & siege',rule:'Government',treaty:'Diplomacy',trade:'Trade',finance:'Money & credit',
  work:'Work & industry',farm:'Agriculture',technology:'Technology'
};
const topicIcons = {war:'war',rule:'power',treaty:'treaty',trade:'economy',finance:'economy',work:'economy',farm:'life',technology:'tech'};
const chronological = (a,b)=>a.year-b.year;
const episode = item=>({
  ...item,theme:topicIcons[item.kind],loss:item.kind==='war',
  place:item.lat!=null ? {lat:item.lat,lon:item.lon} : undefined
});
const policy = politics.map(episode);
const markets = economy.map(episode);
const innovations = industries.map(episode);
const existing = stories.filter(s=>!covered.has(`${s.city} ${s.year}`)).map(s=>({...s,loss:crisisYears.has(s.year),original:s}));
const businessKinds = {1378:'work',1407:'finance',1472:'finance',1494:'finance',1647:'trade'};
const economicHistory = [
  ...markets,...existing.filter(s=>[1378,1407,1472,1647].includes(s.year)),
  ...culture.filter(s=>s.year===1494 && s.city==='Venice')
].map(s=>s.kind?s:{...s,kind:businessKinds[s.year],theme:'economy'}).sort(chronological);
const politicalHistory = [
  ...policy,...existing.filter(s=>s.theme==='power' && !policy.some(p=>p.year===s.year && p.city===s.city))
].sort(chronological);
const technology = [...culture.filter(s=>s.field==='science'),...innovations.filter(s=>s.kind==='technology')].sort(chronological);
const agriculture = innovations.filter(s=>s.kind==='farm');
const politicalDuplicate = s=>policy.some(p=>p.city===s.city && p.year===s.year);
const lives = [
  [1425,'Florence','Marriage & money','Saving for a daughter’s marriage',
    'A family could deposit money with the city for a girl’s future dowry. The city gained cash while it fought wars. If the conditions were met, her husband collected the payment. A fund named for daughters put the money in other hands.',
    'The Dowry Fund and the Marriage Market','https://www.academia.edu/81494869/The_Dowry_Fund_and_the_Marriage_Market_in_Early_Quattrocento_Florence'],
  [1444,'Brescia','Family & belief','When Jacopo got home',
    'The Venetian brotherhood tells how Jacopo found his injured son well again. He wrote promising to return to Venice, this time with his son.',
    'Smarthistory','https://smarthistory.org/gentile-bellini-procession-piazza-san-marco/'],
  [1456,'Milan','Care & belief','A hospital built on a vow',
    'After gaining the duchy, Francesco Sforza and Bianca Maria Visconti founded a hospital for the poor in gratitude to God. The first stone was only the beginning: generations of Milanese families kept the builders at work with gifts and bequests.',
    'University of Milan · Ca’ Granda','https://www.unimi.it/en/university/la-statale/our-heritage-our-future/ca-granda'],
  [1483,'Milan','Family & power','A portrait sitter’s mother chooses a husband',
    'Years before Leonardo painted Cecilia Gallerani, her widowed mother Margherita arranged a match for her. Cecilia was eleven. In 1487 she obtained an annulment. A marriage agreement reveals negotiations that a court portrait leaves out.',
    'Nadia Covini · Milanese court records','https://www.rmoa.unina.it/351/1/RM-Covini-ZanettaeCecilia.pdf'],
  [1491,'Lodi','Work & authority','The price of changing money',
    'When old coins went out of circulation, merchants needed officials to exchange them. In September the merchants of Lodi petitioned Milan’s rulers, accusing those officials of repeated extortion. The petition preserves the complaint, not the verdict.',
    'Società Storica Lombarda · Fondo Ancona','https://www.societastoricalombarda.it/collection/fondo-ancona/',45.31,9.5],
  [1498,'Venice','Migration & belief','A place to gather in a new city',
    'Greek residents founded a confraternity in Venice. Among its early members were Serbs as well as Greeks. Recognition for an association was one thing; work on an Orthodox church began only four decades later.',
    'Scuola dei Greci','https://en.wikipedia.org/wiki/Scuola_dei_Greci'],
  [1512,'Naples','Family & care','A family made before a notary',
    'On 13 July, Petrella de Pino and Stefano Mayano took a ten-year-old boy from the Annunziata into their household as a “son of the soul.” The contract tells us what the adults agreed to. It cannot tell us how the boy understood his new home.',
    'Salvatore Marino · Children of the Soul','https://www.academia.edu/33480978/Salvatore_Marino_The_Children_of_the_Soul_of_the_Annunziata_in_Naples_between_the_Medieval_and_Early_Modern_Period_in_Adoption_and_Fosterage_Practices_in_the_Late_Medieval_and_Modern_Age_edited_by_Maria_Clara_Rossi_and_Marina_Garbellotti_Roma_Viella_2016'],
  [1593,'Livorno','Migration & law','An invitation with conditions',
    'To attract merchants to Livorno and Pisa, the Medici promised foreign traders legal protections. The charter addressed Jewish families directly, even spelling out when parents could visit a child preparing for baptism. Commercial policy reached inside the household.',
    'University of Cagliari · Livornina, 1593','https://storia.dh.unica.it/risorse/s/asmsa/item/8154'],
  [1601,'Naples','Mutual aid','An appointment on Fridays',
    'Seven young noblemen began helping patients at the Incurabili hospital. They collected donations and met every Friday. In 1602 they founded the Pio Monte della Misericordia to organize the work.',
    'Pio Monte · The founders','https://piomontedellamisericordia.it/veduta-caravaggio/'],
  [1604,'Naples','Shared duties','A table with seven sides',
    'Each side named a duty. The governors changed seats every six months. Before managing the money, each had to visit the sick and the imprisoned.',
    'Pio Monte · The seven-sided table','https://piomontedellamisericordia.it/tavolo-a-sette-lati/']
].map(([year,city,subject,title,text,source,url,lat,lon])=>({
  year,city,subject,title,text,source,url,theme:'life',place:lat?{lat,lon}:undefined
}));
cite(lives);
// Records from wider.js already carry their activity and theme.
const wider=widerEvents.map(e=>({...e,subject:undefined,topic:e.subject,wider:true,place:{lat:e.lat,lon:e.lon}}));
const widerIn=topic=>wider.filter(e=>e.topic===topic);
culture.push(...widerIn('arts'));
technology.push(...widerIn('tech'));
technology.sort(chronological);
politicalHistory.push(...widerIn('politics'));
politicalHistory.sort(chronological);
const moments = [
  ...wider.filter(e=>e.topic!=='arts'),
  ...lives,
  ...culture, ...crises.filter(s=>!politicalDuplicate(s)), ...shocks.filter(s=>s.value>=6.65 && s.year!==1693),
  ...existing.filter(s=>!politicalDuplicate(s) || [1509,1706].includes(s.year)),
  ...policy,...markets.filter(s=>!politicalDuplicate(s)),
  ...innovations.filter(s=>![1427,1501,1545].includes(s.year))
].sort(chronological);

const connectionsByKind = {
  trade:'money',finance:'money',war:'power',treaty:'power',rule:'power',art:'ideas',letters:'ideas',
  technology:'ideas',science:'ideas',farm:'life',life:'life'
};
const abroadEvents = [...exchanges,...domesticExchanges].map(item=>({
  ...item,place:{lat:item.lat,lon:item.lon},loss:item.kind==='war',
  theme:topicIcons[item.kind] || (item.kind==='life'?'life':'culture')
})).sort(chronological);
function selectedRecords(title,stops) {
  return stops.map(([place,date,prefix=''])=>{
    const record=moments.find(m=>m.city===place && m.year===date && m.title.startsWith(prefix));
    if (!record) throw new Error(`Missing story for ${title}: ${place}, ${date}, ${prefix}`);
    return record;
  });
}

// Each question connects selected pieces of evidence, not a chain of causes.
const questions = [
  ['Who belonged?', ['Venice',1496,'Procession'],['Venice',1498,'A place to gather'],['Venice',1516],['Livorno',1593]],
  ['Who cared for whom?', ['Florence',1425,'Saving'],['Florence',1445],['Milan',1456],['Milan',1483],['Naples',1512],['Naples',1519],['Naples',1607,'The Seven']],
  ['Who controlled the harvest?', ['Lucera',1447],['Milan',1457],['Ferrara',1475],['Rome',1494,'Grain'],['Siena',1555],['Venice',1594,'Where rice'],['Naples',1647],['Radda',1716]],
  ['Who had a say?', ['Florence',1378],['Florence',1427],['Lodi',1491],['Genoa',1528],['Perugia',1540],['Naples',1647]],
  ['How did people worship?', ['Rome',1300],['Brescia',1444,'When Jacopo'],['Milan',1456],['Venice',1496,'Procession'],['Milan',1498,'The Last'],['Venice',1576],['Naples',1607,'The Seven'],['Venice',1631]],
  ['Who could learn and teach?', ['Bologna',1315],['Florence',1397,'Greek'],['Treviso',1478],['Bologna',1497],['Padua',1545,'A living'],['Padua',1678],['Bologna',1732,'A physicist'],['Milan',1748]],
  ['What makes care last?', ['Venice',1496,'Procession'],['Naples',1519],['Naples',1601,'An appointment'],['Naples',1604,'A table'],['Naples',1607,'The Seven']]
].map(([title,...stops])=>({title,items:selectedRecords(title,stops).filter(inStory)}));
const fridayStory=questions.find(q=>q.title==='What makes care last?');
const tableStory=fridayStory.items.find(m=>m.year===1604);
const procession=culture.find(m=>m.image===4);
const homecoming=lives.find(m=>m.city==='Brescia' && m.year===1444);
const dailyLife=[...new Set(questions.flatMap(q=>q.items))].sort(chronological);
const money=economicHistory.filter(m=>m.kind!=='work');
const production=[
  ...economicHistory.filter(m=>m.kind==='work'),
  ...selectedRecords('Production',[
    ['Milan',1387,'Stonecutters'],['Florence',1420,'Work begins'],['Florence',1421,'A patent'],
    ['Venice',1450,'Glass'],['Venice',1469,'Five years'],['Venice',1482,'Geometry'],
    ['Rome',1506,'The first stone'],['Rome',1586,'Moving a monument'],['Florence',1700,'Keys']
  ])
].sort(chronological);
const food=[
  ...agriculture,
  ...economicHistory.filter(m=>['Grain for the papal city','A deadly rise in the price of grain','Grain set aside for a bad year','Pork only in the mortadella'].includes(m.title)),
  ...selectedRecords('Food',[['Naples',1647]])
].sort(chronological);
const faith=[
  ...questions.find(q=>q.title==='How did people worship?').items,
  ...selectedRecords('Faith',[
    ['Padua',1305,'Lamentation'],['Florence',1305,'Ognissanti'],['Siena',1311,'Maestà'],
    ['Florence',1420,'Work begins'],['Florence',1436,'The cathedral'],['Florence',1452,'The Gates'],
    ['Arezzo',1466,'The Legend'],['Florence',1475,'Adoration'],['Florence',1483,'The Portinari'],
    ['Venice',1498,'A place to gather'],['Rome',1502,'The Tempietto'],['Venice',1505,'San Zaccaria'],
    ['Rome',1506,'The first stone'],['Rome',1512,'The Sistine'],['Venice',1516],['Venice',1518,'Assumption'],
    ['Florence',1568,'A convent'],['Venice',1573,'The Feast'],['Livorno',1593,'An invitation'],
    ['Venice',1594,'The Last'],['Palermo',1624,'A saint'],['Rome',1633,'The bronze'],['Rome',1652,'Cornaro']
  ])
].sort(chronological);
function dailyQuestion() {
  return layer==='daily' ? questions[$('#question').value] : null;
}
function nextReading(item) {
  const question=dailyQuestion() || questions.find(q=>q.items.includes(item) && q.items.at(-1)!==item);
  if (!question) return '';
  const next=question.items[question.items.indexOf(item)+1];
  if (!next) return '';
  return `<button class="related thread" data-question="${questions.indexOf(question)}" data-moment="${moments.indexOf(next)}">
    <span><small>${dailyQuestion()?'Next':question.title} · ${next.city}, ${next.year}</small>${next.title}</span>${icon('next')}</button>`;
}

const windows = {society:30,industry:25,all:15,abroad:35,florence:0,arts:25,quake:5,politics:15,economy:25,production:30,faith:30,tech:30,farm:45,daily:30};
const recordKey=m=>`${m.year}|${m.when || ''}|${m.city}|${m.title}`;
const combineRecords=(...lists)=>[...new Map(lists.flat().map(m=>[recordKey(m),m])).values()].sort(chronological);
const subjectRecords={
  society:combineRecords(dailyLife,faith,widerIn('society'),moments.filter(m=>m.theme==='life'||m.theme==='quake')),
  industry:combineRecords(production,money,food,widerIn('industry'))
};
const viewGroups = {
  society:[['society','All'],['compare','Population'],['daily','Daily life'],['faith','Religion'],['plague','Plague'],['quake','Earthquakes']],
  industry:[['industry','All'],['production','Production'],['farm','Food supply'],['wheat','Grain prices'],['trade','Trade'],['finance','Banking']],
  politics:[['all','All episodes'],['war','Wars & sieges'],['rule','Government'],['treaty','Diplomacy']],
  tech:[['tech','All'],['print','Printing towns']]
};
let subtopic='all';
function topicFor(view) {
  if (view==='abroad' || view==='florence') return 'all';
  if (view==='print') return 'tech';
  if (['compare','faith','plague','quake','daily'].includes(view)) return 'society';
  if (['production','economy','farm','wheat'].includes(view)) return 'industry';
  return view;
}

function selection() {
  if (followingPrint && (layer==='tech' || layer==='all')) return printingThread(moments);
  if (layer==='florence') return florenceStory.items;
  if (guidedSelection()) return [...guidedWorks];
  if (layer==='daily') return dailyQuestion()?.items || dailyLife;
  if (layer==='abroad') return networkSelection();
  return topicRecords(layer,subtopic).filter(inStory);
}

function topicRecords(topic,subtopic) {
  if (topic==='all' && Array.isArray(subtopic)) return combineRecords(...subtopic.map(key=>citySources[key]));
  if (subjectRecords[topic]) return subjectRecords[topic];
  if (topic==='arts') return culture.filter(m=>m.field!=='science' && ($('#field').value==='all' || m.field===$('#field').value)).sort(chronological);
  if (topic==='daily') return dailyLife;
  if (topic==='tech') return technology;
  if (topic==='farm') return food;
  if (topic==='production') return production;
  if (topic==='faith') return faith;
  if (topic==='economy') return money.filter(m=>subtopic==='all'||m.kind===subtopic);
  if (topic==='politics') return politicalHistory.filter(m=>subtopic==='all'||(m.kind||'rule')===subtopic);
  if (topic==='quake') return shocks;
  return moments;
}

function nearby(items) {
  const distance = item=>Math.abs(item.year-year);
  if (dailyQuestion() || network()) return [...items].sort((a,b)=>distance(a)-distance(b));
  const [from,to]=timeWindow(layer);
  const visible = items.filter(item=>item.year>=from && item.year<=to);
  return visible.sort((a,b)=>distance(a)-distance(b) || Number(!!b.image)-Number(!!a.image) || (b.value||0)-(a.value||0));
}

function counterpart(item) {
  if (layer==='daily' || item.subject || item.image===4) return nextReading(item);
  const distance = m=>Math.abs(m.year-item.year);
  const local = item.kind && moments.filter(m=>m.city===item.city && m.title!==item.title &&
    m.theme!==item.theme && m.kind!==item.kind && distance(m)<=15);
  const near = local?.filter(inStory);
  const related = near?.length ? near :
    moments.filter(m=>m!==item && (item.loss ? m.theme==='culture' : m.loss) && inStory(m) && distance(m)<=20);
  const score = m=>distance(m) + (m.city===item.city ? -6 : 0) - (m.image ? 2 : 0);
  const other = related.sort((a,b)=>score(a)-score(b))[0];
  if (!other) return '';
  const n = distance(other);
  const relative = !n ? 'The same year' : `${n===1?'One':n} year${n===1?'':'s'} ${other.year>item.year?'later':'earlier'}`;
  return `<button class="related pairing ${other.loss?'loss':'gold'}" data-moment="${moments.indexOf(other)}">
    ${other.image ? `<img src="works/${other.image}.webp" alt="">` : icon(other.kind ? other.theme : other.loss?'plague':'culture')}
    <span><small>${relative} · ${other.city}, ${other.year}</small>${other.title}</span>${icon('next')}</button>`;
}

function episodeDetails(item) {
  if (item.home) {
    const local = moments.filter(m=>m.city===item.home && m.year!==item.year).sort((a,b)=>Math.abs(a.year-item.year)-Math.abs(b.year-item.year))[0];
    const home = local && Math.abs(local.year-item.year)<=35 ?
      `<button class="related" data-moment="${moments.indexOf(local)}"><span><small>In ${item.home} · ${local.year}</small>${local.title}</span>${icon('next')}</button>` : '';
    const both = population.years.filter((t,i)=>Math.abs(t-item.year)<=50 && cities.get(item.city)?.values[i] && cities.get(item.home).values[i]);
    const compare=both.length ? `<button class="related" data-cities="${nearestDate(both,item.year)}">${icon('people')} Compare populations · ${nearestDate(both,item.year)} ${icon('next')}</button>` : '';
    return `<h3>${item.title}</h3><p>${item.text}</p>${sourcesOf(item)}${compare}${home}`;
  }
  const actors = item.actors ? `<p class="actors">${item.actors}</p>` : '';
  let next = '';
  if (item.period) {
    const chain = policy.filter(p=>p.period===item.period);
    const i = chain.indexOf(item);
    const target = chain[i+1];
    next=`<div class="campaign"><button data-series="${item.period}">${icon('play')} ${item.period} · ${chain.length} stories</button>`;
    if (target) next+=`<button class="related" data-moment="${moments.indexOf(target)}"><span><small>Next · ${target.city}, ${target.year}</small>${target.title}</span>${icon('next')}</button>`;
    next+='</div>';
  }
  return `<h3>${item.title}</h3>${actors}<p>${item.text}</p>${sourcesOf(item)}${layer==='daily'?nextReading(item):next || counterpart(item)}`;
}

// Subject accents for the timeline and reading pane.
// The same colors as the seals and maps, from pale to dark.
const palettes = {
  society:['#eadcf5','#cfa9e8','#9a63bd','#6a3684','#43205a'],
  industry:['#c8f6ea','#6ddcc7','#27b9a2','#0e6854','#07473a'],
  florence: ['#ffe4d7','#ffb59a','#ea8564','#b4472e','#87321d'],
  daily:['#eadcf5','#cfa9e8','#9a63bd','#6a3684','#43205a'],
  abroad:   ['#ffe0bf','#ffbb81','#ee9060','#ba522d','#713118'],
  compare:['#eadcf5','#cfa9e8','#9a63bd','#6a3684','#43205a'],
  all:      ['#fff0a6','#ffcf70','#ef9336','#c95421','#882623'],
  politics:['#e9eaec','#c3c7cd','#8d9198','#575a5e','#3a3d41'],
  economy:['#c8f6ea','#6ddcc7','#27b9a2','#0e6854','#07473a'],
  production:['#c8f6ea','#6ddcc7','#27b9a2','#0e6854','#07473a'],
  faith:['#eadcf5','#cfa9e8','#9a63bd','#6a3684','#43205a'],
  farm:['#c8f6ea','#6ddcc7','#27b9a2','#0e6854','#07473a'],
  wheat:    ['#fff2aa','#f3d36e','#dba234','#ab711e','#704216'],
  tech:['#dae8ff','#a8c1ff','#6f8fe0','#1d4a94','#15346b'],
  print:['#dae8ff','#a8c1ff','#6f8fe0','#1d4a94','#15346b'],
  arts:['#fff0c4','#f3cf7c','#c9973a','#8a5f0e','#5c3d08'],
  plague:   ['#ffcfbe','#ff968a','#ec645c','#bb3045','#761e37'],
  quake:    ['#ffe0b9','#ffb076','#f48041','#d34a1c','#862510']
};

function applyPalette() {
  const ramp = palettes[layer];
  const style = document.documentElement.style;
  style.setProperty('--accent',ramp[1]);
  style.setProperty('--accent-ink',ramp[4]);
}

const citySources={
  ...subjectRecords,
  arts:culture.filter(m=>m.field!=='science'),tech:technology,politics:politicalHistory,
  war:politicalHistory.filter(m=>m.kind==='war'),economy:money,farm:food,production,faith,
  daily:dailyLife,quake:shocks
};

