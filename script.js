/* ============================
  EDIT ONLY THE TIMELINE BELOW
  times are in seconds (float allowed)
  photo filenames must be inside assets/
  ============================ */

const TIMELINE = [
  // { t: numberSeconds, photo: "pX.jpg", text: "exact text (as in video)", style: "fade" }
  { t: 0.00, photo: "p1.jpg", text: "Happy Birthday ❤️", style: "big" },
  { t: 3.80, photo: "p1.jpg", text: "To the one who stole my heart", style: "fade" },
  { t: 7.10, photo: "p2.jpg", text: "You brighten every day", style: "fade" },
  { t: 10.60, photo: "p3.jpg", text: "I’m grateful for you", style: "fade" },
  { t: 14.20, photo: "p4.jpg", text: "You are my world", style: "fade" },
  { t: 18.00, photo: "p5.jpg", text: "Forever and always", style: "fade" },
  { t: 22.00, photo: "p6.jpg", text: "Happy Birthday, my love 🎂", style: "big" },
  // Add final end or looping slide if desired
];

/* ============================
  No need to edit below this line unless you want advanced behavior
  ============================ */

const bg = document.getElementById('bg');
const startBtn = document.getElementById('startBtn');
const gate = document.getElementById('gate');
const app = document.getElementById('app');
const photoA = document.getElementById('photoA');
const photoB = document.getElementById('photoB');
const bigText = document.getElementById('bigText');
const playPause = document.getElementById('playPause');
const replay = document.getElementById('replay');

let activeImg = 0;
const images = [photoA, photoB];

function showPhoto(name){
  const next = (activeImg + 1) % 2;
  images[next].src = `assets/${name}`;
  images[next].classList.add('active');
  images[activeImg].classList.remove('active');
  activeImg = next;
}

function showText(txt, style){
  bigText.className = "bigText";
  if(style === 'big') bigText.classList.add('glow');
  bigText.innerHTML = txt;
}

function seekTo(t){
  try{ bg.currentTime = t; }catch(e){}
  updateOnce(t);
}

function updateOnce(t){
  // find last timeline entry <= t
  let chosen = TIMELINE[0];
  for(let i=0;i<TIMELINE.length;i++){
    if(t + 0.05 >= TIMELINE[i].t) chosen = TIMELINE[i];
    else break;
  }
  showPhoto(chosen.photo);
  showText(chosen.text, chosen.style);
}

let tickInterval = null;
function startSync(){
  if(tickInterval) clearInterval(tickInterval);
  tickInterval = setInterval(()=>{
    const ct = bg.currentTime;
    updateOnce(ct);
  }, 220);
}

startBtn.addEventListener('click', async ()=>{
  // hide gate, show app
  gate.style.display = 'none';
  app.classList.remove('hidden');
  try{ await bg.play(); }catch(e){ /* mobile may block but gate circumvents */ }
  startSync();
});

playPause.addEventListener('click', ()=> {
  if(bg.paused){ bg.play(); playPause.textContent='Pause ⏸'; }
  else { bg.pause(); playPause.textContent='Play ▶'; }
});

replay.addEventListener('click', ()=>{
  bg.currentTime = 0;
  updateOnce(0);
  try{ bg.play(); }catch(e){}
});

/* init first frame */
updateOnce(0);
