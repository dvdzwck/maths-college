/* Exercices (type A) du chapitre 5 de 6e « Heures et durées ».
   Un exercice par grande partie de la leçon de David (I. Horaires, durées et unités, II. Convertir, III. Calculer),
   avec ses exemples, sa fiche d'exercices et ses questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Écritures acceptées : 19 h 45 = 19h45 = 19:45 ; 1 h 30 min = 1h30 = 90 min quand la forme n'est pas imposée. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { num, mot, trouDuree, nb } = MJ.Vit;
  const { S, heure, digital, duree, MS, trouHeure, cadran, frise, cinq, trajet } = MJ.Tps;
  const C = MJ.CONTENT['6e/ch05'];

  /* n questions tirées des générateurs, sans répéter un type avant de les avoir tous vus */
  const serie = (gens, n) => {
    const out = []; let sac = [];
    while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); }
    return out;
  };
  const vf = (v, msg) => mot(v ? ['vrai', 'oui'] : ['faux', 'non'], { [v ? 'faux' : 'vrai']: msg || '' });
  const dur = (m, o = {}) => trouDuree(m * 60, o);
  const LONG = 9;   // largeur d'un trou pour « 10 h 45 min »

  /* ================= Partie I : horaires, durées et unités ================= */
  const inverse = t => (t % 60 / 5 || 12) * 60 + Math.floor(t / 60) % 12 * 5;   // les deux aiguilles échangées
  const P1 = [
    () => { // lire une horloge (fiche, exercice 1)
      const t = rand(1, 10) * 60 + cinq(5, 55), M = { [inverse(t)]: 'La petite aiguille donne les heures, la grande les minutes.', [t + 60]: 'La petite aiguille n’a pas encore atteint ce nombre.' };
      return { consigne: 'Quelle heure est-il ?', html: `${cadran(t)}Le matin : {0}<br>L’après-midi ou le soir : {1}`, trous: [trouHeure(t, M), trouHeure(t + 720, { [inverse(t) + 720]: M[inverse(t)], [t]: 'Après midi, on ajoute 12 h.' })], pourquoi: `Il est ${heure(t)} le matin. L’après-midi ou le soir, on ajoute 12 h : ${heure(t + 720)}.`, taille: 7 };
    },
    () => ({ consigne: 'Complète.', html: 'Sur un cadran, la {0} aiguille indique les heures et la {1} aiguille indique les minutes.', trous: [mot(['petite']), mot(['grande'])], etiquettes: shuffle(['grande', 'petite']), pourquoi: 'La grande fait un tour en 60 minutes, la petite en 12 heures.', taille: 8 }),
    () => { // les deux aiguilles
      const H = rand(1, 10), k = pick([[45, 9], [50, 10], [55, 11]]);
      return { consigne: 'Où sont les aiguilles ?', html: `À ${heure(H * 60 + k[0])}, la grande aiguille est sur le {0} et la petite aiguille est presque sur le {1}.`, trous: [num(k[1], null), num(H + 1, null, { [H]: 'La petite aiguille avance aussi : l’heure suivante est bientôt là.' })], pourquoi: `${k[0]} ÷ 5 = ${k[1]}. À ${heure(H * 60 + k[0])}, il est presque ${heure((H + 1) * 60)}.`, taille: 3 };
    },
    () => ({ consigne: 'Complète les définitions.', html: 'Un {0} indique à quel moment se produit un événement.<br>Une {1} mesure le temps écoulé entre deux instants.', trous: [mot(['horaire', 'instant']), mot(['durée'])], etiquettes: shuffle(['durée', 'horaire', 'minute']), pourquoi: '15 h est un horaire ; 1 h 30 min est une durée.', taille: 8 }),
    () => { // horaire ou durée (leçon)
      const L = shuffle([[`Le train part à ${heure(372)}.`, 0], ['Rendez-vous à midi.', 0], [`Il est ${heure(485)}.`, 0], [`La récréation dure 15${S}min.`, 1], [`J’ai dormi 9${S}h.`, 1], [`Le trajet prend 1${S}h 10${S}min.`, 1]]).slice(0, 3), w = ['horaire', 'durée'];
      return { consigne: 'Horaire ou durée ?', html: L.map((x, i) => `${x[0]} {${i}}`).join('<br>'), trous: L.map(x => mot([w[x[1]]])), etiquettes: w, pourquoi: 'Horaire : à quel moment ? Durée : combien de temps ?', taille: 8 };
    },
    () => { // unités
      const L = shuffle([['1 min', 60, 's'], ['1 h', 60, 'min'], ['1 jour', 24, 'h'], ['1 semaine', 7, 'jours']]).slice(0, 3);
      return { consigne: 'Les unités de durée.', html: L.map((x, i) => `${x[0]} = {${i}} ${x[2]}`).join('<br>'), trous: L.map(x => num(x[1], x[2])), pourquoi: L.map(x => `${x[0]} = ${x[1]} ${x[2]}`).join(' ; ') + '.', taille: 4 };
    },
    () => { // fractions d'heure
      const L = shuffle([['Une demi-heure', 30], ['Un quart d’heure', 15], ['Trois quarts d’heure', 45]]).slice(0, 2);
      return { consigne: 'Des morceaux d’heure.', html: L.map((x, i) => `${x[0]} = {${i}} min`).join('<br>'), trous: L.map(x => num(x[1], 'min')), pourquoi: 'On partage 60 minutes : la moitié est 30, le quart est 15, trois quarts font 45.', taille: 4 };
    },
    () => { // siècles, années
      const k = rand(2, 9), [t, v, u, w] = pick([[`${k} siècles`, k * 100, 'ans', '1 siècle = 100 ans.'], ['1 année bissextile', 366, 'jours', 'Une année a 365 jours, 366 si elle est bissextile.'], [`${k} semaines`, k * 7, 'jours', '1 semaine = 7 jours.'], ['1 millénaire', 1000, 'ans', '1 millénaire = 1 000 ans.'], ['2 jours', 48, 'h', '1 jour = 24 h.']]);
      return { consigne: 'De grands voyages dans le temps.', html: `${t} = {0} ${u}`, trous: [num(v, null)], pourquoi: w, taille: 5 };
    },
    () => { // du soir
      const t = pick([[rand(1, 5), 'de l’après-midi'], [rand(7, 11), 'du soir']]), x = t[0] * 60 + pick([10, 15, 20, 30, 45]);
      return { consigne: 'Une journée dure 24 h.', html: `${heure(x)} ${t[1]} s’écrit {0}.`, trous: [trouHeure(x + 720, { [x]: 'Ce serait le matin : ajoute 12 h.' })], pourquoi: `${t[0]} + 12 = ${t[0] + 12} : ${heure(x + 720)}.`, taille: 7 };
    },
    () => { // le réveil de Sacha
      const t = rand(6, 10) * 60 + pick([15, 45, 40, 20]), ok = Math.random() < .5, c = ok ? t : pick([t + 60, inverse(t), t - 15].filter(x => x !== t));
      return { consigne: 'Le réveil et l’horloge donnent-ils la même heure ?', html: `<div class="hd-ligne">${cadran(c)}<span class="hd-ecran hd-grand">${digital(t)}</span></div>{0}`, trous: [vf(ok, 'Lis d’abord la petite aiguille.')].map(x => ({ ...x, rep: ok ? 'oui' : 'non' })), etiquettes: ['oui', 'non'], pourquoi: `L’horloge indique ${heure(c % 720 < 60 ? c % 720 + 720 : c % 720)} et le réveil ${heure(t)}.`, taille: 5 };
    },
    () => { const [t, v, w] = pick([['Après 59 minutes vient 1 heure.', true, 'On compte par soixante.'], ['1 h = 100 min', false, '1 h = 60 min.'], ['La grande aiguille fait un tour en une heure.', true, 'Elle fait un tour en 60 minutes.'], ['La petite aiguille fait un tour en 24 heures.', false, 'Elle fait un tour en 12 heures : deux tours par jour.']]); return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vf(v, w)], etiquettes: ['vrai', 'faux'], pourquoi: w, taille: 5 }; }
  ];

  /* ================= Partie II : convertir ================= */
  const CENT = 'Une heure vaut 60 minutes, pas 100.';
  const P2 = [
    () => { const h = rand(2, 5); return { consigne: 'Des heures aux minutes.', html: `${h}${S}h = {0} min`, trous: [num(h * 60, 'min', { [h * 100]: CENT })], pourquoi: `${h} × 60 = ${h * 60}.`, taille: 5 }; },
    () => { const h = rand(1, 4), m = cinq(5, 45); return { consigne: 'Tout en minutes.', html: `${duree(h * 60 + m)} = {0} min`, trous: [num(h * 60 + m, 'min', { [h * 100 + m]: CENT })], pourquoi: `${h} × 60 + ${m} = ${h * 60} + ${m} = ${h * 60 + m}.`, taille: 5 }; },
    () => { const h = rand(1, 4), m = pick([5, 10, 15, 17, 20, 30, 35, 40]), t = h * 60 + m; return { consigne: 'Combien de paquets de 60 ?', html: `${t} = 60 × {0} + {1}<br>donc ${t}${S}min = {2} h {3} min`, trous: [num(h, null), num(m, null), num(h, 'h'), num(m, 'min')], pourquoi: `Le quotient ${h} donne les heures, le reste ${m} les minutes.`, taille: 3 }; },
    () => { const a = rand(1, 4), s = cinq(5, 45); return { consigne: 'Tout en secondes.', html: `${duree(a * 60 + s, MS)} = {0} s`, trous: [num(a * 60 + s, 's', { [a * 100 + s]: 'Une minute vaut 60 secondes, pas 100.' })], pourquoi: `${a} × 60 + ${s} = ${a * 60 + s}.`, taille: 5 }; },
    () => { const a = rand(1, 5), s = pick([10, 15, 20, 30, 40]), t = a * 60 + s; return { consigne: 'Des secondes aux minutes.', html: `${t}${S}s = {0} min {1} s`, trous: [num(a, 'min'), num(s, 's')], pourquoi: `${t} = 60 × ${a} + ${s}.`, taille: 3 }; },
    () => { const D = [['0,1', 6], ['0,25', 15], ['0,5', 30], ['0,75', 45]], L = shuffle(D).slice(0, 2); return { consigne: 'La virgule est une fraction d’heure.', html: L.map((x, i) => `${x[0]}${S}h = {${i}} min`).join('<br>'), trous: L.map(x => num(x[1], 'min', { [Number(x[0].slice(2)) * (x[0].length > 3 ? 1 : 10)]: `On multiplie ${x[0]} par 60.` })), pourquoi: L.map(x => `${x[0]} × 60 = ${x[1]}`).join(' ; ') + '.', taille: 4 }; },
    () => { const h = rand(1, 4), [d, m] = pick([[.5, 30], [.25, 15], [.75, 45], [.1, 6], [.2, 12]]); return { consigne: 'Attention à la virgule !', html: `${nb(h + d)}${S}h = {0} h {1} min`, trous: [num(h, 'h'), num(m, 'min', { [Math.round(d * 100)]: `${nb(d)}${S}h, ce n’est pas ${Math.round(d * 100)}${S}min : multiplie par 60.`, [Math.round(d * 10)]: `${nb(d)}${S}h, ce n’est pas ${Math.round(d * 10)}${S}min : multiplie par 60.` })], pourquoi: `${nb(d)} × 60 = ${m} : ${duree(h * 60 + m)}.`, taille: 3 }; },
    () => { const h = rand(1, 4), [d, m] = pick([[.5, 30], [.25, 15], [.75, 45]]); return { consigne: 'Écris avec une virgule.', html: `${duree(h * 60 + m)} = {0} h`, trous: [num(h + d, 'h', { [h + m / 100]: `${m}${S}min, ce n’est pas 0,${m}${S}h : c’est ${m === 30 ? 'la moitié' : m === 15 ? 'le quart' : 'les trois quarts'} d’une heure.` })], pourquoi: `${m}${S}min = ${nb(d)}${S}h, car c’est ${m === 30 ? 'la moitié' : m === 15 ? 'le quart' : 'les trois quarts'} d’une heure.`, taille: 5 }; },
    () => { const [t, v, w] = pick([['1 h 30 min = 1,30 h', false, '30 min est la moitié d’une heure : 1 h 30 min = 1,5 h.'], ['1,25 h = 1 h 25 min', false, '0,25 h est un quart d’heure : 1 h 15 min.'], ['2,5 h = 2 h 30 min', true, '0,5 h est une demi-heure.'], ['0,75 h = 45 min', true, '0,75 h, c’est trois quarts d’heure.'], ['90 min = 1,5 h', true, '90 min = 1 h 30 min = 1,5 h.'], ['100 min = 1 h', false, '100 min = 1 h 40 min.']]); return { consigne: 'Vrai ou faux ?', html: `${t} {0}`, trous: [vf(v, w)], etiquettes: ['vrai', 'faux'], pourquoi: w, taille: 5 }; },
    () => { const t = pick([95, 110, 130, 137, 145, 175]), p = t > 120; return { consigne: 'Le film.', html: `Un film dure ${t}${S}min. Il dure {0} de 2 h.<br>Exactement : {1} h {2} min.`, trous: [mot([p ? 'plus' : 'moins']), num(Math.floor(t / 60), 'h'), num(t % 60, 'min')], pourquoi: `2 h = 120 min. ${t} = 60 × ${Math.floor(t / 60)} + ${t % 60}.`, taille: 6, aide: 'Écris « plus » ou « moins », puis les nombres.' }; },
    () => { const j = rand(2, 3), h = pick([0, 0, 2, 3]); return { consigne: 'Des heures aux jours.', html: `${j * 24 + h}${S}h = {0} jours${h ? ' {1} h' : ''}`, trous: [num(j, 'jours'), ...(h ? [num(h, 'h')] : [])], pourquoi: `1 jour = 24 h et ${j * 24 + h} = 24 × ${j}${h ? ` + ${h}` : ''}.`, taille: 3 }; }
  ];

  /* ================= Partie III : calculer ================= */
  const P3 = [
    () => { // horaire de fin sans dépasser l'heure
      const a = rand(8, 18) * 60 + pick([5, 10, 15, 20]), d = pick([0, 60, 60]) + pick([10, 15, 20, 30]), q = pick(['Un cours', 'Un match', 'Une balade']);
      return { consigne: 'À quelle heure est-ce fini ?', html: `${q} commence à ${heure(a)} et dure ${duree(d)}.<br>Fin : {0}`, trous: [trouHeure(a + d)], pourquoi: `${heure(a)} + ${duree(d)} = ${heure(a + d)}.`, taille: 7 };
    },
    () => { // en passant l'heure (le gâteau)
      const H = rand(9, 18), m = pick([40, 45, 50, 55]), d = pick([20, 25, 30, 35]), t = H * 60 + m;
      return { consigne: 'Le gâteau au four.', html: `Le gâteau entre au four à ${heure(t)} pour ${d}${S}min. Il sort à {0}.`, trous: [trouHeure(t + d, { [t + d - 60]: 'On a dépassé l’heure : ajoute 1 h.' })], pourquoi: `${m} + ${d} = ${m + d} et ${m + d}${S}min = ${duree(m + d)}, donc ${heure(t + d)}.`, taille: 7 };
    },
    () => { // après minuit
      const m = pick([30, 40, 45, 50]), d = pick([35, 45, 50]), t = 23 * 60 + m;
      return { consigne: 'Après minuit !', html: `Une fête commence à ${heure(t)} et dure ${d}${S}min. Elle finit à {0}.`, trous: [trouHeure(t + d)], pourquoi: `${60 - m}${S}min jusqu’à minuit, puis encore ${d - 60 + m}${S}min : ${heure(t + d)}.`, taille: 7 };
    },
    () => { // la frise
      const T = trajet({ fin: Math.random() < .4 });
      return { consigne: 'Compte en avant sur la frise.', html: `${frise([T.a, T.r1, T.r2, T.b], ['?', '?', '?'])}De ${heure(T.a)} à ${heure(T.b)} :<br>{0} min + {1} h + {2} min = {3}`, trous: [num(T.m1, 'min'), num(T.h, 'h'), num(T.m2, 'min'), dur(T.d)], pourquoi: `${T.m1}${S}min + ${T.h}${S}h + ${T.m2}${S}min = ${duree(T.d)}.`, taille: LONG };
    },
    () => { // durée courte
      const H = rand(8, 19), a = pick([10, 15, 20, 25, 40]), z = pick([5, 10, 15, 20]);
      return { consigne: 'Combien de temps ?', html: `De ${heure(H * 60 - a)} à ${heure(H * 60 + z)} : {0} min`, trous: [num(a + z, 'min')], pourquoi: `${a}${S}min jusqu’à ${heure(H * 60)}, puis ${z}${S}min : ${a + z}${S}min.`, taille: 4 };
    },
    () => { // horaire de début
      const H = rand(7, 19), m = pick([5, 10, 15, 20]), d = m + pick([5, 10, 15]), t = H * 60 + m;
      return { consigne: 'Ne pas rater le car !', html: `Le car part à ${heure(t)}. Il faut ${d}${S}min pour aller à l’arrêt. Malo doit partir au plus tard à {0}.`, trous: [trouHeure(t - d, { [t + d]: 'Il faut partir avant l’heure du car : on recule.' })], pourquoi: `On recule de ${m}${S}min jusqu’à ${heure(H * 60)}, puis encore de ${d - m}${S}min : ${heure(t - d)}.`, taille: 7 };
    },
    () => { // programme télé (fiche, exercice 8)
      const a = rand(16, 18) * 60 + pick([0, 5, 10]), d1 = pick([20, 25, 30]), d2 = pick([15, 20]), b = a + d1, c = b + d2;
      return { consigne: 'Le programme télé : les émissions s’enchaînent.', html: `<table class="hd-tab hd-serre"><tr><th>Émission</th><th>Début</th><th>Durée</th><th>Fin</th></tr><tr><td>Dessin animé</td><td>${heure(a)}</td><td>${d1}${S}min</td><td>{0}</td></tr><tr><td>Série</td><td>{1}</td><td>{2} min</td><td>${heure(c)}</td></tr></table>`, trous: [trouHeure(b), trouHeure(b), num(d2, 'min')], pourquoi: `${heure(a)} + ${d1}${S}min = ${heure(b)}. La série commence quand le dessin animé finit, et dure ${d2}${S}min.`, taille: 6 };
    },
    () => pick([
      { consigne: 'Complète la règle.', html: 'Horaire de fin = horaire de début {0} durée', trous: [signe('+')], etiquettes: ['+', '−'], pourquoi: 'On avance dans le temps : on ajoute.', taille: 3 },
      { consigne: 'Complète la règle.', html: 'Durée = horaire de fin {0} horaire de début', trous: [signe('−')], etiquettes: ['+', '−'], pourquoi: 'La durée est l’écart entre les deux horaires.', taille: 3 },
      { consigne: 'Complète la règle.', html: 'Horaire de début = horaire de fin {0} durée', trous: [signe('−')], etiquettes: ['+', '−'], pourquoi: 'On recule dans le temps : on enlève.', taille: 3 }
    ]),
    () => { // épisodes (questions flash)
      const [n, d] = pick([[3, 25], [2, 40], [3, 30], [2, 45], [3, 40], [3, 45]]);
      return { consigne: 'Les épisodes.', html: `Un épisode dure ${d}${S}min. ${n} épisodes durent {0} min, c’est-à-dire {1}.`, trous: [num(n * d, 'min'), dur(n * d, { hm: true })], pourquoi: `${n} × ${d} = ${n * d}, et ${n * d}${S}min = ${duree(n * d)}.`, taille: LONG, aide: 'Pour la deuxième réponse, écris les heures et les minutes : 1 h 05 min.' };
    },
    () => { // la nuit
      const a = pick([21, 22]) * 60, z = pick([6, 7]) * 60 + pick([0, 0, 30]);
      return { consigne: 'Une nuit de sommeil.', html: `Léa s’endort à ${heure(a)} et se réveille à ${heure(z)} le lendemain. Elle a dormi {0}.`, trous: [dur(1440 - a + z)], pourquoi: `${duree(1440 - a)} jusqu’à minuit, puis ${duree(z)} : ${duree(1440 - a + z)}.`, taille: LONG, aide: 'Tape une durée avec son unité, par exemple 8 h 30 min.' };
    },
    () => { // transformer 1 h en 60 min
      const H = rand(9, 18), m = pick([5, 10, 15, 20, 22]);
      return { consigne: 'Pour la soustraction posée.', html: `${H} h ${m} min = ${H - 1} h {0} min`, trous: [num(m + 60, 'min', { [m + 100]: 'Une heure vaut 60 minutes.' })], pourquoi: `On transforme 1 h en 60 min : ${m} + 60 = ${m + 60}.`, taille: 4 };
    }
  ];
  /* Trou « signe » : + ou − */
  function signe(x) {
    return { rep: x, check: s => ({ ok: (/^(\+|plus)$/i.test(String(s).trim()) ? '+' : /^([-−–]|moins)$/i.test(String(s).trim()) ? '−' : '') === x }) };
  }

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8) };
  C.gens = { P1, P2, P3 };   // pour les vérifications
  C.aideSaisie = 'Tape ta réponse. Un horaire s’écrit 16 h 05 ou 16:05, une durée 1 h 30 min.';
})(window.MJ);
