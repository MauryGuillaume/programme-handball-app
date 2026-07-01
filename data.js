// ===== Données du programme =====

const DAYS = ["LUN","MAR","MER","JEU","VEN","SAM","DIM"];
const DAY_LETTER = {LUN:"A",MAR:"B",MER:"C",JEU:"D",VEN:"E",SAM:"F",DIM:"REPOS"};

const SESSION_INFO = {
  A: {name:"Bas du corps", focus:"Force jambes / fessiers", duree:"45-55 min", color:"var(--orange)",
      exercises:["Squat au poids de corps","Fente avant (alternée)","Soulevé de terre roumain à l'élastique","Pont fessier (hip thrust)","Mollets debout à l'élastique","Gainage planche (finisher)"],
      type:"force"},
  B: {name:"Haut du corps", focus:"Force poussée / tirage", duree:"45 min", color:"var(--orange)",
      exercises:["Pompes","Tirage horizontal à l'élastique (rowing)","Développé épaules à l'élastique","Tirage vertical à l'élastique","Curl biceps à l'élastique","Dips sur chaise (triceps)"],
      type:"force"},
  C: {name:"Cardio / HIIT", focus:"Endurance / brûle-graisses", duree:"30 min", color:"var(--green)",
      exercises:["Jumping jacks","Montées de genoux","Mountain climbers","Squat rapide","Burpees"],
      type:"hiit",
      note:"Circuit en intervalles 30s d'effort / 30s de repos. 1 tour = 5 min."},
  D: {name:"Explosivité", focus:"Sauts + gestes handball", duree:"40 min", color:"var(--orange)",
      exercises:["Squat sauté","Fentes sautées","Bonds latéraux (skater)","Saut en longueur sans élan","Lancer explosif à l'élastique (geste de tir)","Rotation tronc à l'élastique (woodchop)"],
      type:"explo"},
  E: {name:"Full body", focus:"Force globale", duree:"45 min", color:"var(--orange)",
      exercises:["Squat à l'élastique","Développé horizontal à l'élastique (pecs)","Tirage horizontal à l'élastique","Fente bulgare","Tirage nuque / face pull à l'élastique","Relevé de jambes + gainage latéral"],
      type:"force"},
  F: {name:"Endurance + mobilité", focus:"Footing léger + récup active", duree:"40-50 min", color:"var(--green)",
      exercises:["Footing léger ou marche rapide 25-35 min (zone d'aisance)","Circuit gainage doux : planche + gainage latéral, 2 tours","Étirements & mobilité 8-10 min : hanches, ischios, épaules"],
      type:"endurance"}
};

// Progression semaine par semaine
const WEEK_PROGRESSION = {
  1:{phase:"Fondation", force:"3 × 10-12", explo:"3 × 5", hiit:"4 tours", gainage:"3 × 20 s", repos:"75 s", dates:"6-12 juil"},
  2:{phase:"Fondation", force:"3 × 12", explo:"3 × 5", hiit:"4 tours", gainage:"3 × 25 s", repos:"75 s", dates:"13-19 juil"},
  3:{phase:"Fondation", force:"3 × 12-15", explo:"4 × 5", hiit:"5 tours", gainage:"3 × 30 s", repos:"60 s", dates:"20-26 juil"},
  4:{phase:"Fondation", force:"4 × 10-12", explo:"4 × 5", hiit:"5 tours", gainage:"3 × 35 s", repos:"60 s", dates:"27 juil-2 août"},
  5:{phase:"Intensification", force:"4 × 12 (descente lente)", explo:"4 × 6", hiit:"5 tours", gainage:"3 × 40 s", repos:"60 s", dates:"3-9 août"},
  6:{phase:"Intensification", force:"4 × 12-15", explo:"4 × 6", hiit:"6 tours", gainage:"3 × 45 s", repos:"45 s", dates:"10-16 août"},
  7:{phase:"Intensification", force:"4 × 15", explo:"5 × 6", hiit:"6 tours", gainage:"4 × 40 s", repos:"45 s", dates:"17-23 août"},
  8:{phase:"Pic", force:"4-5 × 12-15", explo:"5 × 6", hiit:"6 tours", gainage:"4 × 45 s", repos:"45 s", dates:"24-30 août"}
};

