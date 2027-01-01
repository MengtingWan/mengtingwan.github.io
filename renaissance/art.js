// Pen strokes for the four sea inscriptions, with a shared swash on “Sea”.
const seaNames = {
  'Adriatic Sea': [
    `M-4 1C1 3 3-3 6-10L11-21L17-1Q18 2 21 0M1-7Q4-10 16-8M11-21L18-1L15-2Z
     M33-11C21-16 18 4 26 0Q30-2 33-11M30-20L35-22L33-2Q33 2 37-2M34-21L32-3
     M40-10Q44-15 44-10V0H43L44-5Q47-15 52-12L51-10
     M55-10Q59-14 59-10L58-2Q58 2 62-2M58-10L57-2M59-17L60-18L61-17L60-16Z
     M76-12C65-15 61 4 69 0Q73-2 76-12L75-2Q75 2 79-2M75-11L74-2
     M82-11H92M88-17L86-3Q86 3 92-2M87-15L85-3
     M95-10Q99-14 99-10L98-2Q98 2 102-2M98-10L97-2M99-17L100-18L101-17L100-16Z
     M115-10C114-16 104-10 106-3Q107 3 115-2M107-4Q107-10 112-12`, 128
  ],
  'Tyrrhenian Sea': [
    `M-2-15Q-1-23 7-21C13-20 19-17 24-23M0-19Q3-22 14-19M11-20L9-4Q8 2 3 0M12-20L10-4Q10 0 15 0
     M19-10Q22-14 23-9L26 0M22-10L25-1M32-12C35-8 24 12 18 8Q16 6 19 5
     M36-10Q40-15 40-10V0H39L40-5Q43-15 48-12L47-10
     M50-10Q54-15 54-10V0H53L54-5Q57-15 62-12L61-10
     M63-20L68-22L66 0H65L67-21M66-3C71-15 79-15 76-7L75-2Q75 2 79-2M76-10L74-2
     M83-5C98-9 91-17 85-10C79-2 85 4 92-2M84-8L83-4
     M95-10Q99-15 99-10L98 0H97L98-5C105-17 111-14 108-5L107-2Q107 2 111-2M108-10L106-2
     M114-10Q118-14 118-10L117-2Q117 2 121-2M117-10L116-2M118-17L119-18L120-17L119-16Z
     M135-12C124-15 120 4 128 0Q132-2 135-12L134-2Q134 2 138-2M134-11L133-2
     M141-10Q145-15 145-10L144 0H143L144-5C151-17 157-14 154-5L153-2Q153 2 157-2M154-10L152-2`, 169
  ],
  'Ionian Sea': [
    `M-2-19Q2-23 9-21T17-23M9-21L6-2L4 0M10-21L7-1M-2 1Q2-2 7-1T13-2
     M23-12C16-12 14 1 21 0C28 0 31-13 23-12M22-12Q17-9 19-2
     M32-10Q36-15 36-10L35 0H34L35-5C42-17 48-14 45-5L44-2Q44 2 48-2M45-10L43-2
     M51-10Q55-14 55-10L54-2Q54 2 58-2M54-10L53-2M55-17L56-18L57-17L56-16Z
     M72-12C61-15 57 4 65 0Q69-2 72-12L71-2Q71 2 75-2M71-11L70-2
     M78-10Q82-15 82-10L81 0H80L81-5C88-17 94-14 91-5L90-2Q90 2 94-2M91-10L89-2`, 106
  ],
  'Ligurian Sea': [
    `M4-15C1-22 17-27 12-18C8-12 10-5 4 0M11-20Q8-16 8-10M-3 0C5-4 14 9 23 2
     M20-10Q24-14 24-10L23-2Q23 2 27-2M23-10L22-2M24-17L25-18L26-17L25-16Z
     M41-12C29-15 26 4 34 0Q38-2 41-12L39 2C37 12 24 10 28 5Q31 2 40 5M40-11L38 2
     M45-10Q49-14 49-10L48-4C47 4 55 0 58-9L59-12L58-2Q58 2 62-2M48-10L47-4M58-9L57-2
     M65-10Q69-15 69-10V0H68L69-5Q72-15 77-12L76-10
     M80-10Q84-14 84-10L83-2Q83 2 87-2M83-10L82-2M84-17L85-18L86-17L85-16Z
     M101-12C90-15 86 4 94 0Q98-2 101-12L100-2Q100 2 104-2M100-11L99-2
     M107-10Q111-15 111-10L110 0H109L110-5C117-17 123-14 120-5L119-2Q119 2 123-2M120-10L118-2`, 135
  ]
};

