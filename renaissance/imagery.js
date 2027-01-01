// Pictures of the period. Each event shows a real object: the work itself, a print of the
// event, or something made near that time. The label under it always says what it is.
const plateFile=id=>`plates/${id}.webp`;

// New towns join each year's list as research improves, so their picture goes by the year.
const pressPlate=year=>Object.entries(plateOf).filter(([key])=>key.includes(' Printing recorded')).reduce((a,b)=>
  Math.abs(parseInt(b[0])-year)<Math.abs(parseInt(a[0])-year)?b:a)[1];
function momentPlate(item) {
  const image=item.image || (item.flow==='Portinari Triptych' && 'portinari');
  if (image) return {src:`works/${image}.webp`,painting:true,image,
    label:[item.maker || (image==='portinari'?'Hugo van der Goes':''),item.when || item.year].filter(Boolean).join(', ')};
  const [id,relation]=item.plate || plateOf[`${item.year} ${item.title}`] || (item.towns && pressPlate(item.year)) || [];
  const plate=plates[id] || widerPlates[id];
  if (plate) return {...plate,src:plateFile(id),relation,label:plateLabel(plate)};
  const portrait=item.person && widerPortraits[item.person];
  if (portrait) return {...widerPlates[portrait],src:plateFile(portrait),relation:'subject',label:plateLabel(widerPlates[portrait])};
  return cityPlate(item.home || item.city);
}

const plateLabel=({title,maker,date})=>[title,/^unknown/i.test(maker||'')?'':maker,date].filter(Boolean).join(', ');
function cityPlate(city) {
  const view=cityViews[city];
  return view && {...view,src:view.file,relation:'place',label:plateLabel(view)};
}

const plateImage=(plate,alt='')=>
  `<img src="${plate.src}" alt="${escapeText(alt)}" draggable="false"${plate.focus?` style="object-position:${plate.focus}"`:''}>`;
const escapeText=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);

// The picture on the playback card, with its museum label.
function cardPlate(item) {
  const plate=momentPlate(item);
  if (!plate) return '';
  return `<span class="plate${plate.painting?' framed':''}"${plate.image?` data-image="${plate.image}"`:''}>${plate.image==='portinari'?openingAltarpiece(plate.src):plateImage(plate)}</span>
    <span class="plate-label">${escapeText(plate.label)}</span>`;
}

// The same picture at the head of a page, with a link to where it comes from.
function figure(plate) {
  if (!plate) return '';
  return `<figure class="plate-figure">${plateImage(plate,plate.title)}
    <figcaption>${plate.url?link(plate.url,escapeText(plate.label)):escapeText(plate.label)}</figcaption></figure>`;
}
