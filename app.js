// ===== State =====
const STORAGE_KEY = "handball-program-state-v1";
let state = loadState();

function loadState(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return {done:{}, tracking:{}, currentWeek:1};
}
function saveState(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let currentWeek = state.currentWeek || 1;
let selectedShopWeek = "A";
let selectedShopDays = new Set(["LUN","MAR","MER","JEU","VEN","SAM","DIM"]);
let selectedMealWeek = "A";

// ===== Navigation =====
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.getElementById("view-"+name).classList.add("active");
  document.querySelectorAll(".tabbar button").forEach(b=>b.classList.remove("active"));
  const map = {home:"home", weeks:"weeks", session:"weeks", nutrition:"nutrition", shopping:"shopping", library:"library", tracking:"tracking"};
  const tabName = map[name];
  document.querySelectorAll(".tabbar button").forEach(b=>{
    if(b.dataset.view===tabName) b.classList.add("active");
  });
  window.scrollTo(0,0);
}

document.querySelectorAll(".tabbar button").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    const view = btn.dataset.view;
    showView(view);
    if(view==="weeks") renderWeekView();
  });
});

// ===== Home =====
function renderHome(){
  const totalSessions = 8*6; // 6 training days/week, sunday rest excluded
  let doneCount = 0;
  for(let w=1; w<=8; w++){
    for(const d of DAYS){
      if(d==="DIM") continue;
      if(state.done[key(w,d)]) doneCount++;
    }
  }
  const pct = Math.round((doneCount/totalSessions)*100);
  document.getElementById("homeProg").style.width = pct+"%";
  document.getElementById("homeProgText").textContent = `${doneCount} / ${totalSessions} séances faites`;
}

function key(week, day){ return `${week}-${day}`; }

// ===== Weeks view =====
function renderWeekBar(){
  const bar = document.getElementById("weekbar");
  bar.innerHTML = "";
  for(let w=1; w<=8; w++){
    const btn = document.createElement("button");
    btn.textContent = "S"+w;
    if(w===currentWeek) btn.classList.add("active");
    btn.onclick = ()=>{ currentWeek=w; state.currentWeek=w; saveState(); renderWeekView(); };
    bar.appendChild(btn);
  }
}

function getSessionInfo(week, day){
  const override = WEEK_SESSION_OVERRIDES[week];
  if(override && override[day]) return override[day];
  if(day==="DIM") return {name:"Repos", focus:"Repos complet", duree:"-", color:"#999"};
  const letter = DAY_LETTER[day];
  return SESSION_INFO[letter];
}

function renderWeekView(){
  renderWeekBar();
  const wp = WEEK_PROGRESSION[currentWeek];
  const content = document.getElementById("weekContent");
  const isOverrideWeek = !!WEEK_SESSION_OVERRIDES[currentWeek];
  let html;
  if(isOverrideWeek){
    html = `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <h3 style="font-size:16px;margin:0;">Semaine ${currentWeek} — ${wp.phase}</h3>
      </div>
      <div class="hint">${wp.dates}</div>
      <div class="hint" style="margin-top:6px;">${currentWeek===8 ? "On réduit le volume pour arriver frais au test final." : "Programme spécifique renforcé (force, fractionné, endurance longue, circuit hand)."}</div>
    </div>
    <div class="daylist">`;
  } else {
    html = `<div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <h3 style="font-size:16px;margin:0;">Semaine ${currentWeek} — ${wp.phase}</h3>
      </div>
      <div class="hint">${wp.dates}</div>
      <div class="grid3" style="margin-top:10px;">
        <div class="stat"><b>${wp.force}</b><span>Force</span></div>
        <div class="stat"><b>${wp.explo}</b><span>Explosivité</span></div>
        <div class="stat"><b>${wp.hiit}</b><span>HIIT</span></div>
      </div>
      <div class="grid2" style="margin-top:8px;">
        <div class="stat"><b>${wp.gainage}</b><span>Gainage</span></div>
        <div class="stat"><b>${wp.repos}</b><span>Repos entre séries</span></div>
      </div>
    </div>
    <div class="daylist">`;
  }

  for(const d of DAYS){
    const info = getSessionInfo(currentWeek, d);
    if(d==="DIM"){
      html += `<div class="daybtn" style="opacity:.6;" onclick="openSession(${currentWeek},'${d}')">
        <div class="left">
          <div class="letter" style="background:#999;">–</div>
          <div class="info"><b>Dimanche</b><span>${info.focus||"Repos complet"}</span></div>
        </div>
      </div>`;
      continue;
    }
    const letter = isOverrideWeek ? d.charAt(0) : DAY_LETTER[d];
    const isDone = !!state.done[key(currentWeek,d)];
    html += `<div class="daybtn ${isDone?'done':''}" onclick="openSession(${currentWeek},'${d}')">
      <div class="left">
        <div class="letter" style="background:${info.color};">${letter}</div>
        <div class="info"><b>${dayFullName(d)} · ${info.name}</b><span>${info.focus} · ${info.duree}</span></div>
      </div>
      <div class="check ${isDone?'checked':''}" onclick="event.stopPropagation();toggleDone(${currentWeek},'${d}')">${isDone?'✓':''}</div>
    </div>`;
  }
  html += `</div>`;
  content.innerHTML = html;
}

