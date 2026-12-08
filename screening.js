function followPaperPointer(area, surface) {
 const allowTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
 function reset() {
  surface.style.removeProperty('--pitch');
  surface.style.removeProperty('--yaw');
 }
 area.addEventListener('pointermove', event => {
  if (!allowTilt.matches || event.pointerType !== 'mouse') return;
  const bounds = area.getBoundingClientRect();
  const limit = value => Math.max(-1, Math.min(1, value));
  const x = limit((event.clientX - bounds.left) / bounds.width * 2 - 1);
  const y = limit((event.clientY - bounds.top) / bounds.height * 2 - 1);
  surface.style.setProperty('--pitch', (4 * y).toFixed(2) + 'deg');
  surface.style.setProperty('--yaw', (-6 * x).toFixed(2) + 'deg');
 });
 area.addEventListener('pointerleave', reset);
 area.addEventListener('pointercancel', reset);
 return reset;
}

const screening = (() => {
 const stage = document.querySelector('#screening');
 const playerButton = document.querySelector('#screening-play');
 const preview = playerButton.querySelector('video');
 let source, audio, stageActive = false, lightsOn = false;

 const asset = name => images[name] || 'assets/' + name;
 playerButton.querySelector('img').src = asset('hot.jpg');
 function sheet(background) {
  const picture = document.createElement('canvas');
  picture.width = 1160;
  picture.height = 760;
  const ink = picture.getContext('2d');
  ink.fillStyle = background;
  ink.fillRect(0,0,picture.width,picture.height);
  return {picture,ink};
 }

 function label(ink,text,x,y,size,color,font='Arial') {
  ink.font = `600 ${size}px ${font}`;
  ink.fillStyle = color;
  ink.fillText(text,x,y);
 }

 function makePrompt() {
  const {picture,ink} = sheet('#f6efe2');
  label(ink,'Prompt Structure',56,72,43,'#913939','Georgia');
  label(ink,'Storyboard master sheet',57,120,23,'#775247','monospace');
  const rows = [
   ['Character A','<character reference>   @image asset'],
   ['Character B','<character reference>   @image asset'],
   ['Creative overview','<scene description> → camera position & shot size @reference'],
   ['Character A','<action description>: dialogue'],
   ['Character B','<action description>: dialogue'],
   ['Sound & lighting','<voice-over and lighting cues>'],
  ];
  ink.strokeStyle = '#cfae9d';
  ink.lineWidth = 2;
  ink.setLineDash([6,5]);
  rows.forEach(([title,body],i) => {
   const y = 166+i*92;
   ink.beginPath();ink.moveTo(56,y);ink.lineTo(1100,y);ink.stroke();
   label(ink,title,58,y+34,23,'#3c352f','monospace');
   label(ink,body,58,y+66,25,'#8a5145','monospace');
  });
  document.querySelector('#production-prompt').src = picture.toDataURL('image/png');
 }

 document.querySelectorAll('[data-proof]').forEach(img => {img.src = asset(img.dataset.proof)});
 makePrompt();

 document.querySelectorAll('.scroll-exhibit .thread-heading').forEach(heading => {
  coverLettering.heading(heading, heading.textContent);
 });
 document.querySelectorAll('.scroll-exhibit img').forEach(image => {image.draggable = false});

 // The exhibit stays in view after its cards settle.
 const backing = document.querySelector('#exhibit-backing');
 const spreads = [
  ['production',4.22,5.45],
  ['evidence',8.2,9.57],
 ].map(([id,start,end]) => {
  const panel = document.getElementById(id);
  const resetTilt = followPaperPointer(panel, panel.querySelector('.paper-surface'));
  return {panel,start,end,resetTilt,cards:[...panel.querySelectorAll('figure')]};
 });
 const smooth = (start,end,value) => {
  const t = Math.max(0,Math.min(1,(value-start)/(end-start)));
  return t*t*(3-2*t);
 };
 const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
 function updateExhibits(progress) {
  let foreground = '';
  let amount = 0;
  for (const {panel,start,end,resetTilt,cards} of spreads) {
   const shown = progress > start && progress < end;
   if (panel.hidden === shown) {
    panel.hidden = !shown;
    if (!shown) resetTilt();
   }
   if (!shown) continue;
   const leave = 1-smooth(end-.16,end,progress);
   const reveal = smooth(start,start+.27,progress)*leave;
   foreground = panel.id;
   amount = reveal;
   panel.style.opacity = reveal;
   panel.inert = reveal < .82;
   cards.forEach((card,i) => {
    const delay = (panel.id === 'evidence' ? Math.floor(i/2) : i)*.1;
    const lift = reduceMotion ? 1 : smooth(start+delay,start+.27+delay,progress);
    card.style.opacity = lift;
    card.style.transform = reduceMotion ? '' : `translateY(${(1-lift)*48}px) rotate(${(i?1:-1)*(1-lift)*3}deg)`;
   });
  }
  backing.style.opacity = amount;
  backing.dataset.spread = foreground;
  return Boolean(foreground);
 }

 function unlockAudio() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  audio ||= new Audio();
  if (audio.state === 'suspended') audio.resume().catch(() => {});
 }

 function switchSound(on) {
  if (audio?.state !== 'running') return;
  const since = audio.currentTime;
  const spring = audio.createOscillator();
  const gain = audio.createGain();
  spring.type = 'triangle';
  spring.frequency.setValueAtTime(on ? 420 : 310, since);
  spring.frequency.exponentialRampToValueAtTime(on ? 195 : 106, since + .065);
  gain.gain.setValueAtTime(.0001, since);
  gain.gain.exponentialRampToValueAtTime(.095, since + .004);
  gain.gain.exponentialRampToValueAtTime(.0001, since + .094);
  spring.connect(gain).connect(audio.destination);
  spring.start(since);
  spring.stop(since + .095);
 }

 function setLights(on) {
  if (lightsOn !== on) switchSound(on);
  lightsOn = on;
  document.body.dataset.screening = stageActive ? (on ? 'lit' : 'dark') : 'off';
 }

 function stopPreview() {
  preview.pause();
  playerButton.classList.remove('is-previewing');
 }

 function startPreview() {
  if (!stageActive || reduceMotion) return;
  if (!preview.hasAttribute('src')) preview.src = source();
  preview.play().catch(() => {});
 }

 preview.addEventListener('loadedmetadata', () => {
  if (preview.duration > 57.4) preview.currentTime = 54.9;
 });
 preview.addEventListener('timeupdate', () => {
  if (preview.duration > 57.4 && preview.currentTime > 57.4) preview.currentTime = 54.9;
 });
 preview.addEventListener('playing', () => playerButton.classList.add('is-previewing'));
 playerButton.addEventListener('pointerenter', startPreview);
 playerButton.addEventListener('pointerleave', stopPreview);

 function update(progress) {
  const active = progress >= 3.95 && progress <= 4.19;
  if (active === stageActive) return active;
  stageActive = active;
  stage.hidden = !active;
  setLights(!active);
  if (!active) stopPreview();
  return active;
 }

 function connect(actions) {
  source = actions.source;
  lightsOn = true;
  playerButton.onclick = () => {
   stopPreview();
   setLights(false);
   actions.play();
  };
  addEventListener('pointerdown', unlockAudio, { once:true, capture:true });
  addEventListener('keydown', unlockAudio, { once:true, capture:true });
 }

 return { connect, update, updateExhibits, stopPreview, relight:()=>setLights(true) };
})();
