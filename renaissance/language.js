// English is the source text. In Chinese, every string is translated as it reaches the page,
// so the records, their titles and the links between them stay the same in both languages.
// zh.js holds the dictionary; the rules here handle labels put together from parts.
let chinese=false;
const untranslated=new Set();
const spoken=new Map();
const number=text=>text.replace(/([\d.,]+)k\b/g,(_,n)=>`${+(parseFloat(n.replace(/,/g,''))/10).toFixed(2)}万`);

const chineseRules=[
  [/^([\d.,]+)k$/,s=>number(s)],
  [/^(.+), (.+), (c\. )?(\d{4})(?:[–-](\d{2,4}))?$/,(_,a,b,c,d,e)=>`${t(a)}，${t(b)}，${c?'约':''}${d}${e?`—${e}`:''}年`],
  [/^c\. (\d{4})(?:[–-](\d{2,4}))?$/,(_,a,b)=>`约${a}${b?`—${b}`:''}年`],
  [/^(\d{4})s$/,(_,a)=>`${a}年代`],
  [/^([+−-]?[\d.,]+)% since (\d{4})(s?)$/,(_,n,y,s)=>`比${y}年${s?'代':''}${/^[−-]/.test(n)?'减少':'增长'}${n.replace(/^[+−-]/,'')}%`],
  [/^(.+) · ([+−-]?[\d.,]+% since \d{4}s?)$/,(_,a,b)=>`${t(a)}，${t(b)}`],
  [/^(.+?) ([+−-]?[\d.,]+% since \d{4}s?)$/,(_,a,b)=>`${t(a)}${t(b)}`],
  [/^About ([\d.,]+k?) residents in (\d{4})$/,(_,n,y)=>`${y}年约有${number(n)}居民`],
  [/^About ([\d.,]+k?) residents$/,(_,n)=>`约${number(n)}居民`],
  [/^About ([\d.,]+k?) people live in (.+)$/,(_,n,c)=>`${t(c)}约有${number(n)}人居住`],
  [/^([\d.,]+k?) residents in (\d{4})$/,(_,n,y)=>`${y}年有${number(n)}居民`],
  [/^([\d.,]+k?) residents$/,(_,n)=>`${number(n)}居民`],
  [/^([+−-])([\d,]+) residents$/,(_,k,n)=>`${k==='+'?'增加':'减少'}${n}人`],
  [/^([\d.,]+k) in (\d{4})$/,(_,n,y)=>`${y}年${number(n)}人`],
  [/^([\d.,]+) in (\d{4})$/,(_,n,y)=>`${y}年${n}人`],
  [/^(.+) had about ([\d.,]+) (more|fewer) residents than in (\d{4})$/,(_,c,n,m,y)=>`${t(c)}的居民比${y}年约${m==='more'?'多':'少'}${n}人`],
  [/^(.+) had about ([\d.,]+) residents$/,(_,c,n)=>`${t(c)}约有${n}居民`],
  [/^Compare (.+) in (\d{4}): ([\d.,]+) residents$/,(_,c,y,n)=>`比较${y}年的${t(c)}：${n}居民`],
  [/^Compare (.+)$/,(_,c)=>`比较${t(c)}`],
  [/^Estimated population in (\d{4}): ([\d,]+)$/,(_,y,n)=>`${y}年估计人口：${n}`],
  [/^Estimated population in (\d{4}): ([\d,]+)\. View population history$/,(_,y,n)=>`${y}年估计人口：${n}。查看人口变化`],
  [/^No estimate (?:for|in) (\d{4})$/,(_,y)=>`${y}年无估计数据`],
  [/^(\d+) of (\d+) (events|links|places|stories)(?: in (.+))?$/,(_,a,b,k,c)=>`${c?`${t(c)} · `:''}第${a}${{events:'个',links:'条',places:'处',stories:'篇'}[k]}，共${b}${{events:'个',links:'条',places:'处',stories:'篇'}[k]}`],
  [/^Story (\d+) of (\d+)$/,(_,a,b)=>`第${a}篇，共${b}篇`],
  [/^(\d+) of (\d+)$/,(_,a,b)=>`${a} / ${b}`],
  [/^Detail (\d+): (.+)$/,(_,a,b)=>`细节${a}：${t(b)}`],
  [/^(\d+) events? in view$/,(_,n)=>`当前显示${n}个事件`],
  [/^Play (\d+) events? in (.+)$/,(_,n,c)=>`播放${t(c)}的${n}个事件`],
  [/^(\d+) (events?|links?|stories|story|records?|towns?|cities|places?|works?|years?|markets?)$/,(_,n,k)=>
    n+{event:'个事件',link:'条往来',stor:'篇故事',record:'条记录',town:'座城镇',cit:'座城市',place:'处地点',work:'件作品',year:'年',market:'个市场'}[k.replace(/(y|ies|s)$/,'')]],
  [/^(\d+)( more)? places? hit in (\d{4}), deaths unknown$/,(_,n,more,y)=>`${y}年${more?'另':''}有${n}地遭瘟疫，死亡人数不详`],
  [/^(\d+) more (.+)$/,(_,n,k)=>`另有${t(`${n} ${k}`)}`],
  [/^(\d+) Italian cities$/,(_,n)=>`${n}座意大利城市`],
  [/^(\d+) printing towns$/,(_,n)=>`${n}座印刷城镇`],
  [/^(\d+) towns? with printing by (\d{4})$/,(_,n,y)=>`到${y}年已有${n}座城镇有印刷业`],
  [/^(\d+) new in (\d{4})$/,(_,n,y)=>`${y}年新增${n}座`],
  [/^(\d+) first recorded in (\d{4})$/,(_,n,y)=>`${y}年首次记载${n}座`],
  [/^First print in (\d{4})$/,(_,y)=>`${y}年首次印刷`],
  [/^(\d+) years? with (?:plague )?reports$/,(_,n)=>`${n}个年份有瘟疫记录`],
  [/^(\d+) towns? reporting plague$/,(_,n)=>`${n}座城镇有瘟疫记录`],
  [/^Plague reported in (\d{4})$/,(_,y)=>`${y}年有瘟疫记录`],
  [/^(\d+) (stories|links) in this period$/,(_,n,k)=>`这一时期有${n}${k==='links'?'条往来':'则故事'}`],
  [/^(\S+): ([A-Z][A-Za-z ,&]+)$/,(all,subject,list)=>{
    const parts=list.split(', ');
    return parts.every(p=>chineseText[p] || chineseNames[p])?`${chineseText[subject] || subject}：${parts.map(p=>chineseText[p] || chineseNames[p]).join('、')}`:all;
  }],
  [/^Plague reports: (.+)$/,(_,y)=>`瘟疫记录：${y.replace(/, | /g,'、')}`],
  [/^(\d+) years? (earlier|later)$/,(_,n,k)=>`${n}年${k==='earlier'?'前':'后'}`],
  [/^Records near (\d{4})$/,(_,y)=>`${y}年前后的记录`],
  [/^No records near (\d{4})$/,(_,y)=>`${y}年前后没有记录`],
  [/^Dashed lines are later than (\d{4})$/,(_,y)=>`虚线晚于${y}年`],
  [/^Series peak: (.+)$/,(_,n)=>`最高值：${n}`],
  [/^([+−-]?[\d.,]+) g silver \/ litre(?: since (\d{4})s)?$/,(_,n,y)=>`${y?`比${y}年代变化`:''}每升${n}克银`],
  [/^([\d.,]+) g of silver per litre$/,(_,n)=>`每升${n}克银`],
  [/^([\d.,]+) ha$/,(_,n)=>`${n}公顷`],
  [/^([\d.,]+) km$/,(_,n)=>`${n}公里`],
  [/^Printing (?:reaches|recorded in) (.+?)(?:(?: and|,) (\d+) more towns)?$/,(_,c,n)=>`印刷术传到${c.split(' and ').map(t).join('和')}${n?`等${+n+1}座城镇`:''}`],
  [/^Printing recorded in (\d+) more towns$/,(_,n)=>`又有${n}座城镇出现印刷`],
  [/^By (\d{4}), records place a printing press in (.+)\.$/,(_,y,c)=>`据记载，${towns(c)}最迟在${y}年已有印刷所。`],
  [/^Earthquake (?:in|near|strikes) (.+?)\.?$/,(_,c)=>`${t(c)}发生地震`],
  [/^The Italian earthquake catalogue estimates the (.+) shock at magnitude ([\d.]+)\.?$/,(_,d,m)=>`意大利地震目录估计，${day(d)}的地震为${m}级。`],
  [/^The Italian earthquake catalogue places the epicentre near ([\d.]+)° N, ([\d.]+)° E\. Its estimated magnitude is ([\d.]+?)\.? Historical magnitudes are reconstructions, not instrumental readings\.$/,
    (_,n,e,m)=>`意大利地震目录将震中定在北纬${n}度、东经${e}度附近，估计为${m}级。历史震级由史料推算，并非仪器读数。`],
  [/^(\d+) years after the earliest entry in this Italian chronology\. By the end of (\d{4}),? ([\d,]+) towns had appeared in the record\. This date does not tell us how many people could read or afford a book\.$/,
    (_,n,y,k)=>`距这份意大利年表的最早记录已有${n}年。到${y}年底，共有${k}座城镇出现在记录中。但这个日期并不能说明有多少人识字，或买得起书。`],
  [/^(.+) lay within this state in (\d{4})\.?$/,(_,c,y)=>`${y}年，${t(c)}属于该国。`],
  [/^No diplomatic records here through (\d{4}) in this selection\.$/,(_,y)=>`本选辑中，此地到${y}年为止没有外交记录。`],
  [/^This date locates (.+)$/,null],
  [/^Now playing: (.+) \(([^)]+)\)\. Select to turn off\.$/,(_,a,d)=>`正在播放：${t(a)}（${d}）。点按可关闭。`],
  [/^The series has no estimate for (.+) in (\d{4})\. A gap does not mean the city was empty\.$/,(_,c,y)=>`这份数据没有${t(c)}在${y}年的估计。空缺不代表城中无人。`],
  [/^Map color in (\d{4})$/,(_,y)=>`${y}年的地图色调`],
  [/^(\d+) moments$/,(_,n)=>`${n}个事件`],
  [/^Share of Europe’s artists and scholars, (\d{4})$/,(_,y)=>`${y}年，各城占全欧艺术家与学者的比例`],
  [/^Editions printed in each town by (\d{4})$/,(_,y)=>`到${y}年，各城印行的版本数`],
  [/^About ([\d,.]+) in 100 of Europe’s known artists and scholars$/,(_,n)=>`每百名有记载的欧洲艺术家与学者中约有${n}人在此`],
  [/^About ([\d,.]+) known editions$/,(_,n)=>`已知约${n}种版本`],
  [/^Now showing: (.+)$/,(_,name)=>`现在显示：${t(name)}`],
  [/^How busy trade was, (\d{4}) \(our estimate\)$/,(_,y)=>`${y}年贸易繁忙程度（本图估计）`],
  [/^Most: (.+)$/,(_,list)=>`最多：${list.split(', ').map(item=>item.replace(/^(.+?)( [\d,]+%?)?$/,(_,name,n='')=>t(name)+n)).join('、')}`],
  [/^Battles & sieges within 100 km, (\d{4})(?:–(\d{4}))?$/,(_,a,b)=>`100公里内的战役与围城，${a}${b?`—${b}`:''}年`],
  [/^No plague reported in (\d{4})$/,(_,y)=>`${y}年没有瘟疫记录`],
  [/^(\d+) battles? (?:or siege|and sieges) in (\d{4})$/,(_,n,y)=>`${y}年有${n}场战役或围城`],
  [/^No battle or siege recorded in (\d{4})$/,(_,y)=>`${y}年没有战役或围城的记录`],
  [/^About ([\d.,]+) residents, estimated$/,(_,n)=>`约${number(n)}居民（推算）`],
  [/^City residents, figures for (\d{4})$/,(_,y)=>`城市居民，数字为${y}年`],
  [/^City residents, estimate for (\d{4})$/,(_,y)=>`城市居民，${y}年估计`],
  [/^Share of residents killed, (\d{4})(?:–(\d{4}))?$/,(_,a,b)=>`死于瘟疫的居民比例，${a}${b?`—${b}`:''}年`],
  [/^About (\d+) in 100 residents died of plague, (\d{4})(?:–(\d{4}))?$/,(_,n,a,b)=>`${a}${b?`—${b}`:''}年，每百名居民约有${n}人死于瘟疫`],
  [/^Plague in (\d{4}), deaths unknown$/,(_,y)=>`${y}年有瘟疫，死亡人数不详`],
  [/^(?:(\d+)(?:–(\d+))? )?(January|February|March|April|May|June|July|August|September|October|November|December) (\d{4})$/,
    (_,a,b,m,y)=>`${y}年${months.indexOf(m)+1}月${a?`${a}${b?`—${b}`:''}日`:''}`],
  [/^(Spring|Summer|Autumn|Winter) (\d{4})$/,(_,s,y)=>`${y}年${{Spring:'春',Summer:'夏',Autumn:'秋',Winter:'冬'}[s]}`],
  [/^On the map in (\d{4})$/,(_,y)=>`${y}年的地图上`],
  [/^Events in (.+)$/,(_,c)=>known(c) && `${t(c)}的事件`],
  [/^Since (\d{4})$/,(_,y)=>`${y}年以来`],
  [/^since (\d{4})(s?)$/,(_,y,s)=>`与${y}年${s?'代':''}相比`],
  [/^Unchanged since (\d{4})(s?)$/,(_,y,s)=>`与${y}年${s?'代':''}持平`],
  [/^([+−-])([\d,]+) residents since (\d{4})$/,(_,k,n,y)=>`比${y}年${k==='+'?'增加':'减少'}${n}人`],
  [/^The gap in the record for (.+) is not a population of zero\.$/,(_,c)=>`${t(c)}的记录有空缺，并不代表无人居住。`],
  [/^The largest estimate for (.+) was ([\d,]+) in (\d{4})\.$/,(_,c,n,y)=>`${t(c)}的最高估计为${y}年的${n}人。`],
  [/^That puts (.+) about ([\d,]+) (above|below) (.+)\.$/,(_,a,n,k,b)=>`${t(a)}比${t(b)}约${k==='above'?'多':'少'}${n}人。`],
  [/^There is no estimate for (.+) in (\d{4})\.$/,(_,c,y)=>`${t(c)}在${y}年没有估计数据。`],
  [/^(.+) ranks (\d+) of (\d+) towns with estimates for (\d{4})\.$/,(_,c,a,b,y)=>`${y}年有估计数据的${b}座城镇中，${t(c)}位列第${a}。`],
  [/^Reported in ([\d, ]+)\.$/,(_,y)=>`${y.replace(/, /g,'、')}年有瘟疫记录。`],
  [/^This collection records (\d+) distinct years here, from (\d{4}) to (\d{4})\.$/,(_,n,a,b)=>`此地在${a}年到${b}年间共有${n}个年份留下记录。`],
  [/^Mean (.+) price for (\d+) recorded years? in (\d{4})(?:s|[–-](\d{4}))?\.$/,(_,c,n,a,b)=>`${b?`${a}—${b}年`:`${a}年代`}间${n}个有记录年份的${t(c[0].toUpperCase()+c.slice(1))}平均价格。`],
  [/^The highest annual price in that sample was ([\d.]+) g in (\d{4})\.$/,(_,n,y)=>`其中年均价最高的是${y}年，为${n}克。`],
  [/^One gram of silver bought about ([\d.,]+) litres of (.+) in (.+) in (\d{4})\.$/,(_,n,g,c,y)=>`${y}年，在${t(c)}，一克银约可买${n}升${t(g[0].toUpperCase()+g.slice(1))}。`],
  [/^Event (\d+) of (\d+)$/,(_,a,b)=>`第${a}件，共${b}件`],
  [/^City residents, (\d{4})$/,(_,y)=>`城市居民，${y}年`],
  [/^City view: (.+)$/,(_,c)=>`城市档案：${t(c)}`],
  [/^Explore connections with (.+)$/,(_,c)=>`查看与${t(c)}的往来`],
  [/^Also linked to (.+)$/,(_,c)=>`与${t(c)}有关的其他往来`],
  [/^(Enlarge|Look closer at) (.+)$/,(_,k,c)=>`${k==='Enlarge'?'放大':'细看'}${t(c)}`],
  [/^(.+) \(Painting\)$/,(_,c)=>`${t(c)}（绘画）`],
  [/^(?:List of )?(rulers|monarchs|dukes) of (.+)$/i,null],
  [/^Next(?: ·)? (.+)$/,(_,c)=>`下一篇 · ${t(c)}`],
  [/^(From|To|In|Through|By|Until|Before|After|About|begun|Begun) (\d{4})$/,(_,k,y)=>({From:`${y}年起`,To:`至${y}年`,In:`${y}年`,Through:`到${y}年`,By:`到${y}年`,Until:`至${y}年`,Before:`${y}年前`,After:`${y}年后`,About:`约${y}年`,begun:`${y}年动工`,Begun:`${y}年动工`})[k]],
  [/^(From|To) (.+)$/,(_,k,c)=>known(c) && `${k==='From'?'来自':'前往'}${t(c)}`],
  [/^(.+) \(([\d–-]+)\)$/,(_,a,b)=>known(a) && `${t(a)}（${b}）`],
  [/^(.+) \((.+)\)$/,(_,a,b)=>known(a) && known(b) && `${t(a)}（${t(b)}）`],
  [/^(Events|Connections|Records|Works|Towns|Places|Stories|Remaining|This year|Modena|Cropland|Farmland|GDP\/person|Real rate): (.+)$/,(_,a,b)=>`${t(a)}：${t(b)}`],
  [/^(Commune|Lordship|Republic|Duchy|Marquisate|County|Kingdom|Signoria) of (.+)$/,(_,k,c)=>known(c) && `${t(c)}${{Commune:'公社',Lordship:'领主国',Republic:'共和国',Duchy:'公国',Marquisate:'侯国',County:'伯国',Kingdom:'王国',Signoria:'执政团'}[k]}`]
];

