const $=id=>document.getElementById(id),main=$('main'),dialog=document.querySelector('dialog'),panel=$('panel'),storageKey='holaluna-rejse-v1';
let data={age:0,passes:{},words:{}},cityId=0,mission=0,page='home',audio,media,rec,url,session=0,cancelGame,sound=0;
try{const d=JSON.parse(localStorage.getItem(storageKey));if(d&&ages[d.age]&&d.passes&&d.words)data=d}catch{}
const age=()=>data.age,c=()=>cities[cityId],words=()=>c()[11].slice(0,age()+3),key=(i=cityId)=>age()+'-'+i,passed=(i=cityId)=>data.passes[key(i)]||[],total=()=>cities.reduce((n,_,i)=>n+passed(i).length,0);
const names=()=>[...localTasks[cityId],c()[5],'Lunas mikrofon','Billedet til rejsebogen'];
function save(){try{localStorage.setItem(storageKey,JSON.stringify(data))}catch{}}
function mix(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function note(t){if($('msg'))$('msg').textContent=t}
function hush(){LunaLyd.stop()}
function say(t,lang='es',rate=1){if(rec?.state==='recording')rec.stop();LunaLyd.play(clips[t],rate,()=>note('Tryk på lydknappen igen for at høre ordene.'))}
function clean(){session++;hush();cancelGame?.();cancelGame=null;if(rec?.state==='recording')rec.stop();media?.getTracks().forEach(t=>t.stop());media=null;if(url)URL.revokeObjectURL(url);url=null}
dialog.onclose=()=>{if(!dialog.open)clean()};
function modal(title,html,hint){clean();const intro=title==='Mød din rejsemakker';dialog.style.cssText=cityPaint(cityId);dialog.dataset.city=cityId;dialog.dataset.task=intro?'guide':mission;panel.innerHTML='<div class="sceneHead"><div class="top"><span class="meta">'+(intro?'HolaLuna':c()[0]+' · '+cityStyles[cityId][2])+'</span><button id="close">Luk ×</button></div><h2 tabindex="-1">'+title+'</h2></div>'+(hint?'<div class="helper"><img src="luna.webp" alt="Luna"><span>'+hint+'</span><button id="hint" class="listenHelp" aria-label="Hør opgaven">🔊 Hør opgaven</button></div>':'')+html+'<p class="msg" role="status" id="msg"></p>';if(!dialog.open)dialog.showModal();$('close').onclick=()=>dialog.close();if(hint)$('hint').onclick=()=>say(hint,'da');panel.querySelector('h2').focus()}
function track(){return '<div class="tracks">'+ages.map((v,i)=>'<button data-age="'+i+'" aria-pressed="'+(i===age())+'">'+v+'<small>'+tracks[i]+'</small></button>').join('')+'</div>'}
function render(v,scroll=true){hush();page=v;main.dataset.page=v;document.body.dataset.age=age();if(v==='home')home();else if(v==='town')town();else if(v==='adults')adults();else passport();main.querySelectorAll('button[data-age]').forEach(b=>b.onclick=()=>{data.age=+b.dataset.age;save();render(v,false);main.querySelector('button[data-age="'+age()+'"]').focus()});if(scroll)window.scrollTo(0,0)}
function visit(i){cityId=i;render('town')}
function home(){const n=cities.findIndex((_,i)=>passed(i).length<6);main.innerHTML='<section class="hero"><div class="copy"><div class="eyebrow">En rejse gennem Spanien</div><h1><span>Lunas tabte</span> <em>rejsebog</em></h1><p>Vinden har taget fem billeder fra Lunas bog. Tag med til Spanien, og lyt efter det første spor.</p><button class="primary" id="begin">'+(total()===30?'Se din rejsebog':total()?'Fortsæt i '+cities[n][0]:'Tag med til Barcelona')+'</button> <a class="cardStart" href="./kort/">Peg og lyt · Billedkort</a></div><img src="plaza.webp" alt="Luna vinker fra pladsen foran frugtboden"></section><h2>Hvem rejser med?</h2>'+track()+(age()>=2?'<a href="./habla/" style="display:flex;align-items:center;gap:14px;background:#153e45;color:white;padding:12px 18px;border-radius:20px;margin-top:16px;text-decoration:none"><img src="./habla/cafe.webp" alt="" style="width:76px;height:58px;object-fit:cover;border-radius:12px"><span><strong>Tal med Luna og Mateo</strong><br>Øv spansk ansigt til ansigt</span><strong style="margin-left:auto">→</strong></a>':'')+'<div class="heading"><h2>Fem stop gennem Spanien</h2><span class="meta">'+total()+' af 30 missioner</span></div><div class="places">'+cities.map((city,i)=>'<button class="card" data-city="'+i+'"><img src="town'+i+'.webp" alt=""><span class="eyebrow">Stop 0'+(i+1)+'</span><strong>'+city[0]+'</strong><small>'+city[1]+' · '+passed(i).length+'/6</small></button>').join('')+'</div>';const season=new Date(),month=season.getMonth();
 if(month===11||(month===0&&season.getDate()<=6)) main.querySelector('.copy').insertAdjacentHTML('beforeend','<a class="reyesLink" href="fiesta/#fest-1">👑 Med Luna til kongernes optog <span>›</span></a>');
 main.querySelectorAll('[data-city]').forEach(b=>b.onclick=()=>visit(+b.dataset.city));$('begin').onclick=()=>n<0?render('pass'):visit(n)}
function next(){return Math.max(0,names().findIndex((_,i)=>!passed().includes(i)))}
const cityStyles = [
  ['#ac452b','#f8dfb2','El mercado','🍊'],
  ['#246b78','#d9efe8','La playa','🐚'],
  ['#48734d','#e1e9c9','El parque','🦋'],
  ['#9a4935','#f6dfc9','El patio','⛲'],
  ['#805078','#eadbe3','La plaza','🎸']
];
const missionIcons = ['🔎','👂','🎒','👣','🎙️','🖼️'];
const localTasks = [
  ['Kig i frugtboden','Lyt til frugthandleren','Fyld markedskurven'],
  ['Kig langs stranden','Lyt ved vandet','Pak strandtasken'],
  ['Find dyrene i parken','Lyt ved bænken','Saml dyrebilleder'],
  ['Kig i gårdhaven','Lyt til gartneren','Saml havebilleder'],
  ['Find instrumenterne','Lyt til musikeren','Pak til koncerten']
];
function cityPaint(i) {
  const [ink,paper]=cityStyles[i];
  return '--place-ink:'+ink+';--place-paper:'+paper+';--view:url(town'+i+'.webp)';
}
function progressMarks(count) {
  return '<span class="progressMarks" aria-hidden="true">'+Array.from({length:6},(_,i)=>'<i class="'+(i<count?'filled':'')+'"></i>').join('')+'</span>';
}
function town(){
 const count=passed().length;
 main.innerHTML='<button id="back" class="back">‹ Hele rejsen</button><section class="cityPage" style="'+cityPaint(cityId)+'"><div class="cityHero"><div><span class="eyebrow">Stop '+(cityId+1)+' · '+ages[age()]+'</span><h1>'+c()[0]+'</h1><h2>'+c()[1]+'</h2><p>'+c()[3]+'</p><div class="row"><button id="story">♫ Hør fortællingen</button><button class="primary" id="begin">'+(count===6?'Spil igen':'Næste mission')+'</button></div></div><figure><img src="town'+cityId+'.webp" alt=""><figcaption lang="es">'+cityStyles[cityId][2]+'</figcaption></figure></div><div class="heading"><h2>Missioner i '+c()[0]+'</h2><span class="meta">'+count+' af 6 klaret</span></div><div class="missions">'+names().map((n,i)=>'<button class="mission" data-m="'+i+'" '+(i===5&&count<5?'disabled':'')+'><span class="missionIcon" aria-hidden="true">'+missionIcons[i]+'</span><span class="missionText"><span class="eyebrow">'+(passed().includes(i)?'✓ Klaret':'Mission '+(i+1))+'</span><b>'+n+'</b></span></button>').join('')+'</div><p class="hint">Når du har klaret de fem første missioner, kan du finde billedet til rejsebogen.</p></section>';
 if(cityId===4){const a=document.createElement('a');a.className='cardsLink';a.href='./sevilla/';a.textContent='Gå på opdagelse på Sevilla-kortet';main.querySelector('.cityHero .row').append(a)}
 main.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>start(+b.dataset.m));
 $('begin').onclick=()=>start(next());$('back').onclick=()=>render('home');$('story').onclick=()=>say(c()[3],'da')
}
function passport(){
 const destination=cities.findIndex((_,i)=>passed(i).length<6);
 const finished=destination<0;
 main.innerHTML='<section class="passCover"><div><span class="eyebrow" lang="es">Mi pasaporte de español</span><h1>Mit rejsepas</h1><p>Et stempel fra markedet. Et fra havet. Hvor fører dit næste spanske ord dig hen?</p>'+track()+'</div><img src="billeder/rejsepas.webp" alt="Et rødt rejsepas med en gylden sol, spanske frimærker og et foldet kort"></section><div class="passportBook"><section class="travelPage"><div class="pageLabel" lang="es">Pasaporte · España</div><div class="passportID"><img src="luna.webp" alt="Luna"><div><span>Min rejsemakker</span><strong>Luna</strong><small>'+tracks[age()]+' · '+ages[age()]+'</small></div></div><h2>Min sprogrejse</h2><p>'+total()+' af 30 missioner klaret. Hver by har et billede og et stempel til dit pas.</p><div class="ticket"><span class="eyebrow">'+(finished?'Fem byer i dit pas':'Min billet · Stop '+(destination+1))+'</span><strong>'+(finished?'¡Buen viaje!':cities[destination][0])+'</strong><span>'+(finished?'Du har samlet alle fem bystempler.':cities[destination][1])+'</span><button class="primary" id="board">'+(finished?'Se mine ord':'Rejs til '+cities[destination][0])+'</button></div></section><section class="stampPage"><div class="pageLabel" lang="es">Sellos de viaje</div><h2>Mine bystempler</h2><p>Tryk på et stempel for at besøge byen. Efter seks missioner får stemplet farve.</p><div class="stampBook">'+cities.map((v,i)=>{const n=passed(i).length;return '<button class="stampCard '+(n===6?'awarded':'')+'" data-stamp="'+i+'" style="'+cityPaint(i)+'" aria-label="'+v[0]+', '+n+' af 6 klaret. Åbn byen"><span class="stampImage"><img src="town'+i+'.webp" alt=""><span aria-hidden="true" class="seal">'+(n===6?'✓':cityStyles[i][3])+'</span></span><strong>'+v[0]+'</strong><span>'+v[2]+'</span>'+progressMarks(n)+'<small>'+n+' af 6 klaret</small></button>'}).join('')+'</div></section></div><section class="wordPocket"><div><span class="eyebrow" lang="es">Mis palabras</span><h2 id="myWords" tabindex="-1">Ord, jeg har mødt</h2><p id="wordIntro"></p><div class="dict" id="dict"></div></div><img src="luna.webp" alt="Luna"></section>';
 const album=document.createElement('section');album.className='album';
 album.innerHTML='<h2>'+(finished?'Lunas rejsebog er hel igen':'De fem tabte billeder')+'</h2><p>'+(finished?'Luna lægger det sidste billede i bogen. Nu kan I bladre fra markedet i Barcelona til musikken i Sevilla. Hvilket sted vil du fortælle om først?':'Efter seks missioner i en by får du dens billede tilbage.')+'</p><div>'+cities.map((city,i)=>'<figure>'+(passed(i).length===6?'<img src="town'+i+'.webp" alt="'+city[1]+'">':'<span aria-label="Billedet mangler">▧</span>')+'<figcaption>'+city[0]+'</figcaption></figure>').join('')+'</div><button id="printPass">Print mit rejsepas</button>';
 main.querySelector('.passportBook').after(album);$('printPass').onclick=()=>window.print();
 main.querySelectorAll('[data-stamp]').forEach(b=>b.onclick=()=>visit(+b.dataset.stamp));
 $('board').onclick=()=>{if(finished){$('myWords').focus();return}visit(destination);start(next())};
 let festivalStamps={};try{festivalStamps=JSON.parse(localStorage.getItem('holaluna-fester-v1'))||{}}catch{}
 const festPage=document.createElement('section');festPage.className='wordPocket';const labels=['👑 Los Reyes Magos','🎭 Carnaval de Cádiz','🎨 Las Fallas','🧺 San Isidro'];
 festPage.innerHTML='<div><span class="eyebrow" lang="es">Mis fiestas</span><h2>Mine feststempler</h2><p>'+labels.filter((_,i)=>festivalStamps[age()+'-'+i]).length+' af 4 fester besøgt på dette aldersspor.</p><div class="row">'+labels.map((v,i)=>'<a class="cardsLink" href="./fiesta/#fest-'+(i+1)+'">'+(festivalStamps[age()+'-'+i]?'✓ ':'')+v+'</a>').join('')+'</div><a class="cardsLink" href="./fiesta/">Åbn feståret</a></div>';main.append(festPage);
 const found=cities.flatMap(v=>v[11]).filter(w=>data.words[age()+'-'+w[2]]);
 $('wordIntro').textContent=found.length?'Tryk på et ord, og hør det på spansk.':'Hvilket ord kommer først i dit pas? Tag med Luna på markedet, og peg på en frugt.';
 for(const w of found){const b=document.createElement('button');b.textContent=w[0]+' '+w[2]+' · '+w[1];b.onclick=()=>say(w[2]);$('dict').append(b)}
 if(!found.length){const b=document.createElement('button');b.className='primary';b.textContent='Find mit første ord';b.onclick=()=>{visit(0);start(0)};$('dict').append(b)}
}
function mark(w){data.words[age()+'-'+w[2]]=true;save()}
function finish(){const p=passed();if(!p.includes(mission))p.push(mission);data.passes[key()]=p;save();town();const last=p.length===6;modal(last?'Et nyt mærke i passet!':'Missionen er klaret',last?'<img class="townPic" src="town'+cityId+'.webp" alt=""><p><b>'+c()[2]+'</b></p><p>'+c()[4]+'</p><button id="storyEnd">♫ Hør slutningen</button> <button class="primary" id="go">'+(total()===30?'Se mit rejsepas':cityId<4?'Rejs til '+cities[cityId+1][0]:'Se hele rejsen')+'</button>':'<p>Du har klaret '+p.length+' af seks missioner i '+c()[0]+'.</p><button id="go" class="primary">Næste mission</button>');if(last)$('storyEnd').onclick=()=>say(c()[4],'da');$('go').onclick=()=>{if(!last)return start(next());dialog.close();if(total()===30)render('pass');else if(cityId<4)visit(cityId+1);else render('home')}}
function tile(w){const b=document.createElement('button');b.setAttribute('aria-label',w[1]);b.className='wordTile';b.innerHTML='<b aria-hidden="true">'+w[0]+'</b>'+(age()>1?w[1]:'');return b}
function start(i){mission=i;if(i===0)explore();else if(i===3)game();else if(i===4)talk();else quiz()}
function explore(){const pool=words(),seen=new Set();modal(names()[0],'<div id="options" class="tiles"></div><p class="word" id="word">…</p><button class="primary" id="done" disabled>Find alle billederne</button>',hints[0]);pool.forEach(w=>{const b=tile(w);b.onclick=()=>{say(w[2]);mark(w);seen.add(w);b.classList.add('seen');$('word').textContent=w[2]+' · '+w[1];note(seen.size+' af '+pool.length+' fundet');if(seen.size===pool.length){$('done').disabled=false;$('done').textContent='Videre med Luna'}};$('options').append(b)});$('done').onclick=finish;say(hints[0],'da')}
function bindBagDrag(tile, bag, drop) {
  let start, dragged=false;
  tile.classList.add('packable');
  const inside = e => {
    const rect=bag.getBoundingClientRect();
    return e.clientX>=rect.left && e.clientX<=rect.right && e.clientY>=rect.top && e.clientY<=rect.bottom;
  };
  function reset() {
    start=null;
    tile.style.transform='';
    tile.classList.remove('dragging');
    bag.classList.remove('ready');
  }
  tile.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0 || tile.disabled)return;
    dragged=false;
    start={x:e.clientX,y:e.clientY,id:e.pointerId};
    tile.setPointerCapture(e.pointerId);
  };
  tile.onpointermove=e=>{
    if(start?.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(!dragged && Math.hypot(dx,dy)<6)return;
    dragged=true;
    tile.classList.add('dragging');
    tile.style.transform='translate('+dx+'px,'+dy+'px)';
    bag.classList.toggle('ready',inside(e));
  };
  tile.onpointerup=e=>{
    if(start?.id!==e.pointerId)return;
    const landed=dragged && inside(e);
    reset();
    if(landed)drop();
  };
  tile.onlostpointercapture=tile.onpointercancel=reset;
  tile.addEventListener('click',e=>{
    if(dragged && e.detail!==0){e.stopImmediatePropagation();e.preventDefault();}
    dragged=false;
  },true);
}
function quiz(){const bag=mission===2,recall=mission===5,old=recall&&cityId?cities[cityId-1][11].slice(0,2):[],pool=[...words(),...old],qs=mix(words()).slice(0,age()+2);if(old.length)qs[0]=mix(old)[0];let i=0;
 function round(){const w=qs[i],line=age()>1&&!bag?w[3]:w[2],opts=mix([w,...mix(pool.filter(v=>v!==w)).slice(0,age()?2:1)]);let picked,locked=false;modal(names()[mission],'<p class="meta">Spor '+(i+1)+' af '+qs.length+'</p><div class="row"><button id="listen">♫ Lyt igen</button><button id="slow">Lyt langsomt</button></div><div class="tiles" id="options"></div>'+(bag?'<button id="bag" class="bag">🎒 Læg i tasken</button>':'')+'<details><summary>Vis ordene</summary><span lang="es">'+line+'</span></details><button id="ok" hidden class="primary">Videre</button>',hints[mission]);
 function answer(j){if(locked||!opts[j])return;if(opts[j]!==w){note('Lyt igen, og prøv det andet billede.');say(line);return}locked=true;if(bag){
 const target=$('bag');target.classList.remove('ready');target.classList.add('packed');
 target.textContent='🎒 '+w[0]+' '+w[2]+' er i tasken';
 const tiles=$('options').children;for(const item of tiles)item.disabled=true;
 tiles[j].hidden=true;
 }mark(w);note('Ja! '+w[2]+' · '+w[1]);$('ok').hidden=false;$('ok').focus()}
 opts.forEach((v,j)=>{const b=tile(v);b.dataset.id=j;b.onclick=()=>{if(locked)return;if(!bag)return answer(j);picked=j;[...$('options').children].forEach(x=>x.classList.toggle('selected',x===b));note('Tryk nu på tasken.')};if(bag)bindBagDrag(b,$('bag'),()=>answer(j));$('options').append(b)});if(bag){$('bag').onclick=()=>{if(!locked){if(picked===undefined)note('Vælg først et billede.');else answer(picked)}}}
 $('listen').onclick=()=>say(line);$('slow').onclick=()=>say(line,'es',.75);$('ok').onclick=()=>{if(++i<qs.length)round();else if(recall&&age()>1)sentence(w[3]);else finish()};say(line)}round()}
