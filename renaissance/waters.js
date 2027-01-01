// Lakes, marshes and shorelines of 1300–1800 that the modern basemap lacks.
// Outlines are schematic reconstructions at this map scale, not surveyed shores:
// - Inland lakes follow the modern contour whose area best matches the recorded lake.
//   Fucino's 669 m contour encloses 154 km², against the recorded mean of 155 km².
// - Comacchio and the Ferrara marshes follow a Touring Club map of the area in 1850.
// - The Po coast follows Prony's distances from the meridian of Adria (1600 and about 1800)
//   and an animated reconstruction of the delta on Wikimedia Commons (Evoluzione_delta_Po.gif).
//   The 1300–1449 coast is interpolated between his shores of about 1200 and 1600; the bends are ours.
// - The Ferrara marsh is redrawn from 1640 because less than half the drained land was farmable
//   by 1639 (Italian Wikipedia, Consorzio di bonifica pianura di Ferrara).
// - Marshes and seasonal lakes had no fixed edge. Each shape shows a typical extent.
// Dates bound the state drawn, not the first or last day of water. Every url was read for this file.

// The basemap's own coastline, so that older shores join it without a step.
const poShoreNorth = [[13.174,45.745],[13.144,45.728],[13.15,45.696],[13.142,45.667],[13.084,45.631],[12.943,45.615],
  [12.776,45.536],[12.466,45.44],[12.391,45.398],[12.344,45.348],[12.322,45.341],[12.259,45.339],[12.24,45.327],
  [12.232,45.307],[12.233,45.274],[12.247,45.245],[12.265,45.232],[12.304,45.222],[12.316,45.212]];
const poShoreSouth = [[12.268,44.735],[12.269,44.682],[12.293,44.592],[12.302,44.479],[12.34,44.354],[12.386,44.252],
  [12.411,44.219],[12.512,44.123]];

// shore: how many ring points are coast; the rest close the shape across open sea.
// veil: centre, then radii in overlay units, of the area repainted over the modern coast.
const poCoast = (from, to, page, delta, text) => ({
  name:'Po Delta', kind:'sea', from, to, label:[12.62,44.88],
  ring:[...poShoreNorth, ...delta, ...poShoreSouth, [14.2,44.123], [14.2,45.745]],
  shore:poShoreNorth.length+delta.length+poShoreSouth.length,
  veil:[12.57,44.93,52,56], text,
  source:'G. de Prony, in Cuvier · Advance of the Po delta',
  url:`https://www.geology.19thcenturyscience.org/books/1831-Cuvier-Revolutions/PDFpages/1831-Cuvier-Rev-00${page}.pdf`
});

const ferraraMarsh = (from, to, text) => ({
  name:'Ferrara Marshes', kind:'marsh', from, to, label:[12.02,44.89],
  ring:[[11.903,44.947],[12.013,44.962],[12.099,44.962],[12.112,44.934],[12.172,44.918],[12.162,44.878],
    [12.142,44.832],[12.106,44.847],[12.029,44.838],[11.943,44.824],[11.909,44.855],[11.899,44.898]],
  text, source:'Consorzio di Bonifica Pianura di Ferrara · Cenni storici',
  url:'https://www.bonificaferrara.it/index.php/il-consorzio/cenni-storici/161-cenni-storici'
});

