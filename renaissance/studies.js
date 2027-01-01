// Pin, framing rectangle [left, top, right, bottom] and guide paths use
// thousandths of the full reproduction. The frame can include context far from the pin.
function oval(x,y,rx,ry) {
  return `M${x-rx} ${y}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0`;
}

const artStudies = {
  4: {
    source:['Save Venice','https://www.savevenice.org/project/gentile-bellinis-procession-in-piazza-san-marco-in-the-gallerie-dellaccademia'],
    connection:['Venice',1499,'A public clock for the lagoon'],
    details:[
      {
        title:'A church small enough to carry',
        pin:[469,739], frame:[344,488,596,892], guide:oval(469,733,39,93),
        look:'Under the canopy, find the tiny gold roof and its two angels.',
        text:'The case held what the brothers of San Giovanni Evangelista believed was a piece of the True Cross. Once a year, for St Mark’s feast, they carried it through Venice. They also paid for this painting.'
      },
      {
        title:'A father in the crowd', opening:true,
        connection:['Brescia',1444,'When Jacopo got home'],
        source:['Gallerie dell’Accademia','https://www.gallerieaccademia.it/opera/processione-in-piazza-san-marco/'],
        pin:[590,762], frame:[474,643,674,960], guide:'M578 739 Q590 721 599 742 M574 910 Q583 918 606 914',
        look:'The men in white walk on. The man in red has dropped to his knees.',
        text:'Jacopo de’ Salis was in Venice on business when word came that his son had been hurt in Brescia. Before leaving, he stopped here to pray as the relic passed.'
      },
      {
        title:'Two crowds, one square',
        connection:['Venice',1498,'A place to gather in a new city'],
        pin:[813,796], frame:[661,537,981,989],
        guide:'M683 971 Q820 994 970 964 M681 699 Q820 694 972 705',
        look:'Follow the hems of the white robes, then the row of dark hats behind them.',
        text:'The procession has a uniform. The spectators do not. A feast that brought a city together could also show, at a glance, who belonged to a particular brotherhood.'
      },
      {
        title:'Before the clock tower',
        pin:[212,321], frame:[47,102,366,530], guide:'M108 234L142 251 197 280 227 292 250 286 267 309',
        look:'Trace the roofs to the left of the basilica to find a passage beneath a low arch.',
        text:'Today a great clock tower marks the way to the shopping streets. Bellini shows the square before its clock was unveiled in 1499. The missing clock helps us date the city we see.',
        source:['Web Gallery of Art','https://www.wga.hu/html/b/bellini/gentile/miracl1.html']
      },
      {
        title:'A scrap of paper on the ground',
        pin:[472,934], frame:[371,804,579,1000], guide:'M455 925H489V942H455Z',
        look:'Between two white robes, a pale rectangle lies flat on the paving.',
        text:'Bellini signed and dated the canvas in 1496, when the story of the father and his son was already about half a century old. The square is so precisely observed that a retelling is easily mistaken for an eyewitness account.'
      }
    ]
  },
  6: {
    connection:['Milan',1499,'Louis XII takes Milan from Ludovico Sforza'],
    details:[
      {
        title:'A room beyond the wall',
        connection:['Florence',1568,'A convent painter’s Last Supper'],
        pin:[507,471], frame:[155,10,854,684],
        guide:'M228 11L507 462 780 11 M149 136L507 462 862 136',
        look:'Extend the receding edges of the ceiling toward the middle window.',
        text:'They draw the eye towards Christ’s head. The friars at Santa Maria delle Grazie ate facing this wall, and Leonardo’s painted room seems to carry their dining hall on into the distance.'
      },
      {
        title:'Judas stays at the table',
        connection:['Venice',1594,'The Last Supper'],
        pin:[304,574], frame:[202,404,415,744], guide:oval(304,558,27,60),
        look:'Find the dark profile just in front of the white-haired Peter.',
        text:'Judas sits among the others, but his head is lower than those on either side and his face is turned away from the light. A small shift in posture isolates him in a tightly packed group.'
      },
      {
        title:'Three answers to one accusation',
        pin:[651,488], frame:[478,362,762,729],
        guide:oval(575,513,11,38)+' '+oval(666,525,28,28)+' '+oval(556,544,13,31)+' '+oval(671,635,17,20),
        look:'A finger points up, two arms fly apart, two hands press inward.',
        text:'Christ has said that one of the disciples will betray him. Thomas raises a finger behind James, who spreads his arms. Philip turns the question back on himself. Try reading their reactions without looking at their faces.'
      },
      {
        title:'The doorway through the mural',
        pin:[505,861], frame:[312,577,704,1000], guide:'M381 997V823Q501 758 637 823V997',
        look:'Below the tablecloth, the painting stops at the curve of an arch.',
        text:'In 1652 a doorway was enlarged through the lower part of the mural, taking Christ’s feet with it. This was a working dining hall, and its practical needs have left a permanent mark.',
        source:['The doorway · Artnet','https://news.artnet.com/art-world/art-bites-jesus-feet-leonardos-last-supper-2442657']
      },
      {
        title:'A hand on a shoulder',
        pin:[209,574], frame:[78,397,301,723],
        guide:oval(191,577,12,37)+' '+oval(237,577,11,34)+' '+oval(264,522,17,17),
        look:'Count the hands around the grey-bearded Andrew. Who owns the third one?',
        text:'Andrew holds both palms towards us while an arm slips behind him and a hand lands on his shoulder. The news seems to be passing along the table by touch as well as by word.'
      }
    ]
  },
  7: {
    connection:['Venice',1482,'Geometry goes through the press'],
    details:[
      {
        title:'Two directions for thought',
        connection:['Florence',1397,'Greek from the beginning'],
        pin:[497,453], frame:[386,344,625,637],
        guide:oval(469,452,6,15)+' '+oval(518,480,10,10),
        look:'Compare Plato’s raised finger with Aristotle’s level palm.',
        text:'One carries the Timaeus, the other the Ethics. Raphael gives the two philosophers a shared stride and opposing gestures, so we can see them arguing before we know the titles of their books.'
      },
      {
        title:'A lesson you could hear',
        connection:['Venice',1501,'Songs in movable type'],
        pin:[310,721], frame:[162,537,393,814], guide:'M315 691L338 704 317 761 297 749Z',
        look:'Beside the open book, a small dark tablet tips toward the writer.',
        text:'The diagram sets out musical intervals: the octave, the fifth, the fourth and the whole tone. Pythagoras is teaching the connection between numbers and sound. Notice how many people are trying to see what he writes.'
      },
      {
        title:'The students around the slate',
        pin:[778,761], frame:[635,564,850,819], guide:oval(777,768,39,19)+' '+oval(781,733,11,31),
        look:'Follow the bent teacher’s hand to the two points of his compass.',
        text:'The Vatican identifies the teacher as Euclid. One pupil bends low to inspect the drawing while another looks up at a companion. Raphael has made the moment of understanding a social one.'
      },
      {
        title:'The painter looks back',
        connection:['Rome',1506,'The first stone of the new Saint Peter’s'],
        pin:[905,552], frame:[800,464,967,658], guide:oval(903,549,9,18),
        look:'Between the man with his back to us and the white cap, find a black beret.',
        text:'The face beneath it is Raphael’s. He has given a living painter a place among the ancient thinkers. His neighbours look at each other; he looks out at us.'
      },
      {
        title:'A rival in ancient dress',
        connection:['Rome',1512,'The Sistine Chapel ceiling'],
        pin:[442,654], frame:[344,553,529,833], guide:oval(451,643,29,40)+' '+oval(487,680,28,18),
        look:'A solitary writer rests his cheek on his fist and his paper on a block of stone.',
        text:'The Vatican identifies this figure as Heraclitus with the features of Michelangelo, who was then painting the Sistine ceiling nearby. The stone makes a fitting desk for a sculptor.'
      }
    ]
  },
  26: {
    connection:['Florence',1436,'The cathedral dome'],
    details:[
      {
        title:'Velvet instead of steel',
        connection:['Florence',1427,'What did a Florentine household own?'],
        pin:[430,383], frame:[227,223,580,720], guide:oval(437,388,42,66)+' M478 454L557 350',
        look:'The man on the white horse wears a magnificent red hat. Where is his helmet?',
        text:'A page carries the helmet behind Niccolò da Tolentino, whose cloth-of-gold hat and baton may recall gifts he received after the battle. The picture was made for a Florentine household, years after the fighting.'
      },
      {
        title:'A battlefield ruled like a floor',
        pin:[487,905], frame:[197,708,788,1000],
        guide:'M306 990L354 866 M356 953L437 972 M444 975L635 990 M600 784L637 867 M553 837H612',
        look:'Pick out the straight pieces of broken lance between the horses’ feet.',
        text:'Uccello arranged the wreckage into a loose perspective grid. Try to follow its lines all the way into the distance: the hedge cuts them off before they can meet.'
      },
      {
        title:'Three against one',
        pin:[863,404], frame:[645,220,993,675],
        guide:'M743 424L889 369 M784 419L922 345 M877 401L904 338 960 366',
        look:'At the right, one knight raises both arms above his helmet.',
        text:'He is fending off three attackers, a manoeuvre that spectators, the National Gallery notes, would have known from tournaments. The Florentine victory takes on the choreography of a public spectacle.'
      },
      {
        title:'Two riders heading away',
        connection:['Venice',1498,'One month’s bill for the army'],
        pin:[611,112], frame:[443,0,789,364], guide:oval(609,110,29,53),
        look:'Look above the hedge for two tiny riders seen from behind.',
        text:'They may be messengers sent for help when the commander was cut off, though their identity is uncertain. Either way, the riders leaving the scene suggest how much of the battle lies beyond this frame.'
      },
      {
        title:'When the armor shone',
        pin:[122,456], frame:[0,199,273,699], guide:oval(131,441,44,105),
        look:'Compare the brown-grey armour with the bright gold fittings on the horse.',
        text:'Uccello used real silver leaf for the armour. It has tarnished, while areas of gold still catch the light. Imagine this wall of riders flashing as someone walked past the panel.'
      }
    ]
  },
  35: {
    connection:['Rome',1604,'Landscape with the Flight into Egypt'],
    details:[
      {
        title:'What the player knows',
        connection:['Padua',1545,'Commedia under contract'],
        pin:[294,487], frame:[98,99,461,690], guide:'M253 291Q317 374 354 498',
        look:'Follow the young man’s lowered eyes to the backs of his cards.',
        text:'The game is primero, an ancestor of poker, and his hand is the one thing he needs to keep private. Look at the face appearing over his shoulder: someone else has already seen it.'
      },
      {
        title:'A message in two fingers',
        pin:[474,258], frame:[299,70,595,436], guide:oval(491,250,29,61),
        look:'The raised glove has two small openings at the fingertips.',
        text:'The older cheat signals to his partner. His exposed fingertips also let him feel marks on a card, so a glove that looks worn out is really a useful tool.'
      },
      {
        title:'The extra card',
        connection:['Naples',1607,'The Seven Works of Mercy'],
        pin:[852,761], frame:[714,578,990,920], guide:oval(846,764,41,54),
        look:'A red heart and a black club peek out just above the young cheat’s belt.',
        text:'Caravaggio changed his mind about this hand. Infrared images show earlier positions of the cards, belt and fingers. The trick looks spontaneous because the painter took such care over it.'
      },
      {
        title:'A seat for the witness',
        pin:[124,818], frame:[0,672,312,976], guide:oval(87,852,7,7)+' '+oval(152,840,7,7)+' '+oval(162,849,7,7),
        look:'Find the little dice beside the upright cup on the board.',
        text:'The men are playing cards. These pieces, from another game, sit at the edge closest to us. From our side of the table we can see both the signal and the spare cards. The player cannot.'
      },
      {
        title:'The wrong end of a brush',
        connection:['Florence',1378,'Wool workers demand seats in government'],
        pin:[184,395], frame:[76,269,316,540], guide:'M149 365Q176 419 211 437L226 411',
        look:'Look at the thin black stitching along the white collar.',
        text:'The Kimbell’s conservators describe how Caravaggio used the blunt end of his brush to make this embroidery. Elsewhere he dabbed a finger into wet paint to imitate silk. Two fabrics, two entirely different touches.'
      }
    ]
  }
};
