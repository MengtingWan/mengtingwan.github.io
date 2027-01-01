const stories = [
  {
    year: 1300, city: 'Rome', theme: 'life',
    title: 'Pilgrims arrive for the first Jubilee',
    text: 'Pope Boniface VIII declared a holy year, and pilgrims flocked to Rome. He intended the next Jubilee to wait a century. Romans later asked for it sooner.',
    source: 'Vatican · Jubilees throughout History',
    url: 'https://www.iubilaeum2025.va/en/giubileo-2025/giubilei-nella-storia.html'
  },
  {
    year: 1310, city: 'Venice', theme: 'power',
    title: 'Venice creates the Council of Ten',
    text: 'Venice formed the Council of Ten to try the people behind a failed plot against the government. The trial ended; the council did not. It gained a permanent role in state security and foreign affairs.',
    source: 'Doge’s Palace · Institutional Chambers',
    url: 'https://palazzoducale.visitmuve.it/en/layout-and-collections/institutional-chambers/2-floor/'
  },
  {
    year: 1339, city: 'Siena', theme: 'culture',
    title: 'A portrait of good government',
    text: 'Ambrogio Lorenzetti finished a series of frescoes in Siena’s town hall. His signs of good government included open shops, artisans at work and people dancing in the street.',
    source: 'Visit Siena · Buon Governo',
    url: 'https://www.visitsiena.it/en/buon-governo'
  },
  {
    year: 1347, city: 'Messina', theme: 'life',
    title: 'Plague arrives by sea',
    text: 'In October, a Sicilian chronicler wrote, twelve Genoese galleys put in at Messina and brought a deadly disease ashore. Anyone who spoke with the crews, he believed, fell ill. No other source gives these details, so how plague first arrived is not certain.',
    source: 'John Aberth · The Black Death in History',
    url: 'https://link.springer.com/chapter/10.1007/978-1-137-10349-9_1'
  },
  {
    year: 1364, city: 'Florence', theme: 'life',
    title: 'Florence permits a trade in enslaved people',
    text: 'Florentine law allowed residents to bring in and sell enslaved people, provided they were not Latin Christians. Two years later the city opened a register of slaves. Of the 357 people entered in it by 1397, 329 were women.',
    source: 'Teaching Medieval Slavery and Captivity · Florentine register',
    url: 'https://medievalslavery.org/europe/source-the-florentine-register-of-slaves/'
  },
  {
    year: 1378, city: 'Florence', theme: 'life',
    title: 'Wool workers demand a voice',
    text: 'Workers without guilds petitioned Florence’s rulers for the right to organize and for fairer taxes. In July they rebelled and put a wool carder, Michele di Lando, at the head of the government.',
    source: 'Britannica · Revolt of the Ciompi',
    url: 'https://www.britannica.com/event/Revolt-of-the-Ciompi'
  },
  {
    year: 1387, city: 'Milan', theme: 'life',
    title: 'Stonecutters wanted for the cathedral',
    text: 'Milan set up a new body to oversee the building of its cathedral. The choice of Candoglia marble over local brick meant searching across Europe for skilled stonecutters and sculptors.',
    source: 'Veneranda Fabbrica del Duomo di Milano',
    url: 'https://www.duomomilano.it/en/art-and-culture/the-cathedral/'
  },
  {
    year: 1395, city: 'Milan', theme: 'power',
    title: 'Milan gets its first duke',
    text: 'Gian Galeazzo Visconti already ruled Milan when he paid King Wenceslas a large sum to be called its duke. The title was hereditary, so his heirs could claim it too.',
    source: 'Britannica · Gian Galeazzo Visconti',
    url: 'https://www.britannica.com/biography/Gian-Galeazzo-Visconti'
  },
  {
    year: 1407, city: 'Genoa', theme: 'life',
    title: 'One bank for Genoa’s debts',
    text: 'Genoa borrowed money from its own citizens through several offices, which it now united as the Casa di San Giorgio. From 1451 the institution controlled the whole of the waterfront palace that still bears its name.',
    source: 'Visit Genoa · Palazzo San Giorgio',
    url: 'https://www.visitgenoa.it/en/palazzo-san-giorgio'
  },
  {
    year: 1420, city: 'Florence', theme: 'culture',
    title: 'Work begins on Brunelleschi’s dome',
    text: 'Work on the dome of Florence’s cathedral began on August 7 with a feast of melons and wine. Over the next sixteen years, builders used perhaps four million bricks to raise two shells, one inside the other.',
    source: 'Opera di Santa Maria del Fiore · The dome',
    url: 'https://duomo.firenze.it/en/opera-magazine/post/5017/august-7-1420-the-start-of-construction-of-the-dome'
  },
  {
    year: 1423, city: 'Venice', theme: 'life',
    title: 'An island for plague patients',
    text: 'The Venetian Senate chose an island in the lagoon for a hospital to isolate people sick with plague. A second island later served a different purpose: quarantine for arrivals who might be carrying the disease.',
    source: 'Lazzaretti Veneziani · Lazzaretto Vecchio',
    url: 'https://lazzarettiveneziani.it/en/lazzaretti/history-lazzaretto-vecchio'
  },
  {
    year: 1445, city: 'Florence', theme: 'life',
    title: 'The Innocenti takes in its first child',
    text: 'On February 5, Agata Smeralda became the first child admitted to the Innocenti hospital. Beneath its covered arcade stood a basin where people could leave infants in the hospital’s care.',
    source: 'Visit Tuscany · From Agata to Plautilla',
    url: 'https://www.visittuscany.com/en/itineraries/florence-through-the-stories-of-the-women/'
  },
  {
    year: 1472, city: 'Siena', theme: 'life',
    title: 'Small loans against a pledge',
    text: 'Siena set up a public lending office called the Monte di Pietà. Residents short of cash could pawn a possession and borrow on fixed terms instead of paying an exorbitant rate.',
    source: 'Banca Monte dei Paschi di Siena · History',
    url: 'https://storia.mps.it/storia.html'
  },
  {
    year: 1478, city: 'Florence', theme: 'power',
    title: 'The Pazzi plot at Sunday Mass',
    text: 'Conspirators attacked the Medici brothers during Mass in Florence’s cathedral. Giuliano died; Lorenzo escaped, wounded. Outside, Florentines rallied to the Medici, and the attempt to seize power failed.',
    source: 'Britannica · Pazzi conspiracy',
    url: 'https://www.britannica.com/event/Pazzi-conspiracy'
  },
  {
    year: 1492, city: 'Ferrara', theme: 'culture',
    title: 'Ferrara plans new streets',
    text: 'Duke Ercole I d’Este brought farmland north of Ferrara inside the city. Under Biagio Rossetti’s supervision, workers marked out broad, straight streets, and the duke encouraged nobles to line them with palaces.',
    source: 'Treccani · Ercole I d’Este',
    url: 'https://www.treccani.it/enciclopedia/ercole-i-d-este-duca-di-ferrara-modena-e-reggio_(Dizionario-Biografico)/'
  },
  {
    year: 1493, city: 'Palermo', theme: 'life',
    title: 'Palermo’s Jews are forced to leave',
    text: 'Ferdinand of Aragon had extended Spain’s expulsion of the Jews to Sicily. By January, Palermo’s Jewish residents, about 5,000 people, had to convert or leave the island. Inquisition records later counted about 170 families of converts in the city.',
    source: 'Encyclopaedia Judaica · Palermo',
    url: 'https://www.jewishvirtuallibrary.org/palermo'
  },
  {
    year: 1494, city: 'Pisa', theme: 'power',
    title: 'Pisa breaks away from Florence',
    text: 'As French armies entered Italy, Pisa reclaimed its independence after nearly nine decades under Florence. The city held out through repeated sieges until the Florentines retook it in 1509.',
    source: 'Britannica · Pisa',
    url: 'https://www.britannica.com/place/Pisa-Italy'
  },
  {
    year: 1494, city: 'Venice', theme: 'life',
    title: 'Bookkeeping goes to press',
    text: 'Luca Pacioli included a lesson on double-entry bookkeeping in a mathematics book printed in Venice. Merchants already kept accounts this way. Pacioli put their methods into print for other readers to learn.',
    source: 'ICAEW · The Earliest Books on Bookkeeping',
    url: 'https://www.icaew.com/library/library-collection/historical-accounting-literature/earliest-books-on-bookkeeping'
  },
  {
    year: 1495, city: 'Naples', theme: 'power',
    title: 'A French king enters Naples',
    text: 'Charles VIII of France entered Naples in February almost unopposed and claimed the throne. By May, a new alliance against him had sent him north again with part of his army.',
    source: 'EBSCO · Charles VIII of France Invades Italy',
    url: 'https://www.ebsco.com/research-starters/history/charles-viii-france-invades-italy/'
  },
  {
    year: 1497, city: 'Bologna', theme: 'culture',
    title: 'Copernicus watches a star disappear',
    text: 'On March 9, Nicolaus Copernicus watched the Moon pass in front of the star Aldebaran. He had come to Bologna to study church law, but he rented rooms from an astronomy professor.',
    source: 'University of St Andrews · MacTutor',
    url: 'https://mathshistory.st-andrews.ac.uk/Biographies/Copernicus/'
  },
  {
    year: 1499, city: 'Milan', theme: 'power',
    title: 'French forces take Milan',
    text: 'Louis XII of France claimed Milan through his family ties to its former dukes. He found allies in Venice and among Milanese tired of Duke Ludovico Sforza’s taxes. The duke fled.',
    source: 'Britannica · Ludovico Sforza',
    url: 'https://www.britannica.com/biography/Ludovico-Sforza'
  },
  {
    year: 1501, city: 'Venice', theme: 'culture',
    title: 'Virgil appears in italics',
    text: 'In April, Aldus Manutius printed Virgil’s poetry in sloping letters cut by Francesco Griffo of Bologna. That same type soon carried Petrarch’s Italian verses as well as Virgil’s Latin.',
    source: 'Biblioteca Nazionale Marciana · Aldo Manutius',
    url: 'https://bibliotecanazionalemarciana.cultura.gov.it/en/library/digital-library/aldo-manutius-ten-interludes/'
  },
  {
    year: 1504, city: 'Florence', theme: 'culture',
    title: 'Michelangelo’s David goes on view',
    text: 'Florence unveiled David at the entrance to the Palazzo Vecchio on September 8. The marble figure looked different then: gold covered the sling, a garland and even the tree trunk behind one leg.',
    source: 'Galleria dell’Accademia di Firenze · David',
    url: 'https://www.galleriaaccademiafirenze.it/en/artworks/david-michelangelo/'
  },
  {
    year: 1506, city: 'Rome', theme: 'culture',
    title: 'The first stone of the new Saint Peter’s',
    text: 'Pope Julius II climbed down a ladder in full ceremonial robes to lay the basilica’s first marble stone. He also buried a clay vessel containing twelve medals made for the occasion.',
    source: 'Saint Peter’s Basilica · The Basilica',
    url: 'https://www.basilicasanpietro.va/en/san-pietro/the-basilica'
  },
  {
    year: 1509, city: 'Padua', theme: 'life',
    title: 'A siege displaces a monastery',
    text: 'Carthusian monks evacuated their monastery outside Padua’s walls during the siege. Venice had the area cleared for defence, and the next year the monastery came down. Its monks spent decades in rented houses.',
    source: 'Padova Cultura · Le Certose di Padova',
    url: 'https://padovacultura.padovanet.it/en/node/6729'
  },
  {
    year: 1511, city: 'Udine', theme: 'life',
    title: 'A Carnival massacre sets off a revolt',
    text: 'On February 27, peasants loyal to the nobleman Antonio Savorgnan killed his rivals in Udine and looted their property. Revolt spread across the Friulan countryside, where many peasants believed that lords were violating their customary rights.',
    source: 'H-Net Reviews · Edward Muir, Mad Blood Stirring',
    url: 'https://www.h-net.org/reviews/showrev.php?id=3319'
  },
  {
    year: 1516, city: 'Venice', theme: 'power',
    title: 'Venice confines Jews to the ghetto',
    text: 'The Venetian Senate ordered Jewish residents to live in the Ghetto Nuovo. Its gates closed each evening and reopened at dawn. Residents had to pay the guards who patrolled the surrounding canals.',
    source: 'Ghetto Venezia · The Jews in Venice',
    url: 'https://www.ghettovenezia.com/en/the-history/'
  },
  {
    year: 1519, city: 'Naples', theme: 'life',
    title: 'Care for the so-called incurable',
    text: 'Maria Lorenza Longo, a Catalan noblewoman living in Naples, set out to found a hospital for people with syphilis. It was called the Incurabili, “the incurables”, the label people then gave such patients.',
    source: 'Vatican News · Maria Lorenza Longo',
    url: 'https://www.vaticannews.va/it/chiesa/news/2021-10/messa-beatificazione-maria-lorenza-longo-semeraro-chiesa-napoli.html'
  },
  {
    year: 1527, city: 'Rome', theme: 'power',
    title: 'Unpaid troops sack Rome',
    text: 'Emperor Charles V’s soldiers, in mutiny over unpaid wages, stormed Rome on May 6. Pope Clement VII escaped to Castel Sant’Angelo, where the troops besieged him as they plundered the city.',
    source: 'Britannica · Sack of Rome',
    url: 'https://www.britannica.com/event/Sack-of-Rome-1527'
  },
  {
    year: 1545, city: 'Padua', theme: 'culture',
    title: 'A garden for studying plants',
    text: 'Padua established a botanical garden with a circular plot representing the world and a ring of water around it. The original layout survives, and researchers still work there.',
    source: 'UNESCO · Botanical Garden, Padua',
    url: 'https://whc.unesco.org/en/list/824/'
  },
  {
    year: 1563, city: 'Turin', theme: 'power',
    title: 'Turin becomes the capital of Savoy',
    text: 'After more than a quarter of a century, French troops left Turin in December 1562. Duke Emmanuel Philibert entered the city in February and made it the capital of his state.',
    source: 'Treccani · Turin',
    url: 'https://www.treccani.it/enciclopedia/torino/'
  },
  {
    year: 1576, city: 'Genoa', theme: 'life',
    title: 'Private palaces host public guests',
    text: 'Genoa’s Senate created a system for lodging official visitors in private homes. Lists called the rolli identified the palaces whose owners could be called on to host guests of the republic.',
    source: 'UNESCO · Genoa and the Palazzi dei Rolli',
    url: 'https://whc.unesco.org/en/list/1211/'
  },
  {
    year: 1610, city: 'Padua', theme: 'culture',
    title: 'Four moons around Jupiter',
    text: 'In January, Galileo saw three points of light near Jupiter and took them for stars. Over several nights a fourth appeared, and the points kept changing places. They were moons, he realized, in orbit around Jupiter.',
    source: 'NASA · Galileo Discovers Jupiter’s Moons',
    url: 'https://www.nasa.gov/general/415-years-ago-astronomer-galileo-discovers-jupiters-moons/'
  },
  {
    year: 1620, city: 'Cagliari', theme: 'culture',
    title: 'A royal charter for a university',
    text: 'Philip III of Spain granted Cagliari a university charter. Students waited six more years for the teaching to begin, in theology, law, medicine, philosophy and the arts.',
    source: 'University of Cagliari · History',
    url: 'https://www.unica.it/it/ateneo/chi-siamo/la-nostra-storia'
  },
  {
    year: 1624, city: 'Palermo', theme: 'life',
    title: 'A saint painted over a self-portrait',
    text: 'With Palermo under quarantine for plague, residents sought pictures of Saint Rosalie to pray for her help. The painter Anthony van Dyck made one by painting over a sketch of his own face.',
    source: 'The Metropolitan Museum of Art · Saint Rosalie',
    url: 'https://www.metmuseum.org/art/collection/search/436257'
  },
  {
    year: 1630, city: 'Milan', theme: 'life',
    title: 'Milan’s plague hospital fills up',
    text: 'At the end of March, Milan’s isolation hospital held fewer than 300 people. By the end of June, as plague spread through the city, it held thousands.',
    source: 'iScience · The 1630 plague in Milan',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10176250/'
  },
  {
    year: 1647, city: 'Naples', theme: 'power',
    title: 'A revolt over a tax on fruit',
    text: 'To raise money for Spain, Naples’s governing assemblies brought back an old tax on fruit, a staple of the poor. In July a young fisherman known as Masaniello led the protests. The viceroy abolished the tax within a day. The revolt went on.',
    source: 'Treccani · The duke of Arcos',
    url: 'https://www.treccani.it/enciclopedia/rodrigo-ponce-de-leon-duca-d-arcos_(Dizionario-Biografico)/'
  },
  {
    year: 1657, city: 'Florence', theme: 'culture',
    title: 'An academy for experiments',
    text: 'Two Medici brothers founded the Accademia del Cimento in Florence. Members observed Saturn and tested ways to measure temperature and air pressure. Some of their delicate glass thermometers survive.',
    source: 'Museo Galileo · Accademia del Cimento',
    url: 'https://catalogo.museogalileo.it/sala/SalaVIIIBis.html'
  },
  {
    year: 1678, city: 'Padua', theme: 'culture',
    title: 'Elena Cornaro defends her doctorate',
    text: 'The bishop barred Elena Cornaro from a theology degree because she was a woman. She earned a doctorate in philosophy instead, explaining two passages from Aristotle to a crowd so large the examination moved to the cathedral.',
    source: 'Britannica · Elena Cornaro',
    url: 'https://www.britannica.com/biography/Elena-Cornaro'
  },
  {
    year: 1706, city: 'Turin', theme: 'power',
    title: 'A siege beneath the streets',
    text: 'While French and Spanish forces bombarded Turin, soldiers also fought in tunnels beneath it. Pietro Micca, a soldier trained as a miner, died trying to block an underground route into the citadel.',
    source: 'MuseoTorino · The siege of 1706',
    url: 'https://www.museotorino.it/view/s/6dd47de040954268a292ad38fd90c55b'
  },
  {
    year: 1720, city: 'Venice', theme: 'life',
    title: 'Coffee in Saint Mark’s Square',
    text: 'Floriano Francesconi opened a coffeehouse in December under the grand name Alla Venezia Trionfante, or Triumphant Venice. Within months, Venetians were calling it Florian’s after the owner.',
    source: 'Caffè Florian · History',
    url: 'https://caffeflorian.com/en/florian-venezia/history/'
  },
  {
    year: 1728, city: 'Turin', theme: 'life',
    title: 'A maternity ward trains midwives',
    text: 'King Victor Amadeus II ordered Turin’s San Giovanni hospital to open a ward where women, married or not, could give birth. He hoped to prevent infanticide and give unmarried mothers a safe place. The ward also trained midwives.',
    source: 'Città della Salute di Torino · History of Sant’Anna',
    url: 'https://www.cittadellasalute.to.it/index.php?option=com_content&view=article&id=16046:storia-santanna&catid=132:presentazione-citta-della-salute-e-della-scienza'
  },
  {
    year: 1732, city: 'Bologna', theme: 'culture',
    title: 'Laura Bassi gives her first lecture',
    text: 'Laura Bassi earned a philosophy degree at 20 and an honorary university post in the same year. In December she gave her first lecture in the Archiginnasio, the university’s main building.',
    source: 'University of Bologna · Laura Bassi',
    url: 'https://www.unibo.it/en/university/who-we-are/our-history/famous-people-and-students/laura-bassi'
  },
  {
    year: 1764, city: 'Naples', theme: 'life',
    title: 'Famine drives villagers to Naples',
    text: 'Famine spread through the kingdom, and the hungry came to Naples in search of food: an estimated 40,000 from the provinces by mid-May. Hunger and the epidemic that followed killed about 200,000 people across the kingdom.',
    source: 'Rivista di storia dell’agricoltura · The famine of 1763–64',
    url: 'https://www.storiaagricoltura.it/File/Get?code=d805b48b-26d7-4323-8593-ef14c35e0e20'
  },
  {
    year: 1778, city: 'Milan', theme: 'culture',
    title: 'La Scala opens with Salieri',
    text: 'Milan’s new theatre, La Scala, opened with an opera by Antonio Salieri. Fire had destroyed the previous theatre, and the people who owned boxes there paid for the new one in exchange for boxes in it.',
    source: 'Teatro alla Scala · History',
    url: 'https://www.teatroallascala.org/en/the-theater/history.html'
  },
  {
    year: 1786, city: 'Florence', theme: 'power',
    title: 'Tuscany abolishes the death penalty',
    text: 'Grand Duke Pietro Leopoldo’s new criminal code abolished torture and capital punishment in Tuscany. On executions, the law caught up with practice: Tuscany had carried out none since 1775.',
    source: 'Florence State Archives · The law of 1786',
    url: 'https://archiviodistatofirenze.cultura.gov.it/asfi/servizi-al-pubblico/biblioteca/la-legge-leopoldina-del-1786'
  },
  {
    year: 1796, city: 'Verona', theme: 'power',
    title: 'French troops occupy Verona',
    text: 'Verona belonged to the Venetian Republic, which had declared itself neutral in the war between France and Austria. French troops entered in June anyway and turned two churches, San Bernardino and Sant’Eufemia, into military hospitals.',
    source: 'Visit Verona · Napoleon in Verona',
    url: 'https://www.visitverona.it/it/esplora/napoleone-bonaparte'
  },
  {
    year: 1800, city: 'Genoa', theme: 'life',
    title: 'Hunger in a besieged port',
    text: 'In April, Austrian forces surrounded General André Masséna’s French troops in Genoa. Famine and disease spread during the siege. Masséna surrendered in June, on terms that let his troops march out together.',
    source: 'Fondation Napoléon · André Masséna',
    url: 'https://www.napoleon.org/en/history-of-the-two-empires/biographies/massena-andre/'
  }
];