const months='January February March April May June July August September October November December'.split(' ');
const day=text=>text.replace(/^(?:(\d+) )?([A-Z][a-z]+)$/,(_,d,m)=>`${months.indexOf(m)+1}月${d?`${d}日`:''}`);
const towns=text=>text.replace(/ and (\d+) other towns$/,(_,n)=>`#${n}`).split(/, | and /).map(part=>{
  const [name,rest]=part.split('#');
  return t(name)+(rest?`等另外${rest}座城镇`:'');
}).join('、').replace('、和','和');

const known=text=>chineseText[text]!==undefined || chineseNames[text]!==undefined || /^[\d\s.,–—%+−-]*$/.test(text) || compose(text)!=null;
const t=text=>speak(text) ?? text;

// Whole string first, then a pattern, then its parts.
function compose(text) {
  for (const [pattern,build] of chineseRules) {
    const match=build && text.match(pattern);
    const result=match && build(...match);
    if (result) return result;
  }
  for (const [mark,joint] of [['\n','\n'],[' · ',' · '],[' → ',' → '],[' ↔ ',' ↔ ']]) {
    if (text.includes(mark)) return text.split(mark).map(t).join(joint);
  }
  const sentences=text.split(/(?<=[.?!]) (?=[A-Z“‘\d])/);
  if (sentences.length>1 && sentences.some(known)) return sentences.map(part=>{
    const said=t(part);
    return said===part && /\.$/.test(part)?`${t(part.slice(0,-1))}。`:said;
  }).join('');
  if (/\.$/.test(text) && known(text.slice(0,-1))) return `${t(text.slice(0,-1))}。`;
  for (const [mark,joint] of [[': ','：'],[', then ','，后为'],[' & ','与'],[', ','，'],[' and ','和'],['–','–']]) {
    const parts=text.split(mark);
    if (parts.length>1 && parts.every(part=>part && known(part))) return parts.map(t).join(joint);
  }
  return null;
}