// Mini-schémas SVG (style bonhomme allumette, comme dans le PDF d'origine)
// viewBox 0 0 100 100, trait noir #161513, élastique en orange #e8491d
const EX_SVG = {
  squat: `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="7" fill="#161513"/><path d="M50 25 L50 55 M50 55 L38 78 M50 55 L62 78 M35 40 L50 45 L65 40" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M50 50 L50 35" stroke="#e8491d" stroke-width="2" marker-end="url(#arrowUp)"/></svg>`,
  squatElastic: `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="7" fill="#161513"/><path d="M50 25 L50 55 M50 55 L38 78 M50 55 L62 78" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M40 85 L40 30 L60 30 L60 85" stroke="#e8491d" stroke-width="2.5" fill="none"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/></svg>`,
  lunge: `<svg viewBox="0 0 100 100"><circle cx="42" cy="18" r="7" fill="#161513"/><path d="M42 25 L45 55 M45 55 L25 75 M45 55 L70 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="90" y2="85" stroke="#ccc" stroke-width="2"/><path d="M45 60 L45 42" stroke="#e8491d" stroke-width="2"/></svg>`,
  bulgarianLunge: `<svg viewBox="0 0 100 100"><circle cx="35" cy="18" r="7" fill="#161513"/><path d="M35 25 L38 55 M38 55 L20 78 M38 55 L60 60" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="58" y="52" width="18" height="8" fill="#ccc"/><line x1="10" y1="85" x2="60" y2="85" stroke="#ccc" stroke-width="2"/></svg>`,
  rdl: `<svg viewBox="0 0 100 100"><circle cx="45" cy="25" r="7" fill="#161513"/><path d="M45 32 L60 55 M60 55 L58 80 M60 55 L75 80" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M45 35 L30 50" stroke="#161513" stroke-width="3" stroke-linecap="round"/><path d="M55 85 L55 40" stroke="#e8491d" stroke-width="2.5"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/></svg>`,
  hipThrust: `<svg viewBox="0 0 100 100"><circle cx="20" cy="70" r="7" fill="#161513"/><path d="M20 77 L50 65 M50 65 L70 65 M70 65 L70 85 M50 65 L50 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="88" x2="90" y2="88" stroke="#ccc" stroke-width="2"/><path d="M50 60 L50 45" stroke="#e8491d" stroke-width="2"/></svg>`,
  calfRaise: `<svg viewBox="0 0 100 100"><circle cx="50" cy="15" r="7" fill="#161513"/><path d="M50 22 L50 70 M50 70 L45 85 M50 70 L55 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M48 68 L48 30" stroke="#e8491d" stroke-width="2"/><path d="M46 40 L50 32 L54 40" stroke="#e8491d" stroke-width="2" fill="none"/></svg>`,
  pushup: `<svg viewBox="0 0 100 100"><circle cx="82" cy="50" r="7" fill="#161513"/><path d="M76 55 L30 65 M30 65 L15 85 M30 65 L45 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="90" y2="85" stroke="#ccc" stroke-width="2"/><path d="M76 55 L88 70" stroke="#161513" stroke-width="3" stroke-linecap="round"/><path d="M76 45 L76 60" stroke="#e8491d" stroke-width="2"/></svg>`,
  shoulderPress: `<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="7" fill="#161513"/><path d="M50 27 L50 65 M50 65 L40 85 M50 65 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M45 82 L45 15 M55 82 L55 15" stroke="#e8491d" stroke-width="2"/></svg>`,
  chestPress: `<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="7" fill="#161513"/><path d="M50 37 L50 65 M50 65 L40 85 M50 65 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M15 45 L50 45" stroke="#e8491d" stroke-width="2.5"/><path d="M15 45 L85 45" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowRight)"/></svg>`,
  rowing: `<svg viewBox="0 0 100 100"><circle cx="70" cy="30" r="7" fill="#161513"/><path d="M70 37 L70 65 M70 65 L60 85 M70 65 L80 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="90" y2="85" stroke="#ccc" stroke-width="2"/><path d="M15 45 L70 45" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowLeft)"/></svg>`,
  latPulldown: `<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="7" fill="#161513"/><path d="M50 37 L50 65 M50 65 L40 85 M50 65 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M50 10 L50 45" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowDown)"/></svg>`,
  facePull: `<svg viewBox="0 0 100 100"><circle cx="70" cy="30" r="7" fill="#161513"/><path d="M70 37 L70 65 M70 65 L60 85 M70 65 L80 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="90" y2="85" stroke="#ccc" stroke-width="2"/><path d="M15 30 L70 30" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowLeft)"/></svg>`,
  curl: `<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="7" fill="#161513"/><path d="M50 27 L50 65 M50 65 L40 85 M50 65 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M48 82 L48 40" stroke="#e8491d" stroke-width="2"/></svg>`,
  dips: `<svg viewBox="0 0 100 100"><rect x="55" y="45" width="30" height="6" fill="#ccc"/><circle cx="55" cy="30" r="7" fill="#161513"/><path d="M55 37 L55 60 M55 60 L45 85 M55 60 L65 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="45" y2="85" stroke="#ccc" stroke-width="2"/></svg>`,
  jumpSquat: `<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="7" fill="#161513"/><path d="M50 27 L50 50 M50 50 L40 65 M50 50 L60 65" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M50 45 L50 20" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowUp)"/></svg>`,
  jumpLunge: `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="7" fill="#161513"/><path d="M50 25 L48 45 M48 45 L30 65 M48 45 L68 65" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="15" y1="85" x2="85" y2="85" stroke="#ccc" stroke-width="2"/><path d="M48 45 L48 20" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowUp)"/></svg>`,
  skater: `<svg viewBox="0 0 100 100"><circle cx="35" cy="35" r="7" fill="#161513"/><path d="M35 42 L45 60 M45 60 L30 80 M45 60 L65 55" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="90" y2="85" stroke="#ccc" stroke-width="2"/><path d="M20 60 L80 60" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowRight)" marker-start="url(#arrowLeft)"/></svg>`,
  longJump: `<svg viewBox="0 0 100 100"><circle cx="25" cy="55" r="7" fill="#161513"/><path d="M25 62 Q55 40 80 62" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M80 62 L75 82 M80 62 L88 82" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="95" y2="85" stroke="#ccc" stroke-width="2"/><path d="M25 70 Q55 48 80 70" stroke="#e8491d" stroke-width="2" fill="none" stroke-dasharray="4 3" marker-end="url(#arrowRight)"/></svg>`,
  throw: `<svg viewBox="0 0 100 100"><circle cx="35" cy="30" r="7" fill="#161513"/><path d="M35 37 L35 65 M35 65 L25 85 M35 65 L45 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="85" x2="60" y2="85" stroke="#ccc" stroke-width="2"/><path d="M35 45 L15 50" stroke="#e8491d" stroke-width="2.5"/><path d="M35 40 L90 40" stroke="#e8491d" stroke-width="2.5" stroke-dasharray="4 3" marker-end="url(#arrowRight)"/></svg>`,
  woodchop: `<svg viewBox="0 0 100 100"><circle cx="50" cy="30" r="7" fill="#161513"/><path d="M50 37 L50 65 M50 65 L40 85 M50 65 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M75 15 L30 60" stroke="#e8491d" stroke-width="2.5" marker-end="url(#arrowDownLeft)"/></svg>`,
  plank: `<svg viewBox="0 0 100 100"><circle cx="15" cy="60" r="7" fill="#161513"/><path d="M15 67 L80 55" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="80" x2="20" y2="80" stroke="#161513" stroke-width="4"/><line x1="5" y1="82" x2="90" y2="82" stroke="#ccc" stroke-width="2"/></svg>`,
  sidePlank: `<svg viewBox="0 0 100 100"><circle cx="15" cy="45" r="7" fill="#161513"/><path d="M15 52 L80 40" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="65" x2="20" y2="65" stroke="#161513" stroke-width="4"/><line x1="5" y1="82" x2="90" y2="82" stroke="#ccc" stroke-width="2"/></svg>`,
  legRaise: `<svg viewBox="0 0 100 100"><circle cx="15" cy="70" r="7" fill="#161513"/><path d="M15 77 L60 77" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 77 L75 30" stroke="#161513" stroke-width="3" stroke-linecap="round"/><line x1="5" y1="80" x2="90" y2="80" stroke="#ccc" stroke-width="2"/><path d="M65 70 L75 40" stroke="#e8491d" stroke-width="2" stroke-dasharray="3 2" marker-end="url(#arrowUp)"/></svg>`,
  jumpingJack: `<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="7" fill="#161513"/><path d="M50 27 L50 60 M50 30 L25 15 M50 30 L75 15 M50 60 L25 85 M50 60 L75 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="88" x2="90" y2="88" stroke="#ccc" stroke-width="2"/></svg>`,
  highKnees: `<svg viewBox="0 0 100 100"><circle cx="50" cy="20" r="7" fill="#161513"/><path d="M50 27 L50 55 M50 55 L35 40 M50 55 L60 85" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="88" x2="80" y2="88" stroke="#ccc" stroke-width="2"/></svg>`,
  mountainClimber: `<svg viewBox="0 0 100 100"><circle cx="15" cy="55" r="7" fill="#161513"/><path d="M15 62 L80 50" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="75" x2="20" y2="75" stroke="#161513" stroke-width="4"/><path d="M80 50 L55 65" stroke="#e8491d" stroke-width="2.5"/><line x1="5" y1="80" x2="90" y2="80" stroke="#ccc" stroke-width="2"/></svg>`,
  burpee: `<svg viewBox="0 0 100 100"><circle cx="50" cy="18" r="7" fill="#161513"/><path d="M50 25 L50 50 M50 30 L30 35 M50 30 L70 35 M50 50 L38 78 M50 50 L62 78" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="20" y1="85" x2="80" y2="85" stroke="#ccc" stroke-width="2"/><path d="M50 45 L50 15" stroke="#e8491d" stroke-width="2" marker-end="url(#arrowUp)"/></svg>`,
  run: `<svg viewBox="0 0 100 100"><circle cx="45" cy="25" r="7" fill="#161513"/><path d="M45 32 L55 55 M55 55 L75 45 M55 55 L45 85 M45 32 L30 45" stroke="#161513" stroke-width="3" fill="none" stroke-linecap="round"/><line x1="10" y1="88" x2="90" y2="88" stroke="#ccc" stroke-width="2"/></svg>`
};

