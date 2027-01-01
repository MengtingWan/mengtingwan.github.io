// Two ways to follow the story through: one person's life, or one question across the years.
// Each is a short list of records, played on the map like the full timeline.
// A life is [name, dates, what they faced, portrait, records]. People in wider.js bring their own.
const lifeStories=[
  ['Francesco Petrarch','1304–1374','Thought he lived in an age of darkness, and went looking for ancient books','a03',['1341 A laurel','1345 A letter']],
  ['Cosimo de’ Medici','1389–1464','Came back from exile and ran Florence from behind the scenes','a22',['1434 Cosimo','1439 From','1452 A banker','1463 A house']],
  ['Alessandra Strozzi','1406–1471','Kept a family together by letter while her sons were banished',null,[]],
  ['Francesco Filelfo','1398–1481','Sold his learning to whichever court would pay',null,[]],
  ['Ippolita Sforza','1445–1488','Learned Latin as a girl, then was married into Naples to keep the peace',null,[]],
  ['Lorenzo de’ Medici','1449–1492','Survived a knife attack in church and talked his way out of a war',null,['1478 The Pazzi','1485 A military']],
  ['Giovan Battista da Montesecco','d. 1478','Hired to kill the Medici, and refused to do it in church',null,[]],
  ['Girolamo Savonarola','1452–1498','Ran away to be a friar, swayed Florence by sermon, was hanged and burned',null,[]],
  ['Angelo Poliziano','1454–1494','A poor boy whose Greek got him into the Medici house',null,[]],
  ['Alessandra Scala','1475–1506','Played Electra in Greek while scholars competed for her',null,[]],
  ['Cassandra Fedele','1465–1558','Spoke in Latin at Padua, where women could not take a degree','b06',['1487 A graduation','1488 A graduation']],
  ['Leonardo da Vinci','1452–1519','Changed cities and patrons, and left much of it unfinished','c09',['1482 What','1498 The Last Supper','1503 Mona','1516 Leonardo']],
  ['Ludovico Sforza','1452–1508','Took Milan, invited the French and lost everything to them','b16',['1482 What','1495 Milan','1499 Louis','1500 The Sforza','1504 A duke']],
  ['Niccolò Machiavelli','1469–1527','Lost his job, was tortured, and wrote The Prince',null,['1532 The Prince']],
  ['Lucrezia Borgia','1480–1519','A pope’s daughter, married three times for other people’s plans',null,[]],
  ['Josquin des Prez','c. 1450s–1521','The composer princes wanted, though he wrote only when he felt like it',null,[]],
  ['Albrecht Dürer','1471–1528','Crossed the Alps to learn how Italians measured a body','b21',['1500 A lesson','1506 An altarpiece']],
  ['Michelangelo','1475–1564','Fought popes, marble and his own temper for seventy years',null,['1499 Piet','1504 David','1512 The Sistine','1541 The Last Judgment']],
  ['Agostino Chigi','1466–1520','Banker to popes, with alum mines and the best painters in Rome','b25',['1487 An apprentice','1494 Grain','1500 A banker','1502 Father','1510 A banker','1511 A banker']],
  ['Nicolaus Copernicus','1473–1543','Studied law in Italy, watched the sky and moved the Earth','b22',['1497 The Moon','1500 A student','1543 A book','1616 Suspended']],
  ['Giordano Bruno','1548–1600','Taught the art of memory, and would not take back his ideas',null,['1591 An invitation','1600 Dawn']],
  ['Galileo Galilei','1564–1642','Pointed a telescope at the sky and was made to deny what followed','c62',['1592 Galileo','1609 Ships','1610 Four','1616 Suspended','1633 Galileo']]
];

// The questions follow the great arguments about the period, not any one book's answers.
const bigQuestions=[
  ['Why were people so desperate?','Plague, coups and invasion, within a few lifetimes',
    ['1347 Plague','1348 The Black','1378 Wool','1453 Reinforcements','1478 The Pazzi','1494 The Medici','1500 The Sforza','1512 ','1525 A king','1527 ','1530 The republic','1572 ']],
  ['Could ancient Rome save them?','They hunted for old books, hoping to bring back old virtues',
    ['1341 A laurel','1345 A letter','1397 Greek from','1417 ','1463 A house','1468 ','1493 Electra','1511 The School','1513 An evening']],
  ['Who invented the Renaissance?','The idea of a dark age, and of a rebirth after it, has its own history',
    ['1345 A letter','1440 ','1469 The time','1469 A bishop','1550 ']],
  ['Why did kings want ancient Rome?','A shaky throne looks older with Latin letters, marble and a library',
    ['1341 A laurel','1395 Milan','1418 ','1419 ','1439 ','1443 ','1444 ','1447 ','1476 ','1479 A painter','1490 ','1491 ','1502 ','1503 ','1512 A Florentine']],
  ['How did it leave Italy?','Printers, painters, soldiers and students carried it abroad',
    ['1455 ','1479 A painter','1496 Citrus','1500 A lesson','1512 A Florentine','1516 Leonardo','1516 Every','1543 A book','1580 ','1620 ']],
  ['Who paid for it all?','Behind the great works stand bankers, popes and credit',
    ['1397 The Medici move','1439 From','1452 A banker','1483 An altarpiece','1483 The Portinari','1487 An apprentice','1502 Father','1506 The first','1511 A banker','1517 ']],
  ['What was too dangerous to say?','Ideas were argued over, banned and sometimes burned',
    ['1440 ','1468 ','1486 Nine','1498 The prisoner','1513 ','1553 ','1559 ','1573 The Feast','1600 Dawn','1616 Suspended','1633 Galileo']]
];

