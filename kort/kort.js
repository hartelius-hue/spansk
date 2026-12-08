const root = document.getElementById('cards');
try { const a=JSON.parse(localStorage.getItem('holaluna-rejse-v1'))?.age; document.body.dataset.age=[0,1,2,3].includes(a)?a:0; } catch {}
const colors = [
  ['#fde3b0','#b56b38'],['#e3ebcd','#608154'],['#e6dcef','#8e6f97'],
  ['#ffdcd0','#bd7058'],['#e4edcc','#718446'],['#f5debd','#a1784b'],
  ['#f9d6cb','#b26353'],['#deebd2','#678857'],['#deebf1','#608b9e'],
  ['#d8e9e4','#50827c'],['#f4dfbd','#a27c46'],['#e6def0','#88729b']
];
let playing = null;
let pendingPlay = false;
let openTheme = null;
function stopSound(){LunaLyd.stop()}
function say(theme,item,speed=1){LunaLyd.play('lyd/'+(theme+1)+'-'+(item+1)+'.mp3',speed,()=>{const status=document.getElementById('status');if(status)status.textContent='Tryk på billedet for at høre ordet igen.'})}
function art(i) {
  return '<span class="illustration" aria-hidden="true" style="--x:'+ (i % 5 * 25) +'%;--y:'+ (Math.floor(i / 5) * 100) +'%"></span>';
}
function paint(t) {
  return '--scene-x:'+ (t%3*50) +'%;--scene-y:'+ (Math.floor(t/3)*100/3) +'%;--sprite:url(billeder/'+(t+1)+'.webp);--tint:'+colors[t][0]+';--rim:'+colors[t][1];
}
function route(t,i) { return '#'+(t+1)+'/'+(i+1); }
function shelf() {
  root.innerHTML = '<section class="intro"><div><span class="eyebrow">Peg og lyt med Luna</span><h1>Mine første <em>120 spanske ord</em></h1><p>Begynd med noget, du kender. Tryk på et billede, lyt til Luna, og sig ordet sammen.</p></div><img src="../plaza.webp" alt="Luna ved appelsinboden i Spanien"></section><div class="listHead"><h2>Vælg en bunke kort</h2></div><div class="shelf">'+wordThemes.map((v,t)=>
    '<a class="deck" style="'+paint(t)+'" href="'+route(t,0)+'"><span aria-hidden="true" class="deckScene"></span><span class="objects">'+art(1)+art(0)+art(2)+'</span><strong>'+v.da+'</strong><small lang="es">'+v.es+'</small></a>').join('')+'</div>';
  root.querySelector('.intro>div').append(instructionButton('kort','Hør Luna'));
  root.querySelectorAll('.deck').forEach(a=>a.onclick=()=>{pendingPlay=true});
}
function card(t,i) {
  const theme = wordThemes[t], word = theme.words[i];
  root.innerHTML = '<a class="crumb" href="#">‹ Alle billedkort</a><section class="study" style="'+paint(t)+'"><div><button id="picture" class="display" aria-label="Hør '+word[0]+'">'+art(i)+'<span class="spanish" lang="es">'+word[0]+'</span><span class="danish">'+word[1]+'</span><span class="soundtag">♫ Hør ordet</span></button><div class="move"><button id="prev">‹ Forrige</button><span>Kort '+(i+1)+' af 10</span><button id="next">Næste ›</button></div></div><div class="themeNotes"><div class="deckScene" aria-hidden="true"></div><span class="eyebrow" lang="es">'+theme.es+'</span><h1>'+theme.da+'</h1><p>Tryk på det store kort for at høre ordet igen. Vil du finde et andet? Peg på et af de små billeder.</p><div class="bank">'+theme.words.map((w,j)=>'<button class="sample" aria-current="'+(i===j)+'" aria-label="'+w[1]+'"><span hidden>'+w[1]+'</span>'+art(j)+'</button>').join('')+'</div><p><button id="slow">♫ Lyt langsomt</button></p><p id="status" role="status" class="status"></p></div></section>';
  const notes=root.querySelector('.themeNotes');
  notes.append(instructionButton('kort','Hør opgaven'));
  const print=document.createElement('button');print.textContent='Print de ti billedkort';print.onclick=()=>window.print();notes.append(print);
  const sheet=document.createElement('section');sheet.className='printDeck';sheet.style.cssText=paint(t);
  sheet.innerHTML='<h1>'+theme.da+'</h1><div>'+theme.words.map((w,j)=>'<article>'+art(j)+'<strong lang="es">'+w[0]+'</strong><span>'+w[1]+'</span></article>').join('')+'</div>';root.append(sheet);
  function select(j) {
    if(j===i) { say(t,i); return; }
    pendingPlay = true;
    location.hash = route(t,j);
  }
  document.getElementById('picture').onclick=()=>say(t,i);
  document.getElementById('slow').onclick=()=>say(t,i,.77);
  document.getElementById('prev').onclick=()=>select((i+9)%10);
  document.getElementById('next').onclick=()=>select((i+1)%10);
  root.querySelectorAll('.sample').forEach((b,j)=>b.onclick=()=>select(j));
  if (pendingPlay) { say(t,i); pendingPlay=false; }
}
function render() {
  stopSound();
  const match = /^#(\d+)\/(\d+)$/.exec(location.hash);
  if(match && wordThemes[+match[1]-1]?.words[+match[2]-1]) {
    const t=+match[1]-1, i=+match[2]-1;
    const newTheme = openTheme !== t;
    openTheme = t;
    card(t,i);
    if (newTheme) window.scrollTo(0,0);
    document.title=wordThemes[t].words[i][0]+' · Lunas billedkort';
    document.getElementById('picture').focus({preventScroll:true});
  } else {
    pendingPlay=false;
    openTheme = null;
    shelf();
    document.title='Lunas billedkort · HolaLuna';
  }
}
window.addEventListener('hashchange',render);
window.addEventListener('pagehide',stopSound);
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey) return;
  const next=document.getElementById(e.key==='ArrowRight'?'next':e.key==='ArrowLeft'?'prev':'');
  if(next) { e.preventDefault(); next.click(); }
});
render();