function dayFullName(d){
  return {LUN:"Lundi",MAR:"Mardi",MER:"Mercredi",JEU:"Jeudi",VEN:"Vendredi",SAM:"Samedi",DIM:"Dimanche"}[d];
}

function toggleDone(week, day){
  const k = key(week,day);
  state.done[k] = !state.done[k];
  saveState();
  renderWeekView();
  renderHome();
}

function openSession(week, day){
  const info = getSessionInfo(week, day);
  const wp = WEEK_PROGRESSION[week];
  showView("session");
  const isDone = !!state.done[key(week,day)];

  if(info.blocks){
    // Semaine 7/8 override format
    let blocksHtml = info.blocks.map(b=>{
      const itemsHtml = renderExerciseListItems(b.items);
      const noteHtml = b.note ? `<div class="hint">${b.note}</div>` : "";
      const timerBtn = buildTimerButton(b.title, b.items.join(" · ") + " " + (b.note||""));
      return `<div class="card">
        <div class="section-title" style="margin-top:0;">${b.title}</div>
        <div class="exlist">${itemsHtml}</div>
        ${noteHtml}
        ${timerBtn}
      </div>`;
    }).join("");
    const topNote = info.note ? `<div class="card"><div class="hint" style="margin-top:0;">${info.note}</div></div>` : "";

    document.getElementById("sessionContent").innerHTML = `
      <div class="card" style="background:${info.color};color:#fff;border:none;">
        <div class="tag" style="background:rgba(255,255,255,.25);color:#fff;">Semaine ${week} · ${dayFullName(day)}</div>
        <h2 style="margin:6px 0 2px;">${info.name}</h2>
        <div style="font-size:13px;opacity:.9;">${info.focus} · ${info.duree}</div>
      </div>
      ${topNote}
      ${blocksHtml}
      <button class="btn-primary" onclick="toggleDone(${week},'${day}');openSession(${week},'${day}')">
        ${isDone ? '✓ Séance terminée — Annuler' : 'Marquer comme terminée'}
      </button>
    `;
    return;
  }

  let volumeLabel = "";
  if(info.type==="force") volumeLabel = `${wp.force} par exercice`;
  else if(info.type==="explo") volumeLabel = `${wp.explo} par exercice`;
  else if(info.type==="hiit") volumeLabel = `${wp.hiit} (5 exercices, 30s/30s)`;
  else volumeLabel = "Allure d'aisance, sans chrono strict";

  let exHtml = renderExerciseListItems(info.exercises);

  let extraNote = info.note ? `<div class="hint">${info.note}</div>` : "";

  // Chrono échauffement (5 min)
  const warmupTimerBtn = `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Échauffement',durationSec:300,phaseLabel:'Échauffement'})"><span class="ic">⏱️</span>Chrono 5 min</button>`;

  // Chrono retour au calme (3-5 min, on prend 4 min)
  const cooldownTimerBtn = `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Retour au calme',durationSec:240,phaseLabel:'Étirements'})"><span class="ic">⏱️</span>Chrono 4 min</button>`;

  // Chrono adapté au type de séance : HIIT -> intervalles 30/30, sinon gainage -> countdown, sinon rien
  let sessionTimerBtn = "";
  if(info.type==="hiit"){
    const roundsMatch = (wp.hiit||"").match(/(\d+)/);
    const rounds = roundsMatch ? parseInt(roundsMatch[1],10) : 5;
    sessionTimerBtn = `<button class="timer-inline-btn" onclick="Timer.open('intervals',{label:'HIIT',effortSec:30,restSec:30,rounds:${rounds*5}})"><span class="ic">⏱️</span>Lancer le chrono HIIT (30s/30s)</button>`;
  } else if(info.type==="force" || info.type==="explo"){
    const gainageSecMatch = (wp.gainage||"").match(/(\d+)\s*s/);
    const gainageSec = gainageSecMatch ? parseInt(gainageSecMatch[1],10) : 30;
    sessionTimerBtn = `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Gainage',durationSec:${gainageSec},phaseLabel:'Gainage'})"><span class="ic">⏱️</span>Chrono gainage (${gainageSec}s)</button>`;
  } else if(info.type==="endurance"){
    sessionTimerBtn = `<button class="timer-inline-btn" onclick="Timer.open('stopwatch',{label:'Footing'})"><span class="ic">⏱️</span>Chrono footing</button>`;
  }

  document.getElementById("sessionContent").innerHTML = `
    <div class="card" style="background:${info.color};color:#fff;border:none;">
      <div class="tag" style="background:rgba(255,255,255,.25);color:#fff;">Semaine ${week} · ${dayFullName(day)}</div>
      <h2 style="margin:6px 0 2px;">${info.name}</h2>
      <div style="font-size:13px;opacity:.9;">${info.focus} · ${info.duree}</div>
    </div>
    <div class="card">
      <div class="section-title" style="margin-top:0;">Volume cette semaine</div>
      <div style="font-size:15px;font-weight:800;">${volumeLabel}</div>
      ${extraNote}
      <div class="hint">Règle : la dernière rép doit être difficile mais propre (2-3 reps en réserve). En explosivité, on cherche la vitesse : arrête dès que tu ralentis.</div>
      ${sessionTimerBtn}
    </div>
    <div class="card">
      <div class="section-title" style="margin-top:0;">Échauffement (5 min)</div>
      <div style="font-size:13px;">Mobilité articulaire + montée cardiaque : cercles bras, rotations hanches, montées de genoux.</div>
      ${warmupTimerBtn}
    </div>
    <div class="card">
      <div class="section-title" style="margin-top:0;">Exercices</div>
      <div class="exlist">${exHtml}</div>
    </div>
    <div class="card">
      <div class="section-title" style="margin-top:0;">Retour au calme (3-5 min)</div>
      <div style="font-size:13px;">Étirements doux.</div>
      ${cooldownTimerBtn}
    </div>
    <button class="btn-primary" onclick="toggleDone(${week},'${day}');openSession(${week},'${day}')">
      ${isDone ? '✓ Séance terminée — Annuler' : 'Marquer comme terminée'}
    </button>
  `;
}