// Bibliothèque d'exercices détaillée
const EXERCISE_LIBRARY = [
  {cat:"Force — Bas du corps", items:[
    {name:"Squat", muscles:["Cuisses","Fessiers"], svg:"squat", steps:["Pieds largeur d'épaules, dos droit, regard devant.","Descends en poussant les fesses en arrière jusqu'à cuisses parallèles, puis remonte."]},
    {name:"Squat à l'élastique", muscles:["Cuisses","Fessiers"], svg:"squatElastic", steps:["Élastique sous les pieds, poignées aux épaules.","Même mouvement que le squat : la tension augmente en haut."]},
    {name:"Fente avant", muscles:["Cuisses","Fessiers","Équilibre"], svg:"lunge", steps:["Grand pas en avant, buste droit.","Descends le genou arrière vers le sol, puis pousse pour revenir. Alterne les jambes."]},
    {name:"Fente bulgare", muscles:["Cuisses","Fessiers"], svg:"bulgarianLunge", steps:["Pied arrière posé sur une chaise, buste droit.","Descends sur la jambe avant, genou aligné au pied, puis remonte. Fais toutes les reps d'un côté puis l'autre."]},
    {name:"Soulevé de terre roumain", muscles:["Ischios","Fessiers","Bas du dos"], svg:"rdl", steps:["Élastique sous les pieds, mains en bas. Jambes quasi tendues.","Penche le buste en avant dos plat (fesses en arrière), puis reviens en serrant les fessiers."]},
    {name:"Pont fessier", muscles:["Fessiers","Ischios"], svg:"hipThrust", steps:["Allongé sur le dos, pieds à plat proches des fesses.","Monte le bassin en serrant fort les fessiers, marque 1s en haut, redescends."]},
    {name:"Mollets debout", muscles:["Mollets","Chevilles"], svg:"calfRaise", steps:["Élastique sous les pieds, tenu à hauteur des hanches.","Monte lentement sur la pointe des pieds au maximum, marque 1s, redescends contrôlé."]}
  ]},
  {cat:"Force — Haut du corps", items:[
    {name:"Pompes", muscles:["Pectoraux","Triceps","Gainage"], svg:"pushup", steps:["Corps gainé en ligne, mains sous les épaules.","Descends la poitrine près du sol, coudes à ~45°, puis pousse. Trop dur ? Sur les genoux."]},
    {name:"Développé épaules", muscles:["Épaules","Triceps"], svg:"shoulderPress", steps:["Élastique sous les pieds, poignées au niveau des épaules.","Pousse les mains droit au-dessus de la tête, puis redescends lentement."]},
    {name:"Développé horizontal", muscles:["Pectoraux","Épaules"], svg:"chestPress", steps:["Élastique ancré derrière toi (poignée de porte), une poignée dans chaque main au niveau de la poitrine.","Pousse les bras droit devant, puis reviens contrôlé."]},
    {name:"Tirage horizontal (rowing)", muscles:["Dos","Biceps"], svg:"rowing", steps:["Élastique ancré devant toi à hauteur du buste, bras tendus.","Tire les coudes vers l'arrière en serrant les omoplates, puis reviens."]},
    {name:"Tirage vertical", muscles:["Dos (grand dorsal)","Biceps"], svg:"latPulldown", steps:["Élastique ancré en hauteur (barre, porte), bras tendus vers le haut.","Tire les mains vers les épaules en amenant les coudes vers le bas, puis remonte."]},
    {name:"Tirage nuque (face pull)", muscles:["Épaules (arrière)","Haut du dos"], svg:"facePull", steps:["Élastique ancré à hauteur du visage, bras tendus devant.","Tire vers ton front en écartant les coudes vers l'extérieur. Clé pour des épaules solides au tir."]},
    {name:"Curl biceps", muscles:["Biceps","Avant-bras"], svg:"curl", steps:["Élastique sous les pieds, coudes collés au corps.","Monte les mains vers les épaules en gardant les coudes fixes, puis redescends lentement."]},
    {name:"Dips sur chaise", muscles:["Triceps","Épaules"], svg:"dips", steps:["Mains sur le bord d'une chaise derrière toi, pieds devant.","Descends les fesses en pliant les coudes vers l'arrière, puis repousse."]}
  ]},
  {cat:"Explosivité & gestes handball", items:[
    {name:"Squat sauté", muscles:["Puissance","Jambes"], svg:"jumpSquat", steps:["Descends en demi-squat puis explose vers le haut, le plus haut possible.","Réceptionne genoux souples et amortis. Repars sans t'arrêter."]},
    {name:"Fentes sautées", muscles:["Puissance","Explosivité"], svg:"jumpLunge", steps:["Depuis une fente, saute et change de jambe en l'air.","Réception amortie en fente, et on repart. 1 rep = 1 saut par jambe."]},
    {name:"Bonds latéraux (skater)", muscles:["Appuis latéraux","Fessiers"], svg:"skater", steps:["Bondis latéralement d'un pied sur l'autre, comme un patineur.","Réception stable sur une jambe avant de repartir. Idéal pour les changements de direction au hand."]},
    {name:"Saut en longueur", muscles:["Puissance horizontale"], svg:"longJump", steps:["Fléchis, bras en arrière, puis projette-toi vers l'avant le plus loin possible.","Réception amortie sur deux pieds. Reviens en marchant, récupère bien."]},
    {name:"Lancer explosif (geste de tir)", muscles:["Épaule","Tronc","Spécial hand"], svg:"throw", steps:["Élastique ancré bas derrière toi, poignée en main, bras armé comme pour un tir.","Projette le bras vers l'avant vite et fort en tournant le buste. Reproduis ton geste de tir."]},
    {name:"Rotation tronc (woodchop)", muscles:["Obliques","Tronc"], svg:"woodchop", steps:["Élastique ancré en hauteur d'un côté, mains jointes dessus.","Tire en diagonale vers la hanche opposée en tournant le buste. Fais les deux côtés."]}
  ]},
  {cat:"Gainage & cardio (HIIT)", items:[
    {name:"Gainage planche", muscles:["Sangle abdo"], svg:"plank", steps:["Sur les avant-bras, corps parfaitement aligné, fessiers serrés.","Tiens la position (chrono). Ne creuse pas le bas du dos."]},
    {name:"Gainage latéral", muscles:["Obliques"], svg:"sidePlank", steps:["En appui sur un avant-bras, corps de côté bien aligné, hanche haute.","Tiens (chrono), puis change de côté."]},
    {name:"Relevé de jambes", muscles:["Abdos bas"], svg:"legRaise", steps:["Allongé sur le dos, mains sous les fesses, jambes tendues.","Monte les jambes à la verticale puis redescends sans toucher le sol."]},
    {name:"Jumping jacks", muscles:["Cardio"], svg:"jumpingJack", steps:["Sauts écart/serré bras-jambes."]},
    {name:"Montées de genoux", muscles:["Cardio"], svg:"highKnees", steps:["Course sur place, genoux hauts."]},
    {name:"Mountain climbers", muscles:["Cardio","Gainage"], svg:"mountainClimber", steps:["En planche, ramène les genoux vite."]},
    {name:"Burpees", muscles:["Cardio","Full body"], svg:"burpee", steps:["Squat → planche → pompe → saut."]}
  ]},
  {cat:"Semaines 7-8 — Spécifique", items:[
    {name:"Sprint", muscles:["Vitesse","Jambes"], svg:"run", steps:["Départ arrêté ou lancé, pousse fort sur les premiers appuis.","Cours à vitesse maximale sur la distance indiquée, puis récupère en marchant."]},
    {name:"Footing", muscles:["Endurance","Cardio"], svg:"run", steps:["Allure régulière où tu peux encore parler (zone d'aisance).","Respiration calme, foulée relâchée."]},
    {name:"Crunchs", muscles:["Abdos"], svg:"legRaise", steps:["Allongé sur le dos, genoux pliés, mains derrière la tête.","Décolle les omoplates du sol en contractant les abdos, puis redescends contrôlé."]}
  ]}
];

