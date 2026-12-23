/* Contenu du chapitre 5 de 6e « Heures et durées » (univers « La Machine à voyager dans le temps »).
   Ce fichier contient :
   - MJ.Tps : horaires et durées écrits (7 h 05, 07:05, 1 h 30 min), horaire tapé (19 h 45 = 19h45 = 19:45, midi, minuit),
     cadran à aiguilles, réservoir de 60 minutes et frise avec ses sauts en SVG, tirage d'horaires simples ;
   - le jeu de tri (horaire ou durée) et les questions du jeu de bulles.
   Les horaires et les durées sont en minutes entières. Les durées tapées sont lues par MJ.Vit (3e, chapitre 17), à charger avant.
   Source : la leçon de David « [cours]Heures et durees.tex » (Drive, 6e, chapitre 5) :
   I. Horaires, durées et unités, II. Convertir des durées, III. Calculer avec des horaires et des durées. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { lireDuree, nb } = MJ.Vit;
  const O = '#1f1a4d', S = '\u00a0';

  /* ================= Écriture ================= */
  const deux = n => String(n).padStart(2, '0');
  const jour = t => ((t % 1440) + 1440) % 1440;
  /* 465 → « 7 h 45 » ; 1470 → « 0 h 30 » ; 900 → « 15 h » */
  const heure = t => { t = jour(t); return `${Math.floor(t / 60)}${S}h${t % 60 ? S + deux(t % 60) : ''}`; };
  /* 465 → « 07:45 » */
  const digital = t => { t = jour(t); return `${deux(Math.floor(t / 60))}:${deux(t % 60)}`; };
  /* 137 → « 2 h 17 min » (u : grande et petite unité) */
  const duree = (d, u = ['h', 'min']) => {
    const a = Math.floor(d / 60), b = d % 60, L = [];
    if (a) L.push(`${a}${S}${u[0]}`);
    if (b || !a) L.push(`${b}${S}${u[1]}`);
    return L.join(' ');
  };
  const MS = ['min', 's'];

  /* ================= Horaire tapé ================= */
  /* Renvoie des minutes, ou null : 19 h 45, 19h45, 19:45, 7 h, midi, minuit */
  const lireHeure = s => {
    const t = String(s || '').toLowerCase().replace(/^[^=]*=/, '').replace(/[\s\u00a0\u202f]/g, '').replace(/heures?/, 'h').replace(/(minutes?|min|mn|m)$/, '');
    if (t === 'midi') return 720;
    if (t === 'minuit') return 0;
    const m = t.match(/^(\d{1,2})[h:](\d{1,2})?$/);
    if (!m || +m[1] > 24 || +(m[2] || 0) > 59) return null;
    return jour(+m[1] * 60 + +(m[2] || 0));
  };
  /* Trou « horaire ». msgs : { minutes fausses: conseil } */
  const trouHeure = (t, msgs = {}) => ({
    rep: heure(t),
    check: s => {
      const x = lireHeure(s);
      if (x == null) return { ok: false, msg: /h\s*[6-9]\d/i.test(String(s)) ? 'Un horaire ne dépasse jamais 59 minutes.' : 'Écris un horaire, par exemple 16 h 05.' };
      if (x === jour(t)) return { ok: true };
      const c = Object.keys(msgs).find(k => jour(Number(k)) === x);
      return { ok: false, msg: c != null ? msgs[c] : Math.abs(x - jour(t)) === 720 ? 'Attention : matin ou après-midi ?' : '' };
    }
  });

  /* ================= Figures ================= */
  /* Cadran à aiguilles, comme dans la leçon : 60 traits, petite aiguille (heures), grande aiguille (minutes) */
  const cadran = (t, o = {}) => {
    const m = ((t % 720) + 720) % 720, a = (m % 60) * 6, b = m / 2;
    let s = `<svg class="hd-cadran ${o.classe || ''}" viewBox="0 0 200 200" role="img" aria-label="${o.label || 'Cadran à aiguilles'}"><circle cx="100" cy="100" r="94" fill="#ffc54a" stroke="${O}" stroke-width="5"/><circle cx="100" cy="100" r="82" fill="#fffdf4" stroke="${O}" stroke-width="3"/>`;
    for (let i = 0; i < 60; i++) s += `<path d="M100 20V${i % 5 ? 25 : 31}" stroke="${O}" stroke-width="${i % 5 ? 1.4 : 3.6}" transform="rotate(${i * 6} 100 100)"/>`;
    for (let i = 1; i <= 12; i++) { const r = i * Math.PI / 6; s += `<text x="${(100 + 58 * Math.sin(r)).toFixed(1)}" y="${(106.5 - 58 * Math.cos(r)).toFixed(1)}" class="hd-chiffre">${i}</text>`; }
    return s + `<path class="hd-petite" d="M100 109V60" transform="rotate(${b} 100 100)"/><path class="hd-grande" d="M100 114V28" transform="rotate(${a} 100 100)"/><circle cx="100" cy="100" r="7" fill="${O}"/></svg>`;
  };

  /* Secteur d'un disque de 60 minutes, rempli de m minutes */
  const secteur = (m, cx, cy, r) => {
    if (m <= 0) return '';
    if (m >= 60) return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#19b5a5"/>`;
    const a = m * Math.PI / 30;
    return `<path d="M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${m > 30 ? 1 : 0} 1 ${(cx + r * Math.sin(a)).toFixed(2)} ${(cy - r * Math.cos(a)).toFixed(2)}Z" fill="#19b5a5"/>`;
  };
  /* Réservoir : un disque vaut 1 h, avec ses quarts d'heure */
  const reservoir = (m, o = {}) => {
    let s = `<svg class="hd-reservoir ${o.classe || ''}" viewBox="0 0 200 200" role="img" aria-label="Réservoir de 60 minutes${o.muet ? '' : ` rempli de ${m} minutes`}"><circle cx="100" cy="100" r="72" fill="#fffdf4"/>${secteur(m, 100, 100, 72)}<circle cx="100" cy="100" r="72" fill="none" stroke="${O}" stroke-width="5"/>`;
    for (let i = 0; i < 12; i++) s += `<path d="M100 28V${i % 3 ? 37 : 46}" stroke="${O}" stroke-width="${i % 3 ? 2.5 : 5}" transform="rotate(${i * 30} 100 100)"/>`;
    [[60, 100, 21], [15, 187, 107], [30, 100, 194], [45, 13, 107]].forEach(([n, x, y]) => { s += `<text x="${x}" y="${y}" class="hd-chiffre">${n}</text>`; });
    if (o.poignee) { const a = m * Math.PI / 30; s += `<path d="M100 100L${100 + 72 * Math.sin(a)} ${100 - 72 * Math.cos(a)}" stroke="#e2436b" stroke-width="5"/><circle cx="${100 + 72 * Math.sin(a)}" cy="${100 - 72 * Math.cos(a)}" r="12" fill="#e2436b" stroke="${O}" stroke-width="3"/>`; }
    return s + '</svg>';
  };

  /* Frise : L = [horaires], sauts = [textes entre deux horaires] ; o.lapin : numéro du point où se trouve Tempo ; o.vus : nombre d'horaires écrits.
     Les écarts sont dessinés sans échelle, comme sur la leçon. */
  const frise = (L, sauts = [], o = {}) => {
    const W = 520, x0 = 48, dx = L.map((t, i) => (i ? Math.max(1.3, Math.min(2.4, Math.sqrt((t - L[i - 1]) / 30))) : 0)), tot = dx.reduce((a, b) => a + b, 0) || 1;
    let c = 0; const X = dx.map(d => { c += d; return x0 + (W - 2 * x0 - 10) * c / tot; });
    let s = `<svg class="hd-frise" viewBox="0 0 ${W} 150" role="img" aria-label="Frise des horaires"><path d="M8 104H${W - 16}" stroke="${O}" stroke-width="4"/><path d="M${W - 4} 104l-15 -8v16z" fill="${O}"/>`;
    X.forEach((x, i) => {
      s += `<path d="M${x} 95v18" stroke="${O}" stroke-width="4"/>`;
      if (o.vus == null || i < o.vus || i === L.length - 1) s += `<text x="${x}" y="136" class="hd-num">${heure(L[i])}</text>`;
      if (i && sauts[i - 1] != null) { const a = X[i - 1], m = (a + x) / 2; s += `<path d="M${a + 3} 90Q${m} 34 ${x - 5} 86" class="hd-saut"/><path d="M${x - 2} 92l-13 -6l9 -8z" fill="#c2255c"/><text x="${m}" y="46" class="hd-num hd-rose">${sauts[i - 1]}</text>`; }
    });
    if (o.lapin != null) s += `<image href="${MJ.ART.temps.img.tempo}" x="${X[o.lapin] - 21}" y="52" width="42" height="43"/>`;
    return s + '</svg>';
  };

  /* ================= Tirages ================= */
  const cinq = (a, z) => rand(a / 5, z / 5) * 5;   // multiple de 5
  /* Trajet qui passe par une heure ronde : { a: départ, b: arrivée, m1: minutes jusqu'à l'heure ronde, h: heures entières, m2: minutes après } */
  const trajet = (o = {}) => {
    const m1 = o.fin ? pick([12, 13, 8, 18, 22]) : cinq(5, 40), m2 = o.fin ? pick([7, 12, 22, 5, 15]) : cinq(5, 25), h = o.h != null ? o.h : rand(1, 4), H = o.H != null ? o.H : rand(7, 19 - h);
    const a = H * 60 - m1, b = H * 60 + h * 60 + m2;
    return { a, b, m1, h, m2, r1: H * 60, r2: (H + h) * 60, d: b - a };
  };

  MJ.Tps = { S, deux, jour, heure, digital, duree, MS, lireHeure, trouHeure, cadran, reservoir, frise, cinq, trajet };

  /* ================= Données du chapitre ================= */
  const C = {};
  const h2 = (a, m = 0) => heure(a * 60 + m);

  /* ---------- Glisser-déposer : horaire ou durée ? ---------- */
  C.triCategories = [
    { id: 'horaire', label: 'Horaire', hint: 'à quel moment ?' },
    { id: 'duree', label: 'Durée', hint: 'combien de temps ?' }
  ];
  const HOR = [
    () => `Le train part à ${h2(rand(6, 9), cinq(5, 55))}.`, () => 'Rendez-vous à midi.', () => `Il est ${h2(2, 5)}.`, () => `Le match commence à ${h2(15)}.`,
    () => `Tempo se lève à ${h2(rand(6, 8), 30)}.`, () => 'La fête se termine à minuit.', () => `L’horloge affiche ${digital(rand(8, 18) * 60 + 30)}.`, () => `Le film finit à ${h2(22, 10)}.`, () => `La cantine ouvre à ${h2(11, 45)}.`
  ];
  const DUR = [
    () => `La récréation dure ${pick([10, 15, 20])}${S}min.`, () => `J’ai dormi 9${S}h.`, () => `Il y a ${h2(2, 5)} de trajet.`, () => `Le match dure 1${S}h 30${S}min.`,
    () => `Le gâteau cuit ${pick([25, 35, 40])}${S}min.`, () => 'Le voyage prend trois jours.', () => `Tempo court pendant ${rand(12, 50)}${S}s.`, () => 'J’ai attendu un quart d’heure.', () => `Le film dure 1${S}h 50${S}min.`
  ];
  C.triItems = (n = 12) => {
    const L = (gens, cat) => shuffle(gens).slice(0, n / 2).map(g => ({ cat, html: `<span class="hd-billet">${g()}</span>` }));
    return shuffle([...L(HOR, 'horaire'), ...L(DUR, 'duree')]);
  };
  C.triExplain = it => (it.cat === 'horaire' ? 'Un <strong>horaire</strong> indique à quel moment se produit un événement.' : 'Une <strong>durée</strong> mesure le temps écoulé entre deux instants.');
  C.triTextes = {
    titre: 'Les valises sont bouclées !', parfait: 'Aucune erreur : Tempo peut partir à l’heure !', reste: 'Billets', unite: 'billet',
    consigne: 'À quel moment, ou combien de temps ? Glisse chaque billet dans la bonne valise.', choisir: 'Choisis maintenant une valise.', rate: 'Pas cette valise !', nomCible: 'Valise'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="hd-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const min = n => `${n}${S}min`;
  const DEC = [[0.5, 30], [0.25, 15], [0.75, 45], [0.1, 6]];
  const QB = [
    () => { const [t, n] = pick([['une demi-heure', 30], ['un quart d’heure', 15], ['trois quarts d’heure', 45], ['une heure', 60]]); return { q: `${t} = ?`, why: `1${S}h = 60${S}min, donc ${t} = ${min(n)}.`, choices: choix(min(n), [15, 30, 45, 60, 25, 75].map(min)) }; },
    () => { const [t, v, u, F] = pick([['1 min', 60, 's', [100, 10, 24]], ['1 jour', 24, 'h', [12, 60, 7]], ['1 semaine', 7, 'jours', [5, 24, 10]], ['1 siècle', 100, 'ans', [10, 1000, 60]], ['1 an', 365, 'jours', [100, 360, 24]]]); return { q: `${t} = … ${u}`, why: `${t} = ${v} ${u}.`, choices: choix(String(v), F.map(String)) }; },
    () => { const h = rand(2, 5); return { q: `${h}${S}h = ?`, why: `${h} × 60 = ${h * 60}.`, choices: choix(min(h * 60), [min(h * 100), min(h * 60 + 60), min(h * 10)]) }; },
    () => { const m = pick([10, 15, 20, 30, 40, 45]); return { q: `1${S}h ${min(m)} = ?`, why: `60 + ${m} = ${60 + m}.`, choices: choix(min(60 + m), [min(100 + m), min(50 + m), min(m)]) }; },
    () => { const h = pick([1, 1, 2]), m = pick([5, 10, 15, 20, 30]), t = h * 60 + m; return { q: `${min(t)} = ?`, why: `${t} = 60 × ${h} + ${m}.`, choices: choix(duree(t), [duree(h * 60 + m + 10), duree(t + 60), `${h}${S}h ${min(m + 20)}`]) }; },
    () => { const [d, m] = pick(DEC), k = rand(1, 3); return { q: `${nb(k + d)}${S}h = ?`, why: `${nb(d)}${S}h = ${min(m)}.`, choices: choix(duree(k * 60 + m), [`${k}${S}h ${min(d === .5 ? 50 : d === .1 ? 10 : d * 100)}`, duree(k * 60 + (m === 30 ? 5 : 30)), duree(k * 60 + (m === 15 ? 45 : 15))]) }; },
    () => { const [d, m] = pick(DEC.slice(0, 3)), k = rand(1, 3); return { q: `${duree(k * 60 + m)} = ?`, why: `${min(m)} = ${nb(d)}${S}h.`, choices: choix(`${nb(k + d)}${S}h`, [`${k},${m}${S}h`, `${nb(k + (d === .5 ? .25 : .5))}${S}h`, `${nb(k + (d === .75 ? .25 : .75))}${S}h`]) }; },
    () => { const t = rand(1, 10) * 60 + pick([0, 15, 30, 45]); return { q: `${heure(t)} ${t < 360 ? 'de l’après-midi' : 'du soir'}`, why: `On ajoute 12${S}h : ${heure(t + 720)}.`, choices: choix(heure(t + 720), [heure(t + 600), heure(t + 660), heure(t)]) }; },
    () => { const H = rand(8, 18), m = pick([40, 45, 50]), d = pick([20, 25, 30]); return { q: `${h2(H, m)} + ${min(d)} ?`, why: `${m} + ${d} = ${m + d}, et ${min(m + d)} = ${duree(m + d)}.`, choices: choix(h2(H, m + d), [h2(H, m + d - 60), h2(H, m + d + 10), h2(H + 1, m)]) }; },
    () => { const H = rand(8, 18), m1 = pick([10, 15, 20]), m2 = pick([5, 10, 15, 20]); return { q: `De ${h2(H, -m1)} à ${h2(H, m2)} ?`, why: `${m1} + ${m2} = ${m1 + m2}, en passant par ${h2(H)}.`, choices: choix(min(m1 + m2), [min(m1 + m2 + 10), min(60 - m1 + m2), min(m1 + m2 + 25)]) }; },
    () => { const H = rand(8, 20), d = pick([10, 15, 20, 25]); return { q: `${h2(H)} − ${min(d)} ?`, why: `On recule de ${min(d)} avant ${h2(H)}.`, choices: choix(h2(H, -d), [h2(H, d), h2(H, 60 - d), h2(H, -d - 10)]) }; },
    () => { const t = rand(1, 11) * 60 + pick([10, 15, 20, 30, 40, 45]); return { q: `${cadran(t)}<small>le matin</small>`, why: `Petite aiguille : les heures. Grande aiguille : les minutes. Il est ${heure(t)}.`, choices: choix(heure(t), [heure(t + 60), heure(t + 30), heure((t % 60 / 5 || 12) * 60 + Math.floor(t / 60) * 5)]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les bulles temporelles', intro: 'La machine souffle des bulles de temps ! Une question s’affiche en haut : vise la bulle qui porte la bonne réponse.',
    feu: '⏳ Dans le tunnel !', perdu: 'Tempo est coincé dans le tunnel !', fini: 'Retour au présent !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch05'] = C;
})(window.MJ);
