let followingPrint=false;

// Curate the evidence, not keyword matches (e.g. “press his Angevin claim”).
const printingTitles=new Set([
  'Five years of exclusive printing','Pliny in movable type','From a mint to a printing shop',
  'Dante in movable type','A calendar with a title page','Arithmetic for the countinghouse',
  'Geometry goes through the press','A graduation oration in Latin','A graduation speech in print',
  'Two sides to every transaction','A type cutter joins the Aldine press','A score in three passes',
  'Songs in movable type','A portable Virgil','Orlando furioso','The Book of the Courtier',
  'The Prince reaches print','An anatomist at the printing press','A love affair in sonnets',
  'A second book of madrigals','The Starry Messenger','Calculus comes off a home press',
  'On Crimes and Punishments'
]);
const printingRecord=m=>m?.theme==='print' || printingTitles.has(m?.title);

function printingThread(records) {
  return records.filter(printingRecord);
}

function drawPrintingThread() {
  const ink=$('#overview-evidence');
  if (unstarted || !onTimeline()) return ink.replaceChildren();
  if (ink.firstElementChild?.dataset.printYear===String(year)) return;
  const marks=printing.places.filter(town=>town.year<=year).map(town=>{
    const [x,y]=project(town);
    const fresh=town.year===year;
    return `<g transform="translate(${x} ${y})">
      <g class="imprint${fresh?' fresh':''}">
        ${fresh?'<circle class="impression" r="9"/>':''}
        <g class="type-block">
          <path d="M-5-6H5V6H-5Z"/>
          <path d="M3-4H0a2.7 2.7 0 0 0 0 5.4V4H1V-3H2V4H3Z"/>
        </g>
      </g></g>`;
  });
  ink.innerHTML=`<g data-print-year="${year}">${marks.join('')}</g>`;
}

function togglePrinting() {
  const keys=activeSubjects();
  const view=keys.length===1 && keys[0]==='tech'?'tech':'all';
  filterTimeline(view,keys.length>1?keys:'all',!followingPrint);
}

function updateThread() {
  let button=$('#follow-printing');
  if (!button) {
    button=document.createElement('button');
    button.id='follow-printing';
    button.onclick=togglePrinting;
    $('#scene').append(button);
  }
  button.hidden=!!tour || !(layer==='print' || (onTimeline() && (followingPrint || scienceSelected())));
  if (button.hidden) return;
  button.setAttribute('aria-pressed',String(followingPrint));
  button.setAttribute('aria-label',followingPrint?'Stop following printing':'Follow printing');
  button.title=`${followingPrint?'Stop following printing':'Follow printing'} · First recorded printing in selected Italian towns through 1500, not a count of active presses.`;
  const first=printing.places[0];
  const count=unstarted?0:printCount(year);
  const elapsed=year-first.year;
  const since=count && elapsed?`${elapsed} ${elapsed===1?'year':'years'} since ${first.name}`:`Starts in ${first.name} · ${first.year}`;
  const label=count?`Printing · ${count} ${count===1?'town':'towns'}${year>1500?' by 1500':''}`:'Printing in Italy';
  button.innerHTML=`<b aria-hidden="true">¶</b>${followingPrint?
    `<span>${label}<small>${since}</small></span>${icon('close')}`:'Follow printing'}`;
  button.setAttribute('aria-description',followingPrint?`${label}, ${since}`:button.title);
}
