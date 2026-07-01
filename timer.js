// ===== Chronomètre réutilisable =====
// Modes : "countdown" (compte à rebours simple), "stopwatch" (chrono montant),
// "intervals" (effort/repos répété N fois)

const Timer = (function(){
  let mode = null;
  let config = {};
  let remaining = 0;      // secondes restantes pour la phase courante
  let elapsed = 0;        // secondes écoulées (stopwatch)
  let phase = "effort";   // "effort" | "repos"
  let round = 1;
  let running = false;
  let tickHandle = null;
  let audioCtx = null;

  function beep(freq=880, duration=150){
    try{
      if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.frequency.value = freq;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      osc.start();
      osc.stop(audioCtx.currentTime + duration/1000);
    }catch(e){}
  }

  function vibrate(pattern){
    if(navigator.vibrate) navigator.vibrate(pattern);
  }

  function fmt(sec){
    sec = Math.max(0, Math.round(sec));
    const m = Math.floor(sec/60);
    const s = sec%60;
    return String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  }

  function render(){
    const overlay = document.getElementById("timerOverlay");
    document.getElementById("timerLabel").textContent = config.label || "Chronomètre";

    const phaseEl = document.getElementById("timerPhase");
    const displayEl = document.getElementById("timerDisplay");
    const roundsEl = document.getElementById("timerRounds");
    const startBtn = document.getElementById("timerStartBtn");

    if(mode==="stopwatch"){
      phaseEl.className = "timer-phase neutral";
      phaseEl.textContent = "Chrono";
      displayEl.textContent = fmt(elapsed);
      roundsEl.textContent = "";
    } else if(mode==="countdown"){
      phaseEl.className = "timer-phase neutral";
      phaseEl.textContent = config.phaseLabel || "Décompte";
      displayEl.textContent = fmt(remaining);
      roundsEl.textContent = "";
    } else if(mode==="intervals"){
      phaseEl.className = "timer-phase " + (phase==="effort" ? "effort" : "repos");
      phaseEl.textContent = phase==="effort" ? "Effort" : "Repos";
      displayEl.textContent = fmt(remaining);
      roundsEl.textContent = `Tour ${round} / ${config.rounds}`;
    }
    startBtn.textContent = running ? "Pause" : (elapsed>0 || remaining < (config.effortSec||config.durationSec||0) ? "Reprendre" : "Démarrer");
  }

  function tick(){
    if(mode==="stopwatch"){
      elapsed += 1;
      render();
      return;
    }
    remaining -= 1;
    if(remaining <= 0){
      if(mode==="countdown"){
        beep(660, 400); vibrate([200,100,200]);
        stop();
        remaining = 0;
        render();
        return;
      }
      if(mode==="intervals"){
        if(phase==="effort"){
          if(config.restSec>0){
            phase = "repos";
            remaining = config.restSec;
            beep(440,200); vibrate(150);
          } else {
            advanceRound();
          }
        } else {
          advanceRound();
        }
      }
    }
    render();
  }

  function advanceRound(){
    if(round >= config.rounds){
      beep(660,400); vibrate([200,100,200,100,200]);
      stop();
      phase = "effort";
      remaining = 0;
      render();
      return;
    }
    round += 1;
    phase = "effort";
    remaining = config.effortSec;
    beep(880,150); vibrate(100);
  }

  function loop(){
    tickHandle = setInterval(()=>{ if(running) tick(); }, 1000);
  }

  function start(){
    if(running) return;
    running = true;
    render();
  }
  function pause(){
    running = false;
    render();
  }
  function toggle(){
    if(running) pause(); else start();
  }
  function stop(){
    running = false;
  }

  function reset(){
    running = false;
    round = 1;
    phase = "effort";
    elapsed = 0;
    if(mode==="countdown") remaining = config.durationSec;
    if(mode==="intervals") remaining = config.effortSec;
    render();
  }

  function open(newMode, cfg){
    mode = newMode;
    config = cfg || {};
    round = 1;
    phase = "effort";
    elapsed = 0;
    if(mode==="countdown") remaining = config.durationSec || 60;
    if(mode==="intervals") remaining = config.effortSec || 30;
    running = false;

    renderPresets();
    document.getElementById("timerOverlay").classList.add("open");
    render();
  }

  function renderPresets(){
    const wrap = document.getElementById("timerPresets");
    if(!config.presets || !config.presets.length){
      wrap.innerHTML = "";
      return;
    }
    wrap.innerHTML = config.presets.map((p,i)=>
      `<button data-i="${i}" class="${p.active?'active':''}">${p.label}</button>`
    ).join("");
    wrap.querySelectorAll("button").forEach(btn=>{
      btn.onclick = ()=>{
        const p = config.presets[+btn.dataset.i];
        p.apply();
      };
    });
  }

  function close(){
    running = false;
    document.getElementById("timerOverlay").classList.remove("open");
  }

  function setCountdown(durationSec){
    config.durationSec = durationSec;
    remaining = durationSec;
    running = false;
    render();
  }
  function setIntervals(effortSec, restSec, rounds){
    config.effortSec = effortSec;
    config.restSec = restSec;
    config.rounds = rounds;
    round = 1;
    phase = "effort";
    remaining = effortSec;
    running = false;
    render();
  }

  loop();

  return {open, close, toggle, reset, setCountdown, setIntervals};
})();

// ===== Helpers pour parser les durées depuis le texte des séances =====
// Détecte des motifs comme "30 s", "1 min 30", "1 min", "90 s", "12 minutes"
function parseDurationToSeconds(text){
  text = text.toLowerCase();
  let total = 0;
  let found = false;

  const minSecMatch = text.match(/(\d+)\s*min\s*(\d+)?/);
  if(minSecMatch){
    total += parseInt(minSecMatch[1],10)*60;
    if(minSecMatch[2]) total += parseInt(minSecMatch[2],10);
    found = true;
  } else {
    const secMatch = text.match(/(\d+)\s*s(?:ec|econdes)?\b/);
    if(secMatch){
      total += parseInt(secMatch[1],10);
      found = true;
    }
  }
  return found ? total : null;
}

// Ouvre le bon type de chrono pour un bloc de texte donné
function openTimerForText(label, text){
  const lower = text.toLowerCase();

  // Intervalles 30s/30s type
  const intervalMatch = lower.match(/(\d+)\s*s.*?(?:effort|rapide).*?(\d+)\s*s.*?(?:repos|lent)/) ||
                        lower.match(/(\d+)\s*s\s*(?:d'effort|effort)\s*\/\s*(\d+)\s*s\s*(?:de repos|repos)/);
  if(intervalMatch){
    const effort = parseInt(intervalMatch[1],10);
    const rest = parseInt(intervalMatch[2],10);
    Timer.open("intervals", {label, effortSec:effort, restSec:rest, rounds:6});
    return;
  }

  const dur = parseDurationToSeconds(text);
  if(dur){
    Timer.open("countdown", {label, durationSec:dur, phaseLabel:label});
    return;
  }

  // Par défaut : chrono libre (stopwatch), utile pour "maximum en une série" etc.
  Timer.open("stopwatch", {label});
}