function speak(text) {
  if (spoken.has(text)) return spoken.get(text);
  const result=chineseText[text] ?? chineseNames[text] ?? (/[A-Za-z]{2}/.test(text)?compose(text):number(text));
  spoken.set(text,result);
  return result;
}

// What a label will read as, for code that measures or draws it.
function say(text) {
  return chinese?t(text):text;
}

const originals=new WeakMap();
const spokenAttributes=['title','aria-label','alt'];
const silent=element=>element?.closest('.source:not(figcaption *),[data-original],script,style');

function speakText(node) {
  const last=originals.get(node);
  if (last && node.data===last.said) return;
  const text=node.data,plain=text.replace(/\s+/g,' ').trim();
  if (!/[A-Za-z]/.test(plain) || /[\u4e00-\u9fff]/.test(plain)) return;
  if (silent(node.parentElement)) return;
  const said=speak(plain);
  if (said==null) {
    if (/[A-Za-z]{2}/.test(plain)) untranslated.add(plain);
    return;
  }
  node.data=said;
  originals.set(node,{text,said});
}

function speakAttributes(element) {
  for (const name of spokenAttributes) {
    const text=element.getAttribute(name);
    if (!text) continue;
    const kept=originals.get(element) || {};
    if (kept[name]?.said===text) continue;
    const said=speak(text.replace(/[^\S\n]+/g,' ').trim());
    if (said==null) {
      if (/[A-Za-z]{2}/.test(text)) untranslated.add(text);
      continue;
    }
    kept[name]={text,said};
    originals.set(element,kept);
    element.setAttribute(name,said);
  }
}