// Index de recherche : normalise un nom d'exercice pour retrouver sa fiche dans la bibliothèque
const EXERCISE_INDEX = {};
for(const group of EXERCISE_LIBRARY){
  for(const ex of group.items){
    EXERCISE_INDEX[normalizeExName(ex.name)] = ex;
  }
}
// Alias supplémentaires pour matcher les formulations utilisées dans les séances (S7/S8, HIIT, etc.)
const EXERCISE_ALIASES = {
  "squat rapide":"Squat",
  "squats":"Squat",
  "squat au poids de corps":"Squat",
  "fente avant (alternée)":"Fente avant",
  "fentes":"Fente avant",
  "fente bulgare":"Fente bulgare",
  "fentes bulgares":"Fente bulgare",
  "soulevé de terre roumain à l'élastique":"Soulevé de terre roumain",
  "pont fessier (hip thrust)":"Pont fessier",
  "pont fessier une jambe":"Pont fessier",
  "mollets debout à l'élastique":"Mollets debout",
  "mollets":"Mollets debout",
  "gainage planche (finisher)":"Gainage planche",
  "planche":"Gainage planche",
  "côté droit":"Gainage latéral",
  "côté gauche":"Gainage latéral",
  "tirage horizontal à l'élastique (rowing)":"Tirage horizontal (rowing)",
  "rowing élastique":"Tirage horizontal (rowing)",
  "rowing":"Tirage horizontal (rowing)",
  "développé épaules à l'élastique":"Développé épaules",
  "tirage vertical à l'élastique":"Tirage vertical",
  "curl biceps à l'élastique":"Curl biceps",
  "curl":"Curl biceps",
  "triceps":"Dips sur chaise",
  "dips sur chaise (triceps)":"Dips sur chaise",
  "30 s chaise":"Dips sur chaise",
  "développé horizontal à l'élastique (pecs)":"Développé horizontal",
  "fentes sautées":"Fentes sautées",
  "bonds latéraux (skater)":"Bonds latéraux (skater)",
  "sauts latéraux droite/gauche":"Bonds latéraux (skater)",
  "skaters":"Bonds latéraux (skater)",
  "saut en longueur sans élan":"Saut en longueur",
  "lancer explosif à l'élastique (geste de tir)":"Lancer explosif (geste de tir)",
  "rotation tronc à l'élastique (woodchop)":"Rotation tronc (woodchop)",
  "tirage nuque / face pull à l'élastique":"Tirage nuque (face pull)",
  "relevé de jambes + gainage latéral":"Relevé de jambes",
  "relevés de jambes":"Relevé de jambes",
  "20 crunchs":"Crunchs",
  "crunchs":"Crunchs",
  "jumping jacks":"Jumping jacks",
  "montées de genoux":"Montées de genoux",
  "mountain climbers":"Mountain climbers",
  "burpees":"Burpees",
  "sprint 20 m":"Sprint",
  "sprints":"Sprint",
  "sprints de 20 m":"Sprint",
  "8 × 40 m":"Sprint",
  "5 min footing":"Footing",
  "15 min footing":"Footing",
  "30 min footing":"Footing",
  "footing léger ou marche rapide 25-35 min (zone d'aisance)":"Footing",
  "30 s rapide":"Sprint",
  "30 s lent":"Footing",
  "gainage":"Gainage planche",
  "1 min gainage":"Gainage planche",
  "saut vertical (marque un mur avec une craie/ruban)":"Saut en longueur",
  "test de 12 minutes":"Footing",
  "gainage : temps maximal":"Gainage planche"
};