// Construit un bouton chrono adapté au contenu d'un bloc de séance (semaines 7/8)
function buildTimerButton(title, text){
  const lower = (title + " " + text).toLowerCase();

  // Intervalles "30 s rapide / 30 s lent"
  if(/rapide.*lent|effort.*repos/.test(lower) && /\d+\s*s/.test(lower)){
    const nums = lower.match(/(\d+)\s*s/g);
    if(nums && nums.length>=2){
      const effort = parseInt(nums[0],10);
      const rest = parseInt(nums[1],10);
      const roundsMatch = lower.match(/(\d+)\s*(?:répétitions|reps|tours)/);
      const rounds = roundsMatch ? parseInt(roundsMatch[1],10) : 10;
      return `<button class="timer-inline-btn" onclick="Timer.open('intervals',{label:'${escapeJs(title)}',effortSec:${effort},restSec:${rest},rounds:${rounds}})"><span class="ic">⏱️</span>Chrono intervalles (${effort}s/${rest}s × ${rounds})</button>`;
    }
  }

  // Gainage / planche avec durée explicite ("1 min 30", "1 min", "30 s")
  if(/planche|gainage|c[oô]t[ée]|chaise/.test(lower)){
    const dur = parseDurationToSeconds(lower);
    if(dur){
      return `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'${escapeJs(title)}',durationSec:${dur},phaseLabel:'Tenir la position'})"><span class="ic">⏱️</span>Chrono (${Math.floor(dur/60)?Math.floor(dur/60)+'min ':''}${dur%60?dur%60+'s':''})</button>`;
    }
  }

  // Test 12 minutes (test cardio final)
  if(/test de 12 minutes|12 min/.test(lower)){
    return `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Test cardio 12 min',durationSec:720,phaseLabel:'Cours !'})"><span class="ic">⏱️</span>Chrono test 12 min</button>`;
  }

  // Squats max en 2 minutes
  if(/2 minutes/.test(lower) && /squat/.test(lower)){
    return `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Squats max',durationSec:120,phaseLabel:'Squats'})"><span class="ic">⏱️</span>Chrono 2 min</button>`;
  }

  // Repos entre tours ("Repos : 90 s", "Repos : 2 min")
  if(/repos\s*:/.test(lower)){
    const dur = parseDurationToSeconds(lower);
    if(dur){
      return `<button class="timer-inline-btn" onclick="Timer.open('countdown',{label:'Repos',durationSec:${dur},phaseLabel:'Repos'})"><span class="ic">⏱️</span>Chrono repos (${dur}s)</button>`;
    }
  }

  // Footing / endurance libre -> chrono libre
  if(/footing|marche|sprint/.test(lower)){
    return `<button class="timer-inline-btn" onclick="Timer.open('stopwatch',{label:'${escapeJs(title)}'})"><span class="ic">⏱️</span>Chrono libre</button>`;
  }

  // Pompes / squats max en une série -> chrono libre pour se mesurer
  if(/maximum en une s[ée]rie|maximal/.test(lower)){
    return `<button class="timer-inline-btn" onclick="Timer.open('stopwatch',{label:'${escapeJs(title)}'})"><span class="ic">⏱️</span>Chrono libre</button>`;
  }

  return "";
}