function seaInscription(name) {
  const [word,offset]=seaNames[name];
  const width=offset+67;
  const scale=name==='Ligurian Sea'?1.08:name==='Adriatic Sea'?1.23:1.38;
  return `<svg viewBox="-8 -26 ${width} 38" width="${width*scale}" role="img" aria-label="${name}"
    fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round" stroke-linecap="round">
    <g transform="skewX(-12)">
      <path d="${word}"/>
      <path transform="translate(${offset} 0)" d="M17-16C20-25 2-23 3-15C4-9 17-10 15-4C13 3-2 2 0-5
        M4-18C2-11 18-12 15-4M20-5C35-9 28-17 22-10C16-2 22 4 29-2M21-8L20-4
        M44-12C33-15 29 4 37 0Q41-2 44-12L43-3C42 4 55-6 56-1Q56 2 49 3M43-11L42-3"/>
    </g></svg>`;
}

// Smaller towns have undated emblems; the eight main cities share the map plates.
const drawings = {
  Brescia: `<path d="M9 35V11H16V35M8 11V6H17V11ZM9 6L12.5 2L16 6" fill="#bb674b"/>
    <path d="M11 8V10M14 8V10M10 15H15M12 18V22M7 35V24H31V35M16 24L20 19H29L33 24Z"/>
    <path d="M9 35V30Q11 26 13 30V35M14 35V30Q16 26 18 30V35M19 35V30Q21 26 23 30V35M24 35V30Q26 26 28 30V35" fill="currentColor"/>
    <path d="M31 25V16H51V25M28 25Q41 20 54 25V34Q41 38 28 34Z"/>
    <path d="M29 16L41 10L53 16ZM27 25L31 21Q41 19 51 21L55 25Q41 22 27 25Z" fill="#b96546"/>
    <path d="M34 17V20M39 17V20M44 17V20M49 17V20M31 27V32M35 27V33M47 27V33M51 27V32M39 35V30Q41 26 43 30V35"/>`,
  Pisa: `<g transform="rotate(7 30 35)"><path d="M20 35V10H24V5H36V10H40V35Z"/>
    <path d="M20 11H40M20 16H40M20 21H40M20 26H40M20 31H40M24 11V31M28 11V31M32 11V31M36 11V31M27 5V10M32 5V10"/></g>`,
  castle: `<path d="M9 35V21H52V35ZM24 22V10H37V22M23 10V7H26V9H29V7H32V9H35V7H38V10Z"/>
    <path d="M8 35L10 19H8V15H11V17H14V15H18V19H16L19 35ZM42 35L44 19H42V15H46V17H49V15H52V19H50L53 35Z" fill="#d49661"/>
    <path d="M12 22V26M47 22V26M28 14V18M33 14V18M18 24H44M22 26V29M39 26V29M27 35V29Q31 24 34 29V35" fill="currentColor"/>`,
  town: `<path d="M8 35V25L17 18L26 25V35M26 35V13H33V35M25 13L29 5L34 13ZM33 35V23L43 16L53 23V35Z"/>
    <path d="M10 26H26M28 16H31M28 20H31M34 24H51M12 29V32M22 29V32M37 27V30M42 27V30M48 27V30M16 35V30H19V35"/>`
};

function skyline(city, date=1600) {
  return `<g transform="translate(-13 0) scale(1.26)" stroke-width=".52" stroke-linejoin="round" fill="#f4e6c7">
    ${settlementLandmark(city,date)}
  </g>`;
}

function emblem(city) {
  const village = `<g transform="translate(-11 28)">${roofHouse(8,true)}</g>
    <g transform="translate(-3 23)">${roofHouse(13,false)}</g>
    <g transform="translate(5 27)">${roofHouse(9,true)}</g>`;
  return `<svg viewBox="-18 -2 96 46" fill="#f5e6c8" stroke="#3b3527" stroke-width=".67" stroke-linejoin="round" aria-hidden="true">
    <path d="M-17 35Q-3 31 25 32T77 36Q52 44 30 42T-17 35" fill="#817846" stroke="none" opacity=".65"/>
    <path d="M-13 36Q-17 26-13 12Q-9 29-13 36M-7 36Q-11 23-7 18Q-4 28-7 36M73 36Q70 25 73 15Q76 28 73 36" fill="#526546"/>
    ${village}<g transform="translate(60 0) scale(-1 1)">${village}</g>
    <g transform="translate(-2 -2) scale(1.06)">${skyline(city)}</g>
    <path d="M-15 36H74M-6 38H12M21 39H43M49 38H65" fill="none"/></svg>`;
}

