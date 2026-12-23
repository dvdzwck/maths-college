/* Contenu du chapitre 17 de 6e « Repérage sur une demi-droite graduée » (univers « L'Étang des grands bonds »).
   Ce fichier contient :
   - MJ.Grad : nombres exacts { n, d } (pour placer 7/3 aussi bien que 1,25), demi-droites graduées en SVG
     (points, bonds, loupe), tirage de graduations simples, lecture des réponses tapées (1,5 = 1,50 = 3/2 = 1 + 1/2) ;
   - le jeu de tri et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Reperage sur une demi-droite graduee.tex », sa fiche d'exercices et ses questions flash
   (Drive, dossier « Chapitre 17 - Reperage sur une demi-droite graduee »). À charger après MJ.Dec (6e, chapitre 8). */
(function (MJ) {
  const { rand, pick, shuffle, reduce, lireNombre, frac } = MJ.U;

  /* ================= Nombres exacts ================= */
  const q = (n, d = 1) => { const [a, b] = reduce(n, d); return { n: a, d: b }; };
  const plus = (a, b) => q(a.n * b.d + b.n * a.d, a.d * b.d);
  const moins = (a, b) => q(a.n * b.d - b.n * a.d, a.d * b.d);
  const fois = (a, k) => q(a.n * k, a.d);
  const cmp = (a, b) => a.n * b.d - b.n * a.d;
  const egal = (a, b) => cmp(a, b) === 0;
  const val = a => a.n / a.d;
  const estDecimal = a => 1000 % a.d === 0;
  /* Texte simple : « 1,25 », ou « 7/3 » si le nombre n'est pas décimal */
  const texte = a => (estDecimal(a) ? MJ.Dec.ecr(a.n * 1000 / a.d) : `${a.n}/${a.d}`);
  /* Pour la page : écriture à virgule, ou fraction de dénominateur den */
  const ecr = (a, den) => (den && (a.n * den) % a.d === 0 ? frac(a.n * den / a.d, den) : estDecimal(a) ? texte(a) : frac(a.n, a.d));

  /* ================= Lecture des réponses tapées ================= */
  const lire = s => {
    const x = lireNombre(String(s || '').replace(/[a-zA-ZÀ-ÿ€']+\.?\s*$/, '').trim());
    return x && x.d ? x : null;
  };
  /* msgs : [[nombre, message]…] pour les erreurs habituelles */
  const trou = (v, msgs = [], rep) => ({
    rep: rep || texte(v),
    check: s => {
      const x = lire(s);
      if (!x) return { ok: false, msg: 'Écris un nombre.' };
      if (x.n * v.d === v.n * x.d) return { ok: true };
      const m = msgs.find(([w]) => x.n * w.d === w.n * x.d);
      return { ok: false, msg: m ? m[1] : '' };
    }
  });
  /* Un nombre strictement entre a et b */
  const trouEntre = (a, b, rep) => ({
    rep: rep || texte(q(a.n * b.d + b.n * a.d, 2 * a.d * b.d)),
    check: s => {
      const x = lire(s);
      if (!x) return { ok: false, msg: 'Écris un nombre.' };
      const v = x.n / x.d;
      if (v > val(a) && v < val(b)) return { ok: true };
      return { ok: false, msg: v === val(a) || v === val(b) ? 'Il faut un nombre strictement entre les deux.' : 'Ce nombre n’est pas entre les deux.' };
    }
  });

  /* ================= Demi-droite graduée (SVG) =================
     axe({ debut, pas, n, labels: [i…] ou [[i, texte]…], points: [{ i, nom, coul }], bonds: [{ de, a, texte }], W })
     debut et pas : nombres exacts ; les positions i sont comptées en intervalles et peuvent tomber entre deux graduations. */
  const ENCRE = '#17402f', BLEU = '#1d5fbf', ROSE = '#b8336a';
  const X = (o, i) => { const W = o.W || 640, g = 34; return g + i * (W - 2 * g - 14) / o.n; };
  function trace(o) {
    const W = o.W || 640, y = o.bonds ? 104 : 54, t = 25;
    const lab = (o.labels || [0, o.n]).map(l => (Array.isArray(l) ? l : [l, texte(plus(o.debut, fois(o.pas, l)))]));
    let s = `<path d="M${o.debut.n ? 8 : X(o, 0)} ${y}H${W - 6}" stroke="${ENCRE}" stroke-width="3.5"/><path d="M${W - 2} ${y}l-13 -7v14z" fill="${ENCRE}"/>`;
    for (let i = 0; i <= o.n; i++) {
      const g = lab.some(l => l[0] === i) ? 13 : 8;
      s += `<path d="M${X(o, i)} ${y - g}V${y + g}" stroke="${ENCRE}" stroke-width="${g > 8 ? 4 : 2.5}"/>`;
    }
    const mot = (x, yy, c, txt) => `<text x="${x}" y="${yy}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${t}" fill="${c}">${txt}</text>`;
    lab.forEach(([i, x]) => { s += mot(X(o, i), y + 38, ENCRE, x); });
    (o.points || []).forEach(p => {
      const x = X(o, p.i), c = p.coul || BLEU;
      s += `<path d="M${x - 7} ${y - 7}l14 14M${x - 7} ${y + 7}l14 -14" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>${p.nom ? mot(x, y - 19, c, p.nom) : ''}`;
    });
    (o.bonds || []).forEach(b => {
      const x1 = X(o, b.de), x2 = X(o, b.a), m = (x1 + x2) / 2;
      s += `<path d="M${x1} ${y - 46}Q${m} ${y - 86} ${x2} ${y - 46}" fill="none" stroke="${ROSE}" stroke-width="4" stroke-dasharray="9 6"/><path d="M${x2} ${y - 44}l${x2 > x1 ? -15 : 15} -4l${x2 > x1 ? 9 : -9} -11z" fill="${ROSE}"/>${mot(m, y - 74, ROSE, b.texte)}`;
    });
    return { s, H: y + 50 };
  }
  const svg = (W, H, s, nom) => `<svg class="et-axe" viewBox="0 0 ${W} ${H}" role="img" aria-label="${nom}">${s}</svg>`;
  function axe(o) { const t = trace(o); return svg(o.W || 640, t.H, t.s, 'Demi-droite graduée'); }
  /* La loupe : l'intervalle i de la demi-droite du haut est agrandi en dessous */
  function loupe(haut, i, bas) {
    const h = trace(haut), b = trace(bas), y = h.H + 14, W = haut.W || 640;
    return svg(W, y + b.H, `<path d="M${X(haut, i)} 54L${X(bas, 0)} ${y + 54}H${X(bas, bas.n)}L${X(haut, i + 1)} 54Z" fill="#ffd75e55" stroke="#8a7a2a" stroke-width="2.5" stroke-dasharray="7 6"/>${h.s}<g transform="translate(0 ${y})">${b.s}</g>`, 'Une demi-droite graduée et son agrandissement à la loupe');
  }

  /* ================= Graduations simples, à lire de tête =================
     { debut, pas, n, k (intervalles entre deux nombres écrits), labels, den (dénominateur si on écrit en fraction) } */
  const systeme = (debut, pas, n, k, den) => ({ debut, pas, n, k, den, labels: Array.from({ length: Math.floor(n / k) + 1 }, (_, i) => i * k) });
  const SYST = {
    entier() { const [p, k, n] = pick([[2, 5, 10], [5, 2, 10], [5, 4, 12], [10, 5, 10], [20, 5, 10], [25, 4, 12], [50, 2, 10], [50, 4, 12], [100, 5, 10]]); return systeme(q(pick([0, 0, 1, 2]) * p * k), q(p), n, k); },
    dixieme: () => systeme(q(rand(0, 12)), q(1, 10), 10, 10),
    centieme: () => systeme(q(rand(11, 89), 10), q(1, 100), 10, 10),
    demi: () => systeme(q(0), q(1, 2), 12, 2),
    quart: () => systeme(q(0), q(1, 4), 12, 4),
    quartF: () => systeme(q(0), q(1, 4), 12, 4, 4),
    tiersF: () => systeme(q(0), q(1, 3), 12, 3, 3),
    cinquiemeF: () => systeme(q(0), q(1, 5), 15, 5, 5)
  };
  const en = (S, i) => plus(S.debut, fois(S.pas, i));
  const libres = S => Array.from({ length: S.n - 1 }, (_, i) => i + 1).filter(i => i % S.k);   // graduations sans nombre écrit
  /* « Entre 0 et 10, il y a 5 intervalles : un intervalle vaut 10 ÷ 5 = 2. » */
  const phrasePas = S => {
    const a = S.debut, b = en(S, S.k);
    if (S.den) return `L’unité est partagée en ${S.k} parts égales : un intervalle vaut ${frac(1, S.den)}.`;
    return `Entre ${texte(a)} et ${texte(b)}, il y a ${S.k} intervalles : un intervalle vaut ${texte(moins(b, a))} ÷ ${S.k} = ${texte(S.pas)}.`;
  };
  const phraseLire = (S, i) => {
    const j = Math.floor(i / S.k) * S.k, r = i - j;
    if (S.den) return `${phrasePas(S)} On en compte ${i} depuis 0 : ${frac(i, S.den)}.`;
    return `${phrasePas(S)} ${r ? `On en compte ${r} après ${texte(en(S, j))} : ` : ''}<strong>${texte(en(S, i))}</strong>.`;
  };
  /* Erreurs habituelles : compter 1 (ou 0,1) par intervalle, se décaler d'une graduation */
  const erreurs = (S, i) => {
    const j = Math.floor(i / S.k) * S.k, base = en(S, j), v = en(S, i);
    return [plus(base, q(i - j)), ...(S.pas.d === 1 ? [] : [plus(base, q(i - j, 10)), plus(base, q(i - j, 100))]), en(S, i + 1), en(S, i - 1), S.den ? q(S.den, i) : en(S, i + 2)].filter(w => !egal(w, v) && w.n >= 0);
  };

  MJ.Grad = { q, plus, moins, fois, cmp, egal, val, texte, ecr, trou, trouEntre, axe, loupe, SYST, systeme, en, libres, phrasePas, phraseLire, erreurs };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : combien vaut un intervalle ? ---------- */
  const PAS = [['0,1', q(1, 10)], ['0,5', q(1, 2)], ['2', q(2)]];
  C.triCategories = PAS.map(([t]) => ({ id: t, label: `Un intervalle vaut ${t}`, hint: `1 intervalle = ${t}` }));
  const miniAxe = (a, b, n) => {
    const x = i => 24 + i * 102 / n;
    return `<svg class="et-mini" viewBox="0 0 150 62" role="img" aria-label="${n} intervalles entre ${texte(a)} et ${texte(b)}"><path d="M8 20H146" stroke="${ENCRE}" stroke-width="3"/>${Array.from({ length: n + 1 }, (_, i) => `<path d="M${x(i)} ${i % n ? 13 : 8}V${i % n ? 27 : 32}" stroke="${i % n ? ENCRE : ROSE}" stroke-width="${i % n ? 2.5 : 4}"/>`).join('')}
      ${[[0, a], [n, b]].map(([i, v]) => `<text x="${x(i)}" y="55" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="24" fill="${ENCRE}">${texte(v)}</text>`).join('')}</svg>`;
  };
  C.triItems = function (count = 12) {
    const items = [];
    PAS.forEach(([id, p]) => {
      const vus = new Set();
      shuffle([2, 3, 4, 5, 10, id === '2' ? 5 : 10]).forEach(n => {
        if (vus.size >= 4) return;
        const a = fois(p, id === '2' ? pick([0, 5, 10, 25]) : id === '0,1' ? pick([0, 10, 30, 70]) : pick([0, 2, 6, 10])), b = plus(a, fois(p, n)), cle = `${texte(a)} ${n}`;
        if (vus.has(cle)) return;
        vus.add(cle);
        items.push({ cat: id, n, a, b, html: miniAxe(a, b, n), why: `Entre ${texte(a)} et ${texte(b)}, il y a ${n} intervalles : ${texte(moins(b, a))} ÷ ${n} = ${id}.` });
      });
    });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Toutes les mares sont pleines !', parfait: 'Aucune erreur : Rainette t’applaudit des quatre pattes !', reste: 'Graduations', unite: 'graduation',
    consigne: 'Combien vaut un intervalle ? Glisse chaque graduation dans la bonne mare.', choisir: 'Choisis maintenant une mare.', rate: 'Pas cette mare !', nomCible: 'Mare'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="et-bul${String(t).replace(/<[^>]*>/g, '').length > 6 ? ' et-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const lecture = (S, large = 420) => {
    const i = pick(libres(S));
    return { q: `${axe({ ...S, W: large, points: [{ i, nom: 'A' }] })}<small>abscisse de A ?</small>`, why: phraseLire(S, i), choices: choix(ecr(en(S, i), S.den), erreurs(S, i).map(w => (S.den && w.d === 1 ? texte(w) : ecr(w, S.den)))) };
  };
  const court = (debut, pas, k) => systeme(debut, pas, k, k);   // une seule unité : la figure reste lisible dans le panneau
  const QB = [
    () => { const [p, k] = pick([[2, 5], [5, 4], [10, 5], [25, 4], [5, 2], [20, 5]]), a = q(pick([0, 0, 1, 2]) * p * k), S = court(a, q(p), k); return { q: `${k} intervalles entre ${texte(a)} et ${texte(en(S, k))}${petit('Un intervalle vaut…')}`, why: phrasePas(S), choices: choix(texte(S.pas), [k, p * k, 1, p * 2].filter(x => x !== p).map(String)) }; },
    () => { const [n, d, t] = pick([[1, 10, '0,1'], [1, 4, '0,25'], [1, 2, '0,5'], [1, 5, '0,2']]), e = rand(0, 9); return { q: `${d} intervalles entre ${e} et ${e + 1}${petit('Un intervalle vaut…')}`, why: `1 ÷ ${d} = ${t}.`, choices: choix(t, ['0,1', '0,25', '0,5', '0,2', '1', '0,4']) }; },
    () => lecture(court(q(rand(0, 9)), q(1, 10), 10)),
    () => lecture(court(q(rand(12, 78), 10), q(1, 100), 10)),
    () => { const [p, k] = pick([[2, 5], [5, 4], [25, 4], [20, 5]]); return lecture(systeme(q(0), q(p), 2 * k, k)); },
    () => { const d = pick([3, 4, 5]); return lecture(systeme(q(0), q(1, d), 2 * d, d, d)); },
    () => { // distance
      const a = q(rand(2, 16), 2), d = q(rand(2, 12), 2), c = plus(a, d);
      return { q: `A(${texte(a)}) et B(${texte(c)})${petit('AB = ?')}`, why: `La plus grande abscisse moins la plus petite : ${texte(c)} − ${texte(a)} = ${texte(d)}.`, choices: choix(texte(d), [plus(d, q(1)), plus(a, c), plus(d, q(1, 2)), moins(d, q(1, 2))].map(texte)) };
    },
    () => { const a = rand(0, 8), d = rand(1, 5); return { q: `A(${a}) et B(${a + 2 * d})${petit('abscisse du milieu de [AB] ?')}`, why: `AB = ${2 * d} ; la moitié est ${d} : ${a} + ${d} = ${a + d}.`, choices: choix(String(a + d), [2 * d, a + d + 1, a + d - 1, a + 2 * d + 1].map(String)) }; },
    () => { // intercaler
      const m = rand(11, 88), a = q(m, 10), z = q(m + 1, 10), r = rand(1, 9);
      return { q: `Un nombre entre ${texte(a)} et ${texte(z)} ?`, why: `On zoome : entre ${texte(a)} et ${texte(z)}, il y a ${texte(q(m * 10 + 1, 100))} ; ${texte(q(m * 10 + 2, 100))} ; …`, choices: choix(texte(q(m * 10 + r, 100)), [q(m * 10 - r, 100), q(m * 10 + 10 + r, 100), q(Math.floor(m / 10) * 100 + m % 10, 100)].map(texte)) };
    },
    () => { const d = pick([2, 3, 4, 5]), e = rand(1, 3), n = e * d + rand(1, d - 1); return { q: `${frac(n, d)}${petit('est entre…')}`, why: `${e} = ${e * d}/${d} et ${e + 1} = ${(e + 1) * d}/${d}.`, choices: choix(`${e} et ${e + 1}`, [`${e - 1} et ${e}`, `${e + 1} et ${e + 2}`, `${n} et ${d}`]) }; },
    () => pick([
      { q: 'Abscisse de l’origine ?', why: 'L’origine O est le point d’abscisse 0.', choices: choix('0', ['1', '10', 'O']) },
      { q: `Le nombre qui repère un point s’appelle…`, why: 'Le nombre qui repère un point est son abscisse.', choices: choix('abscisse', ['origine', 'unité', 'intervalle']) },
      { q: `A(4)${petit('4 est… de A')}`, why: 'A(4) veut dire : le point A a pour abscisse 4.', choices: choix('l’abscisse', ['l’origine', 'l’unité']) },
      { q: `${frac(3, 2)} et 1,5${petit('repèrent le même point ?')}`, why: '3/2 = 3 ÷ 2 = 1,5 : c’est le même nombre, donc le même point.', choices: choix('vrai', ['faux']) },
      { q: `Entre 1,2 et 1,3,${petit('il n’y a aucun nombre ?')}`, why: 'On peut toujours zoomer : 1,25 est entre les deux.', choices: choix('faux', ['vrai']) }
    ])
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles de l’étang', intro: 'Une question s’affiche en haut. Vise avec la sarbacane en roseau la bulle qui porte la bonne réponse.', feu: '🫧 À l’eau !', perdu: 'Plus de graines dans la sarbacane !', fini: 'L’étang s’endort !' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch17'] = C;
})(window.MJ);
