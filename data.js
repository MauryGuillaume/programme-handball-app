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

// Bibliothèque d'exercices détaillée
const EXERCISE_LIBRARY = [
  {cat:"Force — Bas du corps", items:[
    {name:"Squat", muscles:["Cuisses","Fessiers"], steps:["Pieds largeur d'épaules, dos droit, regard devant.","Descends en poussant les fesses en arrière jusqu'à cuisses parallèles, puis remonte."]},
    {name:"Squat à l'élastique", muscles:["Cuisses","Fessiers"], steps:["Élastique sous les pieds, poignées aux épaules.","Même mouvement que le squat : la tension augmente en haut."]},
    {name:"Fente avant", muscles:["Cuisses","Fessiers","Équilibre"], steps:["Grand pas en avant, buste droit.","Descends le genou arrière vers le sol, puis pousse pour revenir. Alterne les jambes."]},
    {name:"Fente bulgare", muscles:["Cuisses","Fessiers"], steps:["Pied arrière posé sur une chaise, buste droit.","Descends sur la jambe avant, genou aligné au pied, puis remonte. Fais toutes les reps d'un côté puis l'autre."]},
    {name:"Soulevé de terre roumain", muscles:["Ischios","Fessiers","Bas du dos"], steps:["Élastique sous les pieds, mains en bas. Jambes quasi tendues.","Penche le buste en avant dos plat (fesses en arrière), puis reviens en serrant les fessiers."]},
    {name:"Pont fessier", muscles:["Fessiers","Ischios"], steps:["Allongé sur le dos, pieds à plat proches des fesses.","Monte le bassin en serrant fort les fessiers, marque 1s en haut, redescends."]},
    {name:"Mollets debout", muscles:["Mollets","Chevilles"], steps:["Élastique sous les pieds, tenu à hauteur des hanches.","Monte lentement sur la pointe des pieds au maximum, marque 1s, redescends contrôlé."]}
  ]},
  {cat:"Force — Haut du corps", items:[
    {name:"Pompes", muscles:["Pectoraux","Triceps","Gainage"], steps:["Corps gainé en ligne, mains sous les épaules.","Descends la poitrine près du sol, coudes à ~45°, puis pousse. Trop dur ? Sur les genoux."]},
    {name:"Développé épaules", muscles:["Épaules","Triceps"], steps:["Élastique sous les pieds, poignées au niveau des épaules.","Pousse les mains droit au-dessus de la tête, puis redescends lentement."]},
    {name:"Développé horizontal", muscles:["Pectoraux","Épaules"], steps:["Élastique ancré derrière toi (poignée de porte), une poignée dans chaque main au niveau de la poitrine.","Pousse les bras droit devant, puis reviens contrôlé."]},
    {name:"Tirage horizontal (rowing)", muscles:["Dos","Biceps"], steps:["Élastique ancré devant toi à hauteur du buste, bras tendus.","Tire les coudes vers l'arrière en serrant les omoplates, puis reviens."]},
    {name:"Tirage vertical", muscles:["Dos (grand dorsal)","Biceps"], steps:["Élastique ancré en hauteur (barre, porte), bras tendus vers le haut.","Tire les mains vers les épaules en amenant les coudes vers le bas, puis remonte."]},
    {name:"Tirage nuque (face pull)", muscles:["Épaules (arrière)","Haut du dos"], steps:["Élastique ancré à hauteur du visage, bras tendus devant.","Tire vers ton front en écartant les coudes vers l'extérieur. Clé pour des épaules solides au tir."]},
    {name:"Curl biceps", muscles:["Biceps","Avant-bras"], steps:["Élastique sous les pieds, coudes collés au corps.","Monte les mains vers les épaules en gardant les coudes fixes, puis redescends lentement."]},
    {name:"Dips sur chaise", muscles:["Triceps","Épaules"], steps:["Mains sur le bord d'une chaise derrière toi, pieds devant.","Descends les fesses en pliant les coudes vers l'arrière, puis repousse."]}
  ]},
  {cat:"Explosivité & gestes handball", items:[
    {name:"Squat sauté", muscles:["Puissance","Jambes"], steps:["Descends en demi-squat puis explose vers le haut, le plus haut possible.","Réceptionne genoux souples et amortis. Repars sans t'arrêter."]},
    {name:"Fentes sautées", muscles:["Puissance","Explosivité"], steps:["Depuis une fente, saute et change de jambe en l'air.","Réception amortie en fente, et on repart. 1 rep = 1 saut par jambe."]},
    {name:"Bonds latéraux (skater)", muscles:["Appuis latéraux","Fessiers"], steps:["Bondis latéralement d'un pied sur l'autre, comme un patineur.","Réception stable sur une jambe avant de repartir. Idéal pour les changements de direction au hand."]},
    {name:"Saut en longueur", muscles:["Puissance horizontale"], steps:["Fléchis, bras en arrière, puis projette-toi vers l'avant le plus loin possible.","Réception amortie sur deux pieds. Reviens en marchant, récupère bien."]},
    {name:"Lancer explosif (geste de tir)", muscles:["Épaule","Tronc","Spécial hand"], steps:["Élastique ancré bas derrière toi, poignée en main, bras armé comme pour un tir.","Projette le bras vers l'avant vite et fort en tournant le buste. Reproduis ton geste de tir."]},
    {name:"Rotation tronc (woodchop)", muscles:["Obliques","Tronc"], steps:["Élastique ancré en hauteur d'un côté, mains jointes dessus.","Tire en diagonale vers la hanche opposée en tournant le buste. Fais les deux côtés."]}
  ]},
  {cat:"Gainage & cardio (HIIT)", items:[
    {name:"Gainage planche", muscles:["Sangle abdo"], steps:["Sur les avant-bras, corps parfaitement aligné, fessiers serrés.","Tiens la position (chrono). Ne creuse pas le bas du dos."]},
    {name:"Gainage latéral", muscles:["Obliques"], steps:["En appui sur un avant-bras, corps de côté bien aligné, hanche haute.","Tiens (chrono), puis change de côté."]},
    {name:"Relevé de jambes", muscles:["Abdos bas"], steps:["Allongé sur le dos, mains sous les fesses, jambes tendues.","Monte les jambes à la verticale puis redescends sans toucher le sol."]},
    {name:"Jumping jacks", muscles:["Cardio"], steps:["Sauts écart/serré bras-jambes."]},
    {name:"Montées de genoux", muscles:["Cardio"], steps:["Course sur place, genoux hauts."]},
    {name:"Mountain climbers", muscles:["Cardio","Gainage"], steps:["En planche, ramène les genoux vite."]},
    {name:"Burpees", muscles:["Cardio","Full body"], steps:["Squat → planche → pompe → saut."]}
  ]}
];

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

