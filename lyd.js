// One player per page keeps short vocabulary clips and dialogue turns in sequence.
window.LunaLyd = (() => {
  const player = new Audio();
  let generation = 0;
  let careful = false;
  try { careful = localStorage.getItem('holaluna-tydelig') === '1'; } catch {}
  const tempo = document.createElement('button');
  tempo.type = 'button';
  const refresh = () => {
    tempo.textContent = careful ? 'Tempo: langsomt' : 'Tempo: normalt';
    tempo.setAttribute('aria-pressed',String(careful));
  };
  tempo.onclick = () => {
    careful = !careful;
    try { localStorage.setItem('holaluna-tydelig', careful ? '1' : '0'); } catch {}
    player.playbackRate = Math.min(requested,careful ? .84 : 1);
    refresh();
  };
  document.querySelector('header nav')?.append(tempo);
  let requested = 1;
  refresh();
  function stop() {
    generation++;
    player.onended = null;
    player.onerror = null;
    player.pause();
    document.querySelectorAll('audio').forEach(el => el.pause());
    window.speechSynthesis?.cancel();
  }
  function play(path, speed=1, onError=()=>{}, after) {
    stop();
    if (!path) { onError(); return; }
    const token = generation;
    requested = speed < 1 ? .82 : 1;
    player.src = path + (path.includes('?') ? '&' : '?') + 'lyd=tydelig1';
    player.preservesPitch = true;
    player.playbackRate = Math.min(requested, careful ? .84 : 1);
    let reported=false;
    const fail=()=>{if(token===generation&&!reported){reported=true;onError()}};
    player.onerror=fail;
    player.onended=()=>{if(token===generation)after?.()};
    player.play().catch(e=>{if(e.name!=='AbortError')fail()});
  }
  document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement && e.target!==player){generation++;player.pause();window.speechSynthesis?.cancel()}},true);
  window.addEventListener('pagehide',stop);
  return {play,stop};
})();
