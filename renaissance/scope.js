// The story runs from Giotto to the trial of Galileo. The Renaissance plays in full.
// The century before it and the generation after appear only through turning points.
// Later history stays in City View.
const storyStart=1300,storyEnd=1633;
const renaissance=[1400,1600];
const storySpan=`${storyStart}–${storyEnd}`;
const turningPoints=new Set([
  '1305 Lamentation','1309 A papal court on the Rhône','1321 The last cantos of Paradise','1341 A laurel on the Capitol',
  '1343 The Peruzzi bank goes under','1347 Plague arrives by sea','1348 The Black Death reaches Florence',
  '1378 Two popes claim the Church','1378 Wool workers demand seats in government','1395 Milan becomes a duchy',
  '1397 Greek from the beginning','1397 The Medici move their bank to Florence',
  '1606 Venice defies a papal interdict','1607 The Seven Works of Mercy','1607 L’Orfeo',
  '1609 Ships visible before they arrived','1610 Four moons around Jupiter','1620 Judith Beheading Holofernes',
  '1625 Apollo and Daphne','1630 Milan’s plague hospital fills up','1630 Imperial occupation impoverishes Mantua',
  '1631 Vesuvius erupts','1633 The bronze canopy at St Peter’s','1633 Galileo before the Inquisition'
]);
const inStory=m=>m.year<=storyEnd;
const inRenaissance=date=>date>=renaissance[0] && date<=renaissance[1];
// After the first presses, only a year that brings printing to several towns gets a card of its own.
const minorPress=m=>m.towns && m.year>1469 && m.towns.length<4;
const playsOnTimeline=m=>(inRenaissance(m.year) && !minorPress(m)) || m.wider || turningPoints.has(`${m.year} ${m.title}`);