// Cut the shadow face in one pass, without pattern IDs shared across map pins.
function wallShade(x,y,w,h) {
  const cuts = Array.from({length:Math.floor(h-1)},(_,i)=>`M0 ${i+1.5}l${w} -1.4`).join('');
  return `<g transform="translate(${x} ${y})">
    <path d="M0 0h${w}v${h}H0Z" fill="#58422e" fill-opacity=".23" stroke="none"/>
    <path d="${cuts}" stroke-width=".26" opacity=".83" fill="none"/>
  </g>`;
}

function roofHouse(height,tile,lamps='') {
  return `<path d="M0 0H8V${height}H0Z" fill="#efdeb9"/>
    ${wallShade(5.5,0,2.5,height)}
    <path d="M-.6 .1L1.8 -2.6 6.5 -2.9 8.6 -.2 5.5 .4Z" fill="${tile?'#af7153':'#c29a71'}"/>
    <path d="M5.5 .4L6.5 -2.9 8.6 -.2Z" fill="#77523e" stroke="none"/>
    <path d="M.3 .8H5.4M.6 -.1L2.5 -2.4M1.9 0L3.6 -2.5M3.2 .1L4.7 -2.5M4.5 .2L5.8 -2.6M5.5 .4V${height}" fill="none" stroke-width=".28"/>
    <path d="M1.5 2V4M3.9 2V4M6.7 1.8V3.6${height>=9?'M1.5 5.7V7.4M3.9 5.7V7.4M6.7 5.5V7.2':''}" stroke-width=".85"/>
    ${lamps}`;
}

// Map miniatures keep the landmark at a constant scale. Only the flanking
// rooftops vary with the population benchmark; a gap gets a neutral cluster.
function settlement(city, date, residents) {
  const tiers = [40000, 60000, 80000, 110000, 140000, 200000, 300000, 400000];
  const density = residents == null ? 3 : tiers.filter(n => residents >= n).length;
  const port = ['Genoa', 'Naples', 'Venice', 'Palermo'].includes(city);
  const left = density >= 5 ? 2 : density >= 1 ? 7 : 12;
  const right = density >= 6 ? 66 : density >= 2 ? 61 : 56;
  const house = (x, height, tile) => `
    <g transform="translate(${x} ${28.5-height})">${roofHouse(height,tile)}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" class="settlement" viewBox="0 0 68 33" aria-hidden="true"
      fill="#f8eacb" color="#493525" stroke="#382b20" stroke-width=".78" stroke-linecap="round" stroke-linejoin="round">
    <path d="M${left} 28Q32 24 ${right} 28Q35 34 ${left} 28" fill="${port ? '#638783' : '#897551'}" opacity=".48" stroke="none"/>
    <g class="rooftops" stroke-width=".6">
      ${density >= 7 ? house(8, 13, false) : ''}
      ${density >= 8 ? house(55, 15, false) : ''}
      ${density >= 3 ? house(14, 12, false) : ''}
      ${density >= 4 ? house(47, 14, true) : ''}
      ${density >= 1 ? house(9, 8, true) : ''}
      ${density >= 2 ? house(51, 9, false) : ''}
      ${house(14, 6, true)}${house(46, 7, true)}
      ${density >= 5 ? house(4, 6, false) : ''}
      ${density >= 6 ? house(56, 6, true) : ''}
    </g>
    ${settlementLandmark(city, date)}
    <path d="M${left} 28.5Q24 28 34 28.4T${right} 28.3" fill="none"/>
    <path d="${port ? `M${left+2} 30h8m1 0h4M29 30h9M41 29.7H${right-3}M17 31.3h5m3 .6h10m4 -.4h5m3 -.4h4` :
      `M${left+2} 30l10 -.5M19 31l5 -2M22 31l5 -2M25 31l5 -2M30 30h11M35 31.5l10 -1M42 29.5H${right-2}`}"
      stroke-width=".49" fill="none"/>
  </svg>`;
}

