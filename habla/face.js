// Coordinates are in the local, upright head frame. Render the moving
// features separately, keeping the portrait, hair and surroundings still.
const face=(()=>{
 const canvas=document.getElementById('face'),g=canvas.getContext('2d')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let rendered='',male=false,frame=0,live=false,last=0,blinkAt=0,track=null,opening=0,round=0,spread=0
 const clamp=x=>Math.max(0,Math.min(1,x))
 function gradient(top,bottom,...colors){
  const c=g.createLinearGradient(0,top,0,bottom)
  colors.forEach((v,i)=>c.addColorStop(i/(colors.length-1),v));return c
 }
 function shape(path,color){g.fillStyle=color;g.fill(path)}
 function ellipse(x,y,w,h,color){
  const p=new Path2D();p.ellipse(x,y,w,h,0,0,Math.PI*2);shape(p,color)
 }
 // Eyelid sweeps around the globe, with the lash line following its edge.
 function lid(x,y,side,t){
  if(t<.015)return
  g.save();g.translate(x,y);g.scale(side,1)
  const p=new Path2D(),edge=new Path2D()
  p.moveTo(-35,17);p.bezierCurveTo(-35,-29,15,-42,36,2);p.lineTo(36,9)
  for(let i=0;i<=48;i++){
   const u=1-i/24,longitude=Math.asin(u),lat=(-1.28+1.93*t)*Math.cos(longitude)
   const z=35*Math.cos(lat)*Math.cos(longitude)
   const X=35*u,Y=12-4*u+30*Math.sin(lat)*(1+z/500)
   p.lineTo(X,Y);edge.lineTo(X,Y)
  }
  g.globalAlpha=clamp(t*6)
  shape(p,gradient(-29,25,'#9b4726','#de824b','#ffb47a','#cd6339'))
  g.strokeStyle='#411b11';g.lineWidth=3.5;g.stroke(edge)
  g.restore()
 }
 function mouth(a,o,s){
  g.save();g.translate(male?206:194,male?222:258)
  // Soft contact shadow and surrounding cheek tones.
  const skin=g.createRadialGradient(0,10,8,0,10,82)
  skin.addColorStop(0,'#ffb17a');skin.addColorStop(.55,'#ffac72');skin.addColorStop(.82,'#e98950');skin.addColorStop(1,'#da734600')
  g.save();g.translate(0,9);g.scale(1,.51);g.translate(0,-10)
  ellipse(0,10,83,82,skin);g.restore()
  const w=51+9*s-27*o,drop=2+30*a,smile=7+4*s-11*o,top=2-4*a-3*o
  // Rotate lower lip and tongue around a jaw hinge behind the mouth.
  const angle=.29*a,depth=108*Math.cos(angle),jaw=108*Math.sin(angle)
  const bottom=top+2+jaw*108/depth
  const p=new Path2D()
  p.moveTo(-w,-smile)
  p.bezierCurveTo(-w*(.71+.28*o),top+2-9*o,-w*.22,top-3,0,top)
  p.bezierCurveTo(w*.22,top-3,w*(.71+.28*o),top+2-9*o,w,-smile)
  p.bezierCurveTo(w*(.62+.36*o),bottom+drop*.05,w*.33,bottom,0,bottom)
  p.bezierCurveTo(-w*.33,bottom,-w*(.62+.36*o),bottom+drop*.05,-w,-smile)
  g.lineJoin='round'
  g.shadowColor='#99402088';g.shadowBlur=6;g.shadowOffsetY=3;g.lineWidth=10;g.strokeStyle=gradient(-10,bottom+6,'#dd7549','#c74d30','#f07953','#ffa475');g.stroke(p);g.shadowColor='transparent'
  shape(p,gradient(top,bottom,'#42140c','#581510','#962d24'))
  g.save();g.clip(p)
  ellipse(0,bottom+4,w*.63,11,gradient(bottom-7,bottom+3,'#ec8269','#b6362d'))
  // Project the curved upper dental arch, keeping the incisors fixed.
  for(let i=-4;i<4;i++){
   const l=i*.32,r=l+.32,x=54*Math.sin(l),right=54*Math.sin(r)
   const z=Math.cos(l+.16),y=top+(14-10*o)*z-2
   const tooth=new Path2D()
   tooth.roundRect(x,-16,right-x+.15,16+y,Math.min(4,(right-x)/2))
   shape(tooth,gradient(top,y,'#c27d58',Math.abs(i+.5)<2?'#ffe9cf':'#f3bf97'))
  }
  g.restore()
  ellipse(-3,bottom+3,w*.22,1.1,'#fff0c85a')
  g.restore()
 }
 const shapes={a:[1,0,.62],e:[.54,0,1],i:[.27,0,1],o:[.82,.88,.1],u:[.36,1,0],
  m:[0,0,.12],b:[0,0,.12],p:[0,0,.12],v:[0,0,.12],f:[.12,0,.5],s:[.16,0,.9],z:[.18,0,.72]}
 function timeline(text){
  let duration=0
  const parts=Array.from(text.toLowerCase(),(letter,i)=>{
   const c=letter.normalize('NFD')[0],pause=/[.,!?;:]/.test(c),start=duration
   if(/[¿¡]/.test(c)||c==='u'&&/[gq]/i.test(text[i-1]||'')&&/[eiéí]/i.test(text[i+1]||''))return {i,start,letter,pose:shapes.m}
   duration+=pause?135:c==='h'?0:/[aeiou]/.test(c)?101:/\s/.test(c)?42:56
   return {i,start,letter,pose:shapes[c]||(pause||/\s/.test(c)?[.06,0,.45]:[.32,.08,.56])}
  })
  return {parts,duration}
 }
 function tick(t){
  if(!live)return
  frame=requestAnimationFrame(tick)
  if(t-last<28)return
  const delta=Math.min(100,t-last);last=t
  const mood=document.getElementById('state').textContent
  const listening=mood.startsWith('Lytter')||mood.startsWith('Optager')
  const b=t-blinkAt
  if(b>205)blinkAt=t+2400+Math.random()*3200
  const blink=reduced.matches?0:Math.max(listening?.06:0,b>=0&&b<=205?Math.sin(Math.PI*b/205):0)
  if(!track&&rendered===mood+blink)return
  rendered=track?'':mood+blink
  g.clearRect(0,0,768,1024)
  g.save();g.translate(male?380:450,386);g.rotate((male?13:-14)*Math.PI/180);g.translate(-190,-170)
  if(male){lid(134,127,-1,blink);lid(271,126,1,blink)}
  else{lid(127,168,-1,blink);lid(255,168,1,blink)}
  if(track){
   const q=track
   let ms=(t-q.start)*q.rate+q.offset,amp=1
   if(q.data){
    const sec=(q.ctx.currentTime-q.time)*q.rate
    const f=Math.floor(sec*100),d=q.data
    ms=(f-d.start)*(/[.!?]$/.test(q.parts.at(-1).letter)?q.parts.at(-1).start:q.duration)/d.seq.length
    amp=clamp((d.rows[f]?.rms||0)/d.peak*2.7)
   }
   const part=q.parts.findLast(x=>x.start<=ms)
   const pose=part&&ms<q.duration?part.pose:[.07,0,.45]
   const speed=1-Math.exp(-delta/32)
   opening+=(pose[0]*amp-opening)*speed
   round+=(pose[1]-round)*speed;spread+=(pose[2]-spread)*speed
   mouth(opening,round,spread)
  }else if(listening)mouth(.06,.03,.64)
  else if(document.getElementById('state').textContent.startsWith('Tænker'))mouth(.15,.45,.06)
  g.restore()
 }
 function speech(s,rate){track={...timeline(s),rate,start:performance.now(),offset:0};opening=.55;spread=1;round=0}
 return {
  open(name){rendered='';male=name==='Mateo';live=true;blinkAt=performance.now()+1650;cancelAnimationFrame(frame);frame=requestAnimationFrame(tick)},
  close(){live=false;cancelAnimationFrame(frame);track=null;g.clearRect(0,0,768,1024)},
  end(){track=null},
  speech,
  boundary(i){if(track&&!track.data&&track.parts[i]){track.offset=track.parts[i].start;track.start=performance.now()}},
  audio(s,data,ctx,rate){speech(s,rate);Object.assign(track,{data,ctx,time:ctx.currentTime})}
 }
})()