function normalizeExName(name){
  return name.toLowerCase()
    .normalize("NFD").replace(/[̀-ͯ]/g,"")
    .replace(/[^a-z0-9]+/g," ")
    .trim();
}

// Retrouve la fiche de bibliothèque correspondant à un libellé d'exercice de séance (best-effort)
function findExerciseByLabel(label){
  const norm = normalizeExName(label);
  if(EXERCISE_INDEX[norm]) return EXERCISE_INDEX[norm];
  // essaie les alias (comparaison sur le texte normalisé)
  for(const alias in EXERCISE_ALIASES){
    if(normalizeExName(alias) === norm){
      return EXERCISE_INDEX[normalizeExName(EXERCISE_ALIASES[alias])];
    }
  }
  // fallback : cherche un nom de la bibliothèque contenu dans le libellé (ou l'inverse)
  for(const key in EXERCISE_INDEX){
    if(norm.includes(key) || key.includes(norm)){
      return EXERCISE_INDEX[key];
    }
  }
  for(const alias in EXERCISE_ALIASES){
    const aliasNorm = normalizeExName(alias);
    if(norm.includes(aliasNorm) || aliasNorm.includes(norm)){
      return EXERCISE_INDEX[normalizeExName(EXERCISE_ALIASES[alias])];
    }
  }
  return null;
}

// Plan de repas Semaine A et B
const MEAL_PLANS = {
  A: {
    LUN: {pt:"Omelette 3 œufs + 2 tranches pain complet + tomate", dej:"Salade de pâtes : thon, tomate, olives, œuf dur, basilic", col:"Fromage blanc + fruits rouges + amandes", din:"Poulet grillé + ratatouille + un peu de riz"},
    MAR: {pt:"Œufs brouillés + jambon + ½ avocat + pain complet", dej:"Salade de riz : poulet, poivrons, maïs, haricots rouges", col:"Skyr + banane", din:"Cabillaud + haricots verts + patate douce"},
    MER: {pt:"2 œufs au plat + galette d'avoine + 1 fruit", dej:"Salade de pâtes complètes : poulet-pesto, roquette, tomates cerises, parmesan", col:"Poignée de noix + pomme", din:"Steak haché 5% + grande salade verte + lentilles"},
    JEU: {pt:"Omelette 3 œufs feta-épinards + pain complet", dej:"Salade de riz : thon, concombre, feta, pois chiches", col:"Fromage blanc + miel + amandes", din:"Papillote de saumon + courgettes + quinoa"},
    VEN: {pt:"Œufs brouillés + dinde + tomate + pain complet", dej:"Taboulé de semoule + poulet grillé, menthe, tomate, concombre", col:"Skyr + fruits + graines", din:"Blanc de dinde + poêlée de légumes + un peu de riz"},
    SAM: {pt:"Omelette 3 œufs + fromage + pain complet + fruit", dej:"Salade de pâtes : saumon fumé, épinards, citron, petits pois", col:"Fromage blanc + amandes", din:"Repas plaisir maîtrisé : burger maison (pain complet) + salade"},
    DIM: {pt:"2 œufs au plat + avocat + pain complet", dej:"Salade de riz complet : dinde, avocat, edamame, tomate", col:"Fruits + yaourt grec", din:"Velouté de légumes + omelette + salade"}
  },
  B: {
    LUN: {pt:"Œufs brouillés + jambon + pain complet + tomate", dej:"Salade de pâtes : poulet, tomate séchée, mozzarella, basilic, roquette", col:"Skyr + poire + amandes", din:"Poisson blanc + brocolis + patate douce"},
    MAR: {pt:"Omelette 3 œufs + fromage frais + pain complet + fruit", dej:"Salade de riz : thon, œuf dur, tomate, maïs, olives", col:"Fromage blanc + fruits rouges", din:"Poulet + légumes méditerranéens + un peu de quinoa"},
    MER: {pt:"2 œufs au plat + ½ avocat + pain complet", dej:"Salade de pâtes complètes : dinde, courgette grillée, feta, menthe", col:"Noix de cajou + pomme", din:"Steak haché 5% + haricots verts + riz complet"},
    JEU: {pt:"Omelette 3 œufs jambon-champignons + pain complet", dej:"Salade de riz : poulet, avocat, concombre, edamame, citron", col:"Skyr + banane + graines de courge", din:"Saumon grillé + ratatouille + semoule"},
    VEN: {pt:"Œufs brouillés + saumon fumé + pain complet", dej:"Salade de pâtes : thon, poivrons, olives, œuf, feta", col:"Fromage blanc + miel + amandes", din:"Dinde + légumes rôtis + petites pommes de terre"},
    SAM: {pt:"Omelette 3 œufs + fromage + pain complet + fruit", dej:"Salade de riz complet : poulet tikka, tomate, concombre, sauce yaourt-menthe", col:"Fruits + yaourt grec + noix", din:"Repas plaisir maîtrisé : pizza maison base légumes + salade"},
    DIM: {pt:"2 œufs au plat + jambon + avocat + pain complet", dej:"Salade de pâtes pesto : poulet, tomates cerises, pignons, roquette", col:"Fromage blanc + fruits", din:"Velouté de légumes + œufs + fromage"}
  }
};