function settlementLandmark(city, date) {
  switch (city) {
    case 'Florence':
      // The Baptistery precedes Giotto's campanile. The dome, lantern and
      // Verrocchio's ball are separate milestones (Opera di Santa Maria del Fiore).
      return `${date < 1359 ? `
        <path d="M21 28L22 8V6H24V8H26V6H28V28Z" fill="#d9b78d"/>
        ${wallShade(26,8,2,11)}
        <path d="M22 9H28M24 11V13M24 15V17"/>` : `
        <path d="M21 28V7H28V28M20 7V5H29V7Z"/>
        ${wallShade(26,7,2,13)}
        <path d="M20 6H29M21 8H28M21 12H28M21 13H28M21 16H28M21 17H28M26 7V19" fill="none" stroke-width=".47"/>
        <path d="M22 11.5V9.6q.6-1.8 1.2 0v1.9M24 11.5V9.6q.6-1.8 1.2 0v1.9M22 15.7v-1.9h1v1.9M24 15.7v-1.9h1v1.9" fill="currentColor" stroke="none"/>`}
        ${date >= 1420 ? `
          <path d="M28 28V17H49V28M27 17H50M28 22H49"/>
          ${wallShade(43,17,6,5)}
          <path d="M28 18H49M34 17V22M43 17V22" stroke-width=".42"/>
          <path d="M31 19.8h.1M38.5 19.8h.1M46 19.8h.1" stroke-width="1.96" stroke-linecap="round"/>
          ${date < 1436 ? `
            <path d="M28 17L30 13H33L32 17M45 17L44 13H47L49 17" fill="#ae6b4a"/>
            <path d="M29 12H48M36 16V6L44 10H32M42 10V14M36 6L32 10M38 12L36 15M40 12L42 15" fill="none" stroke-width=".55"/>` : `
            <g class="cupola">
            <path d="M27.5 17Q29 8 37 5H40Q48 8 49.5 17Z" fill="#b06b4e"/>
            <path d="M39 5Q43 9 44 17H49.5Q48 8 39 5" fill="#874c37" stroke="none"/>
            <path d="M29 14Q37 13 48 14M30 12Q37 11 47 12M32 10Q38 9 46 10M34 8H44M35 16Q36 9 38 6M41 16Q41 10 39 6M46 16Q44 9 40 6M47.7 16Q46 10 41 7" stroke-width=".32" fill="none"/>
            <path d="M29.5 16.6Q31 10 37 5.5M33 16.6Q34 9 38 5.5M38 16.5V5.6M44 16.6Q43 9 39 5.5" fill="none" stroke="#f6dfb8" stroke-width=".81"/>
            ${date >= 1461 ? '<path d="M36.5 5H40.5M37 5V3L38.5 2L40 3V5M38.5 3V4.5" stroke-width=".55"/>' : ''}
            ${date >= 1471 ? '<circle cx="38.5" cy="1.35" r=".83" fill="#c79d51" stroke-width=".5"/>' : ''}</g>`}
          <path d="M28 28V24L34 21.5H45L50 24V28"/>
          <path d="M30 24L34 21.5H45L50 24Z" fill="#b57d5d" stroke-width=".42"/>
          <path d="M37 25V27M41 25V27M45 25V27M48 25V27"/>` : `
          <path d="M29 28V18L37 12H43L49 18V28Z"/>
          ${wallShade(44,18,5,10)}
          <path d="M28 18L36 12H44L50 18Z" fill="#af7555"/>
          <path d="M30 19H49M31 25H49M34 18L38 12M40 18V12M46 18L43 12" stroke-width=".39"/>
          <path d="M35 21V24M40 21V24M45 21V24"/>`}
        <path d="M19 28V21L26 16.5H29L36 21V28ZM26 16.5V15H29V16.5M27.5 14V15"/>
        ${wallShade(32,21,4,7)}
        <path d="M19 21H36M19 22H36M23 21L27 16.5M32 21L28 16.5M23 21V28M32 21V28M20 27V24Q21 22 22 24V27ZM33 27V24Q34 22 35 24V27Z" fill="none" stroke-width=".47"/>
        <path d="M26 28V25Q27.5 22 29 25V28" fill="currentColor"/>`;
    case 'Venice':
      return `${date<=1797?`<g class="venetian-standard"${date===1797?' opacity="0"':''}>
          <path d="M55 18V1.4" fill="none"/>
          <path d="M55 3C59 1.5 62 5 67 3L63 5L67 5.5L63 6.5L67 7.4L63 8L66 9Q59 10 55 8Z" fill="#8c382a" stroke-width=".48"/>
          <path d="M56 7L57.4 5L61.7 4L60 6L62 7.5L58 6.7L57 7.6" stroke="#edd09a" fill="none" stroke-width=".65"/>
        </g>`:''}
        <path d="M42 28V12H48V28Z" fill="#b87c5b"/>
        ${wallShade(46,12,2,16)}
        <path d="M43.2 13V25M44.7 13V25M46 12V28M41 12V8H49V12Z" stroke-width=".53"/>
        <path d="M42 11.4v-1.3q.6-1.7 1.2 0v1.3M44 11.4v-1.3q.6-1.7 1.2 0v1.3M46.5 11.4v-1.3q.6-1.7 1.2 0v1.3" stroke="none" fill="currentColor"/>
        <path d="M41.5 8L45 ${date >= 1514 ? 1 : 4}L48.5 8Z" fill="#849285"/>
        <path d="M45 ${date >= 1514 ? 1 : 4}L46 8H48.5Z" fill="#536761" stroke="none"/>
        <path d="M24 22V17Q20 13 26 10Q32 13 28 17V22M34 22V17Q30 13 36 10Q42 13 38 17V22"/>
        <path d="M26 19V14Q23 10 31 6Q39 10 36 14V19Z" fill="#c6c6af"/>
        <path d="M31 6Q36 10 33 14H36Q39 10 31 6" fill="#858d79" stroke="none"/>
        <path d="M31 3.6V6M30 4.6H32M26 8V10M36 8V10M25.5 14H36.5M26 15H36M31 6Q26 10 28 14M31 6Q32 10 31 14M32 7Q36 10 34 14M33 8Q37 11 35 14" fill="none" stroke-width=".43"/>
        <path d="M18 28V21Q22 14 26 21Q31 11 36 21Q40 14 44 21V28Z"/>
        <path d="M18 21H44M18 22H44M19 21Q22 16 25 21M27.5 21Q31 14 34.5 21M37 21Q40 16 43 21M26 18V28M36 18V28" stroke-width=".43" fill="none"/>
        <path d="M19 28V25q1.5-4 3 0v3M22.7 28V25q1.3-4 2.6 0v3M28 28V25Q31 20 34 25V28M37 28V25q1.3-4 2.6 0v3M40.5 28V25q1.4-4 2.8 0v3" fill="currentColor" stroke-width=".3"/>
        <path d="M10 25Q12 30 24 26Q21 30 14 29ZM17 28L13 22" fill="currentColor" stroke-width=".56"/>`;
    case 'Milan':
      // Sant'Ambrogio, then the cathedral's Gothic apse, not its 19th-century façade.
      if (date < 1418) return `
        <path d="M19 28V8H26V28M42 28V11H49V28" fill="#d7ad86"/>
        ${wallShade(24,8,2,8)}${wallShade(47,11,2,17)}
        <path d="M18 8L22 5L27 8ZM41 11L45 8L50 11Z" fill="#a65f43"/>
        <path d="M21 10V13M24 10V13M19 15H26M44 13V16M47 13V16M42 18H49"/>
        <path d="M21 28V18L34 10L47 18V28Z" fill="#e4c49b"/>
        <path d="M20 18L34 9L48 18L34 11Z" fill="#9b563e" stroke-width=".48"/>
        <path d="M21 20H47M29 19V15M39 19V15M23 22H45M21 19L34 11L47 19M24 18L27 16M42 16L46 19" fill="none" stroke-width=".36"/>
        <path d="M21 21H47M26 19V18Q27 15 28 18V19M32 19V16Q34 12 36 16V19M40 19V18Q41 15 42 18V19
          M24 28V25Q26 21 28 25V28M32 28V25Q34 21 36 25V28M40 28V25Q42 21 44 25V28" fill="currentColor" stroke-width=".5"/>`;
      return `${date >= 1769 ? '<path d="M31 13L33 7L34 1L35 7L37 13ZM32 9H36M34 7V12"/>' : ''}
        <path d="M18 28V18L21 11L23 17L27 13L29 6L31 12H37L39 6L41 13L45 17L47 11L50 18V28Z"/>
        ${wallShade(40,17,6,11)}${wallShade(48,18,2,10)}
        <path d="M18 20L26 15L29 16L34 11L39 16L42 15L50 20M28 14V28M40 14V28M21 17V28M47 17V28M18 27H50" fill="none"/>
        <path d="M21 9V15M29 4V11M39 4V11M47 9V15M25 12V16M43 12V16M34 9V13
          M19 17H23M27 13H31M37 13H41M45 17H49M29 14V26M39 14V26M22 17V26M46 17V26M18 25H50
          M30 17L34 13L38 17M30 18L34 14L38 18" fill="none" stroke-width=".44"/>
        <path d="M23.5 26V21L25 18L26.5 21V26ZM30.5 26V19L34 15L37.5 19V26ZM41.5 26V21L43 18L44.5 21V26Z" fill="#594f42" stroke-width=".5"/>
        <path d="M25 21V26M43 21V26M34 19V26M31 21H37M32.3 26V21L34 19L35.7 21V26M33 18l1 -1.2 1 1.2 -1 1.2Z" fill="none" stroke="#f4e7c8" stroke-width=".55"/>`;
    case 'Rome':
      return `${date >= 1590 ? `
          <path d="M35 23V12Q35 7 42 4Q49 7 49 12V23M34 12H50M41 4V2.8L42 2L43 2.8V4M42 .7V2"/>
          <path d="M42 4Q45 6 45 12H49Q49 7 42 4" fill="#8a9081" stroke="none"/>
          <path d="M39 12Q39 6 42 4Q45 6 45 12M42 4Q37 7 37 12M42 4Q47 7 47 12M42 5V12M35 13H49M38 14V17M41 14V17M44 14V17M47 14V17" fill="none" stroke-width=".49"/>` : `
          <path d="M43 24Q38 17 41 12L40.5 10L43 3L45.5 12L45 13Q48 18 43 24M48 23Q44 17 48 9L50 15L49 16Q52 19 48 23" fill="#73765a"/>
          <path d="M43 7L42 17M44 12L42 15M48 13L47 18" stroke="#c8bf92" stroke-width=".42"/>`}
        <path d="M18 26V12Q27 6 39 9V12L41 12.6V14L44 15V16L51 17.5V26Q35 31 18 26Z" fill="#e1c59e"/>
        <path d="M34 8.4L39 9V12L41 12.6V14L44 15V16L51 17.5V26L43 27.6Q40 15 34 8.4" fill="#b39876" stroke="none"/>
        <path d="M18 15Q26 10 39 12M18 19Q28 14 44 16M18 22Q30 18 51 21M21 13V12M25 11V10M30 10V9M35 10V9" fill="none"/>
        <path d="M18 14Q26 9 39 11M18 18.2Q28 13 42 15M18 21Q30 17 51 20M19 23Q30 19 51 22M23 11L23 26M28.5 9V27M36 9V27M42.5 16L43 27
          M38 12l1 -1M39 14l1 -1M41 16l1 -1M44 18l2 -1M46 19l2 -1M48 20l2 -1M20 21l1 -1M24 20l2 -1M31 19l2 -1M38 19l2 -1" fill="none" stroke-width=".33"/>
        <path d="M20 17.6V16q.7-2 1.4-.6v1.5M24.4 16v-1.5q1-2.3 2-.5v1.5M30 15v-1.5q1.4-2 2.8 0V15M36.8 15v-1.4q1-1.8 2 .3v1.4
          M20 26V24Q21 22 22 24V26M24 27V23Q25.5 21 27 23V27M30 28V23Q32 20 34 23V28
          M37 28V23Q39 20 41 23V28M44 27V24Q45 21 46 24V27M48 26V24Q49 21 50 24V26" fill="currentColor" stroke-width=".34"/>`;
    case 'Naples':
      return `<path d="M12 21L22 14L25 13L29 9L35 11L39 8L43 3.8L45 4.6L47 4.2Q51 13 57 18L58 22Z" fill="#cfbc99" stroke-width=".57"/>
        <path d="M46 5L45 10L43 12L42 17L56 19L51 13Z" fill="#a49678" stroke="none"/>
        <path d="M24 14L29 10L28 13M30 14L33 11M30 16L37 10M35 14L41 8L43 5M39 13L43 8M42 11L45 5M45 14L47 6M47 13L48 9M49 14L49 11M52 17L51 13M55 18L54 16" fill="none" stroke-width=".35"/>
        <path d="M20 28V18H47V28M26 18V13H29V15H32V13H35V15H38V13H41V18" fill="#d0ac82"/>
        <path d="M26 16H41M26 19H41M26 21H41M28 22V24M39 22V24M27 26H40" stroke-width=".54"/>
        <path d="M29.7 28V19L33.5 16L37.3 19V28ZM30 20H37M31 28V25Q33.5 20 36 25V28" stroke-width=".58"/>
        <path d="M32 28V25Q33.5 22 35 25V28M33.5 18.5V19.2M32 21H35" fill="currentColor"/>
        ${[17,41].map(x=>`<g transform="translate(${x} 0)">
          <path d="M0 28L1.5 24V17L0 16V13H2V14.5H3.5V13H5.5V14.5H7V13H9V16L7.5 17V24L9 28Z" fill="#c6a37d"/>
          ${wallShade(5,17,2.5,8)}
          <path d="M0 15.5Q4.5 16.5 9 15.5M1 16.6Q4.5 17.6 8 16.6M1.5 24Q4.5 25 7.5 24M1 25Q4 26 8 25M6 25L7 28M2 19H3M4 22H6" fill="none" stroke-width=".37"/>
          <path d="M3.6 18.6V21"/>
        </g>`).join('')}`;
    case 'Genoa':
      // The Lanterna lost its upper stage for thirty years (lanternadigenova.com/storia).
      return `<path d="M15 28L18 26L20 23L28 22L30 25L35 28Z" fill="#ac936e"/>
        <path d="M17 28L21 25L19 28M21 28L25 24M23 28L27 24M25 28L28 25M27 28L29 26M29 28L30 27" fill="none" stroke-width=".42"/>
        <path d="M19 24L20 13H27L28 24ZM19 13V11H28V13Z"/>
        <path d="M25 13H27L28 24H25Z" fill="#b39a76" stroke="none"/>
        <path d="M25 13V24M25 15L27 14M25 17L27 16M25 19L27 18M25 21L27.5 20M25 23L27.5 22M19 12H28M20 14H27M20 22H27" stroke-width=".39"/>
        ${date >= 1543 ? `
          <path d="M21 11V5H26V11M20 5H27M22 5V2H25V5M21.5 2L23.5 .7L25.5 2Z" fill="#ebd3a4"/>
          ${wallShade(24,5,2,6)}
          <path d="M21 6H26M23.5 2V5M20 4H27M23 7V9" stroke-width=".52"/>` : date < 1513 ? `
          <path d="M21 11V7H20V5H22V6H25V5H27V7H26V11M20 7H27M23.5 8V9"/>` : ''}
        ${date >= 1340 ? '<path d="M22.7 16V21M21 18H24.5" stroke="#963f2d" stroke-width="1.24"/>' : '<path d="M23.5 16V18"/>'}
        <path d="M39 27V6M31 8L48 20" fill="none"/>
        <path d="M29 25L39 7L51 24M31 9L39 7L47 19M40 6q2 1 6 0l-6 2Z" fill="none" stroke-width=".4"/>
        <path d="M32 9Q36 15 31 23L46 20ZM41 12Q48 16 49 23L41 22Z" fill="#f4e7c8"/>
        <path d="M34 11Q38 16 33 22M36 13Q39 18 36 22M39 15Q41 18 39 21M41 17Q43 19 42 20M43 14Q47 18 47 22M42 16L45 22" fill="none" stroke-width=".35"/>
        <path d="M28 23.5Q40 26 52 22.5L48 28H33Z" fill="#98593e"/>
        <path d="M30 25Q39 27.5 50 24.5M34 27H47M45 26L48 26" fill="none" stroke-width=".53"/>`;
    case 'Bologna':
      return `<path d="M24 26L26 2H32V26Z" fill="#c7966e"/>
        <path d="M30 2H32V26H29Z" fill="#86644b" stroke="none"/>
        <path d="M25 4H32M26 5H32M28 7V9M27.6 12V14M27 17V19M30 3L29 24"/>
        <path d="M26 3H32M26 6H30M26 10H32M26 11H28M25 15H32M25 16H26M28 17H30M30 7L32 6M30 9L32 8M30 12L32 11M29.5 14L32 13M29.5 17L32 16M29.5 19L32 18" stroke-width=".35"/>
        <g transform="rotate(-6 41 27)">
          <path d="M37 27V11H44V27Z" fill="#cd9c75"/>
          ${wallShade(41.5,11,2.5,15)}
          <path d="M37 12H44M37 13H44M39.5 15V17M41.5 11V24M37 18H44" stroke-width=".57"/>
        </g>
        <path d="M16 28V22H51V28ZM16 23H51"/>
        <path d="M15 22L21 18L30 21L38 18H46L52 22Z" fill="#a25f44"/>
        <path d="M18 22L21 19M20 22L22 19M22 22L24 20M25 22L26 20M31 22L35 19M34 22L38 18M37 22L40 18M40 22L42 18M43 22L44 18M45 22L46 18M48 22L47 19" stroke-width=".34"/>
        ${[17,22.6,28.2,33.8,39.4,45].map(x=>`<path transform="translate(${x} 0)" d="M0 28V26a2 2 0 0 1 4 0V28ZM4 26H5.2M4 27.7H5.2" fill="currentColor" stroke-width=".42"/>`).join('')}`;
    case 'Palermo':
      // The three low domes and pointed arches of San Cataldo. The red now seen on
      // Palermo’s Norman domes dates from nineteenth-century restoration, so these stay bare.
      return `<path d="M19 28Q24 19 20 10Q25 19 21 28Z" fill="#95714c"/>
        <path d="M12 13Q13 6 20 10Q16 4 13 6M20 10Q18 5 22 3M20 10Q26 3 29 8M20 10Q27 8 27 14M20 10Q14 11 16 17" fill="none" stroke="#555839"/>
        <path d="M13 10L12 13M15 9L14 12M17 9L15 11M18 11L16 14M19 11L17 15M20 10L18 13M15 6L16 8M17 7L18 9M20 5L21 7M20 7L21 9M24 7L22 10M26 6L25 9M28 7L27 8M23 10L23 12M25 10L25 13M26 11L26 14M21 17L22 16M21 20L22 19M20 24L22 23" stroke-width=".48"/>
        <path d="M23 28V16H51V28Z" fill="#dfc59e"/>
        ${[28,37,46].map(x=>`<g transform="translate(${x} 0)">
          <path d="M-4 16V14a4 4 0 0 1 8 0V16Z" fill="#d9bd94"/>
          <path d="M0 10Q2 11 2 15H4Q4 11 0 10" fill="#ab8a63" stroke="none"/>
          <path d="M-3 14Q-3 11 -1 11M1 11Q3 12 3 15M-4 15H4M-4 16V28M-3 27V23Q-3 21 0 19Q3 21 3 23V27Z" fill="none" stroke-width=".42"/>
          <path d="M-1.5 27V23Q-1.5 22 0 21Q1.5 22 1.5 23V27Z" fill="#594636" stroke-width=".43"/>
        </g>`).join('')}
        <path d="M23 18H51M23 17H51M23 27.5H51M32.5 18V28M41.5 18V28" stroke-width=".54"/>`;
    default:
      return `<g transform="translate(13 3) scale(.7)">${drawings[city] ||
        (['Ferrara','Turin'].includes(city) ? drawings.castle : drawings.town)}</g>`;
  }
}