const periodWaters = [
  poCoast(1300, 1449, 96,
    [[12.3,45.185],[12.272,45.14],[12.254,45.09],[12.247,45.05],[12.226,45.015],[12.206,44.985],[12.208,44.955],[12.227,44.93],
      [12.224,44.905],[12.214,44.88],[12.226,44.84],[12.246,44.79]],
    'The shoreline lay far inland of today’s delta. In the 1100s the Po broke into new branches farther north, and their silt began pushing the coast outward.'),
  poCoast(1450, 1604, 95,
    [[12.337,45.158],[12.342,45.115],[12.34,45.075],[12.33,45.04],[12.3,45.012],[12.256,44.994],[12.238,44.97],[12.25,44.95],
      [12.278,44.935],[12.286,44.915],[12.262,44.89],[12.25,44.85],[12.254,44.79]],
    'The Po reached the sea through smaller mouths, with a bay between them where the delta now stands. In 1604 Venice opened a new channel at Porto Viro, turning the main river south to keep its silt away from the lagoon.'),
  poCoast(1605, 1699, 95,
    [[12.337,45.158],[12.348,45.115],[12.352,45.06],[12.344,45.01],[12.306,44.982],[12.29,44.965],[12.3,44.935],[12.308,44.905],
      [12.29,44.884],[12.258,44.868],[12.251,44.83],[12.256,44.785]],
    'After Venice moved the river in 1604, silt filled the bay south of Porto Viro. New land was already joining the two older mouths.'),
  poCoast(1700, 1759, 96,
    [[12.337,45.158],[12.35,45.115],[12.36,45.06],[12.374,45.01],[12.372,44.975],[12.366,44.94],[12.356,44.905],[12.324,44.88],
      [12.3,44.86],[12.258,44.846],[12.25,44.82],[12.256,44.78]],
    'A single headland had replaced the bay of 1600. Around 1800 the engineer Gaspard de Prony put its average advance at about 70 metres a year.'),
  poCoast(1760, 1800, 96,
    [[12.337,45.158],[12.352,45.115],[12.37,45.065],[12.402,45.02],[12.435,44.985],[12.448,44.958],[12.44,44.92],[12.418,44.895],
      [12.362,44.88],[12.342,44.858],[12.316,44.838],[12.262,44.832],[12.252,44.81],[12.258,44.775]],
    'By about 1800 the main mouths stood some 14 kilometres farther out than in 1600. The delta still ended well short of today’s coast.'),

  ferraraMarsh(1300, 1579,
    'Marsh covered the low ground between Ferrara and the coast. Duke Alfonso II d’Este completed a great drainage scheme here in 1580.'),
  ferraraMarsh(1640, 1800,
    'The marsh soon returned after the Este drainage of 1580. Steam pumps at Codigoro finally emptied it in the 1870s.'),

  {name:'Comacchio Lagoon', kind:'lake', from:1300, to:1549, label:[12.15,44.65],
    ring:[[12.092,44.745],[12.116,44.77],[12.15,44.785],[12.19,44.796],[12.218,44.788],[12.216,44.76],
      [12.205,44.735],[12.197,44.694],[12.212,44.661],[12.222,44.627],[12.225,44.594],[12.205,44.566],[12.159,44.548],
      [12.099,44.548],[12.089,44.592],[12.099,44.648],[12.089,44.699]],
    text:'As the old delta sank, the lagoon around Comacchio spread. A modern reconstruction shows its waters moving west in the 1300s. By 1500 they had joined basins that old dune ridges once kept apart.',
    source:"Archeologia e Calcolatori (CNR) · Rucco, Estensione delle Valli di Comacchio tra 1000 e 1500 d.C.", url:'https://www.archcalc.cnr.it/indice/PDF32.1/08_Rucco.pdf'},
  {name:'Comacchio Lagoon', kind:'lake', from:1550, to:1800, label:[12.04,44.66],
    ring:[[12.013,44.768],[12.039,44.791],[12.099,44.797],[12.13,44.786],[12.162,44.793],[12.2,44.796],[12.218,44.786],
      [12.216,44.76],[12.205,44.735],[12.197,44.694],[12.212,44.661],[12.222,44.627],[12.225,44.594],[12.205,44.566],
      [12.159,44.548],[12.099,44.548],[12.056,44.566],[12.013,44.58],[11.976,44.597],[11.966,44.618],[11.919,44.63],
      [11.893,44.648],[11.886,44.684],[11.898,44.714],[11.929,44.735],[11.979,44.74]],
    text:'From the 1500s salt water reached freshwater basins too, among them the Mezzano to the west. Large-scale draining came late, and the Mezzano became farmland only in the 1960s.',
    source:"Treccani · Comacchio", url:'https://www.treccani.it/enciclopedia/comacchio_%28Enciclopedia-Italiana%29/'},

  {name:'Lake Fucino', kind:'lake', from:1300, to:1800, label:[13.55,42],
    ring:[[13.599,41.939],[13.596,41.95],[13.569,41.963],[13.521,41.962],[13.495,41.949],[13.479,41.953],[13.439,41.994],
      [13.438,42.016],[13.446,42.031],[13.488,42.058],[13.543,42.047],[13.568,42.048],[13.6,42.032],[13.663,41.961],
      [13.645,41.945]],
    text:'Italy’s third-largest lake lay here, with no natural outlet, and its floods often drowned fields and villages. The Torlonia tunnel emptied it by 1875, leaving the farmland seen today.',
    source:'Treccani · Fucino', url:'https://www.treccani.it/enciclopedia/fucino_%28Enciclopedia-Italiana%29/'},

  {name:'Pontine Marshes', kind:'marsh', from:1300, to:1800, label:[13.1,41.4],
    ring:[[12.955,41.482],[12.993,41.494],[13.022,41.496],[13.047,41.473],[13.083,41.48],[13.14,41.443],[13.193,41.376],
      [13.197,41.32],[13.222,41.303],[13.18,41.293],[13.135,41.286],[13.112,41.315],[13.085,41.374],[13.044,41.408],
      [13.005,41.43]],
    text:'Marsh lined the Appian Way from Tor Tre Ponti to Terracina. A drainage scheme began under Pius VI in 1777, but the work was not completed until the 20th century.',
    source:'Fondazione Gramsci · Storia della bonificazione pontina', url:'https://fondazionegramsci.org/volumi/limpresa-piu-grande/'},

  {name:'Lake Castiglione', kind:'lake', from:1300, to:1800, label:[10.99,42.78],
    ring:[[10.914,42.777],[10.927,42.789],[10.952,42.787],[10.979,42.79],[10.999,42.802],[11.014,42.82],[11.035,42.818],
      [11.043,42.799],[11.049,42.778],[11.039,42.759],[11.013,42.748],[10.981,42.748],[10.952,42.759],[10.929,42.767]],
    text:'A shallow lake of about 50 square kilometres filled the plain west of Grosseto in the 1500s. Its fishery paid well, but the wet ground held back farming; after 1828 engineers filled it with river silt.',
    source:'Museo Galileo · Lago di Castiglione', url:'https://brunelleschi.imss.fi.it/itinerari/luogo/BonificaLagoCastiglioneChiusaCanaleSanLeopoldo.html'},

  {name:'Lake Bientina', kind:'lake', from:1300, to:1800, label:[10.64,43.765],
    ring:[[10.642,43.712],[10.643,43.722],[10.63,43.725],[10.623,43.746],[10.622,43.763],[10.63,43.77],[10.606,43.782],
      [10.596,43.798],[10.603,43.814],[10.634,43.819],[10.661,43.805],[10.652,43.788],[10.661,43.753],[10.672,43.74],
      [10.66,43.722]],
    text:'A broad lake lay here between Lucca and the Arno. Its water was led away through a tunnel dug beneath the river and finished in 1859.',
    source:'Comune di Vicopisano · La Botte', url:'https://www.comune.vicopisano.pi.it/Vivere-il-Comune/Luoghi/La-Botte-di-Alessandro-Manetti'},

  {name:'Fucecchio Marsh', kind:'marsh', from:1300, to:1800, label:[10.79,43.81],
    ring:[[10.793,43.739],[10.778,43.746],[10.805,43.758],[10.806,43.784],[10.789,43.799],[10.735,43.82],[10.77,43.832],
      [10.754,43.858],[10.781,43.861],[10.809,43.83],[10.827,43.828],[10.815,43.815],[10.825,43.795],[10.82,43.761],
      [10.811,43.745]],
    text:'Streams from the Apennines spread into a marsh here before reaching the Arno. Grand Duke Pietro Leopoldo began new drainage works in 1780, and part of the marsh survives as a nature reserve.',
    source:'Museo Galileo · Padule di Fucecchio', url:'https://brunelleschi.imss.fi.it/itinerari/luogo/RiservaNaturalePaduleFucecchio.html'},
  {name:'Lake Fucecchio', kind:'lake', from:1549, to:1780, label:[10.8,43.8],
    ring:[[10.796,43.747],[10.812,43.77],[10.806,43.785],[10.786,43.8],[10.766,43.812],[10.775,43.828],[10.795,43.842],
      [10.815,43.828],[10.816,43.812],[10.822,43.795],[10.816,43.765],[10.806,43.749]],
    text:'In 1549 Cosimo I de’ Medici had the marsh turned into a large fishing lake, held back by a sluice at Ponte a Cappiano. Pietro Leopoldo’s drainage plan of 1780 called for the sluice to be removed.',
    source:'Museo Galileo · Padule di Fucecchio', url:'https://brunelleschi.imss.fi.it/itinerari/luogo/RiservaNaturalePaduleFucecchio.html'},

  {name:'Chiana Marshes', kind:'marsh', from:1300, to:1599, label:[11.87,43.23],
    ring:[[11.8,43.402],[11.822,43.408],[11.843,43.372],[11.846,43.335],[11.86,43.3],[11.9,43.318],[11.94,43.285],
      [11.925,43.258],[11.888,43.262],[11.846,43.22],[11.868,43.185],[11.919,43.123],[11.933,43.085],[11.957,43.07],
      [11.983,43.056],[11.974,43.018],[11.955,43.016],[11.957,43.045],[11.92,43.046],[11.896,43.073],[11.89,43.106],
      [11.862,43.132],[11.835,43.172],[11.808,43.205],[11.822,43.25],[11.806,43.32],[11.808,43.36]],
    text:'Swamp stretched from near Arezzo to Chiusi, and Dante used its summer sickness as an image of Hell. Medici canals drained the northern valley during the 1500s.',
    source:'Discover Arezzo · La bonifica della Valdichiana', url:'https://www.discoverarezzo.com/itinerari-suggeriti/colli-aretini/la-bonifica-della-valdichiana/'},
  {name:'Chiana Marshes', kind:'marsh', from:1600, to:1800, label:[11.92,43.09],
    ring:[[11.959,43.01],[11.965,43.03],[11.957,43.045],[11.92,43.046],[11.896,43.073],[11.89,43.106],[11.864,43.138],
      [11.885,43.15],[11.907,43.136],[11.927,43.107],[11.933,43.08],[11.959,43.07],[11.982,43.055],[11.974,43.018]],
    text:'By 1599 drainage works had reached Lake Montepulciano, but the southern valley stayed wet. The northern valley was almost dry by the late 1700s, with patches of marsh beside the canal.',
    source:'Discover Arezzo · La bonifica della Valdichiana', url:'https://www.discoverarezzo.com/itinerari-suggeriti/colli-aretini/la-bonifica-della-valdichiana/'},

  {name:'Zuiderzee', kind:'sea', from:1300, to:1800, label:[5.42,52.62], shore:51, veil:[5.55,52.5,64,60],
    ring:[[5.398,52.95],[5.405,52.915],[5.398,52.889],[5.401,52.874],[5.43,52.861],[5.504,52.859],[5.589,52.85],[5.66,52.845],[5.72,52.842],
      [5.8,52.812],[5.87,52.785],[5.95,52.735],[5.945,52.69],[5.99,52.65],[6.02,52.625],[5.96,52.612],[5.905,52.6],[5.885,52.565],
      [5.891,52.52],[5.873,52.464],[5.838,52.431],[5.765,52.385],[5.683,52.372],[5.622,52.337],[5.573,52.285],[5.532,52.26],[5.504,52.251],
      [5.441,52.246],[5.408,52.25],[5.357,52.272],[5.312,52.285],[5.21,52.303],[5.144,52.325],[5.062,52.349],[5.034,52.379],[5.059,52.431],
      [5.065,52.463],[5.091,52.5],[5.059,52.566],[5.064,52.606],[5.106,52.633],[5.191,52.638],[5.222,52.648],[5.256,52.675],[5.281,52.728],
      [5.264,52.743],[5.175,52.755],[5.127,52.78],[5.111,52.808],[5.103,52.889],[5.106,52.95]],
    text:'Floods in the 1200s opened this shallow inlet of the North Sea. A dam closed it in 1932, and land in the northeast was later pumped dry.',
    source:'Britannica · Zuiderzee', url:'https://www.britannica.com/place/Zuiderzee'},
  {name:'Haarlem Lakes', kind:'lake', from:1300, to:1599, label:[4.67,52.29],
    ring:[[4.6,52.235],[4.635,52.25],[4.665,52.27],[4.715,52.285],[4.735,52.315],[4.715,52.345],[4.685,52.36],
      [4.665,52.33],[4.64,52.305],[4.61,52.28],[4.585,52.255]],
    text:'Several neighbouring lakes covered about 57 square kilometres here in 1531. The outline joins them because their earlier shores are uncertain; storms and floods later merged them.',
    source:'Britannica · Haarlem Lake', url:'https://www.britannica.com/place/Haarlem-Lake'},
  {name:'Haarlemmermeer', kind:'lake', from:1600, to:1800, label:[4.67,52.3],
    ring:[[4.56,52.222],[4.61,52.228],[4.66,52.225],[4.7,52.25],[4.745,52.268],[4.78,52.3],[4.79,52.335],[4.765,52.36],
      [4.735,52.383],[4.69,52.37],[4.645,52.335],[4.615,52.305],[4.58,52.28],[4.555,52.25]],
    text:'Storms and floods had joined several lakes into one that threatened Haarlem, Leiden and Amsterdam. Steam pumps drained it between 1848 and 1852.',
    source:'Britannica · Haarlem Lake', url:'https://www.britannica.com/place/Haarlem-Lake'},
  {name:'Beemster Lake', kind:'lake', from:1300, to:1611, label:[4.91,52.55],
    ring:[[4.845,52.535],[4.87,52.515],[4.93,52.505],[4.975,52.52],[4.985,52.55],[4.965,52.58],[4.92,52.592],[4.87,52.585],[4.84,52.562]],
    text:'A lake lay north of Amsterdam until windmills pumped it dry in 1612. The straight roads and fields laid out on its bed still survive.',
    source:'UNESCO · Beemster Polder', url:'https://whc.unesco.org/en/list/899'},
  {name:'The Fens', kind:'marsh', from:1300, to:1651, label:[.12,52.5],
    ring:[[-.2,52.56],[-.24,52.49],[-.13,52.44],[-.04,52.4],[.03,52.34],[.14,52.29],[.27,52.27],[.36,52.31],[.47,52.35],
      [.53,52.42],[.52,52.5],[.45,52.56],[.37,52.62],[.24,52.65],[.1,52.64],[-.03,52.68],[-.16,52.7],[-.22,52.64]],
    text:'Reed fen and shallow lakes covered this peatland. Cornelius Vermuyden’s drains turned much of it into farmland in the mid-1600s, but the drying peat sank and some land flooded again.',
    source:'Britannica · Fens', url:'https://www.britannica.com/place/Fens'},
  {name:'Lake Copais', kind:'marsh', from:1300, to:1800, label:[23.09,38.45],
    ring:[[23.145,38.38],[23.112,38.395],[23.072,38.384],[23.01,38.396],[23.018,38.414],[23.002,38.43],[23.019,38.443],
      [23.011,38.476],[23.022,38.494],[23.007,38.515],[22.963,38.52],[22.975,38.535],[23.007,38.536],[23.034,38.509],
      [23.059,38.504],[23.074,38.485],[23.113,38.473],[23.165,38.486],[23.174,38.514],[23.22,38.517],[23.249,38.505],
      [23.201,38.504],[23.177,38.477],[23.162,38.455],[23.2,38.441],[23.171,38.427],[23.157,38.407]],
    text:'A shallow lake spread across this basin northwest of Thebes, draining through sinkholes in the limestone. Engineers began emptying it in the 1800s and finished in 1931.',
    source:"National Technical University of Athens · Ancient hydraulic works in the Kopais area", url:'https://www.itia.ntua.gr/en/docinfo/1310/'},
  {name:'Lake Karla', kind:'lake', from:1300, to:1800, label:[22.77,39.52],
    ring:[[22.804,39.447],[22.765,39.475],[22.752,39.503],[22.72,39.53],[22.685,39.575],[22.672,39.61],[22.69,39.618],
      [22.73,39.575],[22.775,39.545],[22.81,39.525],[22.85,39.512],[22.88,39.49],[22.868,39.472],[22.835,39.462]],
    text:'This lake in Thessaly swelled and shrank between about 40 and 180 square kilometres. It was drained in 1962, and part of the basin has since been flooded again.',
    source:'Exploring Thessaly · Lake Karla', url:'https://exploringthessaly.gr/en/culture/lake-karla-ancient-boibeis'}
];

