/* Contenu du chapitre 6 de 6e « Notion de proportionnalité » (univers « La Pâtisserie des proportions »).
   Ce fichier contient :
   - MJ.Prop : écriture des nombres et des prix (10,50 €), lecture des réponses tapées (10,5 = 10,50 = 10.50 € = 21/2),
     tableaux de proportionnalité, situations « proportionnel ou non » ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Le carnet (6e-ch06-carnet.js) et les exercices (6e-ch06-exos.js) complètent MJ.CONTENT['6e/ch06'].
   Sources : cahier de leçon 6e (séquence 6), contrôle, interrogations 1 et 2 et questions flash du Drive
   (dossier « Chapitre 6 - Notion de proportionnalite »). */
(function (MJ) {
  const { rand, pick, shuffle, lireNombre, normTexte } = MJ.U;

  /* ================= Écriture des nombres ================= */
  const nb = x => {
    const r = Math.round(x * 1e6) / 1e6;
    return (r < 0 ? '−' : '') + String(Math.abs(r)).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };
  /* Prix : 7 € ; 10,50 € (deux chiffres après la virgule dès qu'il y a des centimes) */
  const prix = x => {
    const r = Math.round(x * 100) / 100;
    return (Number.isInteger(r) ? nb(r) : r.toFixed(2).replace('.', ',')) + ' €';
  };
  const proche = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol;

  /* ================= Lecture des réponses tapées ================= */
  /* Un nombre, en ignorant les unités et les mots : « 10,50 € », « 10.5 », « 540 g », « 3 bananes », « 21/2 », « 2 000 » */
  const valeur = s => {
    let t = String(s || '').replace(/[−–]/g, '-').replace(/€/g, ' ')
      .replace(/[a-zA-ZÀ-ÿœŒ']+\.?/g, ' ').trim();
    t = t.replace(/(\d)\s+(?=\d{3}\b)/g, '$1').replace(/\s+/g, ' ').trim();
    if (!t) return null;
    const x = lireNombre(t);
    return x ? x.n / x.d : null;
  };
  /* Trou numérique : toutes les écritures d'un même nombre sont acceptées */
  const num = (val, msgs = {}, tol = 1e-6) => ({
    rep: nb(val),
    check: s => {
      const x = valeur(s);
      if (x == null) return { ok: false, msg: 'Écris un nombre.' };
      if (proche(x, val, tol)) return { ok: true };
      const k = Object.keys(msgs).find(k => proche(Number(k), x, tol));
      return { ok: false, msg: k ? msgs[k] : '' };
    }
  });
  /* Trou de prix : 10,5 ; 10,50 ; 10.50 € ; 10,50 euros */
  const euros = (val, msgs) => Object.assign(num(val, msgs, 0.005), { rep: prix(val).replace(' €', '') });
  /* Trou de mot : sans majuscules, accents ni article */
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|en|a|au|aux) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const val = sansArticle(s);
      if (ok.some(m => sansArticle(m) === val)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === val);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  const OUI = ['oui', 'vrai', 'proportionnel', 'proportionnelle', 'proportionnelles', 'c est proportionnel'];
  const NON = ['non', 'faux', 'pas proportionnel', 'non proportionnel', 'pas proportionnelle', 'ce n est pas proportionnel'];
  const ouiNon = (oui, msg = '') => mot(oui ? OUI : NON, Object.fromEntries((oui ? NON : OUI).map(m => [m, msg])));

  /* ================= Tableaux ================= */
  /* tableau([titre1, …valeurs], [titre2, …valeurs], { coef, classe }) : les valeurs peuvent contenir des trous {0} */
  const tableau = (l1, l2, o = {}) => {
    const ligne = l => `<tr>${l.map((c, i) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`;
    const t = `<table class="pt-tab ${o.classe || ''}">${ligne(l1)}${ligne(l2)}</table>`;
    return o.coef ? `<span class="pt-tab-coef">${t}<span class="pt-fleche" aria-label="multiplier par ${o.coef}">× ${o.coef}</span></span>` : t;
  };
  /* Les écritures possibles d'un coefficient de proportionnalité « gentil » pour la 6e */
  const COEFS = [1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9];

  /* ================= Situations : proportionnel ou non ? ================= */
  const SITUATIONS = [
    { oui: true, txt: 'Le prix payé et le nombre de baguettes achetées, à 1,20 € la baguette', court: 'Baguettes à 1,20 € pièce', why: 'Le prix est toujours égal à 1,20 € × le nombre de baguettes.' },
    { oui: true, txt: 'Le nombre de tours de piste et la distance parcourue, sur une piste de 400 m', court: 'Tours d’une piste de 400 m', why: 'La distance est toujours égale à 400 m × le nombre de tours.' },
    { oui: true, txt: 'Le nombre de pages imprimées et la durée, pour une photocopieuse qui imprime 45 pages par minute', court: 'Photocopieuse : 45 pages par minute', why: 'Le nombre de pages est toujours égal à 45 × le nombre de minutes.' },
    { oui: true, txt: 'Le prix de cahiers identiques et leur nombre', court: 'Prix de cahiers identiques', why: 'Le prix est toujours égal au prix d’un cahier × le nombre de cahiers.' },
    { oui: true, txt: 'Le prix et la masse de cerises vendues 8 € le kilo', court: 'Cerises à 8 € le kilo', why: 'Le prix est toujours égal à 8 € × la masse en kg.' },
    { oui: true, txt: 'Le périmètre d’un carré et la longueur de son côté', court: 'Périmètre d’un carré et côté', why: 'Le périmètre est toujours égal à 4 × le côté.' },
    { oui: true, txt: 'La distance parcourue et la durée, quand on roule toujours à la même vitesse', court: 'Distance et durée à vitesse constante', why: 'En 2 fois plus de temps, on parcourt 2 fois plus de distance.' },
    { oui: true, txt: 'Le prix de l’essence et le nombre de litres achetés', court: 'Prix et litres d’essence', why: 'Le prix est toujours égal au prix d’un litre × le nombre de litres.' },
    { oui: true, txt: 'La masse de farine et le nombre de cookies d’une même recette', court: 'Farine et nombre de cookies', why: 'Pour 2 fois plus de cookies, il faut 2 fois plus de farine.' },
    { oui: true, txt: 'Le nombre de roues et le nombre de vélos', court: 'Roues et vélos', why: 'Le nombre de roues est toujours égal à 2 × le nombre de vélos.' },
    { oui: true, txt: 'Le prix payé et le nombre de places de cinéma à 9 € la place', court: 'Places de cinéma à 9 €', why: 'Le prix est toujours égal à 9 € × le nombre de places.' },
    { oui: true, txt: 'La quantité d’eau et la durée, pour un robinet qui coule toujours pareil', court: 'Robinet : eau et durée', why: 'En 3 fois plus de temps, le robinet donne 3 fois plus d’eau.' },
    { oui: false, txt: 'La taille et l’âge d’une personne', court: 'Taille et âge', why: 'À 20 ans, on ne mesure pas 2 fois plus qu’à 10 ans.' },
    { oui: false, txt: 'La pointure et l’âge d’une personne', court: 'Pointure et âge', why: 'La pointure n’est pas multipliée par 2 quand l’âge double.' },
    { oui: false, txt: 'Le prix d’une course en taxi avec une prise en charge, et la distance', court: 'Taxi avec prise en charge', why: 'La prise en charge est payée même pour 0 km : le prix n’est pas proportionnel.' },
    { oui: false, txt: 'Le prix d’une location de vélo à 5 € fixes, puis 2 € par heure, et la durée', court: 'Vélo : 5 € fixes + 2 € par heure', why: '1 h coûte 7 €, 2 h coûtent 9 € et non 14 € : pas proportionnel.' },
    { oui: false, txt: 'Le score d’une équipe de basket et la durée du match', court: 'Score et durée d’un match', why: 'Le score n’augmente pas régulièrement avec le temps.' },
    { oui: false, txt: 'Le prix avec la carte Ciné+ (20 € la carte, puis 6 € la place) et le nombre de places', court: 'Carte ciné : 20 € + 6 € la place', why: '1 place coûte 26 €, 10 places 80 € et non 260 € : pas proportionnel.' },
    { oui: false, txt: 'La masse et l’âge d’un chat', court: 'Masse et âge d’un chat', why: 'Un chat ne pèse pas 2 fois plus quand son âge double.' },
    { oui: false, txt: 'Le prix d’une location de kayak à 8 € fixes, puis 6 € par heure, et la durée', court: 'Kayak : 8 € + 6 € par heure', why: '1 h coûte 14 €, 2 h coûtent 20 € et non 28 € : pas proportionnel.' },
    { oui: false, txt: 'Le prix payé et le nombre de séances de piscine, avec une réduction pour 5 ou 10 séances', court: 'Piscine avec réduction', why: '1 séance coûte 4 €, 5 séances 18 € et non 20 € : pas proportionnel.' },
    { oui: false, txt: 'La masse d’un bébé et son âge', court: 'Masse et âge d’un bébé', why: 'Un bébé ne pèse pas 2 fois plus quand son âge double.' },
    { oui: false, txt: 'La température dehors et l’heure de la journée', court: 'Température et heure', why: 'La température monte et descend : elle n’est pas proportionnelle à l’heure.' }
  ];

  /* Un tableau de 3 colonnes, proportionnel ou non (et pourquoi) */
  function tableauOuNon(oui = Math.random() < .5) {
    const k = pick([2, 3, 4, 5, 1.5, 2.5, 0.5]);
    const xs = shuffle([1, 2, 3, 4, 5, 6, 8, 10]).slice(0, 3).sort((a, b) => a - b);
    let ys = xs.map(x => x * k), why;
    if (oui) why = `On passe toujours de la 1<sup>re</sup> ligne à la 2<sup>e</sup> en multipliant par ${nb(k)}.`;
    else if (Math.random() < .5) {
      const b = pick([1, 2, 3]);
      ys = xs.map(x => x * k + b);
      why = `${xs[0]} × ${nb(ys[0] / xs[0])} = ${nb(ys[0])} mais ${xs[1]} × ${nb(ys[0] / xs[0])} = ${nb(xs[1] * ys[0] / xs[0])} et non ${nb(ys[1])} : on ne multiplie pas toujours par le même nombre.`;
    } else {
      const i = rand(1, 2);
      ys[i] += pick([1, -1, 2]) * (k < 1 ? .5 : 1);
      why = `${nb(ys[0])} ÷ ${xs[0]} = ${nb(k)} mais ${nb(ys[i])} ÷ ${xs[i]} ≠ ${nb(k)} : ce n’est pas toujours le même nombre.`;
    }
    return { oui, xs, ys, why };
  }

  MJ.Prop = { nb, prix, proche, valeur, num, euros, mot, ouiNon, tableau, tableauOuNon, SITUATIONS, COEFS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : proportionnel ou pas ? ---------- */
  C.triCategories = [
    { id: 'oui', label: 'Proportionnel', hint: 'on multiplie toujours par le même nombre' },
    { id: 'non', label: 'Pas proportionnel', hint: 'prix fixe, ou ça ne grandit pas pareil' }
  ];
  const miniTab = T => `<table class="pt-mini">${[T.xs, T.ys].map(l => `<tr>${l.map(c => `<td>${nb(c)}</td>`).join('')}</tr>`).join('')}</table>`;
  C.triItems = function (count = 12) {
    const sit = shuffle(SITUATIONS);
    const oui = sit.filter(s => s.oui).slice(0, 4), non = sit.filter(s => !s.oui).slice(0, 4);
    const items = [...oui, ...non].map(s => ({ cat: s.oui ? 'oui' : 'non', html: `<span class="pt-carte-txt">${s.court}</span>`, why: s.why }));
    [true, true, false, false].forEach(o => { const T = tableauOuNon(o); items.push({ cat: o ? 'oui' : 'non', html: miniTab(T), why: T.why }); });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Commandes rangées !', parfait: 'Aucune erreur, le chef pâtissier est fier de toi !', reste: 'Commandes', unite: 'commande',
    consigne: 'Glisse chaque commande dans la bonne boîte : proportionnel ou pas ?', choisir: 'Choisis maintenant une boîte.', rate: 'Pas cette boîte !', nomCible: 'Boîte'
  };

  /* ---------- Dominos : à droite un prix pour plusieurs kilos, à gauche toujours le prix d'un kilo (un seul calcul par domino) ---------- */
  function ecrituresTarif(k) {
    const [a, b] = shuffle([2, 3, 4, 5, 10]).slice(0, 2).sort((x, y) => x - y);
    return [{ html: `<span class="pt-dom">${prix(k)}<br><small>le kilo</small></span>` }, ...shuffle([
      { html: `<span class="pt-dom-txt">${a} kg<br>→ ${prix(a * k)}</span>` },
      { html: `<span class="pt-dom-txt">${prix(b * k)}<br>pour ${b} kg</span>` },
      { html: `<table class="pt-mini pt-mini-dom"><tr><td>${a}</td><td>${b}</td></tr><tr><td>${nb(a * k)}</td><td>${nb(b * k)}</td></tr></table>`, pic: true }
    ])];
  }
  C.dominos = function (nb_ = 8, intrus = 2) {
    const tarifs = shuffle(COEFS).slice(0, nb_ + 2 + intrus);
    const chaine = tarifs.slice(0, nb_ + 2), autres = tarifs.slice(nb_ + 2);
    const W = chaine.map(ecrituresTarif);
    const dominos = [];
    for (let i = 0; i <= nb_; i++) dominos.push({ g: W[i][0], d: W[i + 1][1], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const cible = pick(chaine.slice(2)); return { g: ecrituresTarif(k)[0], d: ecrituresTarif(cible)[1], vg: k, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb_ };
  };
  C.dominosTextes = {
    consigne: 'Calcule le prix d’un kilo au bout de la chaîne, puis accroche le domino qui porte ce prix à gauche. Dans les petits tableaux : kg en haut, € en bas.',
    faux: 'Ces deux moitiés ne donnent pas le même prix au kilo : cherche le prix d’un kilo (retour à l’unité).'
  };

  /* ---------- Bulles de limonade ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const b = t => `<span class="pt-bul">${t}</span>`;
  const OBJETS = [['kg de pommes', 'kg'], ['stylos', 'stylos'], ['cahiers', 'cahiers'], ['places', 'places'], ['croissants', 'croissants'], ['glaces', 'glaces']];
  const QB = [
    () => { // multiplier
      const [o, c] = pick(OBJETS), n = rand(2, 5), t = pick([2, 3, 4]), p = n * pick([1.5, 2, 2.5, 3, 4]);
      return { q: `${n} ${o} : ${prix(p)}<br><small>${n * t} ${c} ?</small>`, why: `${n * t} = ${t} × ${n}, donc le prix est ${t} × ${prix(p)} = ${prix(p * t)}.`, choices: choix(b(prix(p * t)), [prix(p + n * t - n), prix(p * t + 1), prix(p * (t + 1)), prix(p + t)].map(b)) };
    },
    () => { // diviser
      const [o, c] = pick(OBJETS), d = pick([2, 3, 4]), n = d * rand(2, 4), p = d * rand(2, 9);
      return { q: `${n} ${o} : ${prix(p)}<br><small>${n / d} ${c} ?</small>`, why: `${n / d} = ${n} ÷ ${d}, donc le prix est ${prix(p)} ÷ ${d} = ${prix(p / d)}.`, choices: choix(b(prix(p / d)), [prix(p - n / d), prix(p / d + 1), prix(p * d), prix(p / d - 1)].filter(x => !/^(−|0\u00a0)/.test(x)).map(b)) };
    },
    () => { // additionner
      const u = pick([5, 6, 7, 8, 9, 12]), a = rand(2, 4), c = rand(2, 3);
      return { q: `${a} places : ${prix(a * u)}, ${c} places : ${prix(c * u)}<br><small>${a + c} places ?</small>`, why: `${a + c} = ${a} + ${c}, donc on ajoute les prix : ${prix(a * u)} + ${prix(c * u)} = ${prix((a + c) * u)}.`, choices: choix(b(prix((a + c) * u)), [prix(a * u + c), prix((a + c) * u + u), prix(a * c * u), prix((a + c) * u - 1)].map(b)) };
    },
    () => { // retour à l'unité
      const n = pick([2, 4, 5, 10]), u = pick([1.5, 2, 2.5, 3, 0.5, 1.2]);
      return { q: `${n} glaces : ${prix(n * u)}<br><small>1 glace ?</small>`, why: `On divise par ${n} : ${prix(n * u)} ÷ ${n} = ${prix(u)}.`, choices: choix(b(prix(u)), [prix(n * u * n), prix(n * u - n), prix(u + 1), prix(u * 10)].filter(x => !/^(−|0\u00a0)/.test(x)).map(b)) };
    },
    () => { // doubles, moitiés, tiers
      const [q, r, f] = pick([
        () => { const x = rand(2, 9) + .5; return [`Le double de ${nb(x)} ?`, 2 * x, [x + 2, x / 2, 2 * x + 1]]; },
        () => { const x = 3 * rand(4, 20); return [`Le tiers de ${x} ?`, x / 3, [x / 2, x - 3, x * 3]]; },
        () => { const x = 2 * rand(6, 40) + 1; return [`La moitié de ${x} ?`, x / 2, [(x - 1) / 2, x * 2, (x + 1) / 2 + 1]]; },
        () => { const x = 5 * rand(4, 18); return [`5 fois moins que ${x} ?`, x / 5, [x - 5, x * 5, x / 10]]; }
      ])();
      return { q: `${q}`, why: `La réponse est ${nb(r)}.`, choices: choix(b(nb(r)), f.map(x => b(nb(x)))) };
    },
    () => { // proportionnel ou non
      const S = pick(SITUATIONS);
      return { q: `Proportionnel ?<br><small>${S.court}</small>`, why: S.why, choices: choix(b(S.oui ? 'oui' : 'non'), [b(S.oui ? 'non' : 'oui')]) };
    },
    () => { // tableau
      const k = pick([2, 3, 4, 5, 1.5, 2.5]), x1 = rand(1, 3), x2 = x1 + rand(2, 5);
      return { q: `${x1} kg → ${prix(x1 * k)}<br><small>${x2} kg → ?</small>`, why: `1 kg coûte ${prix(k)}, donc ${x2} kg coûtent ${x2} × ${prix(k)} = ${prix(x2 * k)}.`, choices: choix(b(prix(x2 * k)), [prix(x1 * k + x2 - x1), prix(x2 * k + k), prix(x2 + k), prix(x1 * k * x2)].map(b)) };
    },
    () => pick([
      { q: '4 croissants : 5 €<br><small>12 croissants ?</small>', why: '12, c’est 3 fois 4 : 3 × 5 = 15 €.', choices: choix(b('15 €'), ['13 €', '60 €', '20 €'].map(b)) },
      { q: '3 kg d’oranges → 1,2 L ; 5 kg → 2 L<br><small>8 kg ?</small>', why: '8 kg = 3 kg + 5 kg : 1,2 + 2 = 3,2 L.', choices: choix(b('3,2 L'), ['2,4 L', '4 L', '3 L'].map(b)) },
      { q: 'Robinet : 15 L en 4 h<br><small>en 1 h ?</small>', why: '15 ÷ 4 = 3,75 L par heure.', choices: choix(b('3,75 L'), ['3,5 L', '11 L', '60 L'].map(b)) },
      { q: '5 stylos : 4 €<br><small>7 stylos ?</small>', why: '1 stylo coûte 0,80 €, donc 7 × 0,80 = 5,60 €.', choices: choix(b('5,60 €'), ['6 €', '5,80 €', '6,40 €'].map(b)) },
      { q: '90 pages en 2 min<br><small>pages par minute ?</small>', why: '90 ÷ 2 = 45 pages par minute.', choices: choix(b('45'), ['88', '180', '92'].map(b)) },
      { q: 'Léo : 1,40 m à 10 ans<br><small>2,80 m à 20 ans ?</small>', why: 'Faux : la taille n’est pas proportionnelle à l’âge.', choices: choix(b('faux'), [b('vrai')]) },
      { q: '« 2 € le kilo »<br><small>prix de 1 kg ?</small>', why: '« 2 € le kilo » signifie que 1 kg coûte 2 €.', choices: choix(b('2 €'), ['1 €', '0,50 €', '4 €'].map(b)) },
      { q: 'Robinet : 12 L en 3 min<br><small>en 1 min ?</small>', why: '12 ÷ 3 = 4 : 4 L par minute.', choices: choix(b('4 L'), ['9 L', '36 L', '15 L'].map(b)) },
      { q: 'Robot : 20 pas en 5 s<br><small>en 8 s ?</small>', why: '20 ÷ 5 = 4 pas par seconde, et 8 × 4 = 32 pas.', choices: choix(b('32 pas'), ['23 pas', '40 pas', '28 pas'].map(b)) },
      { q: 'Recette pour 4 : 200 g de pâtes<br><small>pour 6 ?</small>', why: 'Pour 2 personnes : 100 g. Pour 6 = 4 + 2 : 200 + 100 = 300 g.', choices: choix(b('300 g'), ['202 g', '400 g', '250 g'].map(b)) },
      { q: '90 km en 1 h<br><small>en 3 h ?</small>', why: '3 × 90 = 270 km.', choices: choix(b('270 km'), ['93 km', '180 km', '300 km'].map(b)) },
      { q: '4 kg de poires : 10 €<br><small>6 kg ?</small>', why: '2 kg coûtent 5 €, et 6 kg = 4 kg + 2 kg : 10 + 5 = 15 €.', choices: choix(b('15 €'), ['12 €', '16 €', '20 €'].map(b)) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de limonade', intro: 'Une question s’affiche en haut. Vise avec la poche à douille la bulle qui porte la bonne réponse.',
    feu: '🧁 C’est parti !', perdu: 'Plus de crème dans la poche !', fini: 'Fin de la dégustation !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch06'] = C;
})(window.MJ);
