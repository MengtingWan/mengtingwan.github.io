// Background music by date. "date" is when the piece was composed or first printed; every recording is modern.
// Licences are those of the recordings, as stated on the linked pages. "also" links the second file of a joined pair.
// Changes made to all: converted to MP3, trimmed (applause removed), levelled to about -20 LUFS, faded in and out.
// The adapted CC BY-SA files (Dufay, Ortiz) stay under the same licences.
const scores=[
  {from:1300,to:1399,file:'music/saltarello.mp3',title:'Saltarello',composer:'Anonymous',date:'14th century',
    performer:'Emilio Villalba',instrument:'Keyed viola, after a fresco in Siena',licence:'CC BY 3.0',
    url:'https://commons.wikimedia.org/wiki/File:Emilio_Villalba.-_Viola_de_teclas_medieval_(Nickelharpa)._Saltarello.webm'},
  {from:1400,to:1429,file:'music/belfiore.mp3',title:'Bel fiore dança (Faenza Codex)',composer:'Anonymous',date:'early 15th century',
    performer:'Francesco Ariis',instrument:'Keyboard',licence:'CC BY 4.0',
    url:'https://commons.wikimedia.org/wiki/File:Bel_fiore_dan%C3%A7a_(keyboard).ogg'},
  {from:1430,to:1499,file:'music/dufay.mp3',title:'Se la face ay pale',composer:'Guillaume Dufay',date:'1430s',
    performer:'Asteria',instrument:'Sung',licence:'CC BY-SA 2.5',
    url:'https://commons.wikimedia.org/wiki/File:Guillaume_Dufay_-_Se_La_Face_Ay_Pale.ogg'},
  {from:1500,to:1539,file:'music/milano.mp3',title:'Ricercars 31 and 41',composer:'Francesco da Milano',date:'before 1543',
    performer:'David Hernández Romero',instrument:'Lute',licence:'CC BY 3.0',
    url:'https://commons.wikimedia.org/wiki/File:FRANCESCO_DA_MILANO_-_Ricercar_XXXI_(Renaissance_lute).webm',
    also:'https://commons.wikimedia.org/wiki/File:FRANCESCO_DA_MILANO_-_Ricercar_XLI_(Renaissance_lute).webm'},
  {from:1540,to:1569,file:'music/ortiz.mp3',title:'Recercadas 1 and 2 on Italian tenors',composer:'Diego Ortiz',date:'Rome, 1553',
    performer:'Phillip W. Serna',instrument:'Viola da gamba',licence:'CC BY-SA 4.0',
    url:'https://commons.wikimedia.org/wiki/File:Diego_Ortiz_(1510-1570)_-_Recercada_primera_sobre_tenores_italianos_from_Trattado_de_Glosas,_Libro_Secundo_(1553).ogg',
    also:'https://commons.wikimedia.org/wiki/File:Diego_Ortiz_(1510-1570)_-_Recercada_segunda_sobre_tenores_italianos_from_Trattado_de_Glosas_(1553).ogg'},
  {from:1570,to:1599,file:'music/galilei.mp3',title:'Contrapunto primo e secondo, from Vincenzo Galilei’s Fronimo',composer:'“B. M.”',date:'1584',
    performer:'Thierry Meunier and Jean-Marie Poirier',instrument:'Two lutes',licence:'CC BY 3.0',
    url:'https://commons.wikimedia.org/wiki/File:A_Due_Liuti_-_Contrapunto_primo_e_secondo_(1584).webm'},
  {from:1600,to:1629,file:'music/piccinini.mp3',title:'Chiaccona in partite variate',composer:'Alessandro Piccinini',date:'1623',
    performer:'David Hernández Romero',instrument:'Lute',licence:'CC BY 3.0',
    url:'https://commons.wikimedia.org/wiki/File:ALESSANDRO_PICCININI_-_Chiaccona_in_partite_variate_(Renaissance_lute).webm'},
  // Slow and grave: suits plague and war. The uploader does not say which of Frescobaldi's elevation toccatas this is.
  {from:1630,to:1633,file:'music/frescobaldi.mp3',title:'Toccata per la levatione',composer:'Girolamo Frescobaldi',date:'printed 1627 or 1635',
    performer:'Philippe Malgouyres',instrument:'Organ',licence:'Public domain',
    url:'https://archive.org/details/FrescobaldiToccataPerLaLevatione'}
];
