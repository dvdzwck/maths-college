/* Contenu du chapitre 3 de 4e « Racine carrée » (univers « La Forêt des racines magiques »).
   Ce fichier contient :
   - MJ.Rac : écriture d'une racine carrée en HTML (R) ou en SVG (RS), lecture des réponses tapées, figures
     (carré coté, disque, mosaïque, droite graduée, carré de Socrate, écran de calculatrice) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Réponses acceptées : √20 = racine de 20 = sqrt(20) ; 4√15 = 4 × √15 ; 0,5 = 0.5 = 1/2 ; unité facultative.
   Source : la leçon de David « [cours]Racine carree.pdf » (Drive, 4e, chapitre 3) :
   I. Carrés parfaits, II. La racine carrée d'un nombre positif, III. Racine carrée et géométrie. */
(function (MJ) {
  const { rand, pick, shuffle, dec, frac } = MJ.U;
  const O = '#1d2f2a', V = '#6a3fb5', IMG = 'img/foret/';
  const nb = x => dec(x).replace('-', '−').replace(/ /g, '\u00a0');

  /* ================= Écriture ================= */
  const texte = t => String(t).replace(/<sup>2<\/sup>/g, '²').replace(/<[^>]*>/g, '');
  /* Racine carrée avec sa barre, à la taille du texte : R(30), R('100 − 64') */
  const R = t => `<span class="rm-r" role="img" aria-label="racine carrée de ${texte(t)}"><svg viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.5 12 L3.5 10.4 L7 19 L12 0"/></svg><span>${t}</span></span>`;
  /* La même dans un dessin SVG, centrée en x, posée sur la ligne y */
  const RS = (x, y, t, taille = 24, coul = O) => {
    const l = String(t).length * taille * .56, g = x - l / 2 + taille * .2;
    return `<g fill="${coul}"><path d="M${g - taille * .55} ${y - taille * .3} l${taille * .14} ${-taille * .08} l${taille * .16} ${taille * .42} l${taille * .2} ${-taille * .98} H${g + l + taille * .06}" fill="none" stroke="${coul}" stroke-width="${taille * .09}" stroke-linejoin="round" stroke-linecap="round"/><text x="${g + l / 2}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}">${t}</text></g>`;
  };
  const v = l => `<i class="m-var">${l}</i>`;
  const signe = n => (n < 0 ? `(−${nb(-n)})` : nb(n));
  const pourquoi = (a, r) => `${R(nb(a))} = ${nb(r)} car ${nb(r)}² = ${nb(a)}`;

  /* ================= Lecture des réponses tapées ================= */
  const egaux = (a, b) => Math.abs(a - b) < 1e-9;
  /* « 4 × √15 » -> { v: valeur, rac: true } ; « 0,5 » -> { v: 0.5, rac: false } ; null si illisible */
  function lire(brut) {
    const t = String(brut == null ? '' : brut).toLowerCase().normalize('NFC').trim().replace(/[−–—]/g, '-')
      .replace(/racines?\s*(carr[ée]e?s?)?\s*(de\s*|d['’]\s*)?|sqrt|\brac\b/g, '√')
      .replace(/^=/, '').replace(/\s+/g, '').replace(/,/g, '.').replace(/[×x·•]/g, '*').replace(/[÷:]/g, '/')
      .replace(/(\d|\))(km\/h|m[èe]tres?|carreaux|champignons|[cdm]?m[²2]?)$/, '$1');
    const N = '\\d+(?:\\.\\d+)?', val = s => (s.includes('/') ? s.split('/').reduce((a, b) => a / b) : +s);
    let m;
    if ((m = t.match(new RegExp(`^([-+]?)(${N}(?:/${N})?)$`)))) { const x = val(m[2]) * (m[1] === '-' ? -1 : 1); return Number.isFinite(x) ? { v: x, rac: false } : null; }
    if ((m = t.match(new RegExp(`^([-+]?)(?:(${N})\\*?)?√\\(?(${N})\\)?$`)))) return { v: (m[1] === '-' ? -1 : 1) * (m[2] ? +m[2] : 1) * Math.sqrt(+m[3]), rac: true };
    if ((m = t.match(new RegExp(`^√\\(?(${N})\\)?\\*(${N})$`)))) return { v: Math.sqrt(+m[1]) * m[2], rac: true };
    return null;
  }
  const ILLISIBLE = { ok: false, msg: 'Je n’arrive pas à lire ta réponse.' };
  /* Un nombre calculé jusqu'au bout ; msgs : { valeur fausse: explication } */
  const num = (x, msgs = {}) => ({
    rep: nb(x),
    check: s => {
      const L = lire(s); if (!L) return ILLISIBLE;
      if (egaux(L.v, x)) return L.rac ? { ok: false, msg: 'C’est égal, mais calcule jusqu’au bout, sans le signe √.' } : { ok: true };
      const k = Object.keys(msgs).find(m => egaux(+m, L.v));
      return { ok: false, msg: k != null ? msgs[k] : '' };
    }
  });
  /* Une valeur exacte k√r (√ obligatoire) */
  const exacte = (r, k = 1) => ({
    rep: `${k === 1 ? '' : `${k} × `}√${nb(r)}`,
    check: s => {
      const L = lire(s); if (!L) return ILLISIBLE;
      if (egaux(L.v, k * Math.sqrt(r))) return { ok: true };
      return { ok: false, msg: !L.rac && Math.abs(L.v - k * Math.sqrt(r)) < .06 ? 'C’est une valeur approchée : donne la valeur exacte, avec le signe √.' : 'Écris ta réponse avec le signe √.' };
    }
  });
  /* Une valeur arrondie à 10^-d */
  const arrondi = (x, d) => {
    const a = Math.round(x * 10 ** d) / 10 ** d;
    return {
      rep: nb(a),
      check: s => {
        const L = lire(s); if (!L) return ILLISIBLE;
        if (egaux(L.v, a) && !L.rac) return { ok: true };
        return { ok: false, msg: egaux(L.v, x) && L.rac ? 'C’est la valeur exacte : on demande un arrondi.' : Math.abs(L.v - x) < .1 ? `Regarde bien le chiffre des ${d === 1 ? 'centièmes' : 'millièmes'} pour arrondir.` : '' };
      }
    };
  };

  /* ================= Figures ================= */
  const t_ = (x, y, t, s = 24, c = O, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Baloo 2" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
  /* Clairière carrée : aire écrite dedans, côté dessous ; barriere : le tour est clôturé */
  const carre = ({ aire = '', cote = '?', rac = null, barriere = false, classe = '' } = {}) => `<svg class="rm-fig ${classe}" viewBox="0 0 220 226" role="img" aria-label="Un carré${aire ? ` d’aire ${aire}` : ''}, côté : ${rac ? `racine carrée de ${rac}` : cote}">
    <rect x="25" y="12" width="170" height="170" rx="3" fill="#a9dd9a" stroke="${O}" stroke-width="4"/><path d="M48 60 l5 -12 5 12 M150 44 l5 -12 5 12 M60 158 l5 -12 5 12 M160 150 l5 -12 5 12" stroke="#4c9a56" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    ${barriere ? `<rect class="rm-barriere" x="25" y="12" width="170" height="170" fill="none" stroke="#b5762f" stroke-width="12" stroke-dasharray="9 5"/>` : ''}
    ${aire ? t_(110, 92, 'aire', 20) + t_(110, 120, aire, 26, V) : ''}
    <path d="M25 196 H195 M31 191 l-6 5 6 5 M189 191 l6 5 -6 5" stroke="${O}" stroke-width="2.5" fill="none"/>${rac ? RS(110, 222, rac, 22, V) : t_(110, 221, cote, 22, V)}</svg>`;
  const disque = ({ aire, r = '?' }) => `<svg class="rm-fig" viewBox="0 0 220 220" role="img" aria-label="Un disque d’aire ${aire}, rayon : ${r}"><circle cx="110" cy="110" r="96" fill="#a9dd9a" stroke="${O}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4 + .4; return `<image href="${IMG}amanite.png" x="${(98 + 88 * Math.cos(a)).toFixed(1)}" y="${(96 + 88 * Math.sin(a)).toFixed(1)}" width="24" height="27"/>`; }).join('')}<path d="M110 110 H200" stroke="${V}" stroke-width="4"/><circle cx="110" cy="110" r="5" fill="${O}"/>${t_(152, 101, r, 22, V)}${t_(110, 58, 'aire', 18)}${t_(110, 160, aire, 25, V)}</svg>`;
  const rectangle = (L, l, u = 'm') => `<svg class="rm-fig" viewBox="0 0 240 200" role="img" aria-label="Un rectangle de ${nb(L)} ${u} sur ${nb(l)} ${u}">${(() => { const w = 180, hh = Math.max(34, w * l / L); return `<rect x="10" y="${100 - hh / 2}" width="${w}" height="${hh}" fill="#ffe19a" stroke="${O}" stroke-width="4"/>${t_(100, 100 + hh / 2 + 28, `${nb(L)} ${u}`, 22)}${t_(198, 108, `${nb(l)} ${u}`, 22, O, 'start')}`; })()}</svg>`;
  /* n × n champignons bien rangés ; k : nombre planté (les cases vides restent en pointillés) */
  const mosaique = (n, k = n * n) => {
    const c = 240 / n; let s = '';
    for (let i = 0; i < n * n; i++) { const x = (i % n) * c, y = Math.floor(i / n) * c; s += `<rect x="${(x + 6).toFixed(1)}" y="${(y + 6).toFixed(1)}" width="${c.toFixed(1)}" height="${c.toFixed(1)}" fill="${i < k ? (i + Math.floor(i / n)) % 2 && n % 2 === 0 || (n % 2 && i % 2) ? '#c9ecbc' : '#b4e2a5' : '#fff8'}" stroke="${O}" stroke-width="1.5"/>${i < k ? `<image class="rm-champi" style="animation-delay:${Math.min(900, i * 12)}ms" href="${IMG}amanite.png" x="${(x + 6 + c * .12).toFixed(1)}" y="${(y + 6 + c * .08).toFixed(1)}" width="${(c * .76).toFixed(1)}" height="${(c * .84).toFixed(1)}"/>` : ''}`; }
    return `<svg class="rm-fig rm-mosaique" viewBox="0 0 252 252" role="img" aria-label="Un carré de ${n} cases sur ${n}"><rect x="3" y="3" width="246" height="246" rx="6" fill="#fffdf5" stroke="${O}" stroke-width="5"/>${s}</svg>`;
  };
  /* Droite graduée de a à b ; pts : [[valeur, nombre sous la racine]] ; carres : écrit aussi √16, √25… sous les entiers */
  const axe = (a, b, pts = [], carres = false) => {
    const X = x => 40 + (x - a) * 520 / (b - a); let s = '';
    for (let i = a; i <= b; i++) s += `<path d="M${X(i)} 58 V78" stroke="${O}" stroke-width="4"/>${t_(X(i), 102, i, 24)}${carres ? RS(X(i), 132, i * i, 19, '#4d6b60') : ''}`;
    return `<svg class="rm-axe" viewBox="0 0 600 ${carres ? 142 : 110}" role="img" aria-label="Droite graduée de ${a} à ${b}"><path d="M14 68 H584 M574 60 l12 8 -12 8" stroke="${O}" stroke-width="4" fill="none"/>${s}${pts.map(([x, r]) => `<circle cx="${X(x)}" cy="68" r="7" fill="${V}"/>${RS(X(x), 42, r, 24, V)}`).join('')}</svg>`;
  };
  const socrate = () => `<svg class="rm-fig" viewBox="0 0 220 226" role="img" aria-label="Un carré de 2 m de côté ; le carré qui joint les milieux de ses côtés est formé de 4 demi-carrés, son aire est 2 m²"><rect x="20" y="14" width="180" height="180" fill="#eef7e6" stroke="${O}" stroke-width="3"/><path d="M110 14 L200 104 L110 194 L20 104 Z" fill="#d9c4ff" stroke="${V}" stroke-width="5"/><path d="M110 14 V194 M20 104 H200" stroke="${O}" stroke-width="2.5" stroke-dasharray="7 5"/>${t_(110, 218, '2 m', 20)}${t_(110, 98, '2 m²', 22, V)}</svg>`;
  const ecran = (calcul, x) => `<div class="rm-ecran" role="img" aria-label="Écran de calculatrice"><span>${calcul}</span><b>${String(x.toFixed(9)).replace('.', ',')}</b></div>`;
  const duo = (fig, txt) => `<div class="rm-duo">${fig}<div>${txt}</div></div>`;

  /* ================= Tirages ================= */
  const PARFAITS = Array.from({ length: 12 }, (_, i) => (i + 1) ** 2);
  const estParfait = n => Number.isInteger(Math.sqrt(n));
  const nonParfait = (a = 2, b = 143) => { let n; do n = rand(a, b); while (estParfait(n)); return n; };
  const entre = n => { const k = Math.floor(Math.sqrt(n)); return { k, why: `${k * k} < ${n} < ${(k + 1) ** 2}, donc ${k} < ${R(n)} < ${k + 1}` }; };

  MJ.Rac = { O, V, IMG, nb, R, RS, v, signe, pourquoi, lire, num, exacte, arrondi, t_, carre, disque, rectangle, mosaique, axe, socrate, ecran, duo, PARFAITS, estParfait, nonParfait, entre };

  const C = {};
  C.touches = [{ texte: '√', ajoute: '√' }, { texte: '−', ajoute: '−' }];
  C.aideSaisie = 'Tape un nombre, par exemple 7 ou 0,5.';

  /* ================= Glisser-déposer : trois souches ================= */
  C.triCategories = [
    { id: 'e', label: 'Nombre entier', hint: 'comme √81 = 9' },
    { id: 'p', label: 'Pas un entier', hint: 'comme √30, entre 5 et 6' },
    { id: 'n', label: 'N’existe pas', hint: 'racine d’un nombre négatif' }
  ];
  const ent = (t, r) => [t, `= ${r}`], CARRE_NEG = 'aucun nombre n’a un carré négatif';
  const pasEnt = n => { const E = Math.floor(Math.sqrt(n)); return [R(n), `est compris entre ${E} et ${E + 1}`]; };
  const ITEMS_TRI = {
    e: [ent(R(49), 7), ent(R(144), 12), ent(R(1), 1), ent(R(64), 8), ent(R('2 500'), 50), ent(R(0), 0), ent(R(121), 11), ent(`(${R(13)})<sup>2</sup>`, 13), ent(R('(−5)<sup>2</sup>'), `${R(25)} = 5`), ent(R('19<sup>2</sup>'), 19)],
    p: [...[2, 3, 20, 50, 90, 110, 75, 7].map(pasEnt), [R('0,25'), '= 0,5'], [R('0,09'), '= 0,3']],
    n: [4, 16, 1, 25, 100, 81, 9].map(n => [R(`−${n}`), `n’existe pas : ${CARRE_NEG}`])
  };
  C.triItems = (count = 12) => shuffle(Object.keys(ITEMS_TRI).flatMap(cat => shuffle(ITEMS_TRI[cat]).slice(0, count / 3).map(([t, why]) => ({ cat, t, why, html: `<span class="rm-piece">${t}</span>` }))));
  C.triTous = ITEMS_TRI;
  C.triExplain = it => `${it.t} ${it.why}.`;
  C.triTextes = {
    titre: 'Tout est rangé dans les souches !', parfait: 'Sans aucune erreur : Radix en lance son bonnet en l’air !', reste: 'Feuilles', unite: 'feuille',
    consigne: 'Glisse chaque feuille dans la bonne souche.', choisir: 'Choisis maintenant une souche.', rate: 'Pas cette souche !', nomCible: 'Souche'
  };

  /* ================= Dominos : un même nombre, plusieurs écritures ================= */
  const R2 = n => `(${R(n)})<sup>2</sup>`;
  const FAMILLES = [
    [R(4), '2', '1 + 1'], [R(9), '3', `${R(3)} × ${R(3)}`], [R(16), '4', '2²'], [R(25), '5', '10 ÷ 2'], [R(36), '6', '2 × 3'], [R(49), '7', R2(7)],
    [R(64), '8', '2 × 4'], [R(81), '9', '3²'], [R(100), '10', R2(10)], [R(121), '11', R2(11)], [R(144), '12', '3 × 4'], [R(1), '1', '1²'],
    [R('0,25'), '0,5', frac(1, 2)], [R('0,01'), '0,1', frac(1, 10)], ['5²', '25', '(−5)²'], ['6²', '36', R2(36)], [R(400), '20', '2 × 10'], [R('2 500'), '50', '5 × 10']
  ];
  const dom = t => ({ html: `<span class="rm-dom">${t}</span>` });
  C.dominosFamilles = FAMILLES;
  C.dominos = function (nbPoses = 6, intrus = 1) {
    const E = shuffle(FAMILLES.map((f, i) => ({ i, t: shuffle(f) }))), chaine = E.slice(0, nbPoses + 2), autres = E.slice(nbPoses + 2, nbPoses + 2 + intrus), L = [];
    for (let k = 0; k <= nbPoses; k++) L.push({ g: dom(chaine[k].t[1]), d: dom(chaine[k + 1].t[0]), vg: chaine[k].i, vd: chaine[k + 1].i });
    const pieges = autres.map(f => { const c = pick(chaine.slice(2)); return { g: dom(f.t[0]), d: dom(c.t[2]), vg: f.i, vd: c.i, intrus: true }; });
    return { depart: L[0], main: shuffle([...L.slice(1), ...pieges]), aPoser: nbPoses };
  };

  /* ================= Jeu de bulles ================= */
  const b = t => `<span class="rm-bul${texte(t).length > 6 ? ' rm-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => { const L = [...new Set(faux.map(String))].filter(x => x !== String(bon)); return shuffle([{ html: b(bon), good: true }, ...shuffle(L).slice(0, 3).map(x => ({ html: b(x), good: false }))]); };
  const QB = [
    () => { const r = rand(2, 12); return { q: `${R(r * r)} = ?`, why: `${pourquoi(r * r, r)}.`, choices: choix(r, [r + 1, r - 1, r + 2, nb(r * r / 2)]) }; },
    () => { const r = rand(4, 12); return { q: `${R(r * r)} = ?`, why: `${pourquoi(r * r, r)}.`, choices: choix(r, [r + 1, r - 1, r - 2, r + 10]) }; },
    () => { const r = rand(3, 12); return { q: `${r}² = ?`, why: `${r} × ${r} = ${r * r}.`, choices: choix(r * r, [2 * r, (r + 1) ** 2, (r - 1) ** 2, r * r + r]) }; },
    () => { const n = nonParfait(2, 120), E = entre(n), k = E.k, f = i => `${i} et ${i + 1}`; return { q: `Entre quels entiers est ${R(n)} ?`, why: `${E.why}.`, choices: choix(f(k), [f(k + 1), f(k + 2), k > 1 ? f(k - 1) : f(4), k > 2 ? f(k - 2) : f(5)]) }; },
    () => { const n = pick([3, 5, 7, 11, 13, 17, 23]); return { q: `(${R(n)})<sup>2</sup> = ?`, why: `Le carré de ${R(n)} est ${n}, par définition.`, choices: choix(n, [n * n, 2 * n, nb(n / 2), n + 2]) }; },
    () => { const n = pick([4, 6, 7, 9, 15, 19]); return { q: `${R(`${n}<sup>2</sup>`)} = ?`, why: `${n} est positif et son carré est ${n}².`, choices: choix(n, [n * n, 2 * n, n + 1, nb(n / 2)]) }; },
    () => { const [a, r] = pick([[.25, .5], [.09, .3], [.81, .9], [.04, .2], [.36, .6], [.49, .7]]); return { q: `${R(nb(a))} = ?`, why: `${pourquoi(a, r)}.`, choices: choix(nb(r), [nb(r / 10), nb(a / 2), nb(r * 10), nb(r + .1)]) }; },
    () => { const [a, r] = pick([[400, 20], [900, 30], [1600, 40], [2500, 50], [3600, 60], [4900, 70]]); return { q: `${R(nb(a))} = ?`, why: `${pourquoi(a, r)}.`, choices: choix(r, [r / 10, r * 10, r + 10, r - 5]) }; },
    () => { const p = pick(PARFAITS.slice(3)), F = new Set(); while (F.size < 3) F.add(nonParfait(8, 143)); return { q: 'Lequel est un carré parfait ?', why: `${p} = ${Math.sqrt(p)}².`, choices: choix(p, [...F]) }; },
    () => { const r = rand(3, 12); return { q: `Un carré a une aire de ${r * r} cm².<br>Son côté ?`, why: `${R(r * r)} = ${r}, donc ${r} cm.`, choices: choix(`${r} cm`, [`${nb(r * r / 4)} cm`, `${r + 1} cm`, `${nb(r * r / 2)} cm`, `${r - 1} cm`]) }; },
    () => { const n = rand(3, 9); return { q: `(−${n})² = ?`, why: `(−${n}) × (−${n}) = ${n * n} : un carré est toujours positif.`, choices: choix(n * n, [`−${n * n}`, `−${2 * n}`, 2 * n, (n + 1) ** 2]) }; },
    () => { const n = pick([4, 9, 16, 25, 36]), r = Math.sqrt(n); return { q: `${R(`−${n}`)} = ?`, why: 'Aucun nombre n’a un carré négatif.', choices: choix('n’existe pas', [`−${r}`, r, `−${nb(n / 2)}`, `−${n * 2}`]) }; },
    () => { const [n, r] = pick([[24, 5], [26, 5], [48, 7], [50, 7], [99, 10], [102, 10], [80, 9], [37, 6], [63, 8]]); return { q: `L’entier le plus proche de ${R(n)} ?`, why: `${n} est tout près de ${r * r}, et ${R(r * r)} = ${r}.`, choices: choix(r, [r + 1, r - 1, n, r + 2]) }; },
    () => { const [a, c, r] = pick([[100, 64, 6], [25, 9, 4], [25, 16, 3], [100, 36, 8]]); return { q: `${R(`${a} − ${c}`)} = ?`, why: `On calcule d’abord ${a} − ${c} = ${r * r}, puis ${R(r * r)} = ${r}.`, choices: choix(r, [Math.sqrt(a) - Math.sqrt(c), r * r, r + 3, r - 2]) }; }
  ];
  let pile = [];
  C.QB = QB;   // pour les vérifications
  C.bubbleQuestion = () => { if (!pile.length) pile = shuffle(QB); return pile.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles des lucioles', intro: 'Une question s’affiche en haut. Vise avec ton lance-glands la bulle qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '🌰 C’est parti !', perdu: 'Plus de glands !', fini: 'Les lucioles vont dormir !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch03'] = C;
})(window.MJ);
