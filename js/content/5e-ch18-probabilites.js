/* Contenu du chapitre 18 de 5e « S'initier aux probabilités » (univers « Le Parc des œufs mystères »).
   Ce fichier contient :
   - MJ.Oeufs : œufs de couleur et nids en SVG, œuf éclos, roue à secteurs, échelle des probabilités, courbe de fréquences,
     événements sur des numéros, écritures d'une même probabilité ;
   - le jeu de tri et les questions du jeu de bulles.
   Les probabilités tapées passent par MJ.Proba (3e, chapitre 15), à charger avant.
   Source : la leçon de David « [cours]S'initier aux probabilites.tex » (Drive, 5e, chapitre 18) :
   I. Le vocabulaire du hasard, II. L'échelle des probabilités, III. Calculer une probabilité, IV. Fréquence et probabilité. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { nb, egal, fracT, liste, issues } = MJ.Proba;
  const O = '#2b1d4a';
  const IMG = 'img/oeufs/';

  /* ================= Œufs et nids ================= */
  /* bebe : image du bébé dinosaure qui sort de l'œuf */
  const COUL = {
    r: { un: 'rouge', des: 'rouges', c: '#f2745f', f: '#b93524', bebe: 'diplo' },
    b: { un: 'bleu', des: 'bleus', c: '#7fa8f0', f: '#2f55ad', bebe: 'stego' },
    j: { un: 'jaune', des: 'jaunes', c: '#ffd766', f: '#c98a00', bebe: 'ptero' },
    v: { un: 'vert', des: 'verts', c: '#7fd6a0', f: '#1f7d4c', bebe: 'trice' }
  };
  const COQUE = 'M0 -50 C22 -50 38 -14 38 12 A38 38 0 0 1 -38 12 C-38 -14 -22 -50 0 -50 Z';
  /* Chaque couleur a aussi son motif : on reconnaît les œufs sans la couleur */
  const MOTIF = {
    r: f => [[-14, -16, 6], [14, -4, 7], [-12, 18, 8], [16, 26, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join(''),
    b: f => `<path d="M-31 -10 Q0 4 31 -10 M-37 12 Q0 28 37 12" fill="none" stroke="${f}" stroke-width="7"/>`,
    j: f => `<path d="M-34 2 l11 -11 11 11 11 -11 11 11 11 -11 11 11" fill="none" stroke="${f}" stroke-width="6" stroke-linejoin="round"/>`,
    v: f => [[0, -20], [-17, 6], [17, 6], [0, 30]].map(([x, y]) => `<path d="M${x} ${y - 9} l8 9 -8 9 -8 -9 z" fill="${f}"/>`).join('')
  };
  /* Un œuf centré en (x, y), de hauteur t ; coul : r, b, j, v ou null (œuf beige) ; num : numéro écrit dessus */
  const oeuf = (coul, x, y, t, { num = null, plus = '' } = {}) => {
    const k = COUL[coul], e = t / 104;
    return `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${e.toFixed(3)})" ${plus}><path d="${COQUE}" fill="${k ? k.c : '#fff3d9'}"/>${k && num == null ? MOTIF[coul](k.f) : ''}<path d="${COQUE}" fill="none" stroke="${O}" stroke-width="5"/><path d="M-20 -14 Q-16 -30 -6 -36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>${num != null ? `<text y="24" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${String(num).length > 2 ? 26 : 42}" fill="${O}">${num}</text>` : ''}</g>`;
  };
  /* Le bas de la coquille cassée, d'où sort un bébé dinosaure (image nom), dans un carré de côté 100 */
  const eclos = (nom, coul = null, classe = '') => {
    const k = COUL[coul];
    return `<svg class="ov-eclos ${classe}" viewBox="0 0 100 100" aria-hidden="true"><image href="${IMG}${nom}.png" x="14" y="2" width="72" height="72"/><path d="M12 54 l12 9 10 -10 12 11 11 -11 11 10 12 -9 C92 82 74 98 50 98 C26 98 8 82 12 54 Z" fill="${k ? k.c : '#fff3d9'}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  };
  const total = S => Object.values(S).reduce((a, b) => a + b, 0);
  const compte = (n, c) => `${n} ${n > 1 ? COUL[c].des : COUL[c].un}`;
  const contenu = S => { const L = Object.keys(S).filter(c => S[c]).map(c => compte(S[c], c)); return `${total(S) > 1 ? 'œufs' : 'œuf'} : ${L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : L[0]}`; };
  const PAILLE = (() => { let s = ''; for (let i = 0; i < 40; i++) { const a = i / 40 * 2 * Math.PI, x = 120 + 104 * Math.cos(a), y = 92 + 76 * Math.sin(a), d = i % 2 ? .5 : -.42, u = a + Math.PI / 2 + d; s += `M${(x - 17 * Math.cos(u)).toFixed(1)} ${(y - 14 * Math.sin(u)).toFixed(1)} L${(x + 17 * Math.cos(u)).toFixed(1)} ${(y + 14 * Math.sin(u)).toFixed(1)} `; } return s; })();
  /* Un nid vu de dessus : S = { r: 3, b: 5 } ; ferme : une couverture de feuilles cache les œufs */
  const nid = (S, { ferme = false, classe = '', melange = false } = {}) => {
    let L = Object.keys(S).flatMap(c => Array(S[c]).fill(c)); if (melange) L = shuffle(L);
    const n = L.length, rangs = n <= 4 ? 1 : n <= 10 ? 2 : 3, col = Math.ceil(n / rangs), t = Math.min(62, 172 / col * 1.25, 122 / rangs), pas = Math.min(t * .84, 176 / col);
    const dessin = L.map((c, i) => { const r = Math.floor(i / col), dans = r === rangs - 1 ? n - r * col : col; return oeuf(c, 120 + ((i % col) - (dans - 1) / 2) * pas, 92 + (r - (rangs - 1) / 2) * t, t * .96); }).join('');
    return `<svg class="ov-nid ${classe}" viewBox="0 0 240 184" role="img" aria-label="${ferme ? 'Un nid caché sous des feuilles' : `Un nid de ${n} ${contenu(S)}`}">
      <ellipse cx="120" cy="92" rx="112" ry="84" fill="#a8743c" stroke="${O}" stroke-width="5"/><path d="${PAILLE}" stroke="#e3b566" stroke-width="5" stroke-linecap="round"/><ellipse cx="120" cy="92" rx="94" ry="67" fill="#fbe9bf" stroke="${O}" stroke-width="3"/>
      ${ferme ? `<g fill="#4aa564" stroke="${O}" stroke-width="3" stroke-linejoin="round">${[[70, 70, -30], [120, 54, 0], [170, 72, 35], [84, 118, -60], [154, 120, 70], [120, 96, 10]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-40 0 Q0 -34 40 0 Q0 34 -40 0 M-34 0 H34"/>`).join('')}</g><text x="120" y="120" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="84" fill="#fff" stroke="${O}" stroke-width="8" paint-order="stroke">?</text>` : dessin}</svg>`;
  };

  /* ================= Roue à secteurs égaux =================
     L : couleur de chaque secteur ('r', 'b', 'j', 'v') ; clic : secteurs à toucher ; tourne : angle en degrés */
  const roue = (L, { clic = false, tourne = 0, classe = '' } = {}) => {
    const n = L.length, pt = (a, r) => `${(110 + r * Math.cos(a)).toFixed(1)} ${(118 + r * Math.sin(a)).toFixed(1)}`, A = i => -Math.PI / 2 + i * 2 * Math.PI / n;
    return `<svg class="ov-roue ${classe}" viewBox="0 0 220 226" role="${clic ? 'group' : 'img'}" aria-label="Roue partagée en ${n} secteurs égaux : ${L.map(c => COUL[c].un).join(', ')}">
      <circle cx="110" cy="118" r="104" fill="${O}"/><g class="ov-disque" style="transform:rotate(${tourne}deg)">
      ${L.map((c, i) => { const m = (A(i) + A(i + 1)) / 2; return `<g ${clic ? `class="ov-secteur" data-i="${i}" tabindex="0" role="button" aria-label="Secteur ${i + 1} : ${COUL[c].un}"` : ''}><path d="M110 118 L${pt(A(i), 98)} A98 98 0 0 1 ${pt(A(i + 1), 98)} Z" fill="${COUL[c].c}" stroke="${O}" stroke-width="3"/><text x="${(110 + 68 * Math.cos(m)).toFixed(1)}" y="${(126 + 68 * Math.sin(m)).toFixed(1)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="${O}">${COUL[c].un[0].toUpperCase()}</text></g>`; }).join('')}</g>
      <circle cx="110" cy="118" r="11" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M96 2 h28 l-14 32 z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></svg>`;
  };

  /* ================= Échelle des probabilités =================
     repères : [[valeur, texte]] sous l'échelle ; points : [[valeur, texte, couleur]] au-dessus */
  const MOTS = [[0, 'impossible'], [.25, 'peu probable'], [.5, 'une chance sur deux'], [.75, 'très probable'], [1, 'certain']];
  const echelle = ({ reperes = [[0, '0'], [.25, '1/4'], [.5, '1/2'], [.75, '3/4'], [1, '1']], mots = true, points = [] } = {}) => {
    const X = v => 60 + v * 580, id = 'ovE' + Math.floor(Math.random() * 1e9);
    return `<svg class="ov-echelle" viewBox="0 0 700 ${points.length ? 190 : 130}" role="img" aria-label="Échelle des probabilités de 0 à 1"><defs><linearGradient id="${id}"><stop offset="0" stop-color="#ff9d8a"/><stop offset=".5" stop-color="#ffe08a"/><stop offset="1" stop-color="#86dca6"/></linearGradient></defs>
      <rect x="60" y="52" width="580" height="24" fill="url(#${id})" stroke="${O}" stroke-width="3"/>
      ${reperes.map(([v, t]) => `<path d="M${X(v)} 44 V84" stroke="${O}" stroke-width="4"/><text x="${X(v)}" y="108" text-anchor="middle" font-size="22" font-weight="800" fill="${O}">${t}</text>`).join('')}
      ${mots ? MOTS.map(([v, t]) => { const p = t === 'une chance sur deux' ? ['une chance', 'sur deux'] : [t]; return p.map((s, i) => `<text x="${X(v)}" y="${(p.length > 1 ? 16 : 32) + i * 19}" text-anchor="middle" font-size="18" font-weight="700" fill="${O}">${s}</text>`).join(''); }).join('') : ''}
      ${points.map(([v, t]) => `<path d="M${X(v)} 152 V${reperes.some(r => r[0] === v) ? 116 : 84}" stroke="#2f55ad" stroke-width="4"/><path d="M${X(v) - 8} ${reperes.some(r => r[0] === v) ? 124 : 92} l8 -12 8 12 z" fill="#2f55ad"/><text x="${X(v)}" y="174" text-anchor="${v < .1 ? 'start' : v > .9 ? 'end' : 'middle'}" font-size="18" font-weight="700" fill="#2f55ad">${t}</text>`).join('')}</svg>`;
  };

  /* ================= Courbe des fréquences =================
     points : [[nombre d'essais, fréquence]] ; droites : [[p, texte, couleur]] en pointillés */
  const courbe = (points, { droites = [], max = 5000, quoi = 'd’œufs observés' } = {}) => {
    const X = n => 48 + Math.log10(n) / Math.log10(max) * 330, Y = f => 160 - f * 140;
    const d = points.map(([n, f], i) => `${i ? 'L' : 'M'}${X(n).toFixed(1)} ${Y(f).toFixed(1)}`).join(' '), fin = points[points.length - 1];
    return `<svg class="ov-courbe" viewBox="0 0 410 196" role="img" aria-label="Fréquence selon le nombre ${quoi}"><rect x="48" y="20" width="330" height="140" fill="#fff"/>
      ${[0, .2, .4, .6, .8, 1].map(f => `<path d="M48 ${Y(f)} H378" stroke="#ddd3ee" stroke-width="1.5"/><text x="42" y="${Y(f) + 5}" text-anchor="end" font-size="13" font-weight="700" fill="${O}">${nb(f)}</text>`).join('')}
      ${[1, 10, 100, 1000].map(n => `<path d="M${X(n)} 20 V160" stroke="#ddd3ee" stroke-width="1.5"/><text x="${X(n)}" y="176" text-anchor="middle" font-size="13" font-weight="700" fill="${O}">${nb(n)}</text>`).join('')}
      <text x="213" y="193" text-anchor="middle" font-size="13" font-weight="700" fill="${O}">nombre ${quoi}</text><text x="48" y="13" font-size="13" font-weight="700" fill="${O}">fréquence</text>
      ${droites.map(([p, t, c]) => `<path d="M48 ${Y(p)} H378" stroke="${c}" stroke-width="3" stroke-dasharray="8 5"/><text x="383" y="${Y(p) + 5}" font-size="15" font-weight="800" fill="${c}">${t}</text>`).join('')}
      ${d ? `<path d="${d}" fill="none" stroke="#b5338a" stroke-width="3" stroke-linejoin="round"/><circle cx="${X(fin[0])}" cy="${Y(fin[1])}" r="5" fill="#b5338a" stroke="${O}" stroke-width="2"/>` : ''}<path d="M48 20 V160 H378" stroke="${O}" stroke-width="3" fill="none"/></svg>`;
  };

  /* ================= Événements sur des numéros de 1 à n ================= */
  const evenements = n => {
    const g = rand(Math.ceil(n * .55), n - 2), p = rand(3, Math.floor(n * .5) + 1);
    return [
      { t: 'un nombre pair', f: x => x % 2 === 0 }, { t: 'un nombre impair', f: x => x % 2 === 1 }, { t: 'un multiple de 3', f: x => x % 3 === 0 },
      ...(n > 7 ? [{ t: 'un multiple de 4', f: x => x % 4 === 0 }] : []), ...(n > 9 ? [{ t: 'un multiple de 5', f: x => x % 5 === 0 }] : []),
      { t: `un nombre supérieur à ${g}`, f: x => x > g }, { t: `un nombre inférieur à ${p}`, f: x => x < p }
    ].map(e => ({ ...e, L: issues(n, e.f) }));
  };

  /* ================= Une même probabilité, plusieurs écritures ================= */
  const VALEURS = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]];
  const ecritures = (k, n) => (k === 0 ? { nombre: '0', mot: 'impossible', pourcent: '0 %' } : k === n ? { nombre: '1', mot: 'certain', pourcent: '100 %' }
    : { fraction: frac(k, n), decimal: nb(k / n), pourcent: `${nb(100 * k / n)} %`, chances: `${k} chance${k > 1 ? 's' : ''} sur ${n}` });
  /* 1 − 3/8 = 5/8 ; 1 − 0,3 = 0,7 ; 100 % − 30 % = 70 % */
  const contraire = (k, n, forme) => (forme === 'fraction' ? `1 − ${frac(k, n)} = ${frac(n - k, n)}` : forme === 'pourcent' ? `100 % − ${nb(100 * k / n)} % = ${nb(100 * (n - k) / n)} %` : `1 − ${nb(k / n)} = ${nb((n - k) / n)}`);

  MJ.Oeufs = { O, IMG, COUL, oeuf, eclos, nid, total, compte, contenu, roue, echelle, courbe, evenements, VALEURS, ecritures, contraire };

  const C = {};

  /* ================= Glisser-déposer : cinq nids sur l'échelle des probabilités ================= */
  C.triCategories = [
    { id: 'i', label: 'Impossible', hint: 'P = 0' },
    { id: 'p', label: 'Peu probable', hint: 'P proche de 0' },
    { id: 'd', label: '1 chance sur 2', hint: 'P = 1/2' },
    { id: 't', label: 'Très probable', hint: 'P proche de 1' },
    { id: 'c', label: 'Certain', hint: 'P = 1' }
  ];
  const ITEMS_TRI = {
    i: [['Obtenir 7 avec un dé à 6 faces', 'aucune face ne porte le 7'], ['Prendre un œuf vert dans un nid d’œufs rouges', 'il n’y a aucun œuf vert'], ['Tirer un Z dans le mot DINOSAURE', 'il n’y a pas de Z dans DINOSAURE'], ['Obtenir 0 avec un dé à 6 faces', 'les faces vont de 1 à 6']],
    p: [['Obtenir 6 avec un dé à 6 faces', 'une seule issue favorable sur 6'], ['Prendre le seul œuf bleu parmi 10 œufs', 'une seule issue favorable sur 10'], ['Neige en août à Nice', 'c’est très rare, mais pas impossible'], ['Un événement qui a 5 % de chances de se réaliser', '5 %, c’est proche de 0'], ['Tirer un roi dans un jeu de 32 cartes', '4 cartes favorables sur 32']],
    d: [['Obtenir pile avec une pièce', 'une issue favorable sur 2'], ['Obtenir un nombre pair avec un dé à 6 faces', '3 issues favorables sur 6'], ['Prendre un œuf bleu : 4 bleus et 4 rouges', '4 issues favorables sur 8'], ['Obtenir plus de 3 avec un dé à 6 faces', '4, 5 et 6 : 3 issues favorables sur 6'], ['Un événement de probabilité 50 %', '50 % = 1/2']],
    t: [['Ne pas obtenir 6 avec un dé à 6 faces', '5 issues favorables sur 6'], ['Prendre un œuf bleu : 9 bleus et 1 rouge', '9 issues favorables sur 10'], ['La pluie, annoncée avec 90 % de chances', '90 %, c’est proche de 1'], ['Obtenir plus de 1 avec un dé à 6 faces', '5 issues favorables sur 6']],
    c: [['Obtenir moins de 10 avec un dé à 6 faces', 'toutes les faces sont inférieures à 10'], ['Obtenir pile ou face avec une pièce', 'il n’y a que ces deux issues'], ['Prendre un œuf bleu dans un nid d’œufs bleus', 'tous les œufs sont bleus'], ['Obtenir un nombre pair ou impair avec un dé', 'tous les nombres entiers sont pairs ou impairs']]
  };
  C.triItems = (count = 12) => {
    const deux = [], reste = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 3).forEach(([t, why], i) => (i < 2 ? deux : reste).push({ cat, t, why, html: `<span class="ov-fiche">${t}</span>` })));
    return shuffle([...deux, ...shuffle(reste).slice(0, count - deux.length)]);
  };
  C.triExplain = it => `${it.t} : ${it.why}.`;
  C.triTextes = {
    titre: 'Tous les œufs sont au chaud !', parfait: 'Sans aucune erreur : la gardienne du parc te félicite !', reste: 'Fiches', unite: 'fiche',
    consigne: 'De l’impossible au certain : glisse chaque fiche dans le bon nid.', choisir: 'Choisis maintenant un nid.', rate: 'Pas ce nid !', nomCible: 'Nid'
  };

  /* ================= Jeu de bulles : les œufs volants ================= */
  const b = t => `<span class="ov-bul${String(t).replace(/<[^>]*>/g, '').length > 7 ? ' ov-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux)].filter(x => x !== bon)).slice(0, 3).map(x => ({ html: b(x), good: false }))]);
  /* Fractions : on compare les valeurs, pour ne jamais proposer deux écritures de la bonne réponse */
  const choixF = (k, n, faux) => {
    const vus = [k / n], out = [];
    for (const [a, d] of [...shuffle(faux), [1, 7], [2, 9], [5, 7]]) if (out.length < 3 && d > 0 && a > 0 && !vus.some(v => Math.abs(v - a / d) < 1e-9)) { vus.push(a / d); out.push(frac(a, d)); }
    return choix(frac(k, n), out);
  };
  const petitNid = () => { const [c, d] = shuffle(Object.keys(COUL)), n = pick([5, 6, 7, 8, 9, 10]), k = rand(1, n - 1); return { c, d, n, k, S: { [c]: k, [d]: n - k } }; };
  const QB = [
    () => { const { c, n, k, S } = petitNid(); return { q: `<div class="ov-bul-q">${nid(S)}<span>P(œuf ${COUL[c].un}) = ?</span></div>`, why: `${k} favorable${k > 1 ? 's' : ''} sur ${n} : ${egal(k, n)}.`, choices: choixF(k, n, [[n - k, n], [k, n - k], [1, n], [k + 1, n]]) }; },
    () => { const { c, n, k, S } = petitNid(); return { q: `<div class="ov-bul-q">${nid(S)}<span>P(pas ${COUL[c].un}) = ?</span></div>`, why: `${n - k} œuf${n - k > 1 ? 's' : ''} sur ${n} : ${egal(n - k, n)}.`, choices: choixF(n - k, n, [[k, n], [n - k, k], [1, n], [n - k + 1, n]]) }; },
    () => { const [t, k, L] = pick([['obtenir 4', 1, '4'], ['nombre impair', 3, '1, 3 et 5'], ['multiple de 3', 2, '3 et 6'], ['plus de 4', 2, '5 et 6'], ['moins de 6', 5, '1, 2, 3, 4 et 5']]); return { q: `Un dé à 6 faces :<br>P(${t}) = ?`, why: `Issue${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''} : ${L}. ${egal(k, 6)}.`, choices: choixF(k, 6, [[1, 6], [2, 6], [3, 6], [4, 6], [5, 6]]) }; },
    () => { const p = pick([.1, .2, .3, .4, .6, .7, .8, .9, .25, .75, .35]); return { q: `P(A) = ${nb(p)}<br>P(non A) = ?`, why: `1 − ${nb(p)} = ${nb(1 - p)}.`, choices: choix(nb(1 - p), [nb(p), nb(1 + p), nb(Math.abs(.9 - p) || .15), nb(p / 10)]) }; },
    () => { const [k, n] = pick([[3, 8], [1, 6], [2, 5], [4, 9], [3, 10]]); return { q: `P(A) = ${frac(k, n)}<br>P(non A) = ?`, why: `${contraire(k, n, 'fraction')}.`, choices: choixF(n - k, n, [[k, n], [1, n], [n - k - 1, n], [n - k, k]]) }; },
    () => { const [k, n] = pick(VALEURS); return { q: `${frac(k, n)} = ?`, why: `${frac(k, n)} = ${nb(k / n)} = ${nb(100 * k / n)} %.`, choices: choix(`${nb(100 * k / n)} %`, [`${k * 10 + n} %`, `${nb(100 - 100 * k / n)} %`, `${nb(k / n)} %`, `${n * 10} %`]) }; },
    () => { const [k, n] = pick(VALEURS); return { q: `${nb(100 * k / n)} % = ?`, why: `${nb(100 * k / n)} % = ${nb(k / n)}.`, choices: choix(nb(k / n), [nb(k / n / 10), nb(1 - k / n), nb(k + n / 10), nb(10 * k / n)]) }; },
    () => { const [t, n, w] = pick([['On lance une pièce', 2, 'pile et face'], ['On lance un dé à 6 faces', 6, '1, 2, 3, 4, 5 et 6'], ['On tire une carte parmi 32', 32, 'chaque carte est une issue'], ['Un élève au hasard parmi 27', 27, 'chaque élève est une issue'], ['Un œuf au hasard parmi 12', 12, 'chaque œuf est une issue']]); return { q: `${t} :<br>combien d’issues ?`, why: `${n} issues : ${w}.`, choices: choix(String(n), ['1', '2', '6', '12', '27', '32', String(n + 1)]) }; },
    () => { const [k, n] = pick([[7, 10], [30, 50], [12, 60], [20, 100], [50, 200], [8, 10]]); return { q: `${k} piles sur ${n} lancers.<br>Fréquence ?`, why: `${k} ÷ ${n} = ${nb(k / n)}.`, choices: choix(nb(k / n), [nb(1 - k / n), nb(k / n / 10), nb(k / 100), nb(k / n + .1)]) }; },
    () => { const e = pick(evenements(12)), n = e.L.length; return { q: `Œufs numérotés de 1 à 12.<br>« ${e.t} » :<br>combien d’issues favorables ?`, why: `${liste(e.L)}.`, choices: choix(String(n), [n + 1, n - 1, n + 2, 12, 1].filter(x => x > 0).map(String)) }; },
    () => { const [q, r, F, why] = pick([
      ['Probabilité d’un événement impossible ?', '0', ['1', '0,5', '−1'], 'Aucune issue ne le réalise : P = 0.'],
      ['Probabilité d’un événement certain ?', '1', ['0', '0,5', '100'], 'Toutes les issues le réalisent : P = 1.'],
      ['Lequel n’est pas une probabilité ?', '1,2', ['0,12', '85 %', frac(1, 100)], 'Une probabilité est comprise entre 0 et 1.'],
      ['Lequel n’est pas une probabilité ?', frac(9, 8), [frac(7, 8), '0', '12 %'], '9/8 est plus grand que 1.'],
      ['Un résultat possible s’appelle…', 'une issue', ['un dé', 'une chance', 'un pari'], 'Les résultats possibles sont les issues.'],
      ['Avec un dé, « obtenir 0 » est…', 'impossible', ['certain', 'probable'], 'Aucune face ne porte 0.'],
      ['Beaucoup de lancers d’une pièce : la fréquence de pile se rapproche de…', '0,5', ['0', '1', '0,2'], 'Elle se rapproche de la probabilité, 0,5.']
    ]); return { q, why, choices: choix(r, F) }; }
  ];
  let pile = [];
  C.QB = QB;   // pour les vérifications
  C.bubbleQuestion = () => { if (!pile.length) pile = shuffle(QB); return pile.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles du volcan', intro: 'Une question s’affiche en haut. Vise avec ton lance-baies la bulle qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '🌋 C’est parti !', perdu: 'Plus de baies !', fini: 'Le volcan se rendort !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch18'] = C;
})(window.MJ);