// Ingrédients par jour et par repas -> pour générer la liste de courses
// Chaque item : {name, cat}
const INGREDIENTS = {
  A: {
    LUN: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Tomates", c:"Légumes & fruits", q:2}, {n:"Pâtes", c:"Féculents", q:1},
      {n:"Thon en boîte", c:"Protéines", q:1}, {n:"Olives", c:"Épicerie", q:1},
      {n:"Basilic", c:"Légumes & fruits", q:1}, {n:"Fromage blanc", c:"Laitages", q:1},
      {n:"Fruits rouges", c:"Légumes & fruits", q:1}, {n:"Amandes", c:"Épicerie", q:1},
      {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Légumes ratatouille (courgette, poivron, aubergine)", c:"Légumes & fruits", q:1},
      {n:"Riz", c:"Féculents", q:1}
    ],
    MAR: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Avocat", c:"Légumes & fruits", q:1},
      {n:"Pain complet", c:"Féculents", q:2}, {n:"Riz", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1},
      {n:"Poivrons", c:"Légumes & fruits", q:1}, {n:"Maïs", c:"Légumes & fruits", q:1}, {n:"Haricots rouges", c:"Protéines", q:1},
      {n:"Skyr", c:"Laitages", q:1}, {n:"Bananes", c:"Légumes & fruits", q:1},
      {n:"Cabillaud", c:"Protéines", q:1}, {n:"Haricots verts", c:"Légumes & fruits", q:1}, {n:"Patate douce", c:"Féculents", q:1}
    ],
    MER: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Flocons/galette d'avoine", c:"Féculents", q:1}, {n:"Fruit (pomme)", c:"Légumes & fruits", q:1},
      {n:"Pâtes complètes", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Pesto", c:"Épicerie", q:1},
      {n:"Roquette", c:"Légumes & fruits", q:1}, {n:"Tomates cerises", c:"Légumes & fruits", q:1}, {n:"Parmesan", c:"Laitages", q:1},
      {n:"Noix", c:"Épicerie", q:1}, {n:"Steak haché 5%", c:"Protéines", q:1}, {n:"Salade verte", c:"Légumes & fruits", q:1},
      {n:"Lentilles", c:"Protéines", q:1}
    ],
    JEU: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Feta", c:"Laitages", q:1}, {n:"Épinards", c:"Légumes & fruits", q:1},
      {n:"Pain complet", c:"Féculents", q:2}, {n:"Riz", c:"Féculents", q:1}, {n:"Thon en boîte", c:"Protéines", q:1},
      {n:"Concombre", c:"Légumes & fruits", q:1}, {n:"Pois chiches", c:"Protéines", q:1}, {n:"Fromage blanc", c:"Laitages", q:1},
      {n:"Miel", c:"Épicerie", q:1}, {n:"Amandes", c:"Épicerie", q:1}, {n:"Saumon (frais/surgelé)", c:"Protéines", q:1},
      {n:"Courgettes", c:"Légumes & fruits", q:1}, {n:"Quinoa", c:"Féculents", q:1}
    ],
    VEN: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Dinde (escalopes)", c:"Protéines", q:1}, {n:"Tomates", c:"Légumes & fruits", q:1},
      {n:"Pain complet", c:"Féculents", q:2}, {n:"Semoule/boulgour", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1},
      {n:"Menthe", c:"Légumes & fruits", q:1}, {n:"Concombre", c:"Légumes & fruits", q:1}, {n:"Skyr", c:"Laitages", q:1},
      {n:"Fruits", c:"Légumes & fruits", q:1}, {n:"Graines", c:"Épicerie", q:1}, {n:"Dinde (blanc)", c:"Protéines", q:1},
      {n:"Légumes variés (poêlée)", c:"Légumes & fruits", q:1}, {n:"Riz", c:"Féculents", q:1}
    ],
    SAM: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Fromage", c:"Laitages", q:1}, {n:"Pain complet", c:"Féculents", q:2}, {n:"Fruit", c:"Légumes & fruits", q:1},
      {n:"Pâtes", c:"Féculents", q:1}, {n:"Saumon fumé", c:"Protéines", q:1}, {n:"Épinards", c:"Légumes & fruits", q:1},
      {n:"Citrons", c:"Légumes & fruits", q:1}, {n:"Petits pois", c:"Légumes & fruits", q:1}, {n:"Fromage blanc", c:"Laitages", q:1},
      {n:"Amandes", c:"Épicerie", q:1}, {n:"Steak haché 5% (burger)", c:"Protéines", q:1}, {n:"Pain complet burger", c:"Féculents", q:1},
      {n:"Salade verte", c:"Légumes & fruits", q:1}
    ],
    DIM: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Avocat", c:"Légumes & fruits", q:1}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Riz complet", c:"Féculents", q:1}, {n:"Dinde (escalopes)", c:"Protéines", q:1}, {n:"Edamame", c:"Légumes & fruits", q:1},
      {n:"Tomates", c:"Légumes & fruits", q:1}, {n:"Fruits", c:"Légumes & fruits", q:1}, {n:"Yaourt grec", c:"Laitages", q:1},
      {n:"Légumes (velouté)", c:"Légumes & fruits", q:1}, {n:"Salade verte", c:"Légumes & fruits", q:1}
    ]
  },
  B: {
    LUN: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Pain complet", c:"Féculents", q:2}, {n:"Tomates", c:"Légumes & fruits", q:1},
      {n:"Pâtes", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Tomates séchées", c:"Épicerie", q:1},
      {n:"Mozzarella", c:"Laitages", q:1}, {n:"Basilic", c:"Légumes & fruits", q:1}, {n:"Roquette", c:"Légumes & fruits", q:1},
      {n:"Skyr", c:"Laitages", q:1}, {n:"Poires", c:"Légumes & fruits", q:1}, {n:"Amandes", c:"Épicerie", q:1},
      {n:"Poisson blanc", c:"Protéines", q:1}, {n:"Brocolis", c:"Légumes & fruits", q:1}, {n:"Patate douce", c:"Féculents", q:1}
    ],
    MAR: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Fromage frais", c:"Laitages", q:1}, {n:"Pain complet", c:"Féculents", q:2}, {n:"Fruit", c:"Légumes & fruits", q:1},
      {n:"Riz", c:"Féculents", q:1}, {n:"Thon en boîte", c:"Protéines", q:1}, {n:"Maïs", c:"Légumes & fruits", q:1}, {n:"Olives", c:"Épicerie", q:1},
      {n:"Fromage blanc", c:"Laitages", q:1}, {n:"Fruits rouges", c:"Légumes & fruits", q:1},
      {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Légumes méditerranéens (poivrons, courgettes, aubergines)", c:"Légumes & fruits", q:1}, {n:"Quinoa", c:"Féculents", q:1}
    ],
    MER: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Avocat", c:"Légumes & fruits", q:1}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Pâtes complètes", c:"Féculents", q:1}, {n:"Dinde (escalopes)", c:"Protéines", q:1}, {n:"Courgettes", c:"Légumes & fruits", q:1},
      {n:"Feta", c:"Laitages", q:1}, {n:"Menthe", c:"Légumes & fruits", q:1}, {n:"Noix de cajou", c:"Épicerie", q:1},
      {n:"Steak haché 5%", c:"Protéines", q:1}, {n:"Haricots verts", c:"Légumes & fruits", q:1}, {n:"Riz complet", c:"Féculents", q:1}
    ],
    JEU: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Champignons", c:"Légumes & fruits", q:1}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Riz", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Avocat", c:"Légumes & fruits", q:1},
      {n:"Concombre", c:"Légumes & fruits", q:1}, {n:"Edamame", c:"Légumes & fruits", q:1}, {n:"Citrons", c:"Légumes & fruits", q:1},
      {n:"Skyr", c:"Laitages", q:1}, {n:"Bananes", c:"Légumes & fruits", q:1}, {n:"Graines de courge", c:"Épicerie", q:1},
      {n:"Saumon (frais/surgelé)", c:"Protéines", q:1}, {n:"Légumes ratatouille", c:"Légumes & fruits", q:1}, {n:"Semoule", c:"Féculents", q:1}
    ],
    VEN: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Saumon fumé", c:"Protéines", q:1}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Pâtes", c:"Féculents", q:1}, {n:"Thon en boîte", c:"Protéines", q:1}, {n:"Poivrons", c:"Légumes & fruits", q:1},
      {n:"Olives", c:"Épicerie", q:1}, {n:"Feta", c:"Laitages", q:1}, {n:"Fromage blanc", c:"Laitages", q:1},
      {n:"Miel", c:"Épicerie", q:1}, {n:"Amandes", c:"Épicerie", q:1}, {n:"Dinde (escalopes)", c:"Protéines", q:1},
      {n:"Légumes rôtis (variés)", c:"Légumes & fruits", q:1}, {n:"Pommes de terre", c:"Féculents", q:1}
    ],
    SAM: [
      {n:"Œufs", c:"Protéines", q:3}, {n:"Fromage", c:"Laitages", q:1}, {n:"Pain complet", c:"Féculents", q:2}, {n:"Fruit", c:"Légumes & fruits", q:1},
      {n:"Riz complet", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Tomates", c:"Légumes & fruits", q:1},
      {n:"Concombre", c:"Légumes & fruits", q:1}, {n:"Yaourt", c:"Laitages", q:1}, {n:"Fruits", c:"Légumes & fruits", q:1},
      {n:"Yaourt grec", c:"Laitages", q:1}, {n:"Noix", c:"Épicerie", q:1},
      {n:"Pâte à pizza / base légumes", c:"Féculents", q:1}, {n:"Salade verte", c:"Légumes & fruits", q:1}
    ],
    DIM: [
      {n:"Œufs", c:"Protéines", q:2}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Avocat", c:"Légumes & fruits", q:1}, {n:"Pain complet", c:"Féculents", q:2},
      {n:"Pâtes", c:"Féculents", q:1}, {n:"Pesto", c:"Épicerie", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:1},
      {n:"Tomates cerises", c:"Légumes & fruits", q:1}, {n:"Pignons de pin", c:"Épicerie", q:1}, {n:"Roquette", c:"Légumes & fruits", q:1},
      {n:"Fromage blanc", c:"Laitages", q:1}, {n:"Fruits", c:"Légumes & fruits", q:1},
      {n:"Légumes (velouté)", c:"Légumes & fruits", q:1}, {n:"Fromage", c:"Laitages", q:1}
    ]
  }
};

