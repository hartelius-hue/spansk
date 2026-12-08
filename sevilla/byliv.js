// Coordinates are the feet (or wheels) on the painted scene, in percent.
function bringSevillaToLife(map, visit) {
  const ink='#493c35', skin='var(--skin)', shirt='var(--shirt)';
  const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
  const stroke=(d,color,width)=>path(d,'none','stroke="'+color+'" stroke-width="'+width+'"');
  const group=(cls,shapes)=>'<g class="'+cls+'">'+shapes+'</g>';
  const circle=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  function leg(back) {
    return group(back?'farLeg':'nearLeg',stroke('M29 36 Q28 43 29 49 L32 49',back?'#395157':'#31464d',3.6));
  }
  function head(hat) {
    return group('head',path('M25 21 L25 17 Q21 15 23 10 Q25 5 31 8 Q34 9 33 12 L35 14 L33 15 Q33 20 29 18 L30 21Z',skin)+
      path('M23 15 Q19 9 24 7 Q30 3 34 9 L32 11 Q28 9 26 12 L26 15Z','#44362e')+
      circle(32,12,.65,ink)+(hat?path('M20 9 Q22 7 24 7 L24 4 Q28 2 32 5 L33 8 L36 9 Q32 11 20 10Z','#e7ba76'):''));
  }
  function person(hat) {
    return leg(true)+leg(false)+path('M24 19 Q29 18 32 21 L34 36 Q29 39 22 36 L23 24Z',shirt)+head(hat)+
      group('arm',stroke('M28 23 Q29 29 34 31',skin,3)+stroke('M27 22 L29 26',shirt,4));
  }
  function wheel(x,y) {
    return '<g transform="translate('+x+' '+y+')">'+circle(0,0,8,'#3b4543')+circle(0,0,6.6,'#dddbc5')+
      group('spokes',stroke('M-6 0H6 M0 -6V6 M-4 -4L4 4 M-4 4L4 -4','#847669',1.2))+circle(0,0,1.8,ink)+'</g>';
  }
  function cyclist() {
    return wheel(14,42)+wheel(46,42)+stroke('M14 42 L23 29 L30 41 Z M30 41 L40 28 L23 29 M39 24 L46 42 M36 24 H41','#a54630',2.4)+
      stroke('M22 28 L19 26 H25',ink,2.4)+group('pedal',stroke('M24 27 L33 32 L29 40 L32 40','#284d56',3.6))+
      path('M23 29 L21 25 L26 15 Q28 13 32 16 L34 19 L28 26Z',shirt)+
      '<g transform="translate(6 -5)">'+head(false)+'</g>'+stroke('M31 18 L34 23 L40 24',skin,2.8);
  }
  function bus() {
    return path('M2 32 L3 23 Q4 19 9 19 L48 19 Q52 19 54 24 L58 32 V41 Q54 45 4 43Z','#ad4a34')+
      path('M4 23 Q5 20 10 20 L47 20 Q51 20 53 24 L56 32 H4Z','#f4e3b2')+
      [7,17,27,37,47].map((x,i)=>path('M'+x+' 23 h6 l'+(i===4?3:0)+' 7 h-'+(i===4?9:6)+'Z','#517e84')+circle(x+3,28,1.5,'#e1b58a')).join('')+
      stroke('M4 36 Q29 38 56 35','#f4c769',2)+circle(13,42,4,ink)+circle(13,42,1.7,'#e9d8b7')+circle(47,42,4,ink)+circle(47,42,1.7,'#e9d8b7')+circle(55,35,1.5,'#fff2bd');
  }
  function cat() {
    return group('tail',stroke('M20 37 Q10 37 10 29 Q9 24 6 26',shirt,3.8))+
      group('paw',stroke('M21 39 L19 46 M34 39 L36 46',shirt,3.2))+
      group('backPaw',stroke('M24 38 L25 46 M32 39 L30 45',ink,2.8))+
      path('M16 37 Q18 28 30 31 Q36 32 38 28 L40 37 Q30 42 21 41Z',shirt)+
      group('catHead',path('M33 31 L33 21 L38 24 L44 21 L43 28 L46 30 Q43 36 36 35Z',shirt)+circle(41,28,.9,ink)+stroke('M42 31 L49 30 M42 32 L49 33',ink,.65));
  }
  function duck() {
    return stroke('M8 44 Q17 46 23 44 M30 46 Q38 47 45 44','#cfefe2',1.5)+
      path('M11 33 Q22 36 29 32 Q36 28 40 33 Q42 41 29 42 Q17 42 11 33Z','#ae8855')+
      path('M16 34 Q26 33 31 36 Q24 40 16 34Z','#654f3e')+
      group('catHead',path('M33 34 Q35 31 34 27 Q34 20 40 21 Q46 22 43 30 L40 35Z','#346455')+
      path('M43 26 L50 28 L43 30Z','#dcac45')+circle(41,25,.8,'#262c28'));
  }
  const makers={walk:person,cycle:cyclist,bus,cat,duck};
  // Separate excursions let a figure slip out of sight before its next entrance.
  const west=[[3,52],[14,50],[30,46],[33,37],[32,30]];
  const east=[[100,54],[84,53],[70,48],[67,43],[70,36]];
  const plaza=[[91,95],[71,97],[64,91],[61,82],[62,69],[59,59],[56,54],[64,47],[71,44]];
  const court=[[32,38],[31,48],[43,51],[54,53],[59,49],[66,45]];
  const bridge=[[-8,71],[8,70],[22,70],[39,72]];
  const water=[[-3,89],[10,87],[24,90],[32,87],[35,84]];
  const rev=arr=>[...arr].reverse();
  const residents=[
    ['Paco på vej til bageriet','walk',0,'#e4b25c','#ac7352',6.9,37,.12,[west,rev(court)],true],
    ['Luna på vej efter is','walk',4,'#a74e42','#deab7f',6.2,46,.30,[plaza,rev(east)]],
    ['Frugthandleren Ana','walk',2,'#447a75','#bc825e',6.8,48,.09,[rev(east),court]],
    ['Inés på vej til pladsen','walk',5,'#825774','#c48b68',7.4,49,.20,[rev(plaza),rev(west)]],
    ['En dreng ved bageriet','walk',0,'#47799b','#c58d66',5.3,36,.57,[west,rev(west)]],
    ['En gæst i gårdhaven','walk',1,'#697849','#895d46',6.4,46,.70,[court,rev(west)],true],
    ['Cyklisten ved isvognen','cycle',4,'#c37837','#d5a077',8.4,32,.16,[rev(plaza),east]],
    ['Cyklisten på broen','cycle',3,'#41786a','#b37e58',6.4,29,.26,[bridge,rev(bridge)]],
    ['Bybussen ved floden','bus',3,'#a34c3b','#ca9977',11,43,.16,[rev(bridge),bridge]],
    ['Katten Miso','cat',1,'#bb8447','#bb8447',6.1,43,.15,[court,rev(plaza)]],
    ['Den grå kat på pladsen','cat',5,'#727875','#727875',5.4,38,.44,[rev(east),plaza]],
    ['Anden Pepo','duck',3,'#446855','#93775e',5.7,36,.32,[water,rev(water)]]
  ];
  const flowers=stroke('M29 49 Q25 34 19 25 M29 49 Q33 31 39 21 M29 49 Q28 27 28 17','#527146',1.8)+
    path('M26 41 Q17 42 16 34 Q23 33 26 41 M32 36 Q38 27 44 31 Q40 37 32 36','#53784b')+
    [[19,24],[39,21],[28,17]].map(([x,y])=>[[0,-2],[2,0],[1,2],[-2,1],[-2,-1]].map(([a,b])=>circle(x+a*1.6,y+b*1.6,2.8,'#d64957')).join('')+circle(x,y,1.4,'#ffc460')).join('');
  const curtain=path('M15 5 L44 5 Q42 21 47 34 Q41 38 37 34 Q33 38 29 34 Q25 38 20 34 Q22 18 15 5Z','#f7e3bb')+stroke('M22 6 Q29 22 26 33 M32 6 Q33 19 34 33 M39 6 Q38 23 41 33','#c46b51',1.8);
  const svg=art=>'<svg viewBox="0 0 60 54" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
  for(const [kind,x,y,size,delay] of [['flowers',4,99,10,0],['flowers',39,90,6.5,-1],['flowers',28,43,4,-2],['flowers',61.8,43,4,-3],['flowers',96,97,9,-2],['curtain',54.5,30.5,3,-2],['curtain',26.6,6.3,3.4,0]]){
    const decoration=document.createElement('span');decoration.className='decoration '+kind;
    decoration.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'%;--delay:'+delay+'s';
    decoration.innerHTML=svg(kind==='flowers'?flowers:curtain);map.append(decoration);
  }
  const rules=[];
  residents.forEach(([name,kind,stop,color,complexion,size,seconds,phase,trips,hat],index)=>{
    const b=document.createElement('button');b.type='button';b.className='resident '+kind;b.setAttribute('aria-label',name);
    b.style.cssText='--shirt:'+color+';--skin:'+complexion+';--size:'+size+'%;--duration:'+seconds+'s;--delay:-'+seconds*phase+'s;--route:route'+index+';--turn:turn'+index;
    b.innerHTML='<span class="facing">'+svg(makers[kind](hat))+'</span>';b.onclick=()=>visit(stop);
    map.append(b);
    const motion=[],turns=[];
    trips.forEach((points,t)=>{
      const start=t*50, lengths=points.slice(1).map(([x,y],j)=>Math.hypot(x-points[j][0],(y-points[j][1])*2/3));
      const total=lengths.reduce((a,n)=>a+n,0);let distance=0;
      const frame=(at,[x,y],opacity)=>motion.push(at.toFixed(3)+'%{left:'+x+'%;top:'+y+'%;opacity:'+opacity+';visibility:'+(opacity?'visible':'hidden')+'}');
      frame(start,points[0],0);
      points.forEach((point,j)=>{
        const at=start+2+distance/total*43;frame(at,point,1);
        if(j<lengths.length){turns.push(at.toFixed(3)+'%{transform:scaleX('+(points[j+1][0]<point[0]?-1:1)+')}');distance+=lengths[j]}
      });
      frame(start+47,points.at(-1),0);frame(start+49.99,points.at(-1),0);
    });
    rules.push('@keyframes route'+index+'{'+motion.join('')+'}@keyframes turn'+index+'{'+turns.join('')+'}');
  });
  const style=document.createElement('style');style.textContent=rules.join('');map.append(style);
}