function walk(root,visit) {
  if (root.nodeType===3) return visit(root);
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);
  const nodes=[root];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(visit);
}
const speakNode=node=>node.nodeType===3?speakText(node):node.nodeType===1 && !silent(node) && speakAttributes(node);

// Runs before the browser paints, so no English shows through.
const interpret=changes=>{
  for (const change of changes) {
    if (change.type==='characterData') speakText(change.target);
    else if (change.type==='attributes') speakNode(change.target);
    else for (const node of change.addedNodes) walk(node,speakNode);
  }
};
const interpreter=new MutationObserver(interpret);
// Code that measures labels needs them in the language on screen.
const settleLanguage=()=>{if (chinese) interpret(interpreter.takeRecords());};

// Longer passages in the notes are translated as whole paragraphs, links included.
const notesInEnglish=new Map();
function translateNotes() {
  for (const element of document.querySelectorAll('dialog[aria-labelledby="notes-title"] :is(h2,h3,p,summary)')) {
    if (!notesInEnglish.has(element)) notesInEnglish.set(element,element.innerHTML);
    const english=notesInEnglish.get(element);
    const said=chineseNotes[english.trim()];
    if (!said) continue;
    element.toggleAttribute('data-original',chinese);
    element.innerHTML=chinese?said:english;
  }
}