const CATEGORY_ORDER = ["Protéines","Féculents","Légumes & fruits","Laitages","Épicerie"];

// ===== Overrides spécifiques Semaines 7 & 8 =====
// Ces séances remplacent entièrement le contenu standard (A-F) pour ces semaines.
// Chaque jour définit : name, focus, duree, color, blocks (liste de {title, items[]})
const WEEK_SESSION_OVERRIDES = {
  7: {
    LUN: {name:"Force + Explosivité", focus:"Bas du corps, explosivité, gainage", duree:"~70 min", color:"var(--orange)",
      blocks:[
        {title:"Échauffement (15 min)", items:["5 min footing","Mobilité (chevilles, hanches, épaules)","20 squats","20 fentes","20 jumping jacks"]},
        {title:"Bloc Force", items:["Squat avec élastique : 6 × 18","Fentes bulgares : 5 × 15/jambe","Pont fessier une jambe : 5 × 18","Mollets : 6 × 30"]},
        {title:"Bloc Explosif — 6 tours", items:["10 squat jumps","10 sauts latéraux droite/gauche","15 skaters","Sprint 20 m"], note:"Repos : 90 s entre les tours."},
        {title:"Gainage — 4 tours", items:["Planche : 1 min 30","Côté droit : 1 min","Côté gauche : 1 min"]}
      ]},
    MAR: {name:"Fractionné", focus:"Endurance / vitesse", duree:"~45 min", color:"var(--green)",
      blocks:[
        {title:"Footing", items:["15 min footing"]},
        {title:"Fractionné — 12 répétitions", items:["30 s rapide","30 s lent"], note:"Repos : 5 min après les 12 répétitions."},
        {title:"Sprints", items:["8 × 40 m (aller-retour 20m + 20m)","Changement de direction rapide"]},
        {title:"Retour au calme", items:["10 min"]}
      ]},
    MER: {name:"Haut du corps", focus:"Pompes, tirage, épaules, gainage", duree:"~50 min", color:"var(--orange)",
      blocks:[
        {title:"Objectif du jour", items:["150 pompes réparties comme tu veux"]},
        {title:"Bloc élastique", items:["Rowing élastique : 6 × 20","Développé épaules : 6 × 18","Curl : 5 × 18","Triceps : 5 × 18"]},
        {title:"Fin — 4 tours", items:["20 crunchs","20 relevés de jambes","1 min gainage"]}
      ]},
    JEU: {name:"Endurance", focus:"Footing long facile", duree:"70 min", color:"var(--green)",
      blocks:[
        {title:"Footing", items:["70 minutes de footing facile","Toutes les 10 minutes : 20 s d'accélération"]}
      ]},
    VEN: {name:"Circuit Handball", focus:"Circuit complet full body", duree:"~50 min", color:"var(--orange)",
      blocks:[
        {title:"Circuit — 8 tours", items:["15 pompes","20 squats","20 fentes","20 rowing élastique","15 développé épaules","20 mountain climbers","10 burpees","30 s chaise"], note:"Repos : 2 min entre les tours."}
      ]},
    SAM: {name:"Cardio + Explosivité", focus:"Footing + circuit explosif", duree:"~50 min", color:"var(--green)",
      blocks:[
        {title:"Footing", items:["30 min footing"]},
        {title:"Circuit — 8 tours", items:["8 squat jumps","8 fentes sautées","20 montées de genoux","10 burpees"]}
      ]},
    DIM: {name:"Repos", focus:"Récupération active", duree:"1h", color:"#999",
      blocks:[
        {title:"Repos", items:["Marche 1 heure","Étirements"]}
      ]}
  },
  8: {
    LUN: {name:"Force", focus:"Volume réduit — arriver frais", duree:"~35 min", color:"var(--orange)",
      blocks:[
        {title:"Bloc Force", items:["Squats : 5 × 15","Fentes : 4 × 15","Pont fessier : 4 × 20","Gainage : 4 × 1 min"]}
      ], note:"On réduit légèrement le volume pour arriver frais au test final."},
    MAR: {name:"Fractionné", focus:"Vitesse légère", duree:"~30 min", color:"var(--green)",
      blocks:[
        {title:"Fractionné — 10 répétitions", items:["30 s rapide","30 s lent"]},
        {title:"Sprints", items:["6 sprints de 20 m"]}
      ]},
    MER: {name:"Haut du corps", focus:"Volume réduit, sans forcer", duree:"~30 min", color:"var(--orange)",
      blocks:[
        {title:"Objectif du jour", items:["100 pompes","Rowing","Développé épaules","Gainage"], note:"Sans chercher à te fatiguer au maximum."}
      ]},
    JEU: {name:"Endurance", focus:"Footing facile", duree:"45 min", color:"var(--green)",
      blocks:[
        {title:"Footing", items:["45 minutes de footing"]}
      ]},
    VEN: {name:"Mobilité", focus:"Récupération avant le test", duree:"~30 min", color:"#999",
      blocks:[
        {title:"Mobilité & récup", items:["Mobilité","Gainage","Étirements","Petite marche"]}
      ]},
    SAM: {name:"TEST FINAL", focus:"Bilan cardio, explosivité, force", duree:"~60 min", color:"var(--orange)",
      blocks:[
        {title:"Test cardio", items:["Après un bon échauffement : test de 12 minutes — cours la plus grande distance possible en 12 min. Note la distance."]},
        {title:"Test explosivité", items:["Saut vertical (marque un mur avec une craie/ruban)","Saut en longueur sans élan"], note:"3 essais, garde le meilleur pour chaque test."},
        {title:"Test force", items:["Pompes : maximum en une série","Squats : maximum en 2 minutes","Gainage : temps maximal"], note:"Compare avec tes sensations du début du programme."}
      ]},
    DIM: {name:"Repos", focus:"Récupération complète", duree:"-", color:"#999",
      blocks:[
        {title:"Repos complet", items:["Hydratation","Étirements","Prépare la reprise de tes entraînements"]}
      ]}
  }
};