const findRecords=keys=>[...new Set(keys.flatMap(key=>allRecords().filter(m=>`${m.year} ${m.title}`.startsWith(key)).slice(0,1)))].sort(chronological);
let recordPool=null;
function allRecords() {
  return recordPool ||= [...moments,...cityConnections.filter(m=>!moments.includes(m))].filter(playsOnTimeline);
}

let threadList=null;
function threads() {
  if (threadList) return threadList;
  const people=lifeStories.map(([name,dates,line,portrait,keys])=>{
    const own=allRecords().filter(m=>m.person===name);
    const items=[...new Set([...own,...findRecords(keys)])].sort(chronological);
    const id=portrait || widerPortraits[name] || own.find(m=>m.plate)?.plate[0];
    return {kind:'life',name,dates,line,items,portrait:id && {...(plates[id]||widerPlates[id]),src:plateFile(id)}};
  }).filter(life=>life.items.length>1);
  const questions=bigQuestions.map(([name,line,keys])=>({kind:'question',name,line,items:findRecords(keys)}));
  return threadList=[...people,...questions];
}
const lifeOf=item=>threads().filter(thread=>thread.kind==='life' && thread.items.includes(item));

// While a thread is followed, the timeline holds its records and nothing else.
let thread=null;
function followThread(next) {
  document.querySelectorAll('dialog[open]').forEach(dialog=>dialog.close());
  if (layerGuide) closeGuide(false);
  if (networkOrigin) leaveNetwork();
  $('#cartouche').hidden=true;
  resetClock();
  followingPrint=false;
  switchView('all');
  parchmentOpen=true;
  manualCamera=false;
  thread=next;
  showRecord(next.items,0,true);
}

function leaveThread() {
  const item=clock?.item;
  thread=null;
  resetClock();
  manualCamera=false;
  switchView('all');
  const items=datedRecords(),index=items.indexOf(item);
  if (index>=0) showRecord(items,index,false);
}

function drawThread() {
  const bar=$('#thread-bar'),trail=$('#thread-trail');
  bar.hidden=!thread;
  $('main').classList.toggle('following',!!thread);
  trail.replaceChildren();
  if (!thread) return;
  const index=thread.items.indexOf(clock?.item);
  bar.innerHTML=`${thread.portrait?plateImage(thread.portrait):icon('book')}
    <strong>${thread.name}</strong>
    <button id="thread-choose">Choose another</button>
    <button id="thread-leave" aria-label="Back to all events" title="Back to all events">${icon('close')}</button>`;
  $('#thread-choose').onclick=openThreads;
  $('#thread-leave').onclick=leaveThread;
  // The road this life has taken so far.
  const stops=thread.kind==='life'?thread.items.slice(0,index+1).map(m=>project(m.place||cities.get(m.city))):[];
  if (stops.length<2) return;
  const path=document.createElementNS(trail.namespaceURI,'path');
  path.setAttribute('d',stops.map(([x,y],i)=>`${i?'L':'M'}${x} ${y}`).join(''));
  trail.append(path);
}

const momentsIn=items=>`${items.length} moments`;
function openThreads() {
  stop();
  const dialog=$('#threads');
  if (!$('#people-list').childElementCount) {
    const all=threads();
    const card=(entry,i)=>`<button data-thread="${i}" class="${entry.kind}">
      ${entry.kind==='life'?`<span class="portrait">${entry.portrait?plateImage(entry.portrait):`<b>${entry.name[0]}</b>`}</span>`:''}
      <span><strong>${entry.name}</strong>${entry.dates?`<small>${entry.dates}</small>`:''}<em>${entry.line}</em><small class="count">${momentsIn(entry.items)}</small></span></button>`;
    $('#people-list').innerHTML=all.map((entry,i)=>entry.kind==='life'?card(entry,i):'').join('');
    $('#question-list').innerHTML=all.map((entry,i)=>entry.kind==='question'?card(entry,i):'').join('');
    dialog.onclick=event=>{
      const button=event.target.closest('[data-thread]');
      if (button) followThread(all[button.dataset.thread]);
      else if (event.target===dialog) dialog.close();
    };
    $('#close-threads').onclick=()=>dialog.close();
  }
  dialog.showModal();
}

// From an account, step into the life it belongs to.
function lifeLinks(item) {
  return lifeOf(item).map(life=>`<button class="related life-link" data-life="${threads().indexOf(life)}">
    ${life.portrait?plateImage(life.portrait):icon('people')}<span><small>Follow this life</small>${life.name}</span>${icon('next')}</button>`).join('');
}

function setupThreads() {
  $('#people-toggle').onclick=$('#begin-person').onclick=openThreads;
  document.addEventListener('click',event=>{
    const link=event.target.closest('[data-life]');
    if (link) followThread(threads()[link.dataset.life]);
  });
}
