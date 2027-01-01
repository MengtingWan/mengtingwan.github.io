// Music of each period, played only when asked for. The piece changes with the date.
const musicVolume=.55;
let musicOn=false,playing=null;
// Pausing the timeline holds the music too. It goes on from the same bar.
let held=false,storyRunning=false;
// The piece on its way out and the last short sound. A pause has to reach these too.
let leaving=null,effect=null;
// A phone lets a player sound only after a tap has started it once. So the same few players are
// used throughout, and all are started by the tap that turns the music on.
const voices=[new Audio(),new Audio()],effectVoice=new Audio();
const silentSound='data:audio/wav;base64,UklGRkMDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YR8DAACA'+'gICA'.repeat(266);
// An iPhone leaves the volume to its own buttons, so there a piece can only start and stop.
const canFade=(()=>{const probe=new Audio();probe.volume=.5;return probe.volume===.5;})();
const sounding=()=>musicOn && !held;
const remembered=key=>{try {return localStorage.getItem(key);} catch {return null;}};
const remember=(key,value)=>{try {localStorage.setItem(key,value);} catch {/* Private windows may refuse. */}};

function scoreFor(date) {
  const near=score=>date<score.from?score.from-date:date>score.to?date-score.to:0;
  const distance=Math.min(...scores.map(near));
  const fitting=scores.filter(score=>near(score)===distance);
  // A piece keeps playing for as long as it suits the date.
  return fitting.includes(playing?.score)?playing.score:fitting[0];
}

function fade(audio,to,duration=2600) {
  clearInterval(audio.fading);
  if (!canFade) {
    if (!to) audio.pause();
    return;
  }
  const from=audio.volume,start=performance.now();
  audio.fading=setInterval(()=>{
    const t=Math.min(1,(performance.now()-start)/duration);
    audio.volume=from+(to-from)*t;
    if (t<1) return;
    clearInterval(audio.fading);
    if (!to) audio.pause();
  },50);
}

// Some browsers will not stream sound from a file on disk, but can read it whole.
async function start(audio,file) {
  audio.file=file;
  try {
    await audio.play();
  } catch (error) {
    if (error.name!=='NotSupportedError') throw error;
    const sound=await (await fetch(file)).blob();
    if (audio.file!==file) return;
    audio.src=URL.createObjectURL(sound);
    await audio.play();
  }
}

function unlockVoices() {
  for (const audio of [...voices,effectVoice]) {
    if (audio.unlocked) continue;
    audio.unlocked=true;
    audio.src=silentSound;
    audio.play().catch(()=>{});
  }
}

function playScore(score) {
  if (!score) return;
  if (playing?.score===score) {
    const {audio}=playing;
    start(audio,score.file).then(()=>settleScore(audio,900)).catch(error=>giveUp(audio,error));
    return;
  }
  if (playing) {
    leaving=playing.audio;
    fade(leaving,0);
  }
  const audio=voices.find(voice=>voice!==playing?.audio);
  clearInterval(audio.fading);
  audio.src=score.file;
  audio.volume=0;
  audio.onended=()=>{
    // Take the next piece of the same years, or begin again.
    if (playing?.audio!==audio) return;
    const others=scores.filter(s=>s!==score && year>=s.from && year<=s.to);
    if (others.length) playScore(others[(scores.indexOf(score)+1)%others.length]);
    else audio.play().catch(error=>giveUp(audio,error));
  };
  playing={score,audio};
  start(audio,score.file).then(()=>settleScore(audio)).catch(error=>giveUp(audio,error));
  nameMusic();
}

function settleScore(audio,duration) {
  if (playing?.audio===audio && sounding()) fade(audio,musicVolume,duration);
  else audio.pause();
}

// Pausing while a piece is still loading interrupts it. That is not a failure to play.
function giveUp(audio,error) {
  if (error.name!=='AbortError' && playing?.audio===audio) silence();
}

