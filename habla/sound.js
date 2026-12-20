// Short-time log spectral envelopes at 16 kHz. Keep only the speech band.
// Normalize each frame to reduce microphone gain and speaker volume effects.
const Sound=(()=>{
 const N=512, windowFn=Float32Array.from({length:400},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/399))
 const edges=Array.from({length:24},(_,i)=>Math.round((820*Math.pow(8,i/23)-700)*N/16000))
 function frame(x,start){
  const a=new Float32Array(N),b=new Float32Array(N)
  let power=0
  for(let i=0;i<400;i++){
   const j=start+i
   power+=x[j]*x[j]
   a[i]=(x[j]-.96*(x[j-1]||0))*windowFn[i]
  }
  for(let i=1,j=0;i<N;i++){
   let k=N>>1
   while(j&k){j^=k;k>>=1}
   j^=k
   if(i<j){const t=a[i];a[i]=a[j];a[j]=t}
  }
  for(let size=2;size<=N;size*=2){
   const h=size/2
   for(let k=0;k<h;k++){
    const c=Math.cos(2*Math.PI*k/size),s=-Math.sin(2*Math.PI*k/size)
    for(let i=k;i<N;i+=size){
     const j=i+h,r=c*a[j]-s*b[j],t=s*a[j]+c*b[j]
     a[j]=a[i]-r;b[j]=b[i]-t;a[i]+=r;b[i]+=t
    }
   }
  }
  let y=[]
  for(let i=1;i<edges.length-1;i++){
   let sum=0
   for(let k=edges[i-1];k<edges[i+1];k++){
    const w=k<edges[i]?(k-edges[i-1])/(edges[i]-edges[i-1]):(edges[i+1]-k)/(edges[i+1]-edges[i])
    sum+=w*(a[k]**2+b[k]**2)
   }
   y.push(sum)
  }
  const floor=Math.max(...y)*.001+1e-12
  y=y.map(v=>Math.log(v+floor))
  const mean=y.reduce((p,q)=>p+q,0)/y.length
  const norm=Math.hypot(...y.map(v=>v-mean))||1
  return {rms:Math.sqrt(power/400),v:y.map(v=>(v-mean)/norm)}
 }
 function features(x){
  const rows=[]
  for(let i=0;i+400<=x.length;i+=160)rows.push(frame(x,i))
  const peak=Math.max(0,...rows.map(f=>f.rms))
  if(peak<.004)throw Error('Jeg hørte for lidt. Prøv lidt tættere på mikrofonen.')
  const start=rows.findIndex(f=>f.rms>peak*.075)
  let end=rows.length-1
  while(end>start&&rows[end].rms<=peak*.075)end--
  const seq=rows.slice(start,end+1)
  if(seq.length<22||seq.filter(f=>f.rms>.18*peak).length<12)throw Error('Prøv at sige hele udtrykket, også el eller la.')
  if(seq.length>340||seq.filter(f=>f.rms>.48*peak).length>seq.length*.85)throw Error('Prøv igen i roligere omgivelser. Sig kun det, du ser på kortet.')
  for(const f of seq)f.vol=Math.min(1,f.rms/peak*2)
  return {start,end,rows,seq,peak}
 }
 // Banded dynamic time warping. Penalize both stretching and missing sounds.
 function compare(ref,take){
  const a=ref.seq,b=take.seq,n=a.length,m=b.length
  const cost=Array.from({length:n+1},()=>new Float64Array(m+1).fill(Infinity))
  const move=Array.from({length:n+1},()=>new Uint8Array(m+1))
  cost[0][0]=0
  for(let i=1;i<=n;i++)for(let j=1;j<=m;j++){
   if(Math.abs(i/n-j/m)>.32)continue
   const x=a[i-1],y=b[j-1]
   let dot=0
   for(let k=0;k<x.v.length;k++)dot+=x.v[k]*y.v[k]
   const d=(1-dot)*(.3+.7*Math.max(x.vol,y.vol))+.22*Math.abs(x.vol-y.vol)
   const diag=cost[i-1][j-1],up=cost[i-1][j]+.07,left=cost[i][j-1]+.07
   const best=Math.min(diag,up,left)
   cost[i][j]=best+d
   move[i][j]=best===diag?0:best===up?1:2
  }
  let i=n,j=m,parts=[0,0,0],count=[0,0,0]
  while(i&&j){
   const k=Math.floor(3*(i-1)/n),p=move[i][j],total=cost[i][j]
   if(p!==2)i--
   if(p!==1)j--
   parts[k]+=total-cost[i][j];count[k]++
  }
  return {distance:cost[n][m]/Math.max(n,m),ratio:m/n,parts:parts.map((d,k)=>d/count[k])}
 }
 return {features,compare}
})()
