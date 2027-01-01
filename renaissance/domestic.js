const domesticExchanges = [
  {
    year:1442, home:'Florence', city:'Milan', lat:45.47, lon:9.18, kind:'technology',
    title:'A contract for silk weaving',
    text:'Milanese artisans already made silk ribbons, cords and purses. To introduce the weaving of luxury silks, Duke Filippo Maria Visconti contracted with Pietro di Bartolo of Florence.',
    source:'Business History Review · Silk Manufacturing in Renaissance Italy',
    url:'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE',
    direction:'link', flow:'Pietro di Bartolo'
  },
  {
    year:1452, home:'Venice', city:'Milan', lat:45.47, lon:9.18, kind:'finance',
    title:'A banker for the Milan branch',
    text:'Pigello Portinari, who had worked for the Medici in Venice, went to Milan to open a branch of their bank. Duke Francesco Sforza and Cosimo de’ Medici had agreed on the plan.',
    source:'Treccani · Pigello Portinari',
    url:'https://www.treccani.it/enciclopedia/pigello-portinari_(Dizionario-Biografico)/',
    direction:'out', flow:'Pigello Portinari'
  },
  {
    year:1460, home:'Padua', city:'Mantua', lat:45.15, lon:10.8, kind:'art',
    title:'A painter’s terms at court',
    text:'Andrea Mantegna moved his household from Padua to Mantua to work for Ludovico Gonzaga. The terms: fifteen ducats a month, lodgings, travel expenses and a yearly supply of grain and firewood.',
    source:'Treccani · Andrea Mantegna',
    url:'https://www.treccani.it/enciclopedia/andrea-mantegna_(Dizionario-Biografico)/',
    direction:'out', flow:'Andrea Mantegna'
  },
  {
    year:1473, home:'Florence', city:'Siena', lat:43.32, lon:11.35, kind:'art',
    title:'Florentine builders on the Via de’ Banchi',
    text:'Giuliano da Maiano began a palace in Siena for the banker Ambrogio Spannocchi. The workers came from Florence, and so did the building materials.',
    source:'Treccani · Giuliano da Maiano',
    url:'https://www.treccani.it/enciclopedia/giuliano-da-maiano_(Dizionario-Biografico)/',
    direction:'out', flow:'Builders and materials'
  },
  {
    year:1473, home:'Naples', city:'Ferrara', lat:44.83, lon:11.58, kind:'life',
    title:'A wedding procession across Italy',
    text:'Eleonora of Aragon left Naples on 24 May to marry Ercole d’Este. Her party stopped in Rome, Siena and Florence before reaching Ferrara on 3 July.',
    source:'Treccani · Eleonora d’Aragona',
    url:'https://www.treccani.it/enciclopedia/eleonora-d-aragona-duchessa-di-ferrara_(Dizionario-Biografico)/',
    direction:'out', flow:'Eleonora of Aragon'
  },
  {
    year:1475, home:'Milan', city:'Ferrara', lat:44.83, lon:11.58, kind:'farm',
    title:'A gift of rice for the Este court',
    text:'Galeazzo Maria Sforza, duke of Milan, sent Ercole d’Este, duke of Ferrara, twelve sacks of rice, with praise for its qualities.',
    source:'Polesine · Rice in the Po Delta',
    url:'https://rovigosegreta.it/en/stories/riso-del-delta-del-po',
    direction:'out', flow:'Twelve sacks of rice'
  },
  {
    year:1475, home:'Verona', city:'Venice', lat:45.45, lon:12.35, kind:'finance',
    title:'Verona contributes to Venice’s war costs',
    text:'Verona paid again towards Venice’s war with the Ottomans. Its subsidies of 1473 and 1475 together came to 16,000 ducats.',
    source:'Treccani · Storia di Venezia, La finanza pubblica',
    url:'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/',
    direction:'out', flow:'War subsidies'
  },
  {
    year:1481, home:'Florence', city:'Rome', lat:41.9, lon:12.48, kind:'art',
    title:'Botticelli paints the Sistine Chapel walls',
    text:'The pope summoned Sandro Botticelli from Florence to Rome. On the walls of the Sistine Chapel he painted episodes from the life of Moses and the temptations of Christ.',
    source:'National Gallery · Sandro Botticelli',
    url:'https://www.nationalgallery.org.uk/artists/sandro-botticelli',
    direction:'out', flow:'Sandro Botticelli'
  },
  {
    year:1485, home:'Florence', city:'Naples', lat:40.85, lon:14.28, kind:'technology',
    title:'A military architect for Naples',
    text:'Alfonso, duke of Calabria, asked for a military architect. Lorenzo de’ Medici sent Giuliano da Maiano to Naples, where his work included the Porta Capuana, a city gate flanked by two round towers.',
    source:'Treccani · Giuliano da Maiano',
    url:'https://www.treccani.it/enciclopedia/giuliano-da-maiano_(Dizionario-Biografico)/',
    direction:'out', flow:'Giuliano da Maiano'
  },
  {
    year:1487, home:'Viterbo', city:'Rome', lat:41.9, lon:12.48, kind:'finance',
    title:'An apprentice changes banks',
    text:'Agostino Chigi trained in his father’s banks in Siena and Viterbo. Around 1487 his father sent him to Rome to finish his apprenticeship at the bank of Ambrogio Spannocchi.',
    source:'Treccani · Agostino Chigi',
    url:'https://www.treccani.it/enciclopedia/agostino-chigi_%28Dizionario-Biografico%29/',
    direction:'out', flow:'Agostino Chigi'
  },
  {
    year:1488, home:'Padua', city:'Venice', lat:45.45, lon:12.35, kind:'letters',
    title:'A graduation speech in print',
    text:'At a relative’s graduation in Padua in 1487, Cassandra Fedele gave a Latin speech in praise of the arts and sciences. It was printed in Venice in January, then in Nuremberg in 1489 and Modena in 1494.',
    source:'Treccani · Cassandra Fedele',
    url:'https://www.treccani.it/enciclopedia/cassandra-fedele_(Dizionario-Biografico)/',
    direction:'out', flow:'Fedele’s Latin oration'
  },
  {
    year:1494, home:'Padua', city:'Venice', lat:45.45, lon:12.35, kind:'technology',
    title:'A type cutter joins the Aldine press',
    text:'In Padua, Francesco Griffo cut punches for Gothic type. By 1494 he had moved to Venice, where he began cutting Roman type for Aldus Manutius, drawing on the lettering of ancient inscriptions.',
    source:'Treccani · Francesco Griffo',
    url:'https://www.treccani.it/enciclopedia/francesco-griffo_(Dizionario-Biografico)/',
    direction:'out', flow:'Francesco Griffo'
  },
  {
    year:1500, home:'Milan', city:'Rome', lat:41.9, lon:12.48, kind:'art',
    title:'Bramante’s first Roman cloister',
    text:'According to Giorgio Vasari, Donato Bramante left Milan for Rome before the Jubilee of 1500. In August 1500 a stonecutter agreed to make eight square columns to Bramante’s design for Santa Maria della Pace.',
    source:'Treccani · Donato Bramante',
    url:'https://www.treccani.it/enciclopedia/donato-bramante_(Dizionario-Biografico)/',
    direction:'out', flow:'Donato Bramante'
  },
  {
    year:1500, home:'Bologna', city:'Rome', lat:41.9, lon:12.48, kind:'science',
    title:'A student lectures in Rome',
    text:'Nicolaus Copernicus, who had studied canon law and astronomy in Bologna, came to Rome for the Jubilee. He lectured there on mathematics and astronomy, and on 6 November observed a lunar eclipse.',
    source:'MacTutor · University of St Andrews',
    url:'https://mathshistory.st-andrews.ac.uk/Biographies/Copernicus/',
    direction:'out', flow:'Nicolaus Copernicus'
  },
  {
    year:1501, home:'Florence', city:'Bologna', lat:44.5, lon:11.33, kind:'science',
    title:'Pacioli teaches in Bologna',
    text:'Luca Pacioli left his geometry lectures in Florence to teach at the University of Bologna in 1501–1502. There he worked with the mathematician Scipione del Ferro.',
    source:'MacTutor · University of St Andrews',
    url:'https://mathshistory.st-andrews.ac.uk/Biographies/Pacioli/',
    direction:'out', flow:'Luca Pacioli'
  },
  {
    year:1511, home:'Venice', city:'Rome', lat:41.9, lon:12.48, kind:'art',
    title:'A banker brings a Venetian painter to Rome',
    text:'Agostino Chigi brought Sebastiano del Piombo to Rome from Venice, where the painter had trained. In his new city Sebastiano became Michelangelo’s friend and protégé.',
    source:'National Gallery · Sebastiano del Piombo',
    url:'https://www.nationalgallery.org.uk/artists/sebastiano-del-piombo',
    direction:'out', flow:'Sebastiano del Piombo'
  }
];