// Shore distance in overlay units, tint inside it and line along it, sampled from the basemap.
const seaBands = [[33.7,'#b7c1af','#afbaa9'],[24.7,'#bcc4b1','#b0b9a8'],[17.4,'#c3c8b2','#b3baa7'],
  [12,'#c9ccb3','#b0b6a1'],[7.4,'#ccccb1','#b3b59d'],[3.4,'#cfcdb0','#abad94']];

const softEdge = `<filter id="period-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.3"/></filter>`;

// Rows of reed tufts and water strokes, spaced across each marsh so none is cut by its edge.
function marshReeds(ring) {
  const p=ring.map(([lon,lat])=>project({lon,lat})), rows=p.map(([,y])=>y);
  let reeds='', water='';
  for (let y=Math.min(...rows)+3.4,row=0;y<Math.max(...rows)-.8;y+=5.2,row++) {
    const cuts=p.flatMap(([x,v],i)=>{
      const [u,w]=p[(i+1)%p.length];
      return (v>y)===(w>y)?[]:[x+(y-v)*(u-x)/(w-v)];
    }).sort((a,b)=>a-b);
    for (let i=0;i<cuts.length;i+=2) {
      const width=cuts[i+1]-cuts[i]-4;
      if (width<0) continue;
      const n=Math.floor(width/11)+1, step=width/n;
      for (let j=0;j<n;j++) {
        const x=cuts[i]+2+step*(j+.5+.34*Math.sin(row*2.4+j*1.7)), base=y+.7*Math.sin(row+j*2.6);
        reeds+=`M${x.toFixed(1)} ${base.toFixed(1)}v-2.5m0 2.5l-1-1.9m1 1.9l1-1.9`;
        water+=`M${(x-1.8).toFixed(1)} ${(base+.2).toFixed(1)}h3.6m-2.6 .8h1.8`;
      }
    }
  }
  return `<path d="${water}" stroke="#6b8f8b" stroke-width=".32"/><path d="${reeds}" stroke="#66704d" stroke-width=".36"/>`;
}

