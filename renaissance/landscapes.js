const landscapes = [
  {
    name: 'Sahara · Libyan interior', lat: 27, lon: 10.1, kind: 'sun',
    text: 'The Sahara is defined by a shortage of rain, not a blanket of dunes. Beyond the Mediterranean coast, long stretches of rock and gravel are desert too.',
    source: 'Britannica · Sahara',
    url: 'https://www.britannica.com/place/Sahara-desert-Africa'
  },
  {
    name: 'Ebro valley · Spain', lat: 41.57, lon: -.84, kind: 'sun',
    text: 'The middle Ebro lies in a dry pocket between mountain ranges. This is steppe climate: scarce rain, but less arid than the desert across the Mediterranean.',
    source: 'Britannica · Steppe climate',
    url: 'https://www.britannica.com/science/steppe-climate'
  },
  {
    name: 'Rome · Mediterranean summers', lat: 41.9, lon: 12.48, kind: 'sun',
    text: 'Most rain comes in the cooler months. Water can be scarce just when the summer sun is strongest. Compare the plains around Milan, where rainfall is less seasonal.',
    source: 'Britannica · Mediterranean climate',
    url: 'https://www.britannica.com/science/Mediterranean-climate'
  },
  {
    name: 'Nile valley · Egypt', lat: 30.04, lon: 31.23, kind: 'sun',
    text: 'A river can sustain farms in a desert climate. Before modern dams, the Nile’s annual flood brought water and silt from far beyond Egypt.',
    source: 'Britannica · Nile River',
    url: 'https://www.britannica.com/place/Nile-River'
  },
  {
    name: 'Po Valley · Lomellina', lat: 45.22, lon: 8.79, kind: 'plain',
    text: 'Marshes and dry ridges of sand lay side by side west of Pavia. Canals let farmers control the water, and the Sforza encouraged rice growing in the 1400s.',
    source: 'Regione Lombardia · Rice in the province of Pavia',
    url: 'https://www.in-lombardia.it/en/province-pavia-italian-capital-rice'
  },
  {
    name: 'Po Delta · Ferrara', lat: 44.84, lon: 11.98, kind: 'plain',
    text: 'East of Ferrara, the Este family drained stretches of marsh and cut new waterways. Farm estates took shape on the reclaimed land between the old branches of the Po.',
    source: 'UNESCO · Ferrara and its Po Delta',
    url: 'https://whc.unesco.org/en/list/733/'
  },
  {
    name: 'Lower Arno plain · Tuscany', lat: 43.639, lon: 10.395, kind: 'plain',
    text: 'In 1558 Cosimo I de’ Medici had a drainage ditch dug at Coltano, south of Pisa. The estate produced both grain and dairy goods.',
    source: 'City of Pisa · Tenuta di Coltano',
    url: 'https://www.turismo.pisa.it/luogo/tenuta-di-coltano'
  },
  {
    name: 'Val d’Orcia · Tuscany', lat: 43.05, lon: 11.64, kind: 'plain',
    text: 'Farms south of Siena combined grain fields with vines, olives and grazing land. Merchants who invested in the valley took half the harvest as rent.',
    source: 'UNESCO · Val d’Orcia',
    url: 'https://whc.unesco.org/en/list/1026/'
  },
  {
    name: 'Campanian plain · Aversa', lat: 40.99, lon: 14.17, kind: 'plain',
    text: 'Around Aversa, growers trained vines up poplars and elms, leaving room for crops between the rows. A farm lease from 1495 called for a jar of Asprinio wine as part of the rent.',
    source: 'The Chosen Table · Asprinio of Aversa',
    url: 'https://thechosentable.com/2024/06/26/alberata-dellasprinio-of-aversa-the-centuries-old-italian-curtains-of-grapevines-in-campania/'
  },
  {
    name: 'Tavoliere · Apulia', lat: 41.42, lon: 15.74, kind: 'plain',
    text: 'Flocks from the Abruzzo mountains wintered on this plain, where marshy ground limited ploughing. In 1447 the Neapolitan crown brought the sheep routes and grazing fees under royal control.',
    source: 'Le Vie della Transumanza · The Dogana di Foggia',
    url: 'https://leviedellatransumanza.org/index.php/en/brief-historical-notes/istituzione-della-dogana-di-foggia'
  },
  {
    name: 'Palermo plain · Sicily', lat: 38.084, lon: 13.464, kind: 'plain',
    text: 'An aqueduct and irrigation channels let growers expand their sugar cane fields at Ficarazzi in the 1400s. Mills on the estates processed the harvest.',
    source: 'Mohamed Ouerfelli · Sugar production at Ficarazzi',
    url: 'https://books.openedition.org/pumi/9610'
  },
  {
    name: 'Wheat country · Southern Sicily', lat: 37.27, lon: 13.92, kind: 'plain',
    text: 'Wheat from inland farms filled the warehouses at Licata and Girgenti. A hard wheat called roccella was the island’s leading variety for export.',
    source: 'Iodice and Piccinno · The Sicilian grain trade',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11073041/'
  },
  {
    name: 'Great St Bernard Pass', lat: 45.869, lon: 7.171, kind: 'pass',
    text: 'Pilgrims crossing from the Rhône valley into Aosta climbed to nearly 2,500 metres. A hospice at the summit offered shelter from the eleventh century onward.',
    source: 'Switzerland Tourism · Great St Bernard Pass',
    url: 'https://www.myswitzerland.com/en-gb/experiences/great-st-bernard-pass-and-its-dogs/'
  },
  {
    name: 'St Gotthard Pass', lat: 46.5563, lon: 8.5678, kind: 'pass',
    text: 'On the northern approach, the Schöllenen Gorge all but barred the way. The medieval Devil’s Bridge opened the gorge to mule trains bound for Italy.',
    source: 'Switzerland Tourism · ViaGottardo',
    url: 'https://www.myswitzerland.com/en-gb/experiences/route/viagottardo-7_11/'
  },
  {
    name: 'Brenner Pass', lat: 47.0033, lon: 11.5075, kind: 'pass',
    text: 'Merchants faced a steep climb from Innsbruck but crossed the main Alpine ridge at just under 1,400 metres. The Isarco and Adige valleys led them south to Verona.',
    source: 'Britannica · Brenner Pass',
    url: 'https://www.britannica.com/place/Brenner-Pass'
  },
  {
    name: 'Cisa Pass', lat: 44.4716, lon: 9.9283, kind: 'pass',
    text: 'Pilgrims on the Via Francigena entered Tuscany here. Beyond the crest, a steep descent to Groppoli and another climb stood between them and Pontremoli.',
    source: 'Visit Tuscany · Cisa Pass to Pontremoli',
    url: 'https://viafrancigena.visittuscany.com/site/en/legs/leg-22-passo-cisa-pontremoli/'
  },
  {
    name: 'Giogo di Scarperia', lat: 44.047, lon: 11.3881, kind: 'pass',
    text: 'In the 1400s this was the main route between Florence and Bologna. Merchants and envoys crossed the ridge on a track too rough for carriages.',
    source: 'Tutta Toscana · Three passes of the Mugello',
    url: 'https://tuttatoscana.net/storia-e-microstoria-2/le-comunicazioni-transappenniniche-attraverso-tre-passi-del-mugello/'
  },
  {
    name: 'Cinquemiglia crossing', lat: 41.878, lon: 14.0091, kind: 'pass',
    text: 'Wind could whip up enough snow to hide the way across this high plateau in Abruzzo. Soldiers marching towards L’Aquila died here in March 1529.',
    source: 'Regione Abruzzo · The roads of the shepherds',
    url: 'https://abruzzoturismo.it/it/magazine/stretto-al-mio-seno-liperdulia-lungo-le-vie-dei-tratturi'
  }
];

// Water that has since been drained or silted up, drawn by waters.js.
for (const name of ['Lake Fucino','Po Delta','Pontine Marshes','Chiana Marshes','Lake Bientina']) {
  const {label:[lon,lat],text,source,url}=periodWaters.find(water=>water.name===name);
  landscapes.push({name,lat,lon,kind:'water',text,source,url});
}
