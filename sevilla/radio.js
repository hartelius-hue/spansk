const windowRadio = (() => {
  const song = document.getElementById('radioMusic');
  const dial = document.getElementById('windowRadio');
  const control = document.getElementById('radioSwitch');
  const status = document.getElementById('radioStatus');
  const lesson = document.querySelector('dialog');
  let switchedOn = false;
  let attempt = 0;

  function label() {
    const action = switchedOn ? 'Sluk radioen' : 'Tænd radioen';
    dial.title = action;
    dial.setAttribute('aria-label',action + ' i vinduet');
    control.textContent = action;
    for (const button of [dial, control]) button.setAttribute('aria-pressed',String(switchedOn));
  }
  function failed() {
    switchedOn = false;
    label();
    status.textContent = 'Musikken kunne ikke starte. Prøv at tænde igen.';
  }
  function sync() {
    const ticket = ++attempt;
    if (!switchedOn || lesson.open || document.getElementById('map').classList.contains('telling') || document.hidden) {
      song.pause();
      return;
    }
    if (song.paused) song.play().catch(error => {
      if (ticket === attempt && error.name !== 'AbortError') failed();
    });
  }
  function toggle() {
    switchedOn = !switchedOn;
    label();
    status.textContent = switchedOn ? 'Nu spiller “Morgen i Sevilla” med spansk guitar.' : 'Radioen er slukket.';
    sync();
  }
  dial.onclick = control.onclick = toggle;
  song.addEventListener('error', () => { if (switchedOn) failed(); });
  document.addEventListener('visibilitychange',sync);
  window.addEventListener('pagehide',() => { ++attempt; song.pause(); });
  window.addEventListener('pageshow',sync);
  label();
  return {sync};
})();
