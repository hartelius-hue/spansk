// The small props share the map's painted coordinate system.
(() => {
  const shape=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>';
  const svg=art=>'<svg viewBox="0 0 64 54" aria-hidden="true" focusable="false" stroke-linecap="round" stroke-linejoin="round">'+art+'</svg>';
  const outline='stroke="#614636" stroke-width="1.8"';
  const art={
    paper:svg(shape('M6 17 42 8 55 38 18 47Z','#e7c792',outline)+shape('M12 12 48 7 54 37 17 44Z','#fff0c8',outline)+shape('m18 18 24-4 1 4-24 4z','#235d68')+shape('m21 26 9-2 2 9-9 2z','#ab6745')+shape('m35 24 11-2m-10 7 11-2m-25 12 26-5','none','stroke="#967550" stroke-width="2"')),
    fruit:svg(shape('M31 17Q30 9 39 5','none','stroke="#715034" stroke-width="3"')+shape('M32 13Q18 14 17 3Q27 2 32 13Z','#427942')+'<circle cx="32" cy="31" r="15" fill="#ed8a28" stroke="#a95427" stroke-width="2"/>'+shape('M22 28Q23 22 28 21','none','stroke="#ffcd65" stroke-width="3"')),
    bone:svg(shape('M15 24Q4 21 9 13Q13 7 19 14Q23 5 29 10Q35 16 26 22L42 32Q53 25 57 33Q59 40 51 41Q52 50 44 49Q38 48 37 40Z','#ffedc5',outline)),
    menu:svg(shape('M17 7 45 9 52 47 45 45 28 14 20 47 13 48Z','#aa773e',outline)+shape('M16 7 44 8 40 43 12 42Z','#ab7748',outline)+shape('M19 11 40 12 37 37 16 36Z','#315651')+shape('m22 18 12 1m-13 6 11 1m-12 5 9 1','none','stroke="#ffedc3" stroke-width="2"')),
    tv:svg(shape('m22 4 9 10 12-11','none','stroke="#503e31" stroke-width="2"')+shape('M8 14Q29 9 55 13L55 43Q32 47 8 43Z','#a86742',outline)+shape('M12 18Q28 15 43 17L43 38Q28 41 13 37Z','#9dc8bc',outline)+'<circle cx="49" cy="21" r="2" fill="#f3cf86"/><circle cx="49" cy="29" r="2" fill="#edd4ae"/>')
  };
  const man=svg(shape('M23 51 25 35 33 35 35 51','none','stroke="#334950" stroke-width="5"')+shape('M22 19Q28 16 33 20L35 36 21 36Z','#407b77')+'<circle cx="28" cy="13" r="7" fill="#b87853"/>'+shape('M20 13Q17 5 26 4Q33 1 36 10L28 9Z','#4e372b')+shape('M30 22 36 28 46 25','none','stroke="#bc8258" stroke-width="4"')+'<g class="juiceGlass">'+shape('M41 15 50 15 48 25 43 25Z','#ffbc47',outline)+shape('m47 16 3-7','none','stroke="#704f37" stroke-width="1.8"')+'</g>');
  const dog=svg(shape('M15 32Q7 32 6 22','none','stroke="#955f38" stroke-width="4"')+shape('M15 34 14 45M27 33 29 45M37 33 40 43','none','stroke="#75452f" stroke-width="3.6"')+shape('M12 31Q12 23 25 25L34 24 41 17 48 24 42 33Q29 39 15 36Z','#b87947',outline)+shape('M37 22Q35 15 42 15Q49 13 50 23L57 25Q58 29 48 30L42 29Z','#ce9157',outline)+shape('M39 17Q34 16 34 27Q39 29 42 20Z','#684432')+'<circle cx="47" cy="21" r="1" fill="#302b28"/><circle cx="56" cy="25" r="1.5" fill="#302b28"/><g class="heldBone" transform="translate(43,19) scale(.38)">'+shape('M12 19Q1 8 4 25Q0 34 12 29L32 29Q44 37 41 25Q44 15 31 20Z','#ffedc5',outline)+'</g>');
  const items=[['paper','Avisen',5.5,53],['fruit','Appelsinen i træet',94,10],['bone','Kødbenet på pladsen',73,91],['menu','Menutavlen',95,58],['tv','Fjernsynet i vinduet',64,16]];
  const map=$('map'),stage=document.createElement('div');stage.className='littleScene';stage.setAttribute('aria-hidden','true');map.append(stage);
  const notice=document.createElement('p');notice.className='foundNotice';notice.setAttribute('role','status');$('viewport').after(notice);
  let clearing,inline=false,episode=0;
  function reset(){
    ++episode;clearTimeout(clearing);stage.replaceChildren();stage.className='littleScene';
    inline=false;delete map.dataset.liveProp;map.classList.remove('telling');
  }
  function speak(file,after){
    LunaLyd.play(file,1,()=>{notice.textContent='Lyden kunne ikke starte. Prøv igen.';after?.()},after);
  }
  function inStreet(id){
    inline=true;map.dataset.liveProp=id;map.classList.add('telling');windowRadio.sync();stage.classList.add(id);
    const fruit=id==='fruit';
    stage.innerHTML=fruit?'<span class="falling">'+art.fruit+'</span><span class="passer">'+man+'</span>':'<span class="waitingBone">'+art.bone+'</span><span class="fetcher">'+dog+'</span>';
    notice.textContent=fruit?'Plop! En appelsin falder ned. Et øjeblik efter står Luna med frisk juice.':'Hunden får færten af kødbenet, snupper det og traver hjem.';
    const token=episode;
    speak('sorpresas/'+(fruit?'zumo':'hueso')+'.mp3');
    clearing=setTimeout(()=>{if(token===episode){reset();windowRadio.sync()}},6500);
  }
  function box(title,cls){
    $('scene').innerHTML='<div class="top"><span class="eyebrow">Sevilla</span><button id="leaveFind">Til kortet ×</button></div><section class="findPage '+cls+'"><h2 id="title">'+title+'</h2><div id="findBody"></div></section>';
    dialog.showModal();dialog.scrollTop=0;update();$('leaveFind').onclick=()=>dialog.close();return $('findBody');
  }
  function newspaper(){
    const body=box('La Gaceta de Luna','newspaper');
    body.innerHTML='<small>AVISEN VED FLODEN</small><div class="riverPicture"></div><h3>Én bro, to navne</h3><p>Går du over Guadalquivir ad Triana-broen, kommer du til bydelen Triana fra centrum. På et kort kan der stå <i lang="es">Puente de Isabel II</i>. Det er den samme bro.</p><p lang="es">El puente de Triana cruza el Guadalquivir.</p><a href="https://visitasevilla.es/barrio-de-triana/" target="_blank" rel="noopener">Om Triana hos Visita Sevilla</a>';
    button(body,'🔊 Hør sætningen',()=>speak('sorpresas/papel.mp3'));
  }
  function tapas(){
    const body=box('Tapas på tavlen','tapas');
    body.innerHTML='<p>Hvad har du lyst til? Tryk på en lille ret, og hør, hvordan du bestiller.</p><div class="dishes"></div><p class="order" role="status"></p>';
    for(const [key,name,da,symbol,line] of [['tortilla','Tortilla de patatas','Kartoffelomelet','🍳','Una tapa de tortilla, por favor.'],['aceitunas','Aceitunas','Oliven','🫒','Unas aceitunas, por favor.'],['patatas','Patatas bravas','Kartofler med stærk sauce','🥔','Unas patatas bravas, por favor.']]){
      const dish=button(body.querySelector('.dishes'),'',()=>{body.querySelector('.order').textContent=line;speak('sorpresas/'+key+'.mp3')});
      dish.innerHTML='<span>'+symbol+'</span><b lang="es">'+name+'</b><small>'+da+'</small>';
    }
  }
  function television(){
    const body=box('Pepo på farten','television');
    body.innerHTML='<div class="tvScreen"><div class="tvDuck">'+svg(shape('M6 30Q17 33 27 27Q35 24 40 30Q37 43 23 43Q13 42 6 30Z','#aa8558')+shape('M14 31Q26 26 31 33Q24 39 14 31Z','#765639')+shape('M32 32Q35 25 33 21Q32 12 41 12Q49 12 48 22L42 31Z','#356557')+shape('M47 19 57 22 47 24Z','#d4a640')+'<circle cx="44" cy="17" r="1.4" fill="#302f2b"/>')+'</div><div class="subtitles" lang="es"></div></div><p class="translation"></p>';
    button(body,'▶ Se filmen igen',startFilm);
    function startFilm(){
      const token=++episode;
      function frame(i){
        if(token!==episode||!dialog.open||!body.isConnected)return;
        body.querySelector('.tvScreen').dataset.shot=i;
        const [es,da]=places[3].lines[i];body.querySelector('.subtitles').textContent=es;body.querySelector('.translation').textContent=da;
        speak('lyd/3-dialog-'+i+'.mp3',()=>{if(token===episode&&i<2)clearing=setTimeout(()=>frame(i+1),400)});
      }
      frame(0);
    }
    startFilm();
  }
  for(const [id,label,x,y] of items){
    const prop=document.createElement('button');prop.type='button';prop.className='foundProp';prop.dataset.prop=id;prop.setAttribute('aria-label',label);prop.title=label;prop.style.left=x+'%';prop.style.top=y+'%';prop.innerHTML=art[id];
    prop.onclick=()=>{reset();stop();notice.textContent='';if(id==='paper')newspaper();else if(id==='menu')tapas();else if(id==='tv')television();else inStreet(id)};
    map.append(prop);
  }
  dialog.addEventListener('close',()=>{if(!dialog.open){reset();windowRadio.sync()}});
  new MutationObserver(()=>{if(dialog.open&&inline){reset();windowRadio.sync()}}).observe(dialog,{attributes:true,attributeFilter:['open']});
  window.addEventListener('pagehide',reset);
})();
