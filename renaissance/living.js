// What moves on the map, and why: the heat of cities rises and fades, ships keep to their lanes,
// and the ink of a state spreads from the place where something happened.

// Heat shows where city dwellers lived. Each city spreads its residents over the land around
// it, neighbours add up, and the color deepens with the total.
const heatInks=[[0,196,160,206],[.35,158,104,176],[.68,112,58,138],[1,66,24,92]];
const heatSheets=new Map();
const townYears=[1300,1400,1500,1600,1700];
const townNamed=new Map(townCounts.map(town=>[town[0],town]));

// Counts are a century apart. Between them the map moves a decade at a time, except in 1348,
// when the Black Death cut the cities down within a few years.
const heatDate=()=>year<1348?1300:year<1400?1400:Math.floor(year/10)*10;
function townSize(town,date) {
  const figures=town?.[3];
  if (!figures) return 0;
  // A gap between two counts is bridged. A town with no earlier or later count stays blank.
  const at=i=>{
    if (figures[i]!=null) return Math.abs(figures[i]);
    const before=figures.findLastIndex((n,j)=>j<i && n!=null),after=figures.findIndex((n,j)=>j>i && n!=null);
    if (before<0 || after<0) return 0;
    const [a,b]=[Math.abs(figures[before]),Math.abs(figures[after])];
    return a+(b-a)*(i-before)/(after-before);
  };
  const i=Math.min(townYears.length-2,Math.max(0,townYears.findLastIndex(t=>t<=date)));
  const [from,to]=[at(i),at(i+1)],t=(date-townYears[i])/(townYears[i+1]-townYears[i]);
  return from && to?from*(to/from)**t:from+(to-from)*t;
}

function heatSheet(date) {
  if (heatSheets.has(date)) return heatSheets.get(date);
  const [front]=$('#heatmap').children,{width,height}=front;
  const total=new Float32Array(width*height),stride=$('#climate-wash').width;
  for (const town of townCounts) {
    const people=townSize(town,date);
    if (people<1000) continue;
    const [x,y]=project({lat:town[1],lon:town[2]}),cx=(x+2560)/6-.5,cy=(y+1536)/6-.5;
    const spread=6+3.5*Math.min(1,people/150000),reach=Math.ceil(spread*2.8);
    const right=Math.min(width-1,cx+reach),bottom=Math.min(height-1,cy+reach);
    const across=[];
    for (let col=Math.max(0,Math.floor(cx-reach));col<=right;col++) across.push([col,Math.exp(-((col-cx)**2)/(2*spread*spread))]);
    for (let row=Math.max(0,Math.floor(cy-reach));row<=bottom;row++) {
      const share=people*Math.exp(-((row-cy)**2)/(2*spread*spread));
      for (const [col,weight] of across) total[row*width+col]+=share*weight;
    }
  }
  const sheet=document.createElement('canvas');
  sheet.width=width;
  sheet.height=height;
  const context=sheet.getContext('2d'),image=context.createImageData(width,height);
  for (let i=0;i<total.length;i++) {
    const cell=2*(Math.floor(i/width)*stride+i%width);
    if (total[i]<400 || !climateGrid[cell]) continue;
    const heat=heatLevel(total[i]);
    const k=heatInks.findIndex(([at])=>at>=heat)||1,[from,...low]=heatInks[k-1],[to,...high]=heatInks[k];
    const mix=(heat-from)/(to-from);
    for (let c=0;c<3;c++) image.data[i*4+c]=low[c]+(high[c]-low[c])*mix;
    image.data[i*4+3]=222*Math.min(1,heat*1.45);
  }
  context.putImageData(image,0,0);
  heatSheets.set(date,sheet);
  return sheet;
}

const showHeat=()=>showResidents() && (layerGuide?.kind!=='population' || $('#population-shading').checked);

// The old date fades as the new one comes up, so growth and loss can be watched.
function drawHeat(shown) {
  const layer=$('#heatmap');
  layer.hidden=!shown;
  const date=heatDate();
  if (!shown || layer.dataset.date===String(date)) return;
  layer.dataset.date=date;
  const next=layer.querySelector('canvas:not(.shown)'),last=layer.querySelector('.shown');
  const context=next.getContext('2d');
  context.clearRect(0,0,next.width,next.height);
  context.drawImage(heatSheet(date),0,0);
  next.classList.add('shown');
  last?.classList.remove('shown');
}

// The scale gives the color of a city that size standing alone. Close neighbors add together.
const heatLevel=people=>Math.min(1,(people/200000)**.56);
const heatMarks=[10000,50000,100000,200000];
const heatKey=()=>!showHeat()?[]:
  [`<span class="heat-key"><b>City residents, ${showFigures()?`figures for ${populationDate()}`:`${year===heatDate() || passage?'':'estimate for '}${heatDate()}`}</b><i></i>${heatMarks.map((n,i)=>
    `<small style="left:${100*heatLevel(n)}%">${n/1000}k${i===heatMarks.length-1?'+':''}</small>`).join('')}</span>`];

// The altarpiece arrived with its wings shut. It opens here as it did on feast days.
function openingAltarpiece(src) {
  const panel=`<img src="${src}" alt="" draggable="false">`;
  return `<span class="altarpiece">${panel}<span class="wing">${panel}</span><span class="wing">${panel}</span></span>`;
}

// Woodcut capitals from a book printed at Ferrara in 1497. Its set has no J, K, Q, U, W or X.
function openPage() {
  const opening=$('#detail article>p'),letter=opening?.textContent.trim()[0];
  if (/[A-IL-PRSTVYZ]/.test(letter)) opening.style.setProperty('--initial',`url(ornaments/initials/${letter}.webp)`);
}
