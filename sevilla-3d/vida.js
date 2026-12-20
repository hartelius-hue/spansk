(()=>{
const ids=[
 ['Inés','Maler',9,20,'Pinto la Torre del Oro. ¿Qué color uso para el río?','Jeg maler Torre del Oro. Hvilken farve skal floden have?','Azul|Verde','¡Azul como el cielo!|¡Verde como los árboles!','¿Pintamos también un barco o un puente?','Skal vi også male en båd eller en bro?','Un barco|Un puente','El barco ya tiene vela.|El puente une las dos orillas.'],
 ['Ana','Cafégæst',8,20,'¿Qué quieres desayunar?','Hvad vil du have til morgenmad?','Pan|Fruta','El pan está caliente.|La fruta es muy dulce.','¿Quieres agua o zumo?','Vil du have vand eller juice?','Agua|Zumo','Te traigo agua.|Voy a pedir zumo de naranja.'],
 ['Luis','Cafégæst',8,22,'¿Dónde nos sentamos?','Hvor skal vi sidde?','Al sol|A la sombra','¡Qué bien se está al sol!|Aquí hay una sombrilla.','¿Pedimos una tostada o un bocadillo?','Skal vi bestille ristet brød eller en sandwich?','Una tostada|Un bocadillo','Con aceite está muy rica.|¿Lo compartimos? ¡Yo invito!'],
 ['Rosa','Hundens ven',8,22,'¿Cómo se llama mi perro? ¿Lo adivinas?','Gæt hvad min hund hedder.','Toby|Coco','¡Sí! Toby mueve la cola.|Casi. Se llama Toby.','¿Qué necesita después del paseo?','Hvad har den brug for efter gåturen?','Agua|Descansar','Aquí tienes agua, Toby.|Vamos a descansar bajo el árbol.'],
 ['Sofía','Cafégæst',10,23,'¿Has visto la carta? ¿Qué te apetece?','Har du set menuen? Hvad har du lyst til?','Gazpacho|Tortilla','El gazpacho está fresquito.|La tortilla lleva patatas.','¿Comemos dentro o fuera?','Skal vi spise inde eller ude?','Dentro|Fuera','Dentro hay una mesa libre.|Vamos a la terraza.'],
 ['Óscar','Cafégæst',10,23,'¿Me ayudas a pedir un postre?','Vil du hjælpe med at bestille dessert?','Helado|Flan','¡Me encanta el helado!|El flan lleva caramelo.','¿Uno para compartir o dos?','Én til deling eller to?','Uno|Dos','¡Dos cucharas, por favor!|Uno para ti y otro para mí.'],
 ['Diego','Tjener',7,23,'¡Buenas! ¿Qué te pongo?','Hej! Hvad vil du bestille?','Un zumo|Un vaso de leche','¿Zumo de naranja? ¡Muy bien!|Ahora te traigo la leche.','¿Quieres algo para comer?','Vil du også have noget at spise?','Pan con tomate|No, gracias','Una tostada con tomate, en seguida.|Solo la bebida, perfecto.'],
 ['Pablo','Frugthandler',8,20,'¡Fruta fresca! ¿Qué buscas hoy?','Frisk frugt! Hvad leder du efter?','Naranjas|Manzanas','Las naranjas son de aquí.|Las manzanas son rojas.','¿Cuántas quieres llevar?','Hvor mange vil du købe?','Dos|Tres','Aquí tienes dos.|Te pongo tres.'],
 ['Leo','Fodboldspiller',9,21,'¿Quieres jugar con nosotros?','Vil du spille med os?','Sí, quiero jugar|Prefiero mirar','¡Genial! Te paso el balón.|¡Anima a tu equipo!','¿Qué equipo eliges?','Hvilket hold vælger du?','El rojo|El azul','¡Vamos, rojos!|¡Vamos, azules!'],
 ['Alba','Fodboldspiller',9,21,'Tengo el balón. ¿Qué hago?','Jeg har bolden. Hvad skal jeg gøre?','Pasa el balón|Tira a puerta','¡Ahí va el pase!|¡A ver si marco!','¿Hacia dónde corro?','Hvilken vej skal jeg løbe?','A la izquierda|A la derecha','¡Voy hacia la izquierda!|¡Por la derecha!'],
 ['Carmen','På tur med Toby',0,24,'Toby quiere salir. ¿Por dónde paseamos?','Toby vil ud. Hvor skal vi gå?','Por el río|Por la plaza','Se oye el agua.|Hay bancos en la plaza.','¿Qué ha oído Toby?','Hvad har Toby hørt?','Un gato|Un coche','¡Mira, un gato en la calle!|Esperamos a que pase el coche.'],
 ['Álex','Fodgænger i Triana',0,24,'Quiero cruzar. ¿Qué viene por la calle?','Jeg vil over vejen. Hvad kommer der?','Una moto|Un coche','La moto va frenando.|El coche está parando.','¿Qué hacemos antes de cruzar?','Hvad gør vi, før vi går over?','Miramos|Esperamos','¡Sí, miramos a ambos lados!|Esperamos hasta que sea seguro.'],
 ['Elena','På tur med Nube',0,24,'Mi perra se llama Nube. ¿Qué está haciendo?','Min hund hedder Nube. Hvad laver den?','Camina|Olfatea','Camina a mi lado.|¡Hay tantos olores!','¿Qué lleva en el cuello?','Hvad har den om halsen?','Un collar|Una bufanda','Sí, lleva un collar.|Parece una bufanda, pero es un collar.'],
 ['Sara','På vej til caféen',10,23,'Busco una cafetería. ¿Está cerca o lejos?','Jeg leder efter en café. Er den tæt på eller langt væk?','Cerca|Lejos','Sí, ya veo las mesas.|¡Mira! Hay una aquí mismo.','¿Te vienes conmigo?','Vil du med?','Sí, vamos|Otro día','¡Vamos a saludar a Sofía!|Hasta otro día.'],
 ['Hugo','På promenaden',7,22,'¿Qué ves junto al río?','Hvad ser du ved floden?','Una bici|Una palmera','¡La bici pasa muy rápido!|La palmera da sombra.','¿Qué prefieres hacer?','Hvad vil du helst?','Pasear|Sentarme','Vamos a dar una vuelta.|Hay un banco aquí.'],
 ['Clara','Kunde ved boden',8,20,'Voy a comprar fruta para hacer zumo. ¿Me ayudas?','Jeg skal købe frugt til juice. Vil du hjælpe?','Sí, claro|Un momento','Vamos a la frutería.|Te espero aquí.','¿Qué fruta compramos?','Hvilken frugt køber vi?','Naranjas|Limones','¡Haremos zumo de naranja!|¡Haremos limonada!'],
 ['Nico','Cyklist',7,22,'He parado un momento. ¿Adónde vamos en bici?','Jeg holder en pause. Hvor skal vi cykle hen?','Al puente|Al parque','Desde el puente se ve Triana.|Hay árboles en el parque.','¿Cómo avisamos a la gente?','Hvordan gør vi folk opmærksomme på os?','Con el timbre|Con la voz','¡Rin, rin!|¡Perdón! ¿Puedo pasar?'],
 ['Vera','På løbehjul',9,21,'¿Sabes qué llevo en la cabeza?','Ved du, hvad jeg har på hovedet?','Un casco|Una gorra','¡Sí, un casco!|Parece una gorra, pero es un casco.','¿Qué hago si hay mucha gente?','Hvad gør jeg, hvis der er mange mennesker?','Voy despacio|Me bajo','Sí, voy más despacio.|Muy bien, sigo a pie.'],
 ['Dani','På scooter',7,23,'Tengo un paquete. ¿Para quién es?','Jeg har en pakke. Hvem er den til?','Para Pablo|Para Diego','Pablo está en la frutería.|Diego está en el café.','¿Qué hago al llegar?','Hvad gør jeg, når jeg kommer frem?','Llama a la puerta|Di hola','¡Toc, toc! Aquí está tu paquete.|¡Hola! Traigo un paquete.']
]
const pairs={
 '6/1':['¿Te traigo otra taza?','Sí, gracias.','¿Quieres la cuenta?','Todavía no, gracias.'],
 '6/2':['¿Todo bien, Luis?','¡El café está muy rico!','¿Algo más?','Un vaso de agua, por favor.'],
 '1/2':['¿Me pasas el azúcar?','Claro, aquí tienes.','¿Qué hora es?','¡Es hora de desayunar!'],
 '3/22':['¡Toby, ven aquí!','¡Guau, guau!'],
 '4/5':['¿Compartimos la tortilla?','¡Buena idea!','¿Nos sentamos fuera?','Sí, a la sombra.'],
 '7/15':['¿Cuántas naranjas quieres?','Tres, por favor.','¿Algo más, Clara?','Sí, un limón.'],
 '7/17':['¡Hola, Vera!','¡Hola, Pablo!','¡Mira qué manzanas!','¡Qué bonitas!'],
 '13/5':['¿Está libre esta silla?','Sí, siéntate.'],
 '0/10':['¿Te gusta mi cuadro?','¡Qué bonito el río!','¿Ves la torre?','Sí, ¡es dorada!'],
 '12/24':['Nube, ¿vamos a casa?','¡Guau!'],
 '10/22':['¡Ven, Toby!','¡Guau!','¿Qué has olido?','¡Guau, guau!'],
 '8/9':['¡Pásame el balón!','¡Ahí va!','¡Corre, Alba!','¡Voy, voy!'],
 '19/25':['¡Mira las palomas!','¡Ruu, ruu!'],
 '20/8':['¿Puedo jugar?','¡Claro, Mateo!'],
 '19/20':['¿Vamos a ver a Inés?','¡Sí, quiero ver su cuadro!','¿Tienes hambre?','¡Quiero una naranja!'],
 '16/14':['¡Perdón! ¿Puedo pasar?','Sí, adelante.'],
 '17/15':['¡Voy despacio, Clara!','Gracias, Vera.'],
 '18/11':['¡Te dejo pasar!','Muchas gracias.'],
 '11/21':['¿Qué haces aquí, gatito?','¡Miau!']
}
const jobs=['Estoy pintando un cuadro junto al río.','Estoy desayunando con Luis.','Estoy tomando café con Ana.','Estoy descansando en la terraza.','Estoy mirando la carta.','Estoy comiendo con Sofía.','Sirvo bebidas en la terraza.','Vendo fruta en el mercado.','Juego al fútbol con Alba.','Estoy entrenando con Leo.','Estoy paseando con Toby.','Espero para cruzar la calle.','Estoy paseando con Nube.','Busco un sitio para comer.','Doy un paseo junto al río.','Compro fruta para hacer zumo.','Voy en bici junto al río.','Voy en patinete por la plaza.','Llevo paquetes en moto.']
const favorites=['pintar','la fruta','el café','los perros','el gazpacho','el flan','cocinar','las naranjas','el fútbol','jugar','pasear con Toby','Triana','los animales','las terrazas','el río','la limonada','el ciclismo','mi patinete','viajar']
const friends=[10,6,6,10,5,4,7,15,9,8,12,10,11,5,16,7,14,15,7]
const invitation=['Carmen ha visto mi cuadro.','Diego puede tomar tu pedido.','Diego nos trae el desayuno.','Carmen pasea con Toby.','Óscar quiere compartir el postre.','Sofía tiene la carta.','Pablo vende la fruta del mercado.','Clara quiere hacer zumo.','Alba quiere jugar contigo.','Leo tiene el balón.','Elena pasea a Nube.','Carmen conoce el barrio.','Álex va a cruzar la calle.','Óscar está en la terraza.','Nico va en bici.','Pablo está en la frutería.','Hugo camina junto al río.','Clara va a comprar fruta.','El paquete es para Pablo.']
let nextFriend=-1,fromName=''
$('next').insertAdjacentHTML('beforebegin','<button id="follow" class="primary" hidden></button>')
$('follow').onclick=()=>{if(nextFriend>=0&&awake[nextFriend]){fromName=names[current];meet(nextFriend)}}
const pets=[11,10,7,12,19]
const names=[...ids.map(d=>d[0]),'Luna','Mateo','Miso','Toby','Chispa','Nube','Palomas']
const send=(...a)=>window.liveCmd?.(...a)
let awake=[],mode='now',period='',lastHour=-1,mask=0,current=-1,firstChoice='',tip='',stopNext=false,near=null,began=0,lastSpoken='',seen=new Set(),lastAuto=0
const minutes=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Madrid',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
function solar(date){
 const noon=Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate(),12)
 const d=1+(noon-Date.UTC(date.getUTCFullYear(),0,1,12))/86400000
 const r=Math.PI/180,g=2*Math.PI*(d-1)/365
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g))
 const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g)
 const lat=37.389*r
 const half=4/r*Math.acos(Math.cos(90.833*r)/Math.cos(lat)/Math.cos(dec)-Math.tan(lat)*Math.tan(dec))
 return [-1,1].map(s=>new Date(noon+60000*(23.94-eq+s*half)))
}
function clock(){
 const now=new Date(),[rise,set]=solar(now),local=minutes.format(now)
 const h=mode==='now'?+local.slice(0,2):({sun:13,dusk:20,night:2,party:17})[mode]
 const delta=mode==='now'?Math.min(now-rise,set-now)/60000:mode==='night'?-85:mode==='dusk'?-2:80
 const dark=Math.min(1,Math.max(0,(10-delta)/39)),red=Math.max(0,1-Math.abs(delta-3)/47)
 const sleeping=h>=23||h<7
 period=sleeping?'Nat':Math.abs(delta)<26?(h<12?'Morgengry':'Skumring'):delta<0?'Aften':h<11?'Morgen':'Dag'
 $('time').textContent=(mode==='now'?local:'')+' '+period
 $('time').title='Sevilla · Solopgang '+minutes.format(rise)+' · Solnedgang '+minutes.format(set)
 $('timeHelp').textContent='Sevilla '+local+' · Sol op '+minutes.format(rise)+' · Sol ned '+minutes.format(set)
 awake=ids.map(d=>h>=d[2]&&h<d[3]).concat([h>=8&&h<21,h>=8&&h<21])
 mask=awake.reduce((bits,on,i)=>bits+(on?2**i:0),0)
 window.resting=sleeping
 skin=mode==='party'?2:dark>.18?1:0
 cmd('skin',skin)
 send('clock',h,(Date.now()/1000)%86400,dark,red,mask)
 if(lastHour!==h){
  lastHour=h;roster()
  for(let id of ['luna','mateo'])$(id).disabled=!awake[19]
  for(let [n,i] of [[5,1],[6,7],[7,8],[8,8],[9,10],[10,16],[11,17],[12,18],[14,0]])$('district').querySelector('[value="'+n+'"]').disabled=!awake[i]
  if($('district').selectedOptions[0]?.disabled&&place<0)$('home').click()
  if((current>=0&&!awake[current])||((place===5||place===6)&&!awake[19]))closePanel()
  $('hint').textContent=sleeping?'De fleste sover. Mød nattevandrerne eller vælg Sol.':'Tryk på en person eller vælg Tal med …'
 }
}
function roster(){
 const el=$('roster');el.replaceChildren(new Option('Tal med …',''))
 for(let i=0;i<21;i++){
  const label=names[i]+' · '+(ids[i]?.[1]||'Rejseven')+(seen.has(i)?' ✓':'')
  let opt=new Option(awake[i]?label:names[i]+' · '+(window.resting?'sover':'holder fri'),i)
  opt.disabled=!awake[i];el.append(opt)
 }
}
window.liveReady=()=>{clock();setInterval(clock,30000)}
window.addEventListener('pageshow',clock)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)clock();else halt()})
$('period').onchange=e=>{mode=e.target.value;lastHour=-1;clock()}
$('roster').onchange=e=>{if(e.target.value!=='')meet(Number(e.target.value));e.target.value='';e.target.blur()}
$('roster').onkeydown=e=>e.stopPropagation()
window.liveEnd=()=>{$('next').classList.add('primary');$('follow').hidden=true;nextFriend=-1;send('chat',-1);current=-1;$('helpAnswer').hidden=true;$('panel').classList.remove('challenge');$('townSay').hidden=true}
window.liveFace=(n)=>{if(current>=0)send('face',n)}
window.meet=i=>setTimeout(()=>{
 if(i>=21)i=pets[i-21]
 if(!awake[i]){ $('hint').textContent='Vælg en person, der er vågen, eller skift til Sol.';return }
 if(i>=19){openPlace(i-14);return}
 halt();liveEnd();current=i;place=7;who=i%2;step=0;firstChoice=''
 cmd('move',0,0);send('chat',i);showPhrase()
 $('panel').hidden=false;$('world').classList.add('busy');$('name').textContent=names[i]+' · '+ids[i][1]
 $('previous').textContent='';$('next').textContent='Til byen';$('next').onclick=closePanel
 $('hint').textContent='Øv dig på spansk med '+names[i]
 question(fromName?'¡Vienes de parte de '+fromName+'! ':'');fromName=''
},0)
function question(prefix){
 const d=ids[current],index=4+step*4,answers=d[index+2].split('|')
 tip=d[index+1];const intro=step===0&&!prefix&&current!==6?(period==='Nat'?'¡Buenas noches! ':period==='Morgen'?'¡Buenos días! ':'¡Hola! '):''
 $('tip').textContent=(step+1)+' / 2 · '+(HLage===2?'Lyt og svar':'Prøv med dine egne ord')
 display(prefix+intro+d[index],tip,answers,w=>{
 const split=answers.map(a=>norm(a).split(' ').filter(x=>!['el','la','un','una','con','al','a','en','de','para','por','los'].includes(x)))
 let k=split.findIndex(keys=>keys.some(key=>has(w,key)))
 if(current===7&&step===0){if(has(w,'naranja'))k=0;if(has(w,'manzana'))k=1}
 if(step===1&&current===7){if(has(w,'2'))k=0;if(has(w,'3'))k=1}
 if(has(w,'no')&&!has(norm(answers[1]),'no')&&k===0)k=-1
 if(k<0)return retry(HLage===2?'Lyt igen, eller vælg et af svarene.':'Prøv igen. Tryk på Hjælp, hvis du vil se svarene.')
 send('choice',k)
 const result=d[index+3].split('|')[k]
 if(step===0){firstChoice=answers[k];step=1;question(result+' ');return}
 seen.add(current);roster()
 const friend=current===18&&firstChoice.includes('Diego')?6:friends[current]
 const handoff=awake[friend]?(current===18&&friend===6?'El paquete es para Diego.':invitation[current]):''
 const end=(current===6?' ¡Ahora te traigo tu pedido!':'')+(handoff?' '+handoff:' ¡Hasta luego!')
 display(current===7?answers[k]+' '+firstChoice.toLowerCase()+', ¡aquí tienes!'+end:result+end,'Du svarede “'+firstChoice+'” og “'+answers[k]+'”.',[],null,1)
 $('panel').classList.remove('challenge');$('helpAnswer').hidden=true;$('tip').textContent='Samtale gennemført ✓'
 if(handoff){nextFriend=friend;$('follow').hidden=false;$('follow').textContent='Tal med '+names[friend]+' →';$('next').classList.remove('primary')}
 },step?1:0)
 $('panel').classList.toggle('challenge',HLage===3)
 $('helpAnswer').hidden=HLage!==3
}
$('helpAnswer').onclick=()=>{$('panel').classList.remove('challenge');$('helpAnswer').hidden=true}
window.townAnswer=w=>{
 if(current<0)return false
 if(Array.from($('answers').children).some(b=>norm(b.textContent)===w)){turn(w);return true}
 if(has(w,'como te llamas','quien eres')){aside('Me llamo '+names[current]+'.','Jeg hedder '+names[current]+'.');return true}
 if(has(w,'que haces','que estas haciendo','donde trabajas','a que te dedicas')){aside(jobs[current],ids[current][1]);return true}
 if(has(w,'que te gusta','cual es tu comida favorita')){const f=favorites[current];aside((f.startsWith('los ')||f.startsWith('las ')?'Me gustan ':'Me gusta ')+f+'.','');return true}
 if(has(w,'que hora es')){const [hour,minute]=minutes.format(new Date()).split(':').map(Number);aside((hour===1?'Es la una':'Son las '+hour)+(minute?' y '+minute:' en punto')+'.','Lokal tid i Sevilla');return true}
 if(has(w,'cuanto cuesta','cuanto vale')&&[6,7].includes(current)){aside(current===6?'El zumo cuesta dos euros.':'Un kilo cuesta tres euros.',current===6?'Juicen koster to euro.':'Et kilo koster tre euro.');return true}
 if(has(w,'como se llama tu perro','como se llama tu perra')){aside(current===12?'Se llama Nube.':'El perro de Carmen se llama Toby.','');return true}
 if(has(w,'donde esta la giralda','donde esta la torre')){aside('La Giralda está junto a la catedral. La Torre del Oro está al lado del río.','Giralda ved katedralen. Torre del Oro ved floden.');return true}
 if(w==='gracias'||w==='muchas gracias'){aside('¡De nada!','Det var så lidt.');return true}
 if(has(w,'adios','hasta luego','hasta pronto')){$('helpAnswer').hidden=true;$('panel').classList.remove('challenge')}
 return false
}
window.townBubble=(a,b,x,y)=>{
 const bubble=$('townSay'),now=performance.now()
 if(place>=0||a<0||document.hidden){bubble.hidden=true;near=null;return}
 const key=a+'/'+b, pair=pairs[key]
 if(!pair){bubble.hidden=true;return}
 if(!near||near.key!==key){if(near&&now-began<6000&&!bubble.hidden)return;near={key};began=now}
 const part=Math.floor((now-began)/3200)%pair.length,id=part%2?b:a
 const line=pair[part],talker=id>=21?a:id
 bubble.textContent=names[id]+' · '+line
 bubble.onclick=()=>meet(talker)
 const W=c.clientWidth,H=c.clientHeight
 if(matchMedia('(orientation:portrait)').matches)x=.5+(x-.5)*Math.max(1,c.width*H/(c.height*W))
 if(x<0||x>1){bubble.hidden=true;return}
 bubble.hidden=false
 bubble.style.left=Math.max(8,Math.min(W-bubble.offsetWidth-8,W*x-bubble.offsetWidth/2))+'px'
 bubble.style.top=Math.max($('places').offsetHeight+18,Math.min(H-150,H*y-bubble.offsetHeight-12))+'px'
 if($('sound').getAttribute('aria-pressed')==='true'&&$('autotalk').checked&&id<21&&now-lastAuto>3100&&lastSpoken!==line&&!rec&&!window.speechSynthesis?.speaking){
  lastAuto=now;lastSpoken=line;who=id%2;say(line,HLage===2)
 }
}
$('sound').addEventListener('click',()=>{if(place<0)halt()})
$('autotalk').onchange=()=>{if(place<0)halt()}
clock()
})()