// Catmull-Rom curve through [lon,lat] points, closed or open.
function waterPath(points, closed=true) {
  const p=points.map(([lon,lat])=>project({lon,lat}));
  const at=i=>closed?p[(i+p.length)%p.length]:p[Math.max(0,Math.min(p.length-1,i))];
  const pair=(x,y)=>`${x.toFixed(1)} ${y.toFixed(1)}`;
  let d=`M${pair(...p[0])}`;
  for (let i=0;i<p.length-(closed?0:1);i++) {
    const [a,b,c,e]=[at(i-1),at(i),at(i+1),at(i+2)];
    d+=`C${pair(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6)} ${pair(c[0]-(e[0]-b[0])/6,c[1]-(e[1]-b[1])/6)} ${pair(...c)}`;
  }
  return d+(closed?'Z':'');
}

function periodWater(item, i) {
  const id=`period-water-${i}`;
  let art;
  if (item.kind==='sea') {
    const shore=waterPath(item.ring.slice(0,item.shore),false);
    const edge=item.ring.slice(item.shore).map(([lon,lat])=>`L${project({lon,lat})}`).join('');
    const [lon,lat,rx,ry]=item.veil,[x,y]=project({lon,lat});
    // Each band overpaints the wider one, leaving a thin line along its outer edge.
    const bands=seaBands.map(([w,tint,line])=>
      `<path d="${shore}" stroke="${line}" stroke-width="${w*2+1}"/><path d="${shore}" stroke="${tint}" stroke-width="${w*2-1}"/>`).join('');
    art=`<clipPath id="${id}-clip"><path d="${shore}${edge}Z"/></clipPath>
      <radialGradient id="${id}-fade"><stop offset=".85" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="${id}-mask" maskUnits="userSpaceOnUse" x="${x-rx}" y="${y-ry}" width="${rx*2}" height="${ry*2}">
        <ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id}-fade)"/></mask>
      <g mask="url(#${id}-mask)"><g clip-path="url(#${id}-clip)">
        <rect x="${x-rx}" y="${y-ry}" width="${rx*2}" height="${ry*2}" fill="#b4bfae"/>${bands}</g>
        <path d="${shore}" stroke="#725d46" stroke-width="2.4"/></g>`;
  } else {
    const d=waterPath(item.ring);
    art=item.kind==='marsh'
      ? `<path d="${d}" fill="#a8baa6" stroke="#a8baa6" opacity=".6" filter="url(#period-soft)"/>
        <g opacity=".85">${marshReeds(item.ring)}</g>`
      : `<clipPath id="${id}-clip"><path d="${d}"/></clipPath><path d="${d}" fill="#b7c1b0"/>
        <g clip-path="url(#${id}-clip)" stroke="#869686"><path d="${d}" stroke-width="5.2" opacity=".5"/>
          <path d="${d}" stroke="#c5c9b2" stroke-width="4.5"/></g>
        <path d="${d}" stroke="#5b4a33" stroke-width=".9"/>`;
  }
  return `<g data-name="${item.name}" data-kind="${item.kind}"><title>${item.name}</title>${art}</g>`;
}

// Draws the waters of one year into an SVG <g>; null shows the map's opening state, 1300.
function drawPeriodWaters(group, year) {
  const date=year ?? 1300;
  const shown=periodWaters.map((item,i)=>[item,i]).filter(([item])=>item.from<=date && date<=item.to);
  const key=shown.map(([,i])=>i).join();
  if (group.dataset.waters===key) return;
  group.dataset.waters=key;
  group.setAttribute('fill','none');
  group.setAttribute('stroke-linejoin','round');
  group.setAttribute('stroke-linecap','round');
  group.innerHTML=softEdge+shown.map(([item,i])=>periodWater(item,i)).join('');
}
