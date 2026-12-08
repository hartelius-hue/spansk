const $ = id => document.getElementById(id);
const dialog = document.querySelector('dialog');
function read(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function save(key,value) { try { localStorage.setItem(key,JSON.stringify(value)); } catch {} }
const journeyKey='holaluna-rejse-v1', progress=read('holaluna-sevilla',{}), drafts=read('holaluna-sevilla-tekst',{});
const coords=[[18,32],[50,29],[84,34],[20,73],[51,72],[84,75]];
const clues=[[2,0],[2,1],[0,0],[1,1],[2,1],[0,0]];
const level=$('level');
level.selectedIndex=Math.min(3,Math.max(0,Number(read(journeyKey,{}).age)||0));
let current=-1,timer,paused=read('holaluna-kort-pause',matchMedia('(prefers-reduced-motion: reduce)').matches);
const key=i=>level.selectedIndex+'-'+i;
function update(){
  document.body.dataset.age=level.selectedIndex;
  $('stops').innerHTML=places.map((p,i)=>'<a href="#sted-'+(i+1)+'">'+(i+1)+'. '+p.name+'<small lang="es">'+p.es+'</small>'+(progress[key(i)]?' ✓ Klaret':'')+'</a>').join('');
  $('map').classList.toggle('paused',paused||dialog.open);
  $('motion').textContent=paused?'Lad figurerne gå':'Sæt figurerne på pause';
}
level.onchange=()=>{save(journeyKey,{passes:{},words:{},...read(journeyKey,{}),age:level.selectedIndex});update()};
$('motion').onclick=()=>{paused=!paused;save('holaluna-kort-pause',paused);update()};
function addMarker(i,icon,label,style,moving){
  const b=document.createElement('button');b.className=moving?'walker':'pin';b.setAttribute('aria-label',label);
  const mark=document.createElement('span');
  if(moving){const figure=document.createElement('img');figure.src=icon+'.png';figure.alt='';mark.append(figure)}else mark.textContent=icon;
  b.append(mark);b.style.cssText=style;
  b.onclick=()=>{history.pushState(null,'','#sted-'+(i+1));openPlace(i);if(moving)play('dialog',1)};
  $('map').append(b);
}
places.forEach((p,i)=>addMarker(i,i+1,p.name,'left:'+coords[i][0]+'%;top:'+coords[i][1]+'%',false));
[[1,'miso','Katten Miso',34,48,57,45],[3,'pepo','Anden Pepo',8,91,29,92],[0,'paco','Paco på vej til bageriet',11,51,27,48]].forEach(([i,icon,name,x,y,end,bottom])=>addMarker(i,icon,name,'--x:'+x+'%;--y:'+y+'%;--end:'+end+'%;--bottom:'+bottom+'%;animation-delay:-'+i+'s',true));
function stop(){clearTimeout(timer);LunaLyd.stop();document.querySelectorAll('.line.active').forEach(b=>b.classList.remove('active'))}
function play(kind,n,after,speed=1){stop();if(kind==='dialog')$('line'+n)?.classList.add('active');LunaLyd.play('lyd/'+current+'-'+kind+'-'+n+'.mp3',speed,()=>{$('feedback').textContent='Lyden kunne ikke starte. Tryk for at lytte igen.'},()=>{if(kind==='dialog')$('line'+n)?.classList.remove('active');after?.()})}
function sequence(n=0){play('dialog',n,()=>{if(n<2)timer=setTimeout(()=>sequence(n+1),400)})}
function button(parent,text,action){const b=document.createElement('button');b.textContent=text;b.onclick=action;parent.append(b);return b}
function done(message){progress[key(current)]=true;save('holaluna-sevilla',progress);$('feedback').textContent=message;update()}
function exercise(p,i){
  const age=level.selectedIndex,zone=$('exercise'),target=Math.floor(Math.random()*2),[line,word]=clues[i];
  const prompt=['Hør ordet. Kan du pege på billedet?','Lyt til replikken. Hvad taler de om?','Hvad betyder Lunas sidste replik?',p.prompt][age];
  zone.innerHTML='<h3>Din tur</h3><p>'+prompt+'</p><div class="controls" id="answers"></div>';
  if(age===3){
    zone.insertAdjacentHTML('beforeend','<label for="reply">Din replik på spansk</label><textarea id="reply" lang="es"></textarea><details><summary>Hør et forslag</summary><p lang="es">'+p.example+'</p><button id="example">▶ Lyt</button></details>');
    $('reply').value=drafts[i]||'';$('reply').oninput=()=>{drafts[i]=$('reply').value;save('holaluna-sevilla-tekst',drafts)};
    $('example').onclick=()=>play('eksempel',0);button(zone,'Gem min replik',()=>{if($('reply').value.trim())done('Din replik er gemt i Sevilla.');else $('feedback').textContent='Skriv din replik først.'});return;
  }
  const listen=()=>age===0?play('ord',target):play('dialog',age===1?line:2);
  button($('answers'),'▶ Lyt',listen);const correct=age===0?target:age===1?word:0;
  const options=age===2?[p.lines[2][1],p.wrong]:p.words.map(w=>w[0]);
  for(const j of Math.random()<.5?[0,1]:[1,0]){
    const b=button($('answers'),options[j],()=>{if(j!==correct){$('feedback').textContent='Lyt en gang til. Hvad kan du høre?';listen();return}
      if(age<2)play('ord',j);done(age<2?'Ja! '+p.words[j][1]+' betyder '+p.words[j][2]+'.':'Ja! '+p.lines[2][1])});
    if(age<2){b.className='wordPic';b.setAttribute('aria-label',p.words[j][2])}
  }
}
function openPlace(i){
  stop();current=i;const p=places[i],age=level.selectedIndex;
  $('scene').innerHTML='<div class="top"><span class="eyebrow">'+p.es+'</span><button id="closeMap">Til kortet ×</button></div><h2 id="title">'+p.name+'</h2><div class="sceneArt" style="background-position:'+coords[i][0]+'% '+coords[i][1]+'%"></div><p>'+p.intro+'</p><div class="controls"><button id="intro">▶ Hør på dansk</button><button class="primary" id="conversation">▶ Hør samtalen</button><button id="silence">Stop lyd</button></div><div id="lines"></div><div class="task" id="exercise"></div><p id="feedback" role="status"></p>';
  p.lines.forEach(([es,da],j)=>{const b=button($('lines'),'',()=>play('dialog',j));b.className='line';b.id='line'+j;b.innerHTML='<b>'+p.people[j%2]+'</b> · <span lang="es">'+es+'</span>'+(age===3?'<small>'+da+'</small>':'')});
  $('intro').onclick=()=>play('intro',0);$('conversation').onclick=()=>sequence();$('silence').onclick=stop;$('closeMap').onclick=()=>{stop();dialog.close()};
  if(age<2){
    const cards=document.createElement('div');cards.className='controls';cards.setAttribute('aria-label','Peg og hør ordene');
    p.words.forEach(([icon,es,da],j)=>{const b=button(cards,icon+' '+es,()=>play('ord',j));b.lang='es';b.setAttribute('aria-label','Hør '+es+' · '+da)});
    $('exercise').before(cards);
  }
  exercise(p,i);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;update();
}
dialog.addEventListener('cancel',stop);
dialog.onclose=()=>{if(dialog.open)return;stop();current=-1;if(/^#sted-/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);update()};
function route(){const match=/^#sted-([1-6])$/.exec(location.hash);if(match)openPlace(Number(match[1])-1);else if(dialog.open)dialog.close()}
window.addEventListener('hashchange',route);update();route();