function escapeJs(str){
  return String(str).replace(/'/g, "\\'");
}

// ===== Exercice : liste avec bouton info + modal détail =====
let _exerciseModalRegistry = [];

function renderExerciseListItems(items){
  _exerciseModalRegistry = items.slice();
  return items.map((label, idx)=>{
    const found = findExerciseByLabel(label);
    const infoBtn = found ? `<button class="info-btn" onclick="openExerciseModalByLabel(${idx})">ⓘ</button>` : "";
    return `<div class="exlist-item"><span class="exlabel">${label}</span>${infoBtn}</div>`;
  }).join("");
}

function openExerciseModalByLabel(idx){
  const label = _exerciseModalRegistry[idx];
  const ex = findExerciseByLabel(label);
  if(!ex) return;
  openExerciseModal(ex);
}

function openExerciseModal(ex){
  document.getElementById("exModalSvg").innerHTML = ex.svg ? `<svg class="exmodal-svg" viewBox="0 0 100 100">${EX_SVG[ex.svg].replace(/<svg[^>]*>|<\/svg>/g,"")}</svg>` : "";
  document.getElementById("exModalTitle").textContent = ex.name;
  document.getElementById("exModalMuscles").innerHTML = (ex.muscles||[]).map(m=>`<span class="muscletag">${m}</span>`).join("");
  document.getElementById("exModalSteps").innerHTML = ex.steps.map((s,i)=>`<p>${i+1}. ${s}</p>`).join("");
  document.getElementById("exModalOverlay").classList.add("open");
}

function closeExerciseModal(){
  document.getElementById("exModalOverlay").classList.remove("open");
}

// ===== Nutrition =====
document.getElementById("mealWeekToggle").addEventListener("click", (e)=>{
  const btn = e.target.closest("button");
  if(!btn) return;
  selectedMealWeek = btn.dataset.w;
  document.querySelectorAll("#mealWeekToggle button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  renderMealTable();
});

function renderMealTable(){
  if(selectedMealWeek === "S78"){
    const p = MEAL_PLAN_S78;
    const listHtml = (arr)=>`<ul class="exlist">${arr.map(i=>`<li>${i}</li>`).join("")}</ul>`;
    document.getElementById("mealTableWrap").innerHTML = `
      <div class="hint" style="margin-bottom:8px;">Semaines 7 et 8 : petit-déj et collation fixes tous les jours, déjeuners/dîners à alterner librement dans la semaine.</div>
      <div class="section-title" style="margin-top:0;">Petit-déjeuner (tous les jours)</div>
      ${listHtml(p.petitDej)}
      <div class="section-title">Collation</div>
      ${listHtml(p.collation)}
      <div class="section-title">Déjeuners (à alterner)</div>
      ${listHtml(p.dejeuners)}
      <div class="section-title">Dîners (à alterner)</div>
      ${listHtml(p.diners)}
    `;
    return;
  }
  const plan = MEAL_PLANS[selectedMealWeek];
  let html = `<div style="overflow-x:auto;"><table class="mealtable"><thead><tr>
    <th>Jour</th><th>Petit-déj</th><th>Déjeuner</th><th>Collation</th><th>Dîner</th>
  </tr></thead><tbody>`;
  for(const d of DAYS){
    const m = plan[d];
    html += `<tr><td><b>${d}</b></td><td>${m.pt}</td><td>${m.dej}</td><td>${m.col}</td><td>${m.din}</td></tr>`;
  }
  html += `</tbody></table></div>`;
  document.getElementById("mealTableWrap").innerHTML = html;
}

// ===== Shopping =====
document.getElementById("shopWeekToggle").addEventListener("click", (e)=>{
  const btn = e.target.closest("button");
  if(!btn) return;
  selectedShopWeek = btn.dataset.w;
  document.querySelectorAll("#shopWeekToggle button").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
});

function renderShopDayToggle(){
  const wrap = document.getElementById("shopDayToggle");
  wrap.innerHTML = "";
  for(const d of DAYS){
    const btn = document.createElement("button");
    btn.textContent = dayFullName(d);
    btn.classList.toggle("active", selectedShopDays.has(d));
    btn.onclick = ()=>{
      if(selectedShopDays.has(d)) selectedShopDays.delete(d);
      else selectedShopDays.add(d);
      renderShopDayToggle();
    };
    wrap.appendChild(btn);
  }
}

function generateShoppingList(){
  const days = Array.from(selectedShopDays);
  if(days.length===0){
    document.getElementById("shoppingResult").innerHTML = `<div class="card"><div class="hint">Sélectionne au moins un jour.</div></div>`;
    return;
  }
  const ingredients = selectedShopWeek === "S78" ? {LUN:INGREDIENTS_S78.LUN, MAR:INGREDIENTS_S78.MAR, MER:INGREDIENTS_S78.MER, JEU:INGREDIENTS_S78.JEU, VEN:INGREDIENTS_S78.VEN, SAM:INGREDIENTS_S78.SAM, DIM:INGREDIENTS_S78.DIM} : INGREDIENTS[selectedShopWeek];
  const merged = {}; // name -> {cat, qty}
  for(const d of days){
    const list = ingredients[d] || [];
    for(const item of list){
      if(!merged[item.n]) merged[item.n] = {cat:item.c, qty:0};
      merged[item.n].qty += item.q;
    }
  }
  // group by category
  const byCat = {};
  for(const [name, {cat, qty}] of Object.entries(merged)){
    if(!byCat[cat]) byCat[cat] = [];
    byCat[cat].push({name, qty});
  }

  const weekLabel = selectedShopWeek === "S78" ? "Semaines 7-8" : `Semaine ${selectedShopWeek}`;
  let html = `<div class="card">
    <h3 style="font-size:14px;">Ta liste (${days.length} jour${days.length>1?'s':''}, ${weekLabel})</h3>`;

  for(const cat of CATEGORY_ORDER){
    if(!byCat[cat]) continue;
    byCat[cat].sort((a,b)=>a.name.localeCompare(b.name));
    html += `<div class="shoplist-cat"><h3>${cat}</h3>`;
    for(const item of byCat[cat]){
      const id = "sh_"+cat.replace(/\W/g,"")+"_"+item.name.replace(/\W/g,"");
      const qtyLabel = item.qty>1 ? ` ×${item.qty}` : "";
      html += `<div class="foodcheck" id="row_${id}">
        <input type="checkbox" onchange="toggleFoodCheck('${id}')">
        <label>${item.name}${qtyLabel}</label>
      </div>`;
    }
    html += `</div>`;
  }
  html += `<button class="btn-secondary" onclick="shareShoppingList()">Copier la liste</button>
  </div>`;
  document.getElementById("shoppingResult").innerHTML = html;

  window._lastShoppingList = {byCat, days, week:weekLabel};
}

function toggleFoodCheck(id){
  const row = document.getElementById("row_"+id);
  row.classList.toggle("checked");
}

function shareShoppingList(){
  const data = window._lastShoppingList;
  if(!data) return;
  let text = `Liste de courses (${data.week} — ${data.days.map(dayFullName).join(', ')})\n\n`;
  for(const cat of CATEGORY_ORDER){
    if(!data.byCat[cat]) continue;
    text += `${cat}:\n`;
    for(const item of data.byCat[cat]){
      text += `- ${item.name}${item.qty>1?` ×${item.qty}`:''}\n`;
    }
    text += `\n`;
  }
  if(navigator.share){
    navigator.share({title:"Liste de courses", text}).catch(()=>{});
  } else if(navigator.clipboard){
    navigator.clipboard.writeText(text).then(()=>alert("Liste copiée !"));
  } else {
    alert(text);
  }
}

// ===== Library =====
let _libraryExerciseList = [];

function renderLibrary(){
  _libraryExerciseList = [];
  let html = "";
  for(const group of EXERCISE_LIBRARY){
    html += `<div class="card"><div class="section-title" style="margin-top:0;">${group.cat}</div>`;
    for(const ex of group.items){
      const idx = _libraryExerciseList.length;
      _libraryExerciseList.push(ex);
      const muscleTags = ex.muscles.map(m=>`<span class="muscletag">${m}</span>`).join("");
      const svgHtml = ex.svg ? `<svg viewBox="0 0 100 100" style="width:60px;height:60px;background:var(--cream);border-radius:10px;padding:6px;flex:0 0 auto;">${EX_SVG[ex.svg].replace(/<svg[^>]*>|<\/svg>/g,"")}</svg>` : "";
      html += `<div class="exdetail" style="display:flex;gap:10px;align-items:flex-start;cursor:pointer;" onclick="openExerciseModal(_libraryExerciseList[${idx}])">
        ${svgHtml}
        <div style="flex:1;">
          <b>${ex.name}</b>
          <div style="margin-bottom:4px;">${muscleTags}</div>
        </div>
      </div>`;
    }
    html += `</div>`;
  }
  document.getElementById("libraryContent").innerHTML = html;
}

// ===== Tracking =====
const TRACK_WEEKS = ["Départ (S1)","Fin S2","Fin S3","Fin S4","Fin S5","Fin S6","Fin S7","Fin S8"];

function renderTracking(){
  const wrap = document.getElementById("followRows");
  let html = `<div class="followrow" style="font-weight:800;">
    <div class="wk">Semaine</div>
    <div style="flex:1;">Poids (kg)</div>
    <div style="flex:1;">Tour taille (cm)</div>
    <div style="width:50px;">Forme</div>
  </div>`;
  TRACK_WEEKS.forEach((label, idx)=>{
    const rec = state.tracking[idx] || {};
    html += `<div class="followrow">
      <div class="wk">${label}</div>
      <input type="number" placeholder="${idx===0?'105':'-'}" value="${rec.weight||''}" oninput="updateTracking(${idx},'weight',this.value)">
      <input type="number" placeholder="-" value="${rec.waist||''}" oninput="updateTracking(${idx},'waist',this.value)">
      <input type="number" min="1" max="5" placeholder="-" value="${rec.form||''}" oninput="updateTracking(${idx},'form',this.value)">
    </div>`;
  });
  wrap.innerHTML = html;
}

function updateTracking(idx, field, value){
  if(!state.tracking[idx]) state.tracking[idx] = {};
  state.tracking[idx][field] = value;
  saveState();
}

// ===== Init =====
renderHome();
renderWeekView();
renderMealTable();
renderShopDayToggle();
renderLibrary();
renderTracking();

// register service worker for offline/PWA (best-effort, ignore failure on file://)
if("serviceWorker" in navigator){
  window.addEventListener("load", ()=>{
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  });
}
