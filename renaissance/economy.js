const economy = [
  {
    year: 1306, city: 'Venice', kind: 'work',
    title: 'Wool looms return to the city',
    text: 'Since 1272 Venice had confined wool weaving to the island of Torcello. Now it let weavers work in the city again, though mills on the mainland still helped thicken and finish the cloth.',
    source: 'Treccani · Storia di Venezia, Industria e artigianato',
    url: 'https://www.treccani.it/enciclopedia/industria-e-artigianato_%28Storia-di-Venezia%29/'
  },
  {
    year: 1343, city: 'Florence', kind: 'finance',
    title: 'The Peruzzi bank goes under',
    text: 'The Peruzzi had lent to the kings of England and Naples, who proved hard to collect from. How far their debts ruined the firm is disputed. Other Florentine firms fell too.',
    source: 'Treccani · Peruzzi',
    url: 'https://www.treccani.it/enciclopedia/peruzzi/'
  },
  {
    year: 1376, city: 'Lucca', kind: 'work',
    title: 'Weaving tools must stay in Lucca',
    text: 'Lucca’s merchants wanted no rival silk workshops springing up abroad. Their statutes forbade anyone to take even the tools for weaving silk out of the district.',
    source: 'Business History Review · Silk Manufacturing in Renaissance Italy',
    url: 'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE'
  },
  {
    year: 1397, city: 'Florence', kind: 'finance',
    title: 'The Medici move their bank to Florence',
    text: 'Giovanni di Bicci de’ Medici moved his bank’s headquarters from Rome to Florence. Rome remained the prize branch: through 1420, business with the papal court helped it earn over half the bank’s profits.',
    source: 'Treccani · Giovanni di Bicci de’ Medici',
    url: 'https://www.treccani.it/enciclopedia/giovanni-di-bicci-de-medici_res-0d7a7119-9b6c-11e6-9e53-00271042e8d9_%28Dizionario-Biografico%29/'
  },
  {
    year: 1411, city: 'Florence', kind: 'work',
    title: 'Silk gets its own rules',
    text: 'Silk merchants shared the guild of Por Santa Maria with several other trades. Now it gave the silk business rules of its own, including how employers were to deal with workers.',
    source: 'Business History Review · Silk Manufacturing in Renaissance Italy',
    url: 'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE'
  },
  {
    year: 1421, city: 'Livorno', kind: 'trade',
    title: 'Florence buys two ports',
    text: 'Florence bought Livorno and neighboring Porto Pisano from Genoa. Under its new owners, the small settlement of Livorno gained statutes of its own and generous tax privileges.',
    source: 'Treccani · Livorno',
    url: 'https://www.treccani.it/enciclopedia/livorno/'
  },
  {
    year: 1427, city: 'Florence', kind: 'finance',
    title: 'What did a Florentine household own?',
    text: 'The city’s tax survey found no assessable wealth in 1,431 households. At the other end of the ledger, just 137 households held nearly 30 percent of all the wealth assessed.',
    source: 'George Mason University · Florence Catasto of 1427',
    url: 'https://chnm.gmu.edu/worldhistorysources/r/89/index.html'
  },
  {
    year: 1430, city: 'Genoa', kind: 'trade',
    title: 'The sale of Anexia',
    text: 'Angelo Imperiale sold Anexia, a Circassian woman of about twenty who had belonged to his late wife. The contract of 25 October set her price at 120 lire. Genoese merchants shipped enslaved people from the Black Sea through their port at Caffa.',
    source: 'Teaching Medieval Slavery · Slave Sale Contracts from Genoa',
    url: 'https://medievalslavery.org/europe/slave-sale-contracts-from-genoa/'
  },
  {
    year: 1442, city: 'Milan', kind: 'work',
    title: 'From silk ribbons to brocade',
    text: 'Milanese artisans already made silk purses, cords and ribbons. Duke Filippo Maria Visconti wanted luxury fabrics too, so contracted with a Florentine, Pietro di Bartolo, to bring the weaving to Milan.',
    source: 'Business History Review · Silk Manufacturing in Renaissance Italy',
    url: 'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE'
  },
  {
    year: 1452, city: 'Genoa', kind: 'work',
    title: 'A fine for taking silk skills abroad',
    text: 'The weaver Urbano Trincherio came back from Catalonia to fetch equipment for his companions. Genoa threatened a 400-ducat fine for silk workers who left or exported tools without permission. Anyone who helped them risked the same.',
    source: 'Business History Review · Silk Manufacturing in Renaissance Italy',
    url: 'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE'
  },
  {
    year: 1459, city: 'Ancona', kind: 'trade',
    title: 'A merchant’s virtues carved in stone',
    text: 'Giorgio da Sebenico finished the façade of the merchants’ hall in stone from across the Adriatic. Its four statues reminded traders of the virtues expected of them: hope, fortitude, justice and charity.',
    source: 'Ancona Cultura · Loggia dei Mercanti',
    url: 'https://www.comuneancona.it/ankonline/cultura/loggia-dei-mercanti/'
  },
  {
    year: 1459, city: 'Venice', kind: 'work',
    title: 'Eighty women making and mending sails',
    text: 'Touring the Arsenal, Jean de Chambes saw a shipyard divided by task. He counted eighty women making and repairing sails. Elsewhere in the yard, forty or fifty men worked on nothing but oars.',
    source: 'Treccani · Storia di Venezia, Industria e artigianato',
    url: 'https://www.treccani.it/enciclopedia/industria-e-artigianato_%28Storia-di-Venezia%29/'
  },
  {
    year: 1462, city: 'Civitavecchia', lat: 42.09, lon: 11.79, kind: 'trade',
    title: 'A port for the pope’s alum',
    text: 'Giovanni di Castro and two partners agreed to supply the papal treasury with alum from Tolfa, a mineral prized by cloth dyers. Hauling it to storage at Civitavecchia earned them a separate fee.',
    source: 'Treccani · Giovanni di Castro',
    url: 'https://www.treccani.it/enciclopedia/giovanni-di-castro_(Dizionario-Biografico)/'
  },
  {
    year: 1475, city: 'Verona', kind: 'finance',
    title: 'Verona helps pay for Venice’s war',
    text: 'At war with the Ottomans, Venice looked inland for money. Verona’s two contributions, one in 1473 and another this year, came to 16,000 ducats between them.',
    source: 'Treccani · Storia di Venezia, La finanza pubblica',
    url: 'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/'
  },
  {
    year: 1482, city: 'Venice', kind: 'finance',
    title: 'New loans for the war with Ferrara',
    text: 'Venice already owed more than eight million ducats when it went to war with Ferrara. The Senate put the new loans into a separate fund, the Monte Nuovo, and promised to repay them when the fighting ended.',
    source: 'Treccani · Storia di Venezia, La finanza pubblica',
    url: 'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/'
  },
  {
    year: 1494, city: 'Rome', kind: 'trade',
    title: 'Grain for the papal city',
    text: 'On August 23, Agostino Chigi arranged for 500 moggi of grain to be carried to Rome for Pope Alexander VI. The future banking magnate was then overseeing goods for the tax authorities.',
    source: 'Treccani · Agostino Chigi',
    url: 'https://www.treccani.it/enciclopedia/agostino-chigi_%28Dizionario-Biografico%29/'
  },
  {
    year: 1496, city: 'Venice', kind: 'trade',
    title: 'Merchants find money for two convoys',
    text: 'Despite heavy taxes, Venetian merchants sent cargoes worth 220,000 ducats toward Alexandria and another 120,000 toward Beirut. The sums caught the eye of the chronicler Domenico Malipiero.',
    source: 'Treccani · Storia di Venezia, La finanza pubblica',
    url: 'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/'
  },
  {
    year: 1498, city: 'Genoa', kind: 'finance',
    title: 'A lira you could hold',
    text: 'People had long reckoned prices in lire without ever holding a single lira coin. Genoa now struck one of its own, following Venice in 1472 and Milan in 1474.',
    source: 'Treccani · Lira',
    url: 'https://www.treccani.it/enciclopedia/lira/'
  },
  {
    year: 1498, city: 'Venice', kind: 'finance',
    title: 'One month’s bill for the army',
    text: 'In November alone the Venetian army cost 85,000 ducats. Most of the money was spent outside Venetian territory, so merchants at home saw little of it return across their counters.',
    source: 'Treccani · Storia di Venezia, La finanza pubblica',
    url: 'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/'
  },
  {
    year: 1500, when: 'Early 1500s', city: 'Genoa', kind: 'work',
    title: 'Silk looms in Genoa and along the coast',
    text: 'One estimate for the early sixteenth century gives Lucca 2,500 silk looms and Florence 1,000. Genoa has about 5,000, but that figure takes in the Ligurian coast as well as the city.',
    source: 'Business History Review · Silk manufacturing',
    url: 'https://www.cambridge.org/core/journals/business-history-review/article/big-business-for-firms-and-states-silk-manufacturing-in-renaissance-italy/D7EFF53A5E2245FCDCE93BC05592CEDE'
  },
  {
    year: 1500, city: 'Tolfa', lat: 42.15, lon: 11.94, kind: 'work',
    title: 'A banker takes on neglected mines',
    text: 'On Christmas Eve, Agostino Chigi secured a twelve-year contract to extract and sell alum from the neglected mines of Tolfa. The Sienese banking family Spannocchi took a 40 percent stake in the venture.',
    source: 'Treccani · Agostino Chigi',
    url: 'https://www.treccani.it/enciclopedia/agostino-chigi_%28Dizionario-Biografico%29/'
  },
  {
    year: 1501, city: 'Venice', kind: 'trade',
    title: 'News from Lisbon alarms the Rialto',
    text: 'Letters from Portugal confirmed that ships had brought spices to Lisbon around southern Africa. In Venice, where traders depended on supplies through Egypt and Syria, the merchant Girolamo Priuli recorded the alarm.',
    source: 'Treccani · Storia di Venezia, L’economia',
    url: 'https://www.treccani.it/enciclopedia/l-economia_%28Storia-di-Venezia%29/'
  },
  {
    year: 1502, city: 'Rome', kind: 'finance',
    title: 'Father and son fund a Roman bank',
    text: 'Agostino Chigi and his father each put 3,250 ducats into the newly constituted Chigi bank, and a third partner, Francesco Tommasi, added 1,500. Among those who came to the young banker for loans was Pope Alexander VI.',
    source: 'Treccani · Agostino Chigi',
    url: 'https://www.treccani.it/enciclopedia/agostino-chigi_%28Dizionario-Biografico%29/'
  },
  {
    year: 1510, city: 'Cetona', lat: 42.97, lon: 11.90, kind: 'trade',
    title: 'A banker goes into general merchandise',
    text: 'In November, Agostino Chigi joined Virgilio Turamini and Mariano Marsili to sell goods of every kind in Cetona. A banker to popes could still see business in a small Tuscan town.',
    source: 'Treccani · Agostino Chigi',
    url: 'https://www.treccani.it/enciclopedia/agostino-chigi_%28Dizionario-Biografico%29/'
  },
  {
    year: 1520, city: 'Venice', kind: 'work',
    title: 'Which cloth deserved Venetian scarlet?',
    text: 'Trade officials reserved the city’s famous scarlet dye for certain grades of Venetian woolens and imported western cloth. Dyers of cheaper fabrics had to use simpler methods or ask for special permission.',
    source: 'Treccani · Storia di Venezia, Industria e artigianato',
    url: 'https://www.treccani.it/enciclopedia/industria-e-artigianato_%28Storia-di-Venezia%29/'
  },
  {
    year: 1521, city: 'Venice', kind: 'finance',
    title: 'Interest payments run 43 years late',
    text: 'Venice was still paying interest due in 1478 on its older public debt, the Monte Vecchio. Investors in the newer Monte Nuovo fared worse: their interest had stopped altogether in 1510.',
    source: 'Treccani · Storia di Venezia, La finanza pubblica',
    url: 'https://www.treccani.it/enciclopedia/la-finanza-pubblica-dal-prestito-all-imposta_%28Storia-di-Venezia%29/'
  },
  {
    year: 1533, city: 'Venice', kind: 'work',
    title: 'Cheap credit for shipbuilders',
    text: 'To get merchant ships built, Venice offered builders subsidies and loans on unusually favorable terms. The republic had tried the same remedy in 1502 and would try it twice more before the century was out.',
    source: 'Treccani · Storia di Venezia, L’economia',
    url: 'https://www.treccani.it/enciclopedia/l-economia_%28Storia-di-Venezia%29/'
  },
  {
    year: 1539, city: 'Naples', kind: 'finance',
    title: 'A pledge instead of interest',
    text: 'The new Monte della Pietà lent money without interest to people who could leave an object as security. A public bank later grew out of the charity.',
    source: 'Financial History Review · Public banks in the Kingdom of Naples',
    url: 'https://www.cambridge.org/core/services/aop-cambridge-core/content/view/A06FF1A9A98DA3F923A4D8504A11D9B7/S0968565000000354a.pdf/the-utilisation-of-human-resources-in-banking-during-the-eighteenth-century-the-case-of-public-banks-in-the-kingdom-of-naples1.pdf'
  },
  {
    year: 1540, city: 'Perugia', kind: 'finance',
    title: 'The Salt War costs Perugia its freedom',
    text: 'A dispute over the papal salt tax ended with the pope’s son besieging Perugia. The city surrendered. Some old offices survived, but power now lay with the pope’s representative.',
    source: 'Treccani · Enciclopedia machiavelliana, Perugia',
    url: 'https://www.treccani.it/enciclopedia/perugia_%28Enciclopedia-machiavelliana%29/'
  },
  {
    year: 1542, city: 'Palermo', kind: 'finance',
    title: 'A family bank lasts just two years',
    text: 'Carlo, Tommaso and Alfonso Accascina had opened a bank together in 1540. A crisis among Sicily’s private banks brought it down, and the brothers turned increasingly to jobs in city government.',
    source: 'Treccani · Accascina',
    url: 'https://www.treccani.it/enciclopedia/accascina_(Dizionario-Biografico)/'
  },
  {
    year: 1543, city: 'Genoa', kind: 'trade',
    title: 'A beacon at the harbor entrance',
    text: 'Genoa rebuilt the Lanterna, the lighthouse marking the approach to its busy port. The builders had a head start: the rock beneath the tower already rose forty meters above the sea.',
    source: 'Visit Genoa · Lanterna',
    url: 'https://www.visitgenoa.it/en/node/22048'
  },
  {
    year: 1546, city: 'Florence', kind: 'work',
    title: 'Flemish masters for a Tuscan workshop',
    text: 'Cosimo I founded a tapestry workshop in Florence. Two specialists from Flanders, Jan Rost and Nicolas Karcher, took charge of the looms.',
    source: 'Treccani · Firenze, Manifattura d’arazzi',
    url: 'https://www.treccani.it/enciclopedia/firenze/'
  },
  {
    year: 1552, city: 'Palermo', kind: 'finance',
    title: 'An income from the meat tax',
    text: 'Carlo Accascina bought the right to fifty onze a year from Palermo’s tax receipts, including the levy on meat. Three years later he left that income to his brother Alfonso.',
    source: 'Treccani · Accascina',
    url: 'https://www.treccani.it/enciclopedia/accascina_(Dizionario-Biografico)/'
  },
  {
    year: 1577, city: 'Turin', kind: 'finance',
    title: 'From Spain’s debts to Savoy’s salt tax',
    text: 'The duke of Savoy consulted Genoese banker Negrone Di Negro about reorganizing the salt tax. Di Negro had entered the duke’s service after Spain’s default in 1557 cost him some 100,000 scudi.',
    source: 'Treccani · Negrone Di Negro',
    url: 'https://www.treccani.it/enciclopedia/negrone-di-negro_(Dizionario-Biografico)/'
  },
  {
    year: 1579, city: 'Piacenza', kind: 'finance',
    title: 'A fair without merchandise',
    text: 'Exchange fairs dominated by Genoese bankers came to Piacenza. These fairs sold no goods: Italian bankers met to arrange loans and set bills of exchange against one another. Their reach was international until Amsterdam took their place in the seventeenth century.',
    source: 'Treccani · Fiera',
    url: 'https://www.treccani.it/enciclopedia/fiera_%28Dizionario-di-Storia%29/'
  },
  {
    year: 1585, city: 'Naples', kind: 'trade',
    title: 'A deadly rise in the price of grain',
    text: 'When grain prices rose, Neapolitans turned on Giovan Vincenzo Starace, the official meant to represent ordinary people in city government. Protesters killed him in the uprising.',
    source: 'Treccani · Giovan Vincenzo Starace',
    url: 'https://www.treccani.it/enciclopedia/giovan-vincenzo-starace/'
  },
  {
    year: 1587, city: 'Venice', kind: 'finance',
    title: 'A public bank for the Rialto',
    text: 'War over Cyprus and the plague that followed had strained Venice’s private banks. A public one, the Banco della Piazza di Rialto, now took on the job of settling payments between merchants.',
    source: 'Treccani · Storia di Venezia, L’economia',
    url: 'https://www.treccani.it/enciclopedia/l-economia_%28Storia-di-Venezia%29/'
  },
  {
    year: 1597, city: 'Sassari', kind: 'trade',
    title: 'Grain set aside for a bad year',
    text: 'Builders began the first wing of Sassari’s Frumentaria, a granary for wheat bought at controlled prices. The city could draw on the reserve in wartime or famine.',
    source: 'Sardegna Cultura · Palazzo della Frumentaria',
    url: 'https://www.sardegnacultura.it/index.php/articolo/sassari-palazzo-della-frumentaria'
  },
  {
    year: 1604, city: 'Livorno', kind: 'work',
    title: 'Locked in at night',
    text: 'Ferdinando I’s prison for galley rowers, the Bagno, was finished. When the galleys were in port, enslaved Muslims could work in Livorno’s taverns and workshops, but had to sleep behind the Bagno’s locked doors. In 1601 they had made up about a fifth of the population.',
    source: 'Benedetta Chizzolini · Enslavement in Early Modern Livorno',
    url: 'https://rosa.uniroma1.it/rosa02/dimensioni_ricerca_storica/article/view/2017'
  },
  {
    year: 1612, city: 'Parma', kind: 'trade',
    title: 'Which cheese could claim Parma’s name?',
    text: 'With similar cheeses competing for buyers, officials of Duke Ranuccio I had the origin put in writing. On August 7 a notary of the ducal treasury drew up a deed naming the places whose cheese counted as Parma’s.',
    source: 'Museo del Parmigiano Reggiano · Storia',
    url: 'https://parmigianoreggiano.museidelcibo.it/prodotto/storia/sviluppo-seicento/'
  },
  {
    year: 1622, city: 'Livorno', kind: 'trade',
    title: 'Sugar buyers switch ports',
    text: 'Venetian trade officials reported that customers from Lombardy, Tuscany, Romagna and the Kingdom of Naples now bought their sugar in Livorno. They had once loaded great quantities of sugar loaves in Venice.',
    source: 'Treccani · Storia di Venezia, Industria e artigianato',
    url: 'https://www.treccani.it/enciclopedia/industria-e-artigianato_%28Storia-di-Venezia%29/'
  },
  {
    year: 1647, city: 'Palermo', kind: 'work',
    title: 'A goldbeater leads a hungry city',
    text: 'Hungry people crowded into Palermo from the countryside. In August, anger over taxes and food supplies helped draw townspeople into revolt against the viceroy, behind Giuseppe d’Alesi, a craftsman who hammered gold into thin sheets.',
    source: 'Treccani · Giuseppe d’Alesi',
    url: 'https://www.treccani.it/enciclopedia/alessi-o-alesi-giuseppe-d_%28Enciclopedia-Italiana%29/'
  },
  {
    year: 1661, city: 'Bologna', kind: 'work',
    title: 'Pork only in the mortadella',
    text: 'Cardinal Girolamo Farnese issued rules for Bologna’s sausage makers. Mixing other meats into mortadella was forbidden: the fraud cheated customers and threatened the city’s reputation.',
    source: 'Consorzio Mortadella Bologna · Qualità garantita dai bandi',
    url: 'https://mortadellabologna.com/magazine/protagonisti-di-un-mito/qualita-garantita-dai-bandi/'
  },
  {
    year: 1719, city: 'Trieste', kind: 'trade',
    title: 'A free port for the Habsburg lands',
    text: 'The Habsburgs declared Trieste a free port. Merchants in the lands along the Danube now had a stronger reason to route their goods through this Adriatic harbor.',
    source: 'Treccani · Trieste',
    url: 'https://www.treccani.it/enciclopedia/trieste/'
  },
  {
    year: 1738, city: 'Naples', kind: 'work',
    title: 'Tapestries for a Bourbon court',
    text: 'Charles of Bourbon founded a tapestry manufactory in Naples. The workshop outlasted his reign in the city and kept its weavers working until 1798.',
    source: 'Treccani · Napoli',
    url: 'https://www.treccani.it/enciclopedia/napoli/'
  },
  {
    year: 1789, city: 'San Leucio', lat: 41.10, lon: 14.33, kind: 'work',
    title: 'A royal experiment in silk and equality',
    text: 'Ferdinand IV established a model community around the silk works at San Leucio, near Caserta. Its founding principle was an unusual one for a king to choose: equality among its members.',
    source: 'Treccani · San Leucio',
    url: 'https://www.treccani.it/enciclopedia/san-leucio/'
  }
];
