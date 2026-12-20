const drill=(()=>{
 const cards=[
 [31,'el gato','el GA-to','Lad a i gato stå tydeligt. Slut med en rund o-lyd.'],
 [32,'el perro','el PE-rro','Prøv et rulle-r lige bag fortænderne i perro.'],
 [33,'el pájaro','el PÁ-ja-ro','Læg trykket på pá. J lyder som en kraftig h-lyd.'],
 [35,'la mariposa','la ma-ri-PO-sa','Giv po lidt mere vægt. Hold alle fire vokaler i mariposa tydelige.'],
 [37,'la tortuga','la tor-TU-ga','Rund læberne på tu, og slut med et åbent a.'],
 [3,'la naranja','la na-RAN-ja','Tryk på ran. Pust blødt på j.'],
 [5,'la pera','la PE-ra','Lad tungespidsen røre kort bag fortænderne på r.'],
 [7,'la manzana','la man-ZA-na','Tryk på za. Du kan bruge s-lyd eller spansk th-lyd.'],
 [11,'el limón','el li-MÓN','Hold trykket til sidste stavelse. Husk n til sidst.'],
 [13,'el plátano','el PLÁ-ta-no','Start med pl samlet. Tryk på plá.'],
 [20,'el pez','el PEZ','Hold pez på én stavelse. Husk den sidste lyd.'],
 [21,'el barco','el BAR-co','Sig et kort r og en tydelig k-lyd i co.'],
 [44,'la flor','la FLOR','Sig f og l sammen, og husk r til sidst.'],
 [46,'el árbol','el ÁR-bol','Læg trykket på ár. Slut med tungespidsen bag fortænderne på l.'],
 [48,'la hoja','la HO-ja','H er stumt. Start direkte med et rundt o.'],
 [52,'la fuente','la FUEN-te','Lad u og e glide sammen i én stavelse.'],
 [59,'la guitarra','la gui-TA-rra','U er stumt. Sig gi med hårdt g.'],
 [60,'el tambor','el tam-BOR','Luk læberne på m, og giv bor ekstra vægt.'],
 [62,'el piano','el PIA-no','Lad i og a glide sammen. Slut med et rundt o.'],
 [29,'Hay un perro.','hay un PE-rro','H er stumt. Lad hay lyde som aj.'],
 [30,'Hay un gato.','hay un GA-to','Bind hay og un sammen, og tryk på ga.'],
 [16,'Veo un barco.','VE-o un BAR-co','Sig både e og o i veo. V starter med en b-lyd.'],
 [17,'Veo un pez.','VE-o un PEZ','Start med to stavelser i veo og slut med ét kort pez.'],
 [61,'Toco el tambor.','TO-co el tam-BOR','Brug en tydelig k-lyd i toco. Læg det sidste tryk på bor.']]
 const cache=new Map(),pending=new Map()
 // Load a small contrast set. If another example is substantially closer,
 // do not report the target as a good match.
 function contrasts(i){
  return [0,1,2,5,6,7,9,10,11,13,16,19,20,21,22].filter(k=>k!==i)
 }
 let ctx,index=0,token=0,player,stream,rec,timer,take,reference
 const msg=s=>set('response',s)
 async function analyse(buffer){
  const off=new OfflineAudioContext(1,Math.ceil(buffer.duration*16000),16000)
  const src=off.createBufferSource();src.buffer=buffer;src.connect(off.destination);src.start()
  return {buffer,...Sound.features((await off.startRendering()).getChannelData(0))}
 }
 function load(i){
  if(!pending.has(i))pending.set(i,decode(i).finally(()=>pending.delete(i)))
  return pending.get(i)
 }
 async function decode(i){
  if(!cache.has(i)){
   const r=await fetch('../voice/'+cards[i][0]+'.mp3')
   if(!r.ok)throw Error()
   cache.set(i,await analyse(await ctx.decodeAudioData(await r.arrayBuffer())))
  }
  return cache.get(i)
 }
 function release(){
  clearTimeout(timer)
  stream?.getTracks().forEach(t=>t.stop());stream=null
  if(rec?.state==='recording')rec.stop()
  rec=null
 }
 function halt(){
  ++token;release();player?.stop();player=null;face.end()
  state('Din tur');set('record','Optag mit forsøg')
  el('record').disabled=!reference
 }
 function close(){
  halt();take=reference=null;el('studio').hidden=true;el('chat').hidden=false
  el('replay').hidden=true;msg('')
 }
 function play(data,speed=1){
  halt();const id=token
  ctx.resume()
  player=ctx.createBufferSource();player.buffer=data.buffer;player.playbackRate.value=speed
  player.connect(ctx.destination)
  player.onended=()=>{if(token===id)halt()}
  state(data===take?'Dit forsøg':'Taler …',true)
  if(data===reference)face.audio(cards[index][1],data,ctx,speed)
  player.start()
 }
 async function choose(i){
  halt();take=reference=null;el('replay').hidden=true
  index=(i+cards.length)%cards.length
  el('phrase').selectedIndex=index
  const id=token
  set('stress',cards[index][2]);set('tip',cards[index][3])
  el('record').disabled=el('example').disabled=el('slower').disabled=true
  msg('Henter eksempel …')
  try{
   ctx??=new AudioContext();await ctx.resume()
   const data=await load(index)
   if(id!==token)return
   reference=data;el('record').disabled=el('example').disabled=el('slower').disabled=false
   msg('Lyt, og sig hele udtrykket. Store bogstaver viser trykket.')
   play(reference)
   for(const k of contrasts(index))load(k).catch(()=>{})
  }catch{if(id===token)msg('Kunne ikke hente lyden. Prøv et andet eksempel.')}
 }
 function feedback(data){
  const {distance,ratio,parts}=Sound.compare(reference,data)
  if(ratio>1.95)return 'Det varede næsten dobbelt så længe som eksemplet eller længere. Sig det i ét stræk uden lange pauser.'
  if(ratio<.56)return 'Det var meget kortere end eksemplet. Prøv langsomt, og få alle lydene med.'
  const high=Math.max(...parts),where=['starten','midten','slutningen'][parts.indexOf(high)]
  const pace=ratio>1.35?' Prøv lidt hurtigere.':ratio<.75?' Giv lydene mere tid.':' Tempoet ligner eksemplet.'
  if(distance>.54)return 'Lydene ligner ikke eksemplet ret meget. Lyt langsomt, og prøv igen i ro.'
  const other=Math.min(...contrasts(index).filter(k=>cache.has(k)).map(k=>Sound.compare(cache.get(k),data).distance))
  if(other+.035<distance)return 'Det lyder mere som et andet udtryk. Lyt til hele eksemplet igen, og læg mærke til vokalerne.'
  if(distance<.22&&high<.30&&distance+.035<other)return 'Lydene ligger tæt på eksemplet.'+pace
  if(high-Math.min(...parts)<.055)return 'Lyt til vokalerne i begge optagelser. Prøv igen med tryk som vist ovenfor.'+pace
  return 'Den største lydforskel er i '+where+'. Lyt til den del igen.'+pace
 }
 el('record').onclick=async()=>{
  if(rec?.state==='recording'){el('record').disabled=true;rec.stop();return}
  halt();const id=token
  el('record').disabled=true;take=null;el('replay').hidden=true
  msg('Venter på mikrofonen …')
  try{
   const mic=await navigator.mediaDevices.getUserMedia({audio:{channelCount:1,echoCancellation:true}})
   if(token!==id){mic.getTracks().forEach(t=>t.stop());return}
   stream=mic
   const recorder=rec=new MediaRecorder(mic),chunks=[]
   recorder.ondataavailable=e=>{if(token===id)chunks.push(e.data)}
   recorder.onerror=()=>{if(id===token){halt();msg('Optagelsen blev afbrudt. Prøv igen.')}}
   recorder.onstop=async()=>{
    if(id!==token)return
    release();state('Lytter efter lyde …');el('record').disabled=true;set('record','Sammenligner …')
    try{
     const bytes=await new Blob(chunks,{type:recorder.mimeType}).arrayBuffer()
     const audio=await ctx.decodeAudioData(bytes)
     if(id!==token)return
     let data
     try{data=await analyse(audio)}catch(e){if(id===token)msg(e.message);return}
     if(id!==token)return
     take=data;el('replay').hidden=false;msg(feedback(take))
    }catch{if(id===token)msg('Lyden kunne ikke læses. Prøv igen i en anden browser.')}
    finally{if(id===token)halt()}
   }
   recorder.start();state('Optager …',true);set('record','Stop optagelse');el('record').disabled=false
   msg('Sig det nu. Optagelsen stopper efter fire sekunder.')
   timer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop()},4000)
  }catch{if(id===token){halt();msg('Mikrofonen er ikke tilgængelig. Tjek tilladelserne, eller øv med eksemplet.')}}
 }
 cards.forEach((c,i)=>el('phrase').add(new Option(c[1],i)))
 el('phrase').onchange=e=>choose(+e.target.value)
 el('nextSound').onclick=()=>choose(index+1)
 el('example').onclick=()=>play(reference)
 el('slower').onclick=()=>play(reference,.78)
 el('replay').onclick=()=>play(take)
 el('resume').onclick=close
 el('practice').onclick=()=>{
  stop();el('chat').hidden=true;el('studio').hidden=false
  const words=(current.line+' '+el('mine').textContent).toLowerCase()
  const found=cards.findIndex(c=>words.includes(c[1].split(' ').pop().replace('.','')))
  choose(found>=0?found:level===2?[21,19,20,23,22][topic]:[6,5,0,16,15][topic])
 }
 return {close}
})()
