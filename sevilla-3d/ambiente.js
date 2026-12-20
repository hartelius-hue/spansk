(()=>{
const audioButton=$('sound'),level=$('volume'),radio=$('radio'),selector=$('district')
let ac,master,enabled=false,x=0,z=2,night=0,scene=-1,clock,sequence=0,loaded=false
const layers={},buffers={},loops=['cafe','biler','fugle','radio']
const nearby=(a,b,r)=>Math.max(0,1-Math.hypot(x-a,z-b)/r)
function changeVolume(){
 if(!master)return
 const quiet=place>=0 || scene>=0
 master.gain.setTargetAtTime(enabled&&!document.hidden?Number(level.value)*.01*(quiet?.10:1):0,ac.currentTime,.075)
 const cafe=Math.max(nearby(-5,8,22),nearby(-28,3,14),nearby(24,-15,21),nearby(15,20,16))
 const road=nearby(-33,z,19)
 const birds=Math.max(nearby(10,33,23),nearby(13,0,14),nearby(-15,20,22))
 const vol={cafe:(.085+.45*cafe)*(night===1?.59:1),biler:(.05+.47*road)*(night===1?.4:1),fugle:(.14+.52*birds)*(night===1?.045:1),radio:radio.checked?(.035+.23*Math.max(cafe,nearby(-28,2,25)))*(night===2?1.6:1):0}
 if(window.resting){vol.cafe=0;vol.radio=0;vol.biler*=.34;vol.fugle=0}
 for(let key of loops)if(layers[key])layers[key].gain.setTargetAtTime(vol[key],ac.currentTime,.62)
}
window.soundPosition=(a,b,n,i)=>{x=a;z=b;night=n;scene=i;changeVolume()}
function play(key,volume,loop=false){
 const src=ac.createBufferSource(),gain=ac.createGain()
 src.buffer=buffers[key];src.loop=loop;gain.gain.value=volume
 if(!loop)src.playbackRate.value=.94+Math.random()*.11
 src.connect(gain);gain.connect(master);src.start()
 return gain
}
function call(){
 if(!enabled)return
 if(place<0&&!document.hidden&&!window.resting){
  const key=['hund','kat','latter','kat','hund','latter'][sequence++%6]
  const proximity=key==='hund'?nearby(-7,9,25):key==='kat'?nearby(-28,0,34):Math.max(nearby(-5,8,25),nearby(24,-15,20))
  if(buffers[key])play(key,(.12+.34*proximity)*(night===1?.58:1))
 }
 clock=setTimeout(call,8500+Math.random()*8000)
}
async function toggle(){
 enabled=!enabled
 audioButton.setAttribute('aria-pressed',String(enabled))
 audioButton.textContent=enabled?'Lyd til':'Tænd lyd'
 clearTimeout(clock)
 if(enabled){
  try{
   if(!ac){ac=new AudioContext();master=ac.createGain();master.gain.value=0;master.connect(ac.destination)}
   await ac.resume()
   if(!loaded){
    loaded=true
    await Promise.all([...loops,'hund','kat','latter'].map(async key=>{
     let res=await fetch(key==='radio'?'../sevilla/radio.mp3':'lyd/'+key+'.mp3')
     if(!res.ok)throw Error(key)
     buffers[key]=await ac.decodeAudioData(await res.arrayBuffer())
     if(loops.includes(key))layers[key]=play(key,0,true)
     changeVolume()
    }))
   }
   clearTimeout(clock);clock=setTimeout(call,4300)
  }catch(e){$('soundNote').textContent='Kunne ikke hente al lyd. Genindlæs og prøv igen.';console.warn(e)}
 }
 changeVolume()
}
audioButton.onclick=toggle
level.oninput=radio.onchange=changeVolume
document.addEventListener('visibilitychange',changeVolume)
selector.onchange=()=>{if(selector.value==='')return;view=-1;cmd('district',Number(selector.value));$('hint').textContent=selector.selectedOptions[0].textContent+' · Træk for at dreje';selector.blur()}
for(let id of ['home','over'])$(id).addEventListener('click',()=>{selector.value='';$('hint').textContent='Træk for at dreje · Brug pilene til at flytte dig'})
document.addEventListener('click',e=>{if(!e.target.closest('#mix'))$('mix').open=false})
})()
