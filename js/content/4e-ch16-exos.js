/* Exercices (type A) du chapitre 16 de 4e « Vitesses, débits et grandeurs composées » : un exercice par partie de la leçon
   (I. Vitesse moyenne, II. Convertir des vitesses, III. Autres grandeurs composées). Calculs simples, à faire de tête.
   Écritures acceptées : 15 = 15 km/h ; 1 h 24 min = 1h24 = 84 min = 1,4 h ; km/h = km par heure ; d/t = d ÷ t ; m3 = m³. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { nb, prix, V, duree, num, trouDuree, unite, formule, mot, chaine } = MJ.Vit;
  const { route, citerne, col, TRAJETS, h10, DEC, ecrire, OBJETS } = MJ.Velo;
  const C = MJ.CONTENT['4e/ch16'];

  const serie = (gens, n) => { const out = []; let sac = []; while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); } return out; };
  const duo = (dessin, texte) => `<div class="vl-duo">${dessin}<div>${texte}</div></div>`;
  const photo = (n, alt) => `<img class="vl-img" src="img/velo/${n}.png" alt="${alt}">`;
  const vf = (L, pourquoi) => { const l = shuffle(L).slice(0, 3); return { consigne: 'Vrai ou faux ?', html: l.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: l.map(([, v]) => mot(v ? ['vrai', 'vraie'] : ['faux', 'fausse'])), etiquettes: ['vrai', 'faux'], pourquoi }; };
  const AIDE = 'Tape un nombre. Tu peux écrire l’unité, mais ce n’est pas obligatoire.';
  const AIDE_D = 'Tape une durée avec son unité : 1 h 24 min, 1h24, 84 min…';
  const COUREURS = ['cycliste', 'cycliste2', 'cycliste3', 'cycliste4'];
  const VMOY = 'On ne fait pas la moyenne des deux vitesses : divise la distance totale par la durée totale.';
  const minutes = L => TRAJETS.filter(x => L.includes(x[1]));

  /* ================= Partie I : vitesse moyenne ================= */
  const P1 = [
    () => ({ consigne: `Complète les trois formules : ${V('v')} vitesse, ${V('d')} distance, ${V('t')} durée.`, html: `${V('v')} = {0} &nbsp;&nbsp; ${V('d')} = {1} &nbsp;&nbsp; ${V('t')} = {2}`,
      trous: [formule('d ÷ t'), formule('v × t', ['t × v']), formule('d ÷ v')], etiquettes: shuffle(['d ÷ t', 'v × t', 'd ÷ v', 't ÷ d']), taille: 7, pourquoi: 'En km/h, on divise des km par des h. Les deux autres formules s’en déduisent.' }),
    () => { const t = pick([2, 3, 4]), v = pick([15, 20, 25, 30]);
      return { consigne: 'Calcule la vitesse moyenne.', html: duo(route({ d: `${v * t} km`, t: `${t} h`, img: pick(COUREURS) }), `Zoé parcourt ${v * t} km en ${t} h.<br>${V('v')} = {0} km/h`), trous: [num(v, 'km/h', { [v * t * t]: 'On divise la distance par la durée.' })], aide: AIDE, pourquoi: `${v * t} ÷ ${t} = ${v} km/h.` }; },
    () => { const [d, m, v] = pick(minutes([30, 90, 150]));
      return { consigne: 'Convertis d’abord la durée en heures.', html: duo(route({ d: `${d} km`, t: duree(m * 60), img: pick(COUREURS) }), `${duree(m * 60)} = {0} h<br>${V('v')} = {1} km/h`), trous: [num(m / 60, 'h', { [Math.floor(m / 60) + m % 60 / 100]: 'On divise les minutes par 60, pas par 100.' }), num(v, 'km/h')], aide: AIDE, pourquoi: `${duree(m * 60)} = ${h10(m)} h, et ${d} ÷ ${h10(m)} = ${v} km/h.` }; },
    () => { const [d, m, v] = pick(minutes([30, 45, 15, 90]));
      return { consigne: 'Calcule la distance.', html: duo(route({ t: duree(m * 60), v: `${v} km/h`, img: pick(COUREURS) }), `Un coureur roule ${duree(m * 60)} à ${v} km/h.<br>${V('d')} = {0} km`), trous: [num(d, 'km', { [v * m]: 'La vitesse est en km/h : convertis la durée en heures.' })], aide: AIDE, pourquoi: `${duree(m * 60)} = ${h10(m)} h, et ${v} × ${h10(m)} = ${d} km.` }; },
    () => { const [d, m, v] = pick(minutes([30, 90, 72, 36, 84, 45]));
      return { consigne: 'Calcule la durée.', html: duo(route({ d: `${d} km`, v: `${v} km/h`, img: pick(COUREURS) }), `${V('t')} = ${d} ÷ ${v} = {0} h<br>En heures et minutes : {1}`), trous: [num(m / 60, 'h'), trouDuree(m * 60, { hm: true, msgs: { [Math.round((Math.floor(m / 60) * 60 + m % 60 / 60 * 100) * 60)]: 'La partie décimale se multiplie par 60 pour avoir des minutes.' } })], aide: 'Tape un nombre, puis une durée comme 1 h 24 min.', taille: 10, pourquoi: `${d} ÷ ${v} = ${h10(m)} h = ${duree(m * 60)}.` }; },
    () => { const L = shuffle(DEC).slice(0, 2).map(([f, m]) => [rand(0, 2), f, m]);
      return { consigne: 'Écris ces durées en heures, avec un nombre décimal.', html: L.map(([H, , m], i) => `${ecrire(H, m)} = {${i}} h`).join('<br>'), trous: L.map(([H, f, m]) => num(H + f, 'h', { [H + m / 100]: 'On divise les minutes par 60, pas par 100.' })), aide: AIDE, pourquoi: L.map(([H, f, m]) => `${m} ÷ 60 = ${nb(f)}, donc ${ecrire(H, m)} = ${nb(H + f)} h`).join(' ; ') + '.' }; },
    () => { const L = shuffle(DEC).slice(0, 2).map(([f, m]) => [rand(0, 2), f, m]);
      return { consigne: 'Écris ces durées en heures et minutes.', html: L.map(([H, f], i) => `${nb(H + f)} h = {${i}}`).join('<br>'), trous: L.map(([H, f, m]) => trouDuree(H * 3600 + m * 60, { hm: H > 0, msgs: { [Math.round(H * 3600 + f * 6000)]: 'La partie décimale se multiplie par 60.' } })), aide: AIDE_D, taille: 11, pourquoi: L.map(([H, f, m]) => `${nb(f)} × 60 = ${m}, donc ${nb(H + f)} h = ${ecrire(H, m)}`).join(' ; ') + '.' }; },
    () => { const [d, a, b, m1, m2, v] = pick([[12, 12, 36, 60, 20, 18], [10, 10, 30, 60, 20, 15], [30, 15, 30, 120, 60, 20], [12, 12, 24, 60, 30, 16], [18, 12, 36, 90, 30, 18]]), T = m1 + m2;
      return { consigne: 'La moyenne piège : le col.', html: `${col({ d: `${d} km`, v1: `${a} km/h`, v2: `${b} km/h` })}Durée totale : {0}<br>Vitesse moyenne sur les ${2 * d} km : {1} km/h`, trous: [trouDuree(T * 60), num(v, 'km/h', { [(a + b) / 2]: VMOY })], aide: 'Tape une durée avec son unité, puis un nombre.', taille: 9, pourquoi: `Montée : ${duree(m1 * 60)}. Descente : ${duree(m2 * 60)}. ${2 * d} km en ${duree(T * 60)}, c’est ${v} km/h : le cycliste passe plus de temps dans la montée.` }; },
    () => vf([['1,4 h = 1 h 40 min', false], ['0,5 h = 30 min', true], ['1 h 15 min = 1,25 h', true], ['0,2 h = 20 min', false], ['15 km en 30 min, c’est 30 km/h', true], ['Durée = vitesse ÷ distance', false], ['Avec des mètres et des secondes, la vitesse est en m/s', true]], '0,4 h = 24 min et 0,2 h = 12 min : on multiplie par 60. Durée = distance ÷ vitesse.'),
    () => { const [d1, h1, v1] = pick([[150, 2, 75], [60, 3, 20], [90, 2, 45]]), [m, s, v2] = pick([[400, 50, 8], [100, 10, 10], [300, 60, 5]]), [d3, m3, v3] = pick([[36, 90, 24], [10, 30, 20], [15, 45, 20]]);
      return { consigne: 'Complète le tableau.', html: `<div class="vl-tab-wrap"><table class="vl-tab"><tr><th>Distance</th><td>${d1} km</td><td>${m} m</td><td>{2} km</td></tr><tr><th>Durée</th><td>${h1} h</td><td>${s} s</td><td>${duree(m3 * 60)}</td></tr><tr><th>Vitesse</th><td>{0} km/h</td><td>{1} m/s</td><td>${v3} km/h</td></tr></table></div>`, trous: [num(v1, 'km/h'), num(v2, 'm/s'), num(d3, 'km')], aide: AIDE, taille: 3, pourquoi: `${d1} ÷ ${h1} = ${v1} ; ${m} ÷ ${s} = ${v2} ; ${v3} × ${h10(m3)} = ${d3}.` }; }
  ];

  /* ================= Partie II : convertir des vitesses ================= */
  const KMH = [[18, 5], [36, 10], [54, 15], [72, 20], [90, 25], [108, 30]];
  const P2 = [
    () => ({ consigne: 'Complète la règle.', html: 'Des km/h aux m/s : on {0} par {1}.<br>Des m/s aux km/h : on {2} par {3}.', trous: [mot(['divise', 'diviser']), num(3.6), mot(['multiplie', 'multiplier']), num(3.6)], etiquettes: shuffle(['divise', 'multiplie', '3,6', '60']), taille: 9, pourquoi: '1 km/h, c’est 1 000 m en 3 600 s : on divise par 3,6.' }),
    () => { const [k, m] = pick(KMH);
      return { consigne: 'Complète la chaîne de conversion.', html: chaine([`${k} km en 1 h`, '{0} m en {1} s', '{2} m en 1 s']), trous: [num(k * 1000, 'm', { [k * 100]: '1 km = 1 000 m.' }), num(3600, 's', { 60: 'Il y a 60 s dans une minute, et 60 min dans une heure.' }), num(m, 'm')], aide: AIDE, taille: 6, pourquoi: `${nb(k * 1000)} ÷ 3 600 = ${m}. Donc ${k} km/h = ${m} m/s.` }; },
    () => { const L = shuffle(KMH).slice(0, 2);
      return { consigne: 'Convertis en m/s.', html: L.map(([k], i) => `${k} km/h = {${i}} m/s`).join('<br>'), trous: L.map(([k, m]) => num(m, 'm/s', { [k * 3.6]: 'Des km/h aux m/s, on divise par 3,6.' })), aide: AIDE, pourquoi: L.map(([k, m]) => `${k} ÷ 3,6 = ${m}`).join(' ; ') + '. Repère : 36 km/h = 10 m/s.' }; },
    () => { const L = shuffle(KMH).slice(0, 2);
      return { consigne: 'Convertis en km/h.', html: L.map(([, m], i) => `${m} m/s = {${i}} km/h`).join('<br>'), trous: L.map(([k, m]) => num(k, 'km/h', { [m / 3.6]: 'Des m/s aux km/h, on multiplie par 3,6.', [m * 60]: 'C’est le nombre de mètres par minute.' })), aide: AIDE, pourquoi: L.map(([k, m]) => `${m} × 3,6 = ${k}`).join(' ; ') + '. Repère : 10 m/s = 36 km/h.' }; },
    () => { const [n, img, m, s, k] = pick([['Le guépard', 'guepard', 300, 10, 108], ['Le guépard', 'guepard', 250, 10, 90], ['L’autruche', 'autruche', 200, 10, 72], ['Le lièvre', 'lievre', 150, 10, 54]]), v = m / s;
      return { consigne: 'De la course à la vitesse.', html: duo(photo(img, n), `${n} court ${m} m en ${s} s.<br>Vitesse : {0} m/s, soit {1} km/h`), trous: [num(v, 'm/s'), num(k, 'km/h')], aide: AIDE, pourquoi: `${m} ÷ ${s} = ${v} m/s, et ${v} × 3,6 = ${k} km/h.` }; },
    () => { const [km, min] = pick([[1, 1], [2, 1], [1, 2], [5, 10], [3, 6], [1, 3], [7, 10]]), k = km * 60 / min;
      return { consigne: 'Des minutes à l’heure.', html: `Le lièvre parcourt ${km} km en ${min} min.<br>En 1 h, à cette allure, il ferait {0} km.<br>Sa vitesse est {1} km/h.`, trous: [num(k, 'km'), num(k, 'km/h')], aide: AIDE, pourquoi: `1 h = 60 min = ${nb(60 / min)} × ${min} min, donc ${km} × ${nb(60 / min)} = ${k} km en 1 h.` }; },
    () => { const [k, m] = pick([[4.5, 75], [6, 100], [3, 50], [12, 200], [30, 500], [18, 300]]);
      return { consigne: 'Des km/h aux m/min.', html: chaine([`${nb(k)} km en 1 h`, '{0} m en 60 min', '{1} m en 1 min']), trous: [num(k * 1000, 'm'), num(m, 'm', { [k / 3.6]: 'Ici, on veut des mètres par minute : divise par 60.' })], aide: AIDE, taille: 6, pourquoi: `${nb(k * 1000)} ÷ 60 = ${m}. Donc ${nb(k)} km/h = ${m} m/min.` }; },
    () => { const [a, m, b, k] = pick([['guépard', 25, 'autruche', 70], ['lièvre', 15, 'autruche', 70], ['cycliste', 10, 'lièvre', 50], ['autruche', 20, 'lièvre', 60], ['cycliste', 15, 'girafe', 50]]), c = m * 3.6;
      return { consigne: 'Qui est le plus rapide ? Convertis pour comparer.', html: `${a.charAt(0).toUpperCase() + a.slice(1)} : ${m} m/s = {0} km/h. ${b.charAt(0).toUpperCase() + b.slice(1)} : ${k} km/h.<br>Le plus rapide des deux : {1}`, trous: [num(c, 'km/h'), mot([c > k ? a : b])], etiquettes: shuffle([nb(c), a, b, nb(m * 6)]), taille: 10, pourquoi: `${m} × 3,6 = ${nb(c)} km/h, ${c > k ? 'plus' : 'moins'} que ${k} km/h.` }; },
    () => { const s = pick([2, 3, 5, 6, 10]);
      return { consigne: 'L’orage approche de la course.', html: `Le son parcourt environ 340 m par seconde. Tom entend le tonnerre ${s} s après avoir vu l’éclair.<br>Distance de l’orage : {0} m`, trous: [num(340 * s, 'm', { [340 / s]: 'Distance = vitesse × durée.' })], aide: AIDE, taille: 6, pourquoi: `340 × ${s} = ${nb(340 * s)} m.` }; },
    () => vf([['36 km/h = 10 m/s', true], ['10 m/s, c’est plus lent que 30 km/h', false], ['1 m/s est plus rapide que 1 km/h', true], ['Des km/h aux m/s, on multiplie par 3,6', false], ['1 km en 1 min, c’est 60 km/h', true], ['1 h = 3 600 s', true], ['1 h = 360 s', false]], '10 m/s = 36 km/h et 1 m/s = 3,6 km/h. Des km/h aux m/s, on divise par 3,6. 1 h = 60 × 60 = 3 600 s.')
  ];

  /* ================= Partie III : autres grandeurs composées ================= */
  const P3 = [
    () => ({ consigne: 'Complète les définitions.', html: 'Une grandeur {0} s’obtient en divisant deux grandeurs.<br>Une grandeur {1} s’obtient en multipliant deux grandeurs.<br>Un débit est une grandeur {2}.', trous: [mot(['quotient', 'quotients']), mot(['produit', 'produits']), mot(['quotient', 'quotients'])], etiquettes: ['quotient', 'produit', 'somme'], taille: 9, pourquoi: 'Débit = volume ÷ durée : c’est un quotient. Une énergie est un produit.' }),
    () => { const t = pick([3, 5, 6, 10]), D = pick([50, 100, 150, 20]);
      return { consigne: 'Calcule le débit.', html: duo(citerne({ V: `${nb(D * t)} L`, t: `${t} min`, niveau: .8 }), `Une pompe vide ${nb(D * t)} L en ${t} min.<br>Débit : {0} L/min`), trous: [num(D, 'L/min', { [D * t * t]: 'Débit = volume ÷ durée.' })], aide: AIDE, pourquoi: `${nb(D * t)} ÷ ${t} = ${D} L/min.` }; },
    () => { const D = pick([10, 12, 15]), t = pick([4, 5, 6, 10]);
      return { consigne: 'La douche après l’étape.', html: duo(citerne({ D: `${D} L/min`, t: `${t} min`, niveau: .4 }), `La douche dure ${t} min.<br>Eau utilisée : {0} L`), trous: [num(D * t, 'L')], aide: AIDE, pourquoi: `${D} × ${t} = ${D * t} L.` }; },
    () => { const D = pick([10, 15, 20]), t = pick([6, 8, 10, 12]);
      return { consigne: 'En combien de temps ?', html: duo(citerne({ V: `${D * t} L`, D: `${D} L/min` }), `On remplit la citerne du ravitaillement.<br>Durée : {0}`), trous: [trouDuree(t * 60)], aide: 'Tape une durée avec son unité, par exemple 7 min.', taille: 9, pourquoi: `${D * t} ÷ ${D} = ${t} min.` }; },
    () => { const D = pick([50, 100, 150, 200]);
      return { consigne: 'Convertis un débit.', html: chaine([`${D} L en 1 min`, '{0} L en 1 h', '{1} m³ en 1 h']), trous: [num(D * 60, 'L', { [D * 3.6]: '1 h = 60 min : on multiplie par 60.' }), num(D * .06, 'm³', { [D * .6]: '1 m³ = 1 000 L.' })], aide: AIDE, taille: 6, pourquoi: `${D} × 60 = ${nb(D * 60)} L, et ${nb(D * 60)} L = ${nb(D * .06)} m³. Le débit est ${nb(D * .06)} m³/h.` }; },
    () => { const D = pick([2, 3, 5, 10]);
      return { consigne: 'Le débit de la rivière.', html: chaine([`${D} m³ en 1 s`, '{0} L en 1 s', '{1} L en 1 min']), trous: [num(D * 1000, 'L', { [D * 100]: '1 m³ = 1 000 L.' }), num(D * 60000, 'L')], aide: AIDE, taille: 7, pourquoi: `1 m³ = 1 000 L, puis ${nb(D * 1000)} × 60 = ${nb(D * 60000)} L/min.` }; },
    () => { const o = pick(OBJETS), [m, v] = pick(o.L.filter(([m, v]) => (m * 1000 / v) % 10 === 0)), r = m / v, f = r < 1;
      return { consigne: 'Flotte ou coule ? L’eau a une masse volumique de 1 g/cm³.', html: duo(photo(o.img, o.nom), `Masse : ${m} g. Volume : ${v} cm³.<br>Masse volumique : {0} g/cm³<br>Dans l’eau, il {1}.`.replace('il {1}', `${/^une/.test(o.nom) ? 'elle' : 'il'} {1}`)), trous: [num(r, 'g/cm³', { [v / m]: 'On divise la masse par le volume.' }), mot([f ? 'flotte' : 'coule'])], aide: 'Tape un nombre, puis « flotte » ou « coule ».', taille: 7, pourquoi: `${m} ÷ ${v} = ${nb(r)} g/cm³, ${f ? 'moins' : 'plus'} que 1 g/cm³ : ${/^une/.test(o.nom) ? 'elle' : 'il'} ${f ? 'flotte' : 'coule'}.` }; },
    () => { const [v, m, r, n] = pick([[.2, 130, 650, 'bois'], [2, 1300, 650, 'bois'], [.5, 350, 700, 'bois'], [.1, 270, 2700, 'pierre']]);
      return { consigne: 'Calcule la masse volumique.', html: `Un bloc de ${n} de ${nb(v)} m³ pèse ${nb(m)} kg.<br>Masse volumique : {0} {1}`, trous: [num(r, 'kg/m³', { [m * v]: 'C’est un quotient : on divise la masse par le volume.' }), unite('kg/m³')], aide: 'Tape le nombre, puis l’unité (m3 est accepté pour m³).', taille: 7, pourquoi: `${nb(m)} ÷ ${nb(v)} = ${nb(r)} kg/m³.` }; },
    () => { const p = pick([500, 1500, 2000, 2500]), t = pick([2, 4]);
      return { consigne: 'Une énergie est un produit : puissance × durée.', html: `Un radiateur de ${nb(p)} W fonctionne ${t} h.<br>${nb(p)} W = {0} kW<br>Énergie : {1} kWh`, trous: [num(p / 1000, 'kW', { [p / 100]: '1 kW = 1 000 W.' }), num(p / 1000 * t, 'kWh', { [p * t]: 'Pour avoir des kWh, utilise la puissance en kW.' })], aide: AIDE, pourquoi: `${nb(p)} W = ${nb(p / 1000)} kW, et ${nb(p / 1000)} × ${t} = ${nb(p / 1000 * t)} kWh.` }; },
    () => { const e = pick([3, 5, 10, 20]);
      return { consigne: 'La facture d’électricité.', html: `La sono de l’arrivée a consommé ${e} kWh. Le kWh coûte 0,20 €.<br>Coût : {0} €`, trous: [num(e * .2, '€', { [e / .2]: 'On multiplie le nombre de kWh par le prix d’un kWh.' })], aide: AIDE, pourquoi: `${e} × 0,20 = ${prix(e * .2)} €.` }; },
    () => { const [a, b, un, n] = pick([['des litres', 'des minutes', 'L/min', 'Un débit'], ['des kilogrammes', 'des mètres cubes', 'kg/m³', 'Une masse volumique'], ['des grammes', 'des centimètres cubes', 'g/cm³', 'Une masse volumique'], ['des mètres', 'des secondes', 'm/s', 'Une vitesse']]);
      return { consigne: 'Quelle est l’unité ?', html: `${n} : on divise ${a} par ${b}.<br>Unité : {0}`, trous: [unite(un)], aide: 'Tape l’unité : « / » se lit « par », et m3 est accepté pour m³.', taille: 8, pourquoi: `On divise, donc l’unité s’écrit avec « / » : ${un}.` }; },
    () => vf([['1 m³ = 1 000 L', true], ['1 m³ = 100 L', false], ['Le kWh est une unité de grandeur produit', true], ['Débit = volume × durée', false], ['Un objet de 0,8 g/cm³ flotte sur l’eau', true], ['Un objet de 2,7 g/cm³ flotte sur l’eau', false]], '1 m³ = 1 000 L. Débit = volume ÷ durée. Un objet flotte si sa masse volumique est inférieure à 1 g/cm³.')
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = AIDE;
})(window.MJ);
