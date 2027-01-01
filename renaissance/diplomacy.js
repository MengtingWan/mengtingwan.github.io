// Seats locate the two parties shown, not the venue or every member of a league.
// Years are inclusive. A league's founding treaty alone says nothing about its duration.
const diplomaticRecords = (()=>{
  function treaty(stop,a,b,parties,title,text) {
    const [record]=selectedRecords('Diplomacy',[stop]);
    const {year,source,url}=record;
    return {from:year,to:year,kind:'Treaty',a,b,parties,title,text:text||record.text,source,url};
  }
  const mission=cityConnections.find(m=>m.home==='Florence' && m.city==='Avignon' && m.year===1376);
  const peace=cityConnections.find(m=>m.home==='Venice' && m.city==='Istanbul' && m.year===1479 && m.kind==='treaty');
  const lorenzo={
    source:'Treccani · Lorenzo de’ Medici',
    url:'https://www.treccani.it/enciclopedia/lorenzo-de-detto-il-magnifico-medici_(Dizionario-di-Storia)/'
  };
  const league={
    source:'EBSCO · Holy League of 1684–1699',
    url:'https://www.ebsco.com/research-starters/history/holy-league-1684-1699/'
  };

  return [
    treaty(['Caltabellotta',1302],'Naples','Palermo','Angevin Naples and Aragonese Sicily','Peace of Caltabellotta',
      'The peace ending the War of the Sicilian Vespers let Frederick of Aragon keep Sicily for life, then promised it back to the Angevins. They never got it.'),
    {from:mission.year,to:mission.year,kind:'Encounter',a:mission.home,b:mission.city,
      parties:'Republic of Florence and the papacy',title:mission.title,
      text:'Catherine of Siena went to Gregory XI’s court at Avignon as an unofficial mediator. She failed to secure peace for Florence.',
      source:'Britannica · Catherine of Siena',url:'https://www.britannica.com/biography/Saint-Catherine-of-Siena'},
    {from:1378,to:1381,kind:'War',a:'Genoa',b:'Venice',
      parties:'Republic of Genoa and Republic of Venice',title:'War of Chioggia',
      text:'In 1379 the Genoese captured Chioggia, inside Venice’s own lagoon. Venice took the town back in 1380, a year before the peace.',
      source:"Treccani · Chioggia",url:'https://www.treccani.it/enciclopedia/chioggia_%28Enciclopedia-Italiana%29/'},
    treaty(['Turin',1381],'Genoa','Venice','Republic of Genoa and Republic of Venice','Peace of Turin'),
    {from:1431,to:1433,kind:'War',a:'Florence',b:'Milan',
      parties:'Republic of Florence and Duchy of Milan',title:'War against the Visconti',
      text:'Florence and Venice went back to war with Filippo Maria Visconti, duke of Milan. At Ferrara he agreed to stay out of Tuscan politics.',
      source:'Treccani · Filippo Maria Visconti',url:'https://www.treccani.it/enciclopedia/filippo-maria-visconti-duca-di-milano/'},
    treaty(['Lodi',1454],'Milan','Venice','Duchy of Milan and Republic of Venice','Peace of Lodi'),
    {from:1454,to:1454,kind:'Treaty',a:'Florence',b:'Milan',
      parties:'Republic of Florence and Duchy of Milan',title:'The Italian League takes shape',
      text:'Florence, Milan and Venice followed the peace at Lodi with a defensive league. Former enemies now promised to protect the settlement together.',
      source:'Treccani · Lega italica',url:'https://www.treccani.it/enciclopedia/lega-italica/'},
    {from:1478,to:1480,kind:'War',a:'Florence',b:'Naples',
      parties:'Republic of Florence and Kingdom of Naples',title:'War after the Pazzi conspiracy',
      text:'After the attack on the Medici, King Ferdinand of Naples backed Pope Sixtus IV in war against Florence. Milan and Venice supported Florence.',
      ...lorenzo},
    {from:peace.year,to:peace.year,kind:'Treaty',a:peace.home,b:peace.city,
      parties:'Republic of Venice and Ottoman Empire',title:'Peace of Constantinople',
      text:peace.text,source:peace.source,url:peace.url},
    {from:1479,to:1479,kind:'Encounter',a:'Florence',b:'Naples',
      parties:'Republic of Florence and Kingdom of Naples',title:'Lorenzo goes to Naples',
      text:'In December Lorenzo de’ Medici went to Naples to negotiate with his enemy, King Ferdinand. By the time he returned in 1480, the king had broken with the pope.',
      ...lorenzo},
    {from:1482,to:1484,kind:'Alliance',a:'Florence',b:'Naples',
      parties:'Republic of Florence and Kingdom of Naples',title:'Allies in the war over Ferrara',
      text:'Florence and Naples now fought on the same side, joining Milan to support Duke Ercole d’Este of Ferrara against Venice.',
      ...lorenzo},
    {from:1495,to:1495,kind:'Treaty',a:'Milan',b:'Venice',
      parties:'Duchy of Milan and Republic of Venice',title:'League of Venice',
      text:'Ludovico Sforza and Venice joined the pope, Spain and Maximilian against Charles VIII of France. The league’s army met Charles at Fornovo as he returned from Naples.',
      source:'Treccani · Fornovo di Taro',url:'https://www.treccani.it/enciclopedia/fornovo-di-taro_(Enciclopedia-Italiana)/'},
    {from:1511,to:1511,kind:'Treaty',a:'Rome',b:'Venice',
      parties:'Papal States and Republic of Venice',title:'Julius II changes sides',
      text:'Julius II had joined the League of Cambrai to fight Venice. Now he made a Holy League with Spain and Venice to fight France.',
      source:'Treccani · Giulio II',url:'https://www.treccani.it/enciclopedia/giulio-ii_%28Dizionario-di-Storia%29/'},
    {from:1526,to:1526,kind:'Treaty',a:'Rome',b:'Paris',
      parties:'Papal States and Kingdom of France',title:'League of Cognac',
      text:'Pope Clement VII and Francis I of France joined Milan and Venice in a league against Emperor Charles V.',
      source:'Treccani · Lega di Cognac',url:'https://www.treccani.it/enciclopedia/lega-di-cognac_%28Dizionario-di-Storia%29/'},
    {from:1571,to:1573,kind:'Alliance',a:'Rome',b:'Venice',
      parties:'Papal States and Republic of Venice',title:'The Holy League at Lepanto',
      text:'Venice, Spain and the pope formed the league whose fleet defeated the Ottomans at Lepanto. Venice made a separate peace with the sultan, ending the alliance.',
      source:'Treccani · Lepanto',url:'https://www.treccani.it/enciclopedia/lepanto/'},
    {from:1645,to:1669,kind:'War',a:'Venice',b:'Istanbul',
      parties:'Republic of Venice and Ottoman Empire',title:'War over Crete',
      text:'Ottoman forces landed on Venetian Crete in 1645. Candia, today’s Heraklion, held out through two decades of siege before it fell.',
      source:'Treccani · Guerra di Candia',url:'https://www.treccani.it/enciclopedia/guerra-di-candia_%28Dizionario-di-Storia%29/'},
    {from:1684,to:1699,kind:'Alliance',a:'Venice',b:'Vienna',
      parties:'Republic of Venice and the Habsburg monarchy',title:'A new Holy League',
      text:'Venice joined Emperor Leopold I and the Polish king in a league against the Ottomans. While imperial forces retook Buda, Venice fought for the Morea in southern Greece.',
      ...league},
    {from:1685,to:1685,kind:'Encounter',a:'Genoa',b:'Paris',
      parties:'Republic of Genoa and Kingdom of France',title:'The doge at Versailles',
      text:'A year after the French bombarded Genoa, the city’s doge and four senators went to Versailles to apologise. Louis XIV received them in the Hall of Mirrors.',
      source:'Château de Versailles · Réception du doge de Gênes',url:'https://www.chateauversailles.fr/decouvrir/histoire/grandes-dates/reception-doge-genes'},
    {from:1699,to:1699,kind:'Treaty',a:'Venice',b:'Istanbul',
      parties:'Republic of Venice and Ottoman Empire',title:'Peace of Karlowitz',
      text:'The settlement at Karlowitz confirmed Venetian control of the Morea and parts of the Dalmatian coast.',
      ...league},
    {from:1713,to:1713,kind:'Treaty',a:'Turin',b:'Madrid',
      parties:'Duchy of Savoy and Kingdom of Spain',title:'Sicily changes hands at Utrecht',
      text:'Victor Amadeus II of Savoy received Sicily from Spain, and with it the title of king. The treaty also recognised his right to the Spanish throne if Philip V’s line died out.',
      source:'Treccani · Utrecht',url:'https://www.treccani.it/enciclopedia/utrecht_(Enciclopedia-Italiana)/'},
    {from:1714,to:1718,kind:'War',a:'Venice',b:'Istanbul',
      parties:'Republic of Venice and Ottoman Empire',title:'War over the Morea',
      text:'War over the Morea spread to Corfu. In 1716 the Venetian garrison held out until the Ottoman besiegers withdrew.',
      source:'Treccani · Andrea Pisani',url:'https://www.treccani.it/enciclopedia/andrea-pisani/'},
    treaty(['Tolentino',1797],'Rome','Paris','Papal States and French Republic','Treaty of Tolentino'),
    treaty(['Venice',1797,'Campo Formio'],'Paris','Vienna','French Republic and Habsburg monarchy','Treaty of Campo Formio')
  ];
})();