const scoreName=score=>score.composer==='Anonymous'?score.title:`${score.composer}, ${score.title}`;
function nameMusic() {
  const button=$('#music-toggle'),score=sounding() && playing?.score;
  button.innerHTML=icon(sounding()?'music':'music-off');
  button.setAttribute('aria-pressed',String(sounding()));
  button.setAttribute('aria-label',sounding()?'Turn music off':'Turn music on');
  button.title=score?`Now playing: ${scoreName(score)} (${score.date}). Select to turn off.`:'Play music of the period';
}

// However the story was paused, the music pauses with it, and goes on when the story does.
function matchMusic() {
  const running=!!playTimer || !!passage;
  if (running===storyRunning) return;
  storyRunning=running;
  if (running) releaseMusic();
  else holdMusic();
}

function holdMusic() {
  clearTimeout(soundWait);
  for (const audio of [effect,leaving]) if (audio && !audio.paused) fade(audio,0,300);
  if (!sounding()) return;
  held=true;
  if (playing) fade(playing.audio,0,450);
  nameMusic();
}

function releaseMusic() {
  if (!held) return;
  held=false;
  if (musicOn) playScore(scoreFor(unstarted?storyStart:year));
  nameMusic();
}

function setMusic(on) {
  musicOn=on;
  held=false;
  remember('music',on?'on':'off');
  if (on) {
    unlockVoices();
    playScore(scoreFor(unstarted?storyStart:year));
  }
  else for (const audio of [playing?.audio,leaving,effect]) if (audio && !audio.paused) fade(audio,0,700);
  nameMusic();
}

function silence() {
  musicOn=false;
  nameMusic();
}

function followMusic() {
  if (!sounding()) return;
  const score=scoreFor(unstarted?storyStart:year);
  if (score!==playing?.score) playScore(score);
}

// Now and then an event is heard as well as seen: a press, a chisel, a bell for the dead.
// Only while the music is on and the story is running, and never on card after card.
const effectOf={print:'press',book:'quill',learning:'quill',building:'chisel',money:'coins',craft:'loom',trade:'sea',journey:'sea',
  war:'war',plague:'toll',hunger:'toll',disaster:'toll',faith:'bell',ruler:'page',law:'page',peace:'page',alliance:'page'};
let heard={index:-9,name:''},soundWait=null;
function soundEvent() {
  clearTimeout(soundWait);
  if (!sounding() || !visibleBeat()) return;
  const {item,index}=clock,{kind,major}=eventHeadline(item),name=effectOf[kind],since=Math.abs(index-heard.index);
  if (!name || !since || since<(major?3:6) || (name===heard.name && since<12)) return;
  // The sound falls as the seal touches the map.
  soundWait=setTimeout(()=>{
    if (!sounding() || clock?.item!==item || !$('main').classList.contains('clock-running')) return;
    heard={index,name};
    const audio=effect=effectVoice;
    clearInterval(audio.fading);
    audio.volume=name==='war'?.5:.75;
    audio.src=`sounds/${name}.mp3`;
    start(audio,audio.src).catch(()=>{});
  },700);
}

function closeTitle() {
  $('#cartouche').hidden=true;
  renderMarkers();
  map.focus({preventScroll:true});
}

function setupMusic() {
  // Offer music only when there is some to play.
  $('#music-toggle').hidden=$('#begin-music').hidden=!scores.length;
  if (!scores.length) $('#begin').textContent='Begin';
  $('#music-toggle').onclick=()=>setMusic(!sounding());
  $('#begin-music').onclick=()=>{setMusic(true);toggleClock();};
  $('#begin').onclick=toggleClock;
  $('#explore').onclick=closeTitle;
  document.addEventListener('visibilitychange',()=>{
    if (!sounding() || !playing) return;
    if (document.hidden) playing.audio.pause();
    else playing.audio.play().catch(silence);
  });
  $('#music-credits').innerHTML=scores.map(score=>
    `<p>${link(score.url,scoreName(score))}${score.also?` ${link(score.also,'second part')}`:''} (${score.date}). ${score.instrument?`${score.instrument}. `:''}${score.performer} · ${score.licence}</p>`).join('');
  $('#sound-credits').innerHTML=Object.values(effects).map(e=>`<p>${link(e.url,e.title)}. ${e.what} ${e.maker} · ${e.licence}</p>`).join('');
  nameMusic();
}