function restoreEnglish() {
  walk(document.body,node=>{
    const kept=originals.get(node);
    if (!kept) return;
    if (node.nodeType===3) {
      if (node.data===kept.said) node.data=kept.text;
    } else for (const name of spokenAttributes) {
      if (kept[name] && node.getAttribute(name)===kept[name].said) node.setAttribute(name,kept[name].text);
    }
    originals.delete(node);
  });
}

// The English names of the seas are drawn as strokes, so Chinese needs its own lettering.
function letterSeas() {
  for (const name of document.querySelectorAll('.landmark[data-sea]')) {
    if (chinese) name.textContent=name.dataset.sea;
    else name.innerHTML=seaInscription(name.dataset.sea);
  }
}

function setLanguage(next,redraw=true) {
  if (next===chinese) return;
  chinese=next;
  remember('language',chinese?'zh':'en');
  document.documentElement.lang=chinese?'zh-Hans':'en';
  document.title=chinese?'文艺复兴 · 从意大利出发，1300–1633':'Renaissance · From Italy outward, 1300–1633';
  translateNotes();
  if (chinese) {
    walk(document.body,speakNode);
    interpreter.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:spokenAttributes});
  } else {
    interpreter.disconnect();
    restoreEnglish();
  }
  const button=$('#language');
  button.textContent=chinese?'English':'中文';
  button.lang=chinese?'en':'zh-Hans';
  button.title=chinese?'Switch to English':'切换到中文';
  button.setAttribute('aria-label',button.title);
  if (!redraw) return;
  letterSeas();
  renderMarkers();
}