function sentence(line){const parts=line.replace(/[.?!]/g,'').split(' ');let i=0,opts=mix(parts);if(opts.join(' ')===parts.join(' '))opts.push(opts.shift());modal('Sæt ord på billedet','<p>Hør sætningen, og tryk ordene på plads.</p><button id="listen">♫ Hør sætningen</button><p class="word" id="built">…</p><div class="tiles" id="options"></div><button hidden id="done" class="primary">Sæt billedet i bogen</button>');panel.querySelector('.sceneHead').after(instructionButton('byg'));for(const t of opts){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{if(parts[i]!==t){note('Hvilket ord kommer nu? Lyt gerne igen.');return}b.disabled=true;$('built').textContent=parts.slice(0,++i).join(' ');note('');if(i===parts.length){$('built').textContent=line;$('done').hidden=false}};$('options').append(b)}$('listen').onclick=()=>say(line);$('done').onclick=finish;say(line)}
function game(){const kind=c()[6],young=age()===0,platform=kind===2,heights=[3,3,2,2,1,1,2],map=kind===1?['.......','###.###','.......','.#####.','.......']:['.......','.##.##.','.......','.#.#.#.','.......'];
 const slots=platform?[1,3,5]:[0,6,32],pool=words(),goals=mix(pool).slice(0,age()+2);let turn=0,position,jump,opts,target;
 modal(c()[5],'<div class="row"><button id="listen">♫ Hør målet</button><span id="score"></span></div><div class="board"></div><div class="controls row"></div><details><summary>Vis målet med ord</summary><span id="target"></span></details>',young?hints[3]:gameHints[kind]);
 const board=panel.querySelector('.board'),controls=panel.querySelector('.controls');
 function draw(){board.innerHTML='';for(let i=0;i<35;i++){const x=i%7,y=Math.floor(i/7),p=platform?x:i,floor=platform?y===heights[x]:map[y][x]==='.',at=floor?slots.indexOf(p):-1;const cell=document.createElement(young&&at>=0?'button':'span');cell.className='cell '+(floor?'':platform&&y<heights[x]?'sky':'wall');if(floor&&p===position){const img=document.createElement('img');img.src='luna.webp';img.alt='Luna';cell.append(img)}else if(at>=0)cell.textContent=opts[at][0];else if(kind===1&&floor&&y%2)cell.textContent='🪜';if(young&&at>=0){cell.setAttribute('aria-label',opts[at][1]);cell.onclick=()=>collect(at)}board.append(cell)}}
 function setup(){target=goals[turn];opts=mix([target,...mix(pool.filter(w=>w!==target)).slice(0,2)]);position=platform?0:28;jump=false;$('target').textContent=target[2]+' · '+target[1];$('score').textContent='Fund '+(turn+1)+' af '+goals.length;say(target[2]);draw()}
 function collect(i){if(opts[i]!==target){note('Det var '+opts[i][2]+'. Lyt efter dit ord igen.');say(target[2]);return}mark(target);if(++turn===goals.length)return finish();note('Fundet! Hør det næste ord.');setup()}
 function move(k){if(young)return;if(platform){if(k===' '||k==='ArrowUp'){jump=true;note('Klar til spring! Vælg retning.');return}const dir=k==='ArrowLeft'?-1:k==='ArrowRight'?1:0,n=position+dir;if(!dir||n<0||n>6)return;if(heights[n]<heights[position]&&!jump){note('Tryk Hop, og vælg retning.');return}position=n;jump=false}else{let x=position%7,y=Math.floor(position/7);if(k==='ArrowLeft')x--;else if(k==='ArrowRight')x++;else if(k==='ArrowUp')y--;else if(k==='ArrowDown')y++;else return;if(map[y]?.[x]!=='.')return;position=y*7+x}draw();const i=slots.indexOf(position);if(i>=0)collect(i)}
 if(!young){for(const [k,t] of (platform?[['ArrowLeft','←'],[' ','Hop'],['ArrowRight','→']]:[['ArrowLeft','←'],['ArrowUp','↑'],['ArrowDown','↓'],['ArrowRight','→']])){const b=document.createElement('button');b.textContent=t;b.setAttribute('aria-label',({'ArrowLeft':'Venstre','ArrowUp':'Op','ArrowDown':'Ned','ArrowRight':'Højre',' ':'Hop'})[k]);b.onclick=()=>move(k);controls.append(b)}}
 function keydown(e){if(!young&&(e.key.startsWith('Arrow')||(e.key===' '&&e.target.tagName!=='BUTTON'))){e.preventDefault();move(e.key)}}document.addEventListener('keydown',keydown);cancelGame=()=>document.removeEventListener('keydown',keydown);$('listen').onclick=()=>say(target[2]);setup()}