// ===== Menus spécifiques Semaines 7 & 8 =====
const MEAL_PLAN_S78 = {
  petitDej: ["100 g flocons d'avoine","300 ml lait ou boisson végétale enrichie","3 œufs","1 fruit (banane, pomme ou orange)","Café ou thé"],
  collation: ["200 g fromage blanc 0%","1 fruit"],
  dejeuners: [
    "Salade de pâtes + poulet + tomates + concombre + roquette",
    "Salade de riz + thon + œufs + tomates",
    "Salade de pommes de terre + jambon blanc + salade verte",
    "Salade de riz + saumon + concombre + citron",
    "Salade de pâtes + dinde + poivrons + feta (30 g)"
  ],
  diners: [
    "Poulet + légumes + pommes de terre",
    "Cabillaud + riz + brocolis",
    "Saumon + haricots verts",
    "Steak 5% + ratatouille + patate douce",
    "Omelette (3 œufs) + salade + pommes de terre vapeur"
  ]
};

// Ingrédients pour la liste de courses S7/S8 (par jour, structure simplifiée
// car les repas s'alternent librement plutôt que d'être fixés jour par jour)
const INGREDIENTS_S78 = {
  LUN: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:3},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Pâtes", c:"Féculents", q:1}, {n:"Poulet (blancs)", c:"Protéines", q:2}, {n:"Tomates", c:"Légumes & fruits", q:1},
    {n:"Concombre", c:"Légumes & fruits", q:1}, {n:"Roquette", c:"Légumes & fruits", q:1},
    {n:"Pommes de terre", c:"Féculents", q:1}
  ],
  MAR: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:5},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Riz complet", c:"Féculents", q:1}, {n:"Thon en boîte", c:"Protéines", q:1}, {n:"Tomates", c:"Légumes & fruits", q:1},
    {n:"Cabillaud", c:"Protéines", q:1}, {n:"Brocolis", c:"Légumes & fruits", q:1}
  ],
  MER: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:6},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Pommes de terre", c:"Féculents", q:1}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Salade verte", c:"Légumes & fruits", q:1},
    {n:"Saumon", c:"Protéines", q:1}, {n:"Haricots verts", c:"Légumes & fruits", q:1}
  ],
  JEU: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:3},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Riz complet", c:"Féculents", q:1}, {n:"Saumon", c:"Protéines", q:1}, {n:"Concombre", c:"Légumes & fruits", q:1},
    {n:"Citrons", c:"Légumes & fruits", q:1}, {n:"Steak haché 5%", c:"Protéines", q:1}, {n:"Carottes", c:"Légumes & fruits", q:1},
    {n:"Patate douce", c:"Féculents", q:1}
  ],
  VEN: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:6},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Pâtes complètes", c:"Féculents", q:1}, {n:"Dinde", c:"Protéines", q:1}, {n:"Poivrons", c:"Légumes & fruits", q:1},
    {n:"Feta", c:"Laitages", q:1}, {n:"Pommes de terre", c:"Féculents", q:1}
  ],
  SAM: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:3},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Pommes de terre", c:"Féculents", q:1}, {n:"Jambon blanc", c:"Protéines", q:1}, {n:"Salade verte", c:"Légumes & fruits", q:1},
    {n:"Poulet (blancs)", c:"Protéines", q:1}, {n:"Ratatouille (courgettes, oignons)", c:"Légumes & fruits", q:1}
  ],
  DIM: [
    {n:"Flocons d'avoine", c:"Féculents", q:1}, {n:"Lait ou boisson végétale enrichie", c:"Laitages", q:1}, {n:"Œufs", c:"Protéines", q:6},
    {n:"Fruit (banane/pomme/orange)", c:"Légumes & fruits", q:1}, {n:"Fromage blanc 0%", c:"Laitages", q:1},
    {n:"Riz complet", c:"Féculents", q:1}, {n:"Thon en boîte", c:"Protéines", q:1}, {n:"Tomates", c:"Légumes & fruits", q:1},
    {n:"Cabillaud", c:"Protéines", q:1}, {n:"Brocolis", c:"Légumes & fruits", q:1}, {n:"Kiwis", c:"Légumes & fruits", q:1},
    {n:"Fruits rouges", c:"Légumes & fruits", q:1}, {n:"Huile d'olive", c:"Épicerie", q:1}, {n:"Amandes", c:"Épicerie", q:1}, {n:"Noix", c:"Épicerie", q:1}
  ]
};