// The dictionary is a third of the page's weight, so it is fetched only for those who read it.
function withChinese(then) {
  if (typeof chineseText!=='undefined') return then();
  const script=document.createElement('script');
  script.src='zh.js?v=5a13d152b2';
  script.onload=then;
  document.head.append(script);
}

const hosted=location.protocol.startsWith('http');
function nameEdition() {
  const url=new URL(location.href);
  if (hosted) {
    url.searchParams.delete('lang');
    url.pathname=url.pathname.replace(/[^/]*$/,chinese?'zh':'');
  } else url.searchParams.set('lang',chinese?'zh':'en');
  try {history.replaceState(null,'',url);} catch {}
}

function setupLanguage() {
  // An option without a value would lose its meaning once its label changes.
  for (const option of document.querySelectorAll('option:not([value])')) option.value=option.textContent;
  $('#language').onclick=()=>withChinese(()=>{
    setLanguage(!chinese);
    nameEdition();
  });
  // The address decides: the page itself is English, and /zh or ?lang=zh is Chinese. Opened from a disk,
  // where there is no such address, the last choice is kept.
  const asked=new URLSearchParams(location.search).get('lang');
  const wanted=asked?asked.startsWith('zh'):document.documentElement.dataset.edition==='zh' || (!hosted && remembered('language')==='zh');
  if (wanted) withChinese(()=>setLanguage(true));
}
