/* Exercices (type A) du chapitre 17 de 3e « Grandeurs composées : vitesses et débits ».
   Un exercice par grande partie du cours (I. Produits et quotients, II. Vitesse moyenne, III. Débit, IV. Conversions).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : 90 = 90 km/h ; 1 h 30 min = 1h30 = 90 min = 1,5 h ; km/h = km.h-1 ; d/t = d ÷ t.
   Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb, prix, V, duree, heure, num, trouDuree, trouHeure, unite, formule, mot, route, cuve, chaine, KMH } = MJ.Vit;
  const C = MJ.CONTENT['3e/ch17'];

  const vraiFaux = v => mot(v ? ['vrai', 'vraie'] : ['faux', 'fausse']);
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const duo = (dessin, texte) => `<div class="sh-duo">${dessin}<div>${texte}</div></div>`;
  const vf = (L, pourquoi) => { const l = shuffle(L).slice(0, 3); return { consigne: 'Vrai ou faux ?', html: l.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: l.map(([, v]) => vraiFaux(v)), etiquettes: ['vrai', 'faux'], pourquoi }; };
  const AIDE = 'Tape un nombre. Tu peux écrire l’unité, mais ce n’est pas obligatoire.';
  const AIDE_D = 'Tape une durée avec son unité : 1 h 30 min, 1h30, 90 min…';
  const AIDE_U = 'Tape l’unité avec le clavier : « / » se lit « par », et m3 est accepté pour m³.';
  const PQ = { produit: mot(['produit', 'produits']), quotient: mot(['quotient', 'quotients']) };

  /* ================= Partie I : grandeurs produits et quotients ================= */
  const P1 = [
    () => ({ consigne: 'Complète les définitions.', html: 'Une grandeur {0} est obtenue en multipliant deux grandeurs.<br>Une grandeur {1} est obtenue en divisant deux grandeurs.<br>Une vitesse est une grandeur {2}.',
      trous: [PQ.produit, PQ.quotient, PQ.quotient], etiquettes: ['produit', 'quotient', 'somme'], pourquoi: 'On multiplie : produit. On divise : quotient. Une vitesse est une distance divisée par une durée.', taille: 9 }),
    () => { const L = shuffle([...shuffle([['le kWh (énergie)', 'produit'], ['le m² (aire)', 'produit'], ['les personnes-jours (travail)', 'produit']]).slice(0, 1), ...shuffle([['le €/kg (prix au kilo)', 'quotient'], ['le g/cm³ (masse volumique)', 'quotient'], ['le L/min (débit)', 'quotient'], ['le hab/km² (densité)', 'quotient']]).slice(0, 1), pick([['le Wh (énergie)', 'produit'], ['le m/s (vitesse)', 'quotient']])]);
      return { consigne: 'Grandeur produit ou grandeur quotient ?', html: L.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: L.map(([, r]) => PQ[r]), etiquettes: ['produit', 'quotient'], taille: 9, pourquoi: 'Le signe « / » se lit « par » et indique une division. Dans kWh ou m², les unités sont multipliées.' }; },
    () => { const [t, a, c, u] = pick([['Un prix au kilo', 'des euros', 'des kilos', '€/kg'], ['Une densité de population', 'des habitants', 'des km²', 'hab/km²'], ['Une masse volumique', 'des grammes', 'des cm³', 'g/cm³'], ['Une vitesse', 'des mètres', 'des secondes', 'm/s'], ['Un débit', 'des m³', 'des heures', 'm³/h']]);
      return { consigne: 'Quelle est l’unité ?', html: `${t} : on divise ${a} par ${c}.<br>Unité : {0}`, trous: [unite(u)], aide: AIDE_U, taille: 9, pourquoi: `On divise, donc l’unité s’écrit avec « / » : ${u}.` }; },
    () => { const p = pick([1.5, 2, 3, 2.5]), t = pick([2, 4, 6, 10]);
      return { consigne: 'Une énergie est un produit : puissance × durée.', html: `Le radiateur du QG a une puissance de ${nb(p)} kW. Il fonctionne pendant ${t} h.<br>Énergie consommée : {0} {1}`, trous: [num(p * t, 'kWh', { [p / t]: 'Une énergie est un produit : on multiplie.' }), unite('kWh')], aide: 'Tape le nombre, puis l’unité.', pourquoi: `${nb(p)} kW × ${t} h = ${nb(p * t)} kWh.` }; },
    () => { const p = pick([2, 4, 6]), [m, k] = pick([[30, .5], [15, .25], [90, 1.5]]);
      return { consigne: 'Attention à l’unité de la durée !', html: `Le four de Volt a une puissance de ${p} kW. Il chauffe pendant ${m} min.<br>${m} min = {0} h<br>Énergie consommée : {1} kWh`, trous: [num(k, 'h', { [m / 100]: 'On divise par 60, pas par 100.' }), num(p * k, 'kWh', { [p * m]: 'Convertis d’abord les minutes en heures.' })], aide: AIDE, pourquoi: `${m} ÷ 60 = ${nb(k)} h, et ${p} × ${nb(k)} = ${nb(p * k)} kWh.` }; },
    () => { const e = pick([4, 6, 8, 10, 20]), c = pick([.25, .2]);
      return { consigne: 'La facture d’électricité du QG.', html: `Énergie consommée : ${e} kWh. Prix : ${prix(c)} € le kWh.<br>Coût : {0} €`, trous: [num(e * c, '€')], aide: AIDE, pourquoi: `${e} × ${nb(c)} = ${prix(e * c)} €.` }; },
    () => { const k = pick([2, 3, 4, 5]), p = pick([2, 1.5, 2.5, 3]), f = pick(['pommes', 'cerises', 'tomates']);
      return { consigne: 'Un prix au kilo est un quotient.', html: `${k} kg de ${f} coûtent ${prix(k * p)} €.<br>Prix au kilo : {0} {1}`, trous: [num(p, '€/kg', { [k * k * p]: 'C’est un quotient : on divise le prix par la masse.' }), unite('€/kg')], aide: 'Tape le nombre, puis l’unité.', pourquoi: `${prix(k * p)} ÷ ${k} = ${prix(p)} €/kg.` }; },
    () => { const [n, r] = pick([['aluminium', 2.7], ['fer', 7.8], ['plomb', 11.3]]), v = pick([10, 100]);
      return { consigne: 'De quoi est fait le bouclier ?', html: `Un morceau du bouclier a une masse de ${nb(r * v)} g et un volume de ${v} cm³.<br>Masse volumique : {0} g/cm³<br>Aluminium : 2,7 g/cm³ ; fer : 7,8 g/cm³ ; plomb : 11,3 g/cm³. Il est en {1}.`, trous: [num(r, 'g/cm³'), mot([n])], aide: 'Tape un nombre, puis le nom du métal.', taille: 9, pourquoi: `${nb(r * v)} ÷ ${v} = ${nb(r)} g/cm³ : c’est du ${n}.`.replace('du aluminium', 'de l’aluminium') }; },
    () => { const s = pick([10, 20, 50]), d = pick([200, 300, 400, 150]);
      return { consigne: 'La densité de population de Turboville.', html: `Turboville compte ${nb(s * d)} habitants sur ${s} km².<br>Densité de population : {0} hab/km²`, trous: [num(d, 'hab/km²')], aide: AIDE, pourquoi: `${nb(s * d)} ÷ ${s} = ${d} hab/km².` }; },
    () => { const [a, j, c] = pick([[4, 5, 10], [6, 4, 8], [3, 8, 6], [5, 6, 10]]);
      return { consigne: 'Le travail se mesure en personnes-jours.', html: `Pour réparer le pont, ${a} héros travaillent ${j} jours.<br>Travail : {0} personnes-jours<br>Avec ${c} héros, il aurait fallu {1} jours.`, trous: [num(a * j, 'personnes-jours'), num(a * j / c, 'jours')], aide: AIDE, pourquoi: `${a} × ${j} = ${a * j} personnes-jours, et ${a * j} ÷ ${c} = ${nb(a * j / c)} jours.` }; },
    () => { const w = pick([1500, 2000, 500, 2400]), t = pick([2, 10]);
      return { consigne: 'Des watts aux kilowatts.', html: `Un aspirateur géant a une puissance de ${nb(w)} W.<br>${nb(w)} W = {0} kW<br>Énergie consommée en ${t} h : {1} kWh`, trous: [num(w / 1000, 'kW'), num(w * t / 1000, 'kWh')], aide: AIDE, pourquoi: `1 kW = 1 000 W, donc ${nb(w)} W = ${nb(w / 1000)} kW ; ${nb(w / 1000)} × ${t} = ${nb(w * t / 1000)} kWh.` }; },
    () => vf([['Une aire est une grandeur produit', true], ['Le kWh se calcule en divisant des kW par des heures', false], ['Un débit est une grandeur quotient', true], ['Le €/kg est une grandeur produit', false], ['« km/h » se lit « kilomètres par heure »', true], ['2 kW pendant 3 h, cela fait 5 kWh', false]], 'kWh = kW × h : c’est un produit, donc 2 kW × 3 h = 6 kWh. Le signe « / » annonce un quotient.')
  ];

  /* ================= Partie II : vitesse moyenne ================= */
  const TR = [[60, 5400], [45, 5400], [90, 5400], [75, 9000], [100, 9000], [20, 1800], [40, 1800], [15, 900], [20, 900], [60, 2700], [45, 2700], [90, 8100]];   // [km, s]
  const quiD = () => pick([['comete', 'Comète vole'], ['moto', 'La moto du QG roule'], ['police', 'La voiture de police roule'], ['helico', 'L’hélicoptère vole'], ['pompiers', 'Le camion des pompiers roule']]);
  const P2 = [
    () => ({ consigne: `Complète les trois formules : ${V('v')} vitesse, ${V('d')} distance, ${V('t')} durée.`, html: `${V('v')} = {0} &nbsp;&nbsp; ${V('d')} = {1} &nbsp;&nbsp; ${V('t')} = {2}`,
      trous: [formule('d ÷ t'), formule('v × t', ['t × v']), formule('d ÷ v')], etiquettes: shuffle(['d ÷ t', 'v × t', 'd ÷ v', 't ÷ d']), pourquoi: 'En km/h, on divise des km par des h : vitesse = distance ÷ durée. Les deux autres formules s’en déduisent.', taille: 7 }),
    () => { const t = pick([2, 3, 4, 5]), v = pick([60, 70, 80, 90, 120]), [img, n] = quiD();
      return { consigne: 'Calcule la vitesse moyenne.', html: duo(route({ d: `${v * t} km`, t: `${t} h`, img }), `${n} pendant ${t} h et parcourt ${v * t} km.<br>${V('v')} = {0} km/h`), trous: [num(v, 'km/h', { [v * t * t]: 'On divise la distance par la durée.' })], aide: AIDE, pourquoi: `${v * t} ÷ ${t} = ${v} km/h.` }; },
    () => { const [d, s] = pick(TR), [img, n] = quiD(), h = s / 3600;
      return { consigne: 'Convertis d’abord la durée en heures.', html: duo(route({ d: `${d} km`, t: duree(s), img }), `${n} : ${d} km en ${duree(s)}.<br>${duree(s)} = {0} h<br>${V('v')} = {1} km/h`), trous: [num(h, 'h', { [Math.floor(h) + s % 3600 / 6000]: 'Attention : 1 h = 60 min, pas 100.' }), num(d / h, 'km/h')], aide: AIDE, pourquoi: `${duree(s)} = ${nb(h)} h, et ${d} ÷ ${nb(h)} = ${nb(d / h)} km/h.` }; },
    () => { const [v, s] = pick([[80, 1800], [60, 900], [120, 900], [60, 5400], [40, 5400], [300, 8400], [90, 1200], [60, 4500], [100, 5400]]), h = s / 3600, [img, n] = quiD();
      return { consigne: 'Calcule la distance.', html: duo(route({ t: duree(s), v: `${v} km/h`, img }), `${n} à ${v} km/h pendant ${duree(s)}.<br>${V('d')} = {0} km`), trous: [num(v * h, 'km', { [v * s / 60]: 'La vitesse est en km/h : convertis la durée en heures.' })], aide: AIDE, pourquoi: s % 900 ? `En 1 h : ${v} km. En 20 min, le tiers : ${v / 3} km. Total pour ${duree(s)} : ${v * h} km.` : `${duree(s)} = ${nb(h)} h, et ${v} × ${nb(h)} = ${nb(v * h)} km.` }; },
    () => { const [d, v] = pick([[60, 40], [18, 24], [30, 60], [45, 60], [100, 40], [90, 60], [150, 60], [12, 60], [25, 100], [90, 40]]), s = d / v * 3600, [img, n] = quiD(), dec = d / v;
      return { consigne: 'Calcule la durée.', html: duo(route({ d: `${d} km`, v: `${v} km/h`, img }), `${n} à ${v} km/h.<br>Durée pour ${d} km : {0}`), trous: [trouDuree(s, { msgs: { [Math.round((Math.floor(dec) * 60 + (dec % 1) * 100) * 60)]: 'La partie décimale se multiplie par 60 pour avoir des minutes.', [v / d * 3600]: 'On divise la distance par la vitesse.' } })], aide: AIDE_D, taille: 11, pourquoi: `${V('t')} = ${d} ÷ ${v} = ${nb(dec)} h = ${duree(s)}.` }; },
    () => { const L = shuffle([[30, .5], [45, .75], [15, .25], [6, .1], [12, .2], [66, 1.1], [132, 2.2], [135, 2.25], [90, 1.5], [165, 2.75]]).slice(0, 2);
      return { consigne: 'Convertis en heures décimales.', html: L.map(([m], i) => `${duree(m * 60)} = {${i}} h`).join('<br>'), trous: L.map(([m, h]) => num(h, 'h', { [Math.floor(m / 60) + m % 60 / 100]: 'On divise les minutes par 60, pas par 100.' })), aide: AIDE, pourquoi: L.map(([m, h]) => `${m % 60} ÷ 60 = ${nb(m % 60 / 60)}, donc ${duree(m * 60)} = ${nb(h)} h`).join(' ; ') + '.' }; },
    () => { const L = shuffle([.4, 1.75, 3.05, 1.2, 2.1, .3, 1.5, 2.25]).slice(0, 2);
      return { consigne: 'Convertis en heures et minutes.', html: L.map((h, i) => `${nb(h)} h = {${i}}`).join('<br>'), trous: L.map(h => trouDuree(h * 3600, { hm: true, msgs: { [Math.round(Math.floor(h) * 3600 + (h % 1) * 6000)]: 'La partie décimale se multiplie par 60.' } })), aide: AIDE_D, taille: 11, pourquoi: L.map(h => `${nb(Math.round(h % 1 * 100) / 100)} × 60 = ${nb(Math.round(h % 1 * 60))}, donc ${nb(h)} h = ${duree(h * 3600)}`).join(' ; ') + '.' }; },
    () => { const t = pick([2, 3, 5, 6, 10]);
      return { consigne: 'L’orage sur Turboville.', html: `Le son se déplace à environ 340 m/s. Comète voit un éclair, puis entend le tonnerre ${t} s plus tard.<br>Distance de l’orage : {0} m, soit environ {1} km.`, trous: [num(340 * t, 'm'), num(340 * t / 1000, 'km', {}, { tol: .1 * t })], aide: 'Tape deux nombres. Pour les kilomètres, une valeur arrondie suffit.', pourquoi: `340 × ${t} = ${nb(340 * t)} m, soit ${nb(340 * t / 1000)} km.` }; },
    () => { const [a, c] = [pick([[6, 5400, 4], [9, 5400, 6], [5, 3600, 5]]), pick([[27, 2160, 45], [15, 1800, 30], [20, 1800, 40]])];
      return { consigne: 'Complète le tableau.', html: `<div class="sh-tab-wrap"><table class="sh-tab"><tr><th></th><th>Distance</th><th>Durée</th><th>Vitesse</th></tr><tr><th>Piéton</th><td>${a[0]} km</td><td>${duree(a[1])}</td><td>{0} km/h</td></tr><tr><th>Scooter</th><td>{1} km</td><td>${duree(c[1])}</td><td>${c[2]} km/h</td></tr></table></div>`, trous: [num(a[2], 'km/h'), num(c[0], 'km')], aide: AIDE, taille: 4, pourquoi: `Piéton : ${a[0]} ÷ ${nb(a[1] / 3600)} = ${a[2]} km/h. Scooter : ${c[2]} × ${nb(c[1] / 3600)} = ${c[0]} km.` }; },
    () => { const [h, d, v] = pick([[850, 45, 60], [570, 60, 40], [980, 30, 60], [605, 100, 80], [1000, 15, 60], [880, 90, 60]]), m = d / v * 60;
      return { consigne: 'À quelle heure arrive-t-elle ?', html: `Comète part à ${heure(h)}. Elle vole à ${v} km/h jusqu’à la gare, à ${d} km.<br>Durée du vol : {0}<br>Heure d’arrivée : {1}`, trous: [trouDuree(m * 60), trouHeure(h + m)], aide: 'Tape une durée (45 min), puis une heure (14 h 55).', taille: 10, pourquoi: `${d} ÷ ${v} = ${nb(d / v)} h = ${duree(m * 60)}, et ${heure(h)} + ${duree(m * 60)} = ${heure(h + m)}.` }; },
    () => { const [d, a, r, ta, tr, m] = pick([[60, 60, 30, 1, 2, 40], [120, 60, 40, 2, 3, 48], [30, 30, 15, 1, 2, 20]]);
      return { consigne: 'Un piège : la vitesse moyenne sur l’aller-retour.', html: `Le teckel va au port, à ${d} km, à ${a} km/h. Il revient à ${r} km/h.<br>Durée totale : {0}<br>Vitesse moyenne sur les ${2 * d} km : {1} km/h`, trous: [trouDuree((ta + tr) * 3600), num(m, 'km/h', { [(a + r) / 2]: 'On ne fait pas la moyenne des deux vitesses : divise la distance totale par la durée totale.' })], aide: 'Tape une durée (3 h), puis un nombre.', taille: 7, pourquoi: `Aller : ${ta} h ; retour : ${tr} h. ${2 * d} ÷ ${ta + tr} = ${m} km/h : il passe plus de temps à courir lentement.` }; },
    () => vf([['1,5 h = 1 h 50 min', false], ['0,25 h = 15 min', true], ['60 km en 30 min, c’est 120 km/h', true], ['À 90 km/h, on parcourt 1,5 km par minute', true], ['Avec d en m et t en s, la vitesse est en km/h', false], ['Pour calculer une durée, on fait v ÷ d', false]], '1,5 h = 1 h 30 min. À 90 km/h : 90 ÷ 60 = 1,5 km par minute. Durée = distance ÷ vitesse.')
  ];

  /* ================= Partie III : débit ================= */
  const P3 = [
    () => ({ consigne: `Complète les trois formules : ${V('D')} débit, ${V('V')} volume, ${V('t')} durée.`, html: `${V('D')} = {0} &nbsp;&nbsp; ${V('V')} = {1} &nbsp;&nbsp; ${V('t')} = {2}`,
      trous: [formule('V ÷ t'), formule('D × t', ['t × D']), formule('V ÷ D')], etiquettes: shuffle(['V ÷ t', 'D × t', 'V ÷ D', 't ÷ V']), pourquoi: 'En L/min, on divise des litres par des minutes : débit = volume ÷ durée.', taille: 7 }),
    () => { const t = pick([4, 5, 10, 20]), D = pick([10, 12, 15, 20, 25]);
      return { consigne: 'Calcule le débit.', html: duo(cuve({ V: `${D * t} L`, niveau: .85 }), `Aqua remplit ce réservoir de ${D * t} L en ${t} min.<br>${V('D')} = {0} L/min`), trous: [num(D, 'L/min')], aide: AIDE, pourquoi: `${D * t} ÷ ${t} = ${D} L/min.` }; },
    () => { const t = pick([6, 8, 10, 15]), D = pick([12, 10, 15, 20]);
      return { consigne: 'Calcule le volume.', html: duo(cuve({ D: `${D} L/min` }), `Le robinet coule pendant ${t} min.<br>${V('V')} = {0} L`), trous: [num(D * t, 'L')], aide: AIDE, pourquoi: `${D} × ${t} = ${D * t} L.` }; },
    () => { const D = pick([10, 15, 20, 30]), t = pick([6, 9, 12, 8]);
      return { consigne: 'Dans combien de temps ça déborde ?', html: duo(cuve({ V: `${D * t} L`, D: `${D} L/min` }), `La baignoire du QG contient ${D * t} L.<br>Elle est pleine au bout de {0}.`), trous: [trouDuree(t * 60)], aide: AIDE_D, taille: 9, pourquoi: `${D * t} ÷ ${D} = ${t} min.` }; },
    () => { const [v, D, m] = pick([[6, 20, 300], [3, 50, 60], [2, 20, 100], [3, 20, 150], [1, 50, 20], [6, 100, 60], [9, 50, 180]]);
      return { consigne: 'Des mètres cubes et des litres.', html: duo(cuve({ V: `${v} m³`, D: `${D} L/min` }), `${v} m³ = {0} L<br>Durée du remplissage : {1}`), trous: [num(v * 1000, 'L', { [v * 100]: '1 m³ = 1 000 L.' }), trouDuree(m * 60)], aide: 'Tape un nombre, puis une durée avec son unité.', taille: 9, pourquoi: `${v} m³ = ${nb(v * 1000)} L, et ${nb(v * 1000)} ÷ ${D} = ${m} min${m >= 60 ? ` = ${duree(m * 60)}` : ''}.` }; },
    () => { const [m, D] = pick([[4500, 25], [3000, 50], [600, 10], [1200, 20], [6000, 100]]), s = m / D;
      return { consigne: 'Un débit de données.', html: `Volt télécharge les plans du Professeur Bouchon : ${nb(m)} Mo, avec un débit de ${D} Mo/s.<br>Durée du téléchargement : {0}`, trous: [trouDuree(s)], aide: AIDE_D, taille: 9, pourquoi: `${nb(m)} ÷ ${D} = ${s} s${s >= 60 ? ` = ${duree(s)}` : ''}.` }; },
    () => { const D = pick([2, 3, 5, 10]), h = pick([1, 2]);
      return { consigne: 'La fontaine de la mairie.', html: `La fontaine a un débit de ${D} L/min.<br>Volume écoulé en ${h} h : {0} L`, trous: [num(D * 60 * h, 'L', { [D * h]: 'Le débit est en litres par minute : convertis les heures en minutes.' })], aide: AIDE, pourquoi: `${h} h = ${60 * h} min, et ${D} × ${60 * h} = ${D * 60 * h} L.` }; },
    () => { const [a, c, t] = pick([[20, 30, 4], [10, 15, 8], [40, 20, 5], [15, 25, 10]]);
      return { consigne: 'Deux lances en même temps : les débits s’ajoutent.', html: `Aqua ouvre deux lances : ${a} L/min et ${c} L/min.<br>Débit total : {0} L/min<br>Durée pour verser ${(a + c) * t} L : {1}`, trous: [num(a + c, 'L/min'), trouDuree(t * 60)], aide: 'Tape un nombre, puis une durée avec son unité.', taille: 8, pourquoi: `${a} + ${c} = ${a + c} L/min, et ${(a + c) * t} ÷ ${a + c} = ${t} min.` }; },
    () => { const f = pick([.5, 2, 1.5]), j = 10;
      return { consigne: 'Le robinet qui fuit.', html: `Un robinet perd ${nb(f)} L par heure.<br>Volume perdu en un jour : {0} L<br>Volume perdu en ${j} jours : {1} L`, trous: [num(f * 24, 'L'), num(f * 24 * j, 'L')], aide: AIDE, pourquoi: `${nb(f)} × 24 = ${nb(f * 24)} L par jour, et ${nb(f * 24)} × ${j} = ${nb(f * 24 * j)} L.` }; },
    () => { const [t, a, c] = pick([[8, 12, 7], [10, 12, 8], [5, 12, 6], [10, 15, 9]]);
      return { consigne: 'Un pommeau de douche économique.', html: `La douche de Comète dure ${t} min avec un débit de ${a} L/min.<br>Volume utilisé : {0} L<br>Avec un pommeau à ${c} L/min, elle économise {1} L.`, trous: [num(a * t, 'L'), num((a - c) * t, 'L', { [c * t]: 'C’est le volume utilisé : on demande le volume économisé.' })], aide: AIDE, pourquoi: `${a} × ${t} = ${a * t} L ; ${c} × ${t} = ${c * t} L ; ${a * t} − ${c * t} = ${(a - c) * t} L.` }; },
    () => { const [a, c, u] = pick([['des m³', 'des heures', 'm³/h'], ['des litres', 'des secondes', 'L/s'], ['des Mo', 'des secondes', 'Mo/s'], ['des litres', 'des minutes', 'L/min']]);
      return { consigne: 'Quelle est l’unité du débit ?', html: `On divise ${a} par ${c}. Unité : {0}`, trous: [unite(u)], aide: AIDE_U, taille: 8, pourquoi: `« ${u} » : ${a.replace('des ', '')} par ${c.replace('des ', '').replace(/s$/, '')}.` }; },
    () => vf([['1 m³ = 1 000 L', true], ['1 m³ = 100 L', false], ['Débit = volume × durée', false], ['Un débit se mesure en L/min', true], ['Si le débit double, la durée de remplissage double', false], ['Si le débit double, la durée de remplissage est divisée par 2', true]], 'Débit = volume ÷ durée. Un débit deux fois plus grand remplit deux fois plus vite.')
  ];

  /* ================= Partie IV : conversions ================= */
  const P4 = [
    () => ({ consigne: 'Complète la règle de conversion.', html: 'Des km/h aux m/s : on {0} par {1}.<br>Des m/s aux km/h : on {2} par {3}.', trous: [mot(['divise', 'diviser']), num(3.6, null, { 60: '1 km/h, c’est 1 000 m en 3 600 s.' }), mot(['multiplie', 'multiplier']), num(3.6, null, { 60: '1 km/h, c’est 1 000 m en 3 600 s.' })], etiquettes: ['divise', 'multiplie', '3,6', '60'], taille: 9, pourquoi: '1 km/h = 1 000 m en 3 600 s = 1/3,6 m/s.' }),
    () => { const [a, c] = shuffle(KMH).slice(0, 2);
      return { consigne: 'Convertis en m/s.', html: `${a[0]} km/h = {0} m/s<br>${c[0]} km/h = {1} m/s`, trous: [a, c].map(([k, m]) => num(m, 'm/s', { [k * 3.6]: 'Divise par 3,6 au lieu de multiplier.' })), aide: AIDE, pourquoi: `${a[0]} ÷ 3,6 = ${a[1]} et ${c[0]} ÷ 3,6 = ${c[1]}. Astuce : 36 km/h = 10 m/s.` }; },
    () => { const [a, c] = shuffle(KMH).slice(0, 2);
      return { consigne: 'Convertis en km/h.', html: `${a[1]} m/s = {0} km/h<br>${c[1]} m/s = {1} km/h`, trous: [a, c].map(([k, m]) => num(k, 'km/h', { [m / 3.6]: 'Multiplie par 3,6 au lieu de diviser.' })), aide: AIDE, pourquoi: `${a[1]} × 3,6 = ${a[0]} et ${c[1]} × 3,6 = ${c[0]}. Astuce : 10 m/s = 36 km/h.` }; },
    () => { const [k, m] = pick(KMH.slice(0, 6));
      return { consigne: 'Complète la chaîne de conversion.', html: chaine([`${k} km en 1 h`, '{0} m en {1} s', '{2} m en 1 s']), trous: [num(k * 1000, 'm'), num(3600, 's', { 60: 'Il y a 60 s dans une minute, et 60 min dans une heure.' }), num(m, 'm')], aide: AIDE, taille: 6, pourquoi: `${k} km = ${nb(k * 1000)} m ; 1 h = 3 600 s ; ${nb(k * 1000)} ÷ 3 600 = ${m}. Donc ${k} km/h = ${m} m/s.` }; },
    () => { const D = pick([10, 5, 20, 50, 12, 15]);
      return { consigne: 'Des L/min aux m³/h.', html: chaine([`${D} L en 1 min`, '{0} L en 1 h', '{1} m³ en 1 h']), trous: [num(D * 60, 'L', { [D * 3.6]: '1 h = 60 min : on multiplie par 60.' }), num(D * .06, 'm³', { [D * .6]: '1 m³ = 1 000 L.' })], aide: AIDE, pourquoi: `${D} × 60 = ${D * 60} L/h, et ${D * 60} ÷ 1 000 = ${nb(D * .06)} m³/h.` }; },
    () => { const l = pick([2, 3, 5, .5]), m = pick([180, 60, 240, 300]);
      return { consigne: 'Des secondes aux minutes.', html: `${nb(l)} L/s = {0} L/min<br>${m} L/min = {1} L/s`, trous: [num(l * 60, 'L/min', { [l / 60]: 'En une minute, il coule 60 fois plus d’eau qu’en une seconde.' }), num(m / 60, 'L/s')], aide: AIDE, pourquoi: `1 min = 60 s : ${nb(l)} × 60 = ${nb(l * 60)}, et ${m} ÷ 60 = ${m / 60}.` }; },
    () => { const [n, m, x, k] = pick([['Un guépard', 30, 'une voiture', 110], ['Comète', 40, 'la moto', 130], ['Le teckel', 15, 'un scooter', 45], ['L’hélicoptère', 50, 'un train', 200]]), c = m * 3.6, plus = c > k;
      return { consigne: 'Qui est le plus rapide ? Convertis pour comparer.', html: `${n} : ${m} m/s = {0} km/h. ${x.charAt(0).toUpperCase() + x.slice(1)} : ${k} km/h.<br>Le plus rapide est : {1}`, trous: [num(c, 'km/h'), mot([(plus ? n : x).toLowerCase()])], etiquettes: shuffle([nb(c), n.toLowerCase().replace('comète', 'Comète'), x, nb(k + m)]), taille: 14, pourquoi: `${m} × 3,6 = ${nb(c)} km/h, ${plus ? 'plus' : 'moins'} que ${k} km/h.` }; },
    () => { const [v, r] = pick([[6, 15], [12, 6], [3, 6], [6, 3]]);
      return { consigne: 'Turbo l’escargot, héros très lent.', html: duo('<img class="sh-img" src="img/heros/escargot.png" alt="Un escargot">', `Il avance de ${v} m en 1 h.<br>Vitesse : {0} m/min<br>Durée pour traverser un jardin de ${r} m : {1}`), trous: [num(v / 60, 'm/min'), trouDuree(r / v * 3600)], aide: 'Tape un nombre, puis une durée avec son unité.', taille: 9, pourquoi: `${v} ÷ 60 = ${nb(v / 60)} m/min, et ${r} ÷ ${v} = ${nb(r / v)} h = ${duree(r / v * 3600)}.` }; },
    () => { const [n, r] = pick([['l’aluminium', 2.7], ['l’or', 19.3], ['l’eau', 1], ['le fer', 7.8]]);
      return { consigne: 'Une masse volumique.', html: `Pour ${n} : ${nb(r)} g/cm³ = {0} kg/m³`, trous: [num(r * 1000, 'kg/m³', { [r / 1000]: 'C’est l’inverse : 1 m³ contient 1 000 000 cm³.' })], aide: 'Rappel : 1 m³ = 1 000 000 cm³ et 1 kg = 1 000 g.', taille: 7, pourquoi: `1 m³ = 1 000 000 cm³, donc ${nb(r * 1e6)} g = ${nb(r * 1000)} kg : on multiplie par 1 000.` }; },
    () => { const [k, m] = pick([[90, 25], [72, 20], [54, 15], [108, 30], [36, 10]]), s = pick([2, 3, 4]);
      return { consigne: 'Le téléphone au volant.', html: `Un conducteur roule à ${k} km/h et regarde son téléphone pendant ${s} s.<br>${k} km/h = {0} m/s<br>Distance parcourue « à l’aveugle » : {1} m`, trous: [num(m, 'm/s'), num(m * s, 'm', { [k * s]: 'La durée est en secondes : utilise la vitesse en m/s.' })], aide: AIDE, pourquoi: `${k} ÷ 3,6 = ${m} m/s, et ${m} × ${s} = ${m * s} m.` }; },
    () => { const [k, r] = pick([[60, 1], [90, 1.5], [120, 2], [30, .5], [300, 5]]);
      return { consigne: 'Des km/h aux km/min.', html: `${k} km/h = {0} km/min<br>En 10 min, on parcourt {1} km.`, trous: [num(r, 'km/min', { [k / 3.6]: 'Ici, on veut des km par minute : divise par 60.' }), num(10 * r, 'km')], aide: AIDE, pourquoi: `${k} ÷ 60 = ${nb(r)} km par minute, donc ${nb(10 * r)} km en 10 min.` }; },
    () => vf([['36 km/h = 10 m/s', true], ['10 m/s, c’est plus rapide que 40 km/h', false], ['1 m/s est plus rapide que 1 km/h', true], ['Des km/h aux m/s, on multiplie par 3,6', false], ['60 L/min = 1 L/s', true], ['1 h = 3 600 s', true], ['1 L/s = 3,6 m³/h', true]], '10 m/s = 36 km/h et 1 m/s = 3,6 km/h. Des km/h aux m/s, on divise par 3,6. 1 L/s = 3 600 L/h = 3,6 m³/h.')
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };
  C.aideSaisie = AIDE;
})(window.MJ);