// A diagram of the inscribed duties, not a reconstruction of the inlay.
function meetingTable(today=false) {
  const seats=today?8:7, step=360/seats, half=Math.PI/seats;
  const x=48*Math.sin(half), y=48*Math.cos(half);
  const sectors=Array.from({length:seats},(_,i)=>`
    <g transform="rotate(${i*step})">
      <path d="M0 0L${-x} ${-y}${today?'A48 48 0 0 1':'L'} ${x} ${-y}Z" fill="${i%2?'#774129':'#673622'}" stroke="#d4a66e" stroke-width=".8"/>
      <path d="M0 -16L8 -30 0 -38 -8 -30Z M0 -21L4 -30 0 -34 -4 -30Z" fill="#d8aa6b" fill-rule="evenodd"/>
      <path d="M-12 -39H12M-10 -37H10" stroke="#edcb92" stroke-width=".7"/>
      <rect x="-10" y="-59" width="20" height="8" rx="3" fill="#4a3222" stroke="#b78e58"/>
    </g>`).join('');
  return `<svg viewBox="-62 -62 124 124" class="meeting-table" aria-hidden="true">
    ${sectors}
    <circle r="15" fill="#44281d" stroke="#ebc07c" stroke-width="1.5"/>
    <circle r="12" fill="none" stroke="#a67944"/>
    <path d="M0 -10Q1 -2 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -2 0 -10" fill="#ffdc95"/>
    <g class="seat">
      <rect x="-10" y="-59" width="20" height="8" rx="3" fill="#28685e" stroke="#fff3cc"/>
      <circle cy="-29" r="6" fill="#ffe0a1" stroke="#472511"/>
      ${today?'<path d="M-3 -30H3M-3 -28H1" stroke="#47301e"/>':'<circle cy="-29" r="3" fill="#28685e"/>'}
    </g>
  </svg>`;
}

function studyFor(item) {
  if (layer==='faith') return 'faith';
  if (layer==='production'||item.kind==='work') return 'production';
  if (layer==='farm') return 'farm';
  if (item.field==='science') return 'tech';
  if (item.kind==='farm') return 'farm';
  if (item.theme==='treaty') return 'power';
  return item.theme;
}