function talk(){const w=words()[age()?1:0],line=age()===3?c()[9]:age()===2?w[3]:w[2];modal('Lunas mikrofon',(age()===3?'<p>'+c()[8]+'</p><button id="ask">♫ Hør spørgsmålet</button><div class="tiles" id="replies"></div>':'')+'<section id="micBox" '+(age()===3?'hidden':'')+'><p class="word" lang="es">'+line+'</p><div class="row"><button id="listen">♫ Hør Luna</button><button id="slow">Lyt langsomt</button></div><p>Sig det højt. Hvis du vil høre din egen stemme, kan du optage den her.</p><button id="record">● Optag</button> <audio id="audio" controls hidden></audio><p class="hint">Optagelsen bliver på enheden og slettes, når du går videre.</p><button class="primary" id="said">Jeg har øvet mig</button></section>',hints[4]);if(age()===3){for(const t of mix([c()[9],c()[10]])){const b=document.createElement('button');b.textContent=t;b.onclick=()=>{say(t);if(t===line){$('micBox').hidden=false;note('Ja! Prøv selv at sige det.')}else note('Se på Lunas besked, og prøv igen.')};$('replies').append(b)}$('ask').onclick=()=>say(c()[7]);say(c()[7])}else say(line);$('listen').onclick=()=>say(line);$('slow').onclick=()=>say(line,'es',.75);$('said').onclick=finish;$('record').onclick=record}
async function record(){if(rec?.state==='recording'){rec.stop();return}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){note('Mikrofonen er utilgængelig. Sig ordene højt sammen.');return}const id=session,b=$('record');b.disabled=true;hush();try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});if(id!==session){stream.getTracks().forEach(t=>t.stop());return}media=stream;const r=new MediaRecorder(stream),parts=[];rec=r;r.ondataavailable=e=>parts.push(e.data);r.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(id!==session)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(parts,{type:r.mimeType}));$('audio').src=url;$('audio').hidden=false;b.textContent='● Optag igen';note('Lyt til dig selv, og hør derefter Luna igen.')};r.start();b.textContent='■ Stop';note('Du optager. Tryk Stop, når du er færdig.');setTimeout(()=>{if(r.state==='recording')r.stop()},20000)}catch{media?.getTracks().forEach(t=>t.stop());if(id===session)note('Mikrofonen kunne ikke åbnes. Du kan stadig sige ordene og fortsætte.')}finally{b.disabled=false}}
function guide(){
 modal('Mød din rejsemakker','<img class="townPic" src="luna.webp" alt="Luna på markedet"><p>Jeg hedder Luna. Fem billeder er blæst ud af min rejsebog. Kom med til markedet i Barcelona, og hjælp mig med at finde det første.</p><button class="primary" id="join">Tag med til markedet</button>');
 $('join').before(instructionButton('luna','Hør Luna'));$('join').onclick=()=>{dialog.close();visit(0);start(0)};
}
function adults(){
 main.innerHTML='<section class="sheet adults"><h1>Til voksne</h1><p>Begynd med ét billede og ét ord. Lad barnet pege, mens I lytter. En tur på markedet kan sagtens slutte efter den første appelsin.</p><h2>To om ét pas</h2><p>I en gruppe kan én være frugthandler og én kunde. Kunden peger på en frugt, lytter og bestiller. Byt roller efter to køb. De yngste kan være med ved blot at række frugten frem.</p><h2>Leg videre uden skærm</h2><p>Print to sæt <a href="kort/#1/1">billedkort</a> til vendespil. Til kimsleg lægger I tre kort på bordet. Mens barnet lukker øjnene, gemmer du ét. Hvilket ord forsvandt?</p><h2>På en fælles tablet</h2><p>Fremgangen gemmes i denne browser på det valgte aldersspor. Flere børn på samme spor deler pas. Åbn <a href="#rejsepas">rejsepasset</a>, print et eksemplar til hvert barn, og lad børnene selv farve en cirkel efter hver mission.</p><h2>Se en mission fra start til slut</h2><div class="examples">'+['Lyt til opgaven','Find frugterne','Se den første mission som klaret'].map((t,i)=>'<figure><a href="billeder/mission-'+i+'.webp"><img src="billeder/mission-'+i+'.webp" alt="'+t+'"></a><figcaption>'+t+'</figcaption></figure>').join('')+'</div><h2>Prøv med et barn</h2><p>Sig: ”Luna har mistet et billede. Kan du hjælpe hende?” Vent med at vise hvor. Læg mærke til barnets første tryk, om det finder lyden, og om det selv prøver igen. Spørg til sidst: ”Hvad fandt du?”</p></section>';
}
function followMenu(){
 if(dialog.open)dialog.close();
 render(location.hash==='#rejsepas'?'pass':location.hash==='#voksne'?'adults':'home',false);
 if(location.hash==='#luna')guide();
}
window.addEventListener('hashchange',followMenu);
navigation.addEventListener('click',e=>{const a=e.target.closest('a');if(a && a.href===location.href){e.preventDefault();followMenu();window.scrollTo(0,0)}});
followMenu();
