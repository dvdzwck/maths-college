/* Contenu du chapitre 14 de 4e « Probabilités » (univers « Le Manoir des mille portes »).
   Ce fichier contient :
   - MJ.Manoir : bocaux de bonbons, horloges à secteurs inégaux (angles en degrés), parquet de 100 dalles, portes du manoir,
     écritures d'une probabilité, propositions de réponses aux valeurs toutes différentes ;
   - le jeu de tri et les questions du jeu de bulles.
   Les probabilités tapées et les calculs expliqués passent par MJ.Proba (3e, chapitre 15), à charger avant.
   Source : la leçon de David « [cours]Probabilites.pdf » (Drive, 4e, chapitre 14) :
   I. Le vocabulaire du hasard, II. Calculer une probabilité, III. Fréquence et probabilité. */
(function (MJ) {
  const { h, rand, pick, shuffle, frac, reduce } = MJ.U;
  const { nb, egal, fracH, liste, issues, contraire } = MJ.Proba;
  const O = '#24163f';

  /* ================= Bocaux de bonbons ================= */
  /* Chaque couleur a aussi sa lettre : on reconnaît les bonbons sans la couleur */
  const COUL = {
    o: { un: 'orange', des: 'orange', l: 'O', c: '#ff9f40' },
    v: { un: 'vert', des: 'verts', l: 'V', c: '#8fdc6a' },
    m: { un: 'mauve', des: 'mauves', l: 'M', c: '#c79bff' },
    b: { un: 'blanc', des: 'blancs', l: 'B', c: '#ffffff' }
  };
  const total = S => Object.values(S).reduce((a, b) => a + b, 0);
  const compte = (n, c) => `${n} ${n > 1 ? COUL[c].des : COUL[c].un}`;
  const contenu = S => { const L = Object.keys(S).filter(c => S[c]).map((c, i) => `${S[c]} ${i ? '' : `bonbon${S[c] > 1 ? 's' : ''} `}${S[c] > 1 ? COUL[c].des : COUL[c].un}`); return L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : L[0]; };
  /* Un bocal vu de face : S = { o: 3, v: 5 } ; ferme : on ne voit pas dedans */
  const bocal = (S, { ferme = false, classe = '' } = {}) => {
    const L = Object.keys(S).flatMap(c => Array(S[c]).fill(c)), n = L.length;
    const col = n <= 6 ? 3 : n <= 12 ? 4 : n <= 20 ? 5 : n <= 30 ? 6 : 8, rangs = Math.max(1, Math.ceil(n / col)), t = Math.min(148 / col, 122 / rangs, 38);
    const bonbons = L.map((c, i) => {
      const r = Math.floor(i / col), dans = r === rangs - 1 ? n - r * col : col, x = 100 + ((i % col) - (dans - 1) / 2) * t, y = 172 - (r + .5) * t, a = t * .36;
      return `<path d="M${(x - a * 1.35).toFixed(1)} ${(y - a * .7).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x - a * 1.35).toFixed(1)} ${(y + a * .7).toFixed(1)}ZM${(x + a * 1.35).toFixed(1)} ${(y - a * .7).toFixed(1)}L${x.toFixed(1)} ${y.toFixed(1)}L${(x + a * 1.35).toFixed(1)} ${(y + a * .7).toFixed(1)}Z" fill="${COUL[c].c}" stroke="${O}" stroke-width="1.6"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${a.toFixed(1)}" fill="${COUL[c].c}" stroke="${O}" stroke-width="2"/><text x="${x.toFixed(1)}" y="${(y + a * .5).toFixed(1)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${(a * 1.4).toFixed(1)}" fill="${O}">${COUL[c].l}</text>`;
    }).join('');
    return `<svg class="mah-bocal ${classe}" viewBox="0 0 200 190" role="img" aria-label="${ferme ? 'Un bocal opaque' : `Un bocal : ${contenu(S)}`}">
      <path d="M48 34Q14 48 14 78V156Q14 184 42 184H158Q186 184 186 156V78Q186 48 152 34Z" fill="${ferme ? '#6a4fb0' : '#eaf6ff'}" stroke="${O}" stroke-width="5"/>
      <rect x="42" y="10" width="116" height="26" rx="8" fill="#ff9f40" stroke="${O}" stroke-width="5"/>
      ${ferme ? `<text x="100" y="142" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="84" fill="#ffd166" stroke="${O}" stroke-width="6" paint-order="stroke">?</text>` : `${bonbons}<path d="M28 82V130" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`}</svg>`;
  };

  /* ================= Horloge à secteurs (roue de loterie) =================
     parts : [{ deg, c (clé de COUL), t (texte, par défaut l'angle ; '' : rien) }], dans le sens des aiguilles depuis midi.
     aiguille : angle en degrés ; minutes : les 60 graduations (6° chacune) */
  const horloge = (parts, { aiguille = null, minutes = false, classe = '' } = {}) => {
    const pt = (d, r) => { const a = (d - 90) * Math.PI / 180; return `${(120 + r * Math.cos(a)).toFixed(1)} ${(120 + r * Math.sin(a)).toFixed(1)}`; };
    let a = 0;
    const S = parts.filter(p => p.deg > 0).map(p => { const s = { ...p, a, m: a + p.deg / 2 }; a += p.deg; return s; });
    const nom = S.map(p => `${COUL[p.c].un} ${p.t === '?' ? 'angle inconnu' : `${p.deg}°`}`).join(', ');
    return `<svg class="mah-horloge ${classe}" viewBox="0 0 240 240" role="img" aria-label="Une horloge partagée en secteurs : ${nom}">
      <circle cx="120" cy="120" r="116" fill="#5b3b1e" stroke="${O}" stroke-width="5"/>
      ${S.map(p => (p.deg >= 360 ? `<circle cx="120" cy="120" r="98" fill="${COUL[p.c].c}" stroke="${O}" stroke-width="3"/>` : `<path d="M120 120L${pt(p.a, 98)}A98 98 0 ${p.deg > 180 ? 1 : 0} 1 ${pt(p.a + p.deg, 98)}Z" fill="${COUL[p.c].c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`)).join('')}
      ${minutes ? Array.from({ length: 60 }, (_, i) => `<path d="M${pt(i * 6, 101)}L${pt(i * 6, i % 5 ? 106 : 112)}" stroke="#ffd166" stroke-width="${i % 5 ? 2 : 4}"/>`).join('') : ''}
      ${S.map(p => { const t = p.t == null ? `${p.deg}°` : p.t; if (!t) return ''; const r = p.deg < 40 ? 78 : 62, [x, y] = pt(p.m, r).split(' ').map(Number); return `<text x="${x}" y="${y + 8}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${p.deg < 40 ? 18 : 23}" fill="${O}" stroke="#fff" stroke-width="4" paint-order="stroke">${t}</text>`; }).join('')}
      ${aiguille == null ? '' : `<g class="mah-aiguille" style="transform:rotate(${aiguille}deg)"><path d="M114 132L118 34L120 26L122 34L126 132Z" fill="${O}" stroke="#fff" stroke-width="1.5"/></g>`}
      <circle cx="120" cy="120" r="10" fill="#ffd166" stroke="${O}" stroke-width="4"/></svg>`;
  };
  /* 90° sur 360° : 90/360 = 1/4 = 0,25 */
  const egalAngle = d => egal(d, 360);
  /* Trois secteurs simples, dont la somme fait 360° */
  const ROUES = [[180, 120, 60], [180, 90, 90], [120, 120, 120], [240, 60, 60], [90, 270, 0], [120, 240, 0], [180, 135, 45], [270, 60, 30], [90, 90, 180], [150, 120, 90], [36, 144, 180], [72, 108, 180]];

  /* ================= Le parquet : 10 × 10 dalles, un tapis de l × H dalles dans le coin en haut à gauche ================= */
  const parquet = (l, H, { chutes = [], classe = '' } = {}) => {
    let s = '';
    for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) s += `<rect x="${4 + i * 30}" y="${4 + j * 30}" width="30" height="30" fill="${(i + j) % 2 ? '#c98f55' : '#dba869'}"/>`;
    return `<svg class="mah-parquet ${classe}" viewBox="0 0 308 308" role="img" aria-label="Un parquet de 10 dalles sur 10, avec un tapis de ${l} dalles sur ${H}">${s}
      ${l && H ? `<rect x="4" y="4" width="${l * 30}" height="${H * 30}" fill="#7a3fc4" fill-opacity=".88"/><rect x="10" y="10" width="${l * 30 - 12}" height="${H * 30 - 12}" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="9 5"/>` : ''}
      <path d="${Array.from({ length: 11 }, (_, k) => `M${4 + k * 30} 4V304M4 ${4 + k * 30}H304`).join('')}" stroke="${O}" stroke-width="1.4" opacity=".55"/><rect x="4" y="4" width="300" height="300" fill="none" stroke="${O}" stroke-width="5"/>
      ${chutes.map(([i, j]) => { const sur = i < l && j < H; return `<g class="mah-chute"><path d="M${11 + i * 30} ${29 + j * 30}V${18 + j * 30}a8 8 0 0 1 16 0V${29 + j * 30}l-4 -4l-4 4l-4 -4z" fill="${sur ? '#b8f59a' : '#fff'}" stroke="${O}" stroke-width="2"/></g>`; }).join('')}</svg>`;
  };

  /* ================= Réponses proposées : jamais deux fois la même valeur ================= */
  const propose = (k, n, faux, ecrire = fracH, combien = 4) => {
    const vus = [k / n], L = [{ html: ecrire(k, n), bon: true }];
    for (const [a, b] of [...shuffle(faux), ...shuffle([[1, 10], [3, 10], [7, 10], [9, 10], [1, 2]])]) {
      if (L.length >= combien) break;
      if (a > 0 && b > 0 && a <= b && !vus.some(v => Math.abs(v - a / b) < 1e-9)) { vus.push(a / b); L.push({ html: ecrire(a, b), bon: false }); }
    }
    return shuffle(L);
  };
  const pc = (k, n) => `${nb(100 * k / n)} %`, dc = (k, n) => nb(k / n);

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu, souvent hors de l'écran : on la répète sous les réponses (style .mah-echo) */
  const echo = api => {
    const el = h('p', { class: 'mah-echo', 'aria-hidden': 'true' }), debut = api.info.innerHTML;
    const ob = new MutationObserver(() => { if (!el.isConnected) { ob.disconnect(); return; } el.innerHTML = api.info.innerHTML === debut ? '' : api.info.innerHTML; });
    ob.observe(api.info, { childList: true, characterData: true, subtree: true });
    return el;
  };

  /* Somme de deux dés : nombre de cases du tableau qui réalisent f(somme, i, j) */
  const casesDes = f => { let n = 0; for (let i = 1; i < 7; i++) for (let j = 1; j < 7; j++) if (f(i + j, i, j)) n++; return n; };

  MJ.Manoir = { O, COUL, total, compte, contenu, bocal, horloge, egalAngle, ROUES, parquet, propose, pc, dc, echo, casesDes };

  const C = {};

  /* ================= Glisser-déposer : comparer à une chance sur deux ================= */
  C.triCategories = [
    { id: 'm', label: 'Moins de 1/2', hint: 'P < 0,5' },
    { id: 'e', label: 'Égale à 1/2', hint: 'P = 0,5' },
    { id: 'p', label: 'Plus de 1/2', hint: 'P > 0,5' }
  ];
  const ITEMS_TRI = {
    m: [['Obtenir 6 avec un dé', 'P = 1/6'], ['3 bonbons verts sur 8', '3/8, et la moitié de 8 est 4'], ['P = 0,45', '0,45 < 0,5'], ['P = 38 %', '38 % < 50 %'], ['Un secteur de 120°', '120/360 = 1/3'], ['Un cœur parmi 32 cartes', '8/32 = 1/4'], ['Le contraire de A, si P(A) = 0,7', '1 − 0,7 = 0,3'], ['Une voyelle du mot MANOIRS', '3 voyelles sur 7 lettres']],
    e: [['Obtenir un nombre pair avec un dé', '3 issues sur 6'], ['Un secteur de 180°', '180/360 = 1/2'], ['6 bonbons verts sur 12', '6 est la moitié de 12'], ['P = 50 %', '50 % = 1/2'], ['Une carte rouge parmi 32 cartes', '16/32 = 1/2'], ['Pile, après cinq piles de suite', 'la pièce n’a pas de mémoire'], ['P = 9/18', '9 est la moitié de 18']],
    p: [['P = 5/8', 'la moitié de 8 est 4, et 5 > 4'], ['P = 0,6', '0,6 > 0,5'], ['Ne pas obtenir 6 avec un dé', 'P = 5/6'], ['Un secteur de 270°', '270/360 = 3/4'], ['7 bonbons verts sur 10', '7/10 = 0,7'], ['Le contraire de A, si P(A) = 0,2', '1 − 0,2 = 0,8'], ['Obtenir moins de 5 avec un dé', '4 issues sur 6'], ['Une consonne du mot MANOIRS', '4 consonnes sur 7 lettres']]
  };
  C.triItems = (count = 12) => shuffle(Object.keys(ITEMS_TRI).flatMap(cat => shuffle(ITEMS_TRI[cat]).slice(0, Math.ceil(count / 3)).map(([t, why]) => ({ cat, t, why, html: `<span class="mah-fiche">${t}</span>` })))).slice(0, count);
  C.triExplain = it => `${it.t} : ${it.why}.`;
  C.triTextes = {
    titre: 'Les armoires sont rangées !', parfait: 'Sans aucune erreur : même les fantômes applaudissent !', reste: 'Étiquettes', unite: 'étiquette',
    consigne: 'Moins, plus, ou exactement une chance sur deux ? Glisse chaque étiquette dans la bonne armoire.', choisir: 'Choisis maintenant une armoire.', rate: 'Pas cette armoire !', nomCible: 'Armoire'
  };

  /* ================= Jeu de bulles ================= */
  const b = t => `<span class="mah-bul${String(t).replace(/<[^>]*>/g, '').length > 7 ? ' mah-petit' : ''}">${t}</span>`;
  const choix = (bon, faux) => shuffle([{ html: b(bon), good: true }, ...shuffle([...new Set(faux.map(String))].filter(x => x !== String(bon))).slice(0, 3).map(x => ({ html: b(x), good: false }))]);
  const choixF = (k, n, faux, ecrire) => propose(k, n, faux, ecrire).map(r => ({ html: b(r.html), good: r.bon }));
  const petit = () => { const [c, d] = shuffle(Object.keys(COUL)), n = rand(5, 10), k = rand(1, n - 1); return { c, d, n, k, S: { [c]: k, [d]: n - k } }; };
  const QB = [
    () => { const { c, d, n, k } = petit(); return { q: `Bocal : ${compte(k, c)}, ${compte(n - k, d)}.<br>P(${COUL[c].un}) = ?`, why: `${k} sur ${n} bonbons : ${egal(k, n)}.`, choices: choixF(k, n, [[n - k, n], [k, n - k], [1, n], [k + 1, n]]) }; },
    () => { const { c, d, n, k } = petit(); return { q: `Bocal : ${compte(k, c)}, ${compte(n - k, d)}.<br>P(pas ${COUL[c].un}) = ?`, why: `${n - k} sur ${n} bonbons : ${egal(n - k, n)}.`, choices: choixF(n - k, n, [[k, n], [1, n], [n - k + 1, n], [n - k - 1, n]]) }; },
    () => { const [d, k, n] = pick([[180, 1, 2], [90, 1, 4], [120, 1, 3], [60, 1, 6], [270, 3, 4], [36, 1, 10], [240, 2, 3]]); return { q: `Une roue a un secteur vert de ${d}°.<br>P(vert) = ?`, why: `${frac(d, 360)} = ${frac(k, n)}.`, choices: choixF(k, n, [[1, 2], [1, 4], [1, 3], [1, 6], [3, 4], [2, 3], [1, 10]]) }; },
    () => { const [k, n, d] = pick([[1, 2, 180], [1, 4, 90], [1, 3, 120], [1, 6, 60], [3, 4, 270]]); return { q: `Roue : P(vert) = ${frac(k, n)}.<br>Angle du secteur vert ?`, why: `${frac(k, n)} de 360° = ${d}°.`, choices: choix(`${d}°`, ['180°', '90°', '120°', '60°', '270°', '45°']) }; },
    () => { const p = pick([.1, .2, .3, .4, .6, .7, .8, .9, .25, .82, .35]); return { q: `P(A) = ${nb(p)}<br>P(${contraire('A')}) = ?`, why: `1 − ${nb(p)} = ${nb(1 - p)}.`, choices: choixF(Math.round((1 - p) * 100), 100, [[Math.round(p * 100), 100], [Math.round((1 - p) * 100) - 5, 100], [Math.round((1 - p) * 100) + 5, 100], [55, 100]], dc) }; },
    () => { const p = pick([10, 20, 45, 35, 62, 75, 5]); return { q: `P(A) = ${p} %<br>P(${contraire('A')}) = ?`, why: `100 % − ${p} % = ${100 - p} %.`, choices: choixF(100 - p, 100, [[p, 100], [95 - p, 100], [100 - p - 10 > 0 ? 90 - p : 12, 100], [50, 100]], pc) }; },
    () => { const [k, n] = pick([[3, 8], [5, 6], [2, 5], [4, 9], [3, 25]]); return { q: `P(A) = ${frac(k, n)}<br>P(${contraire('A')}) = ?`, why: `1 − ${frac(k, n)} = ${frac(n - k, n)}.`, choices: choixF(n - k, n, [[k, n], [n - k + 1, n], [n - k - 1, n], [1, 2]]) }; },
    () => { const [t, k, w] = pick([['un roi', 4, '4 rois'], ['un cœur', 8, '8 cœurs'], ['le roi de pique', 1, 'une seule carte'], ['une carte rouge', 16, '16 cartes rouges'], ['une figure', 12, '3 figures dans 4 couleurs']]); return { q: `On tire une carte parmi 32.<br>P(${t}) = ?`, why: `${w} sur 32 : ${frac(k, 32)}${reduce(k, 32)[1] === 32 ? '' : ` = ${fracH(k, 32)}`}.`, choices: choixF(k, 32, [[4, 32], [8, 32], [1, 32], [16, 32], [12, 32]]) }; },
    () => { const [n, q, d, t] = pick([[600, 100, 6, 'un dé : combien de 6'], [300, 50, 6, 'un dé : combien de 1'], [60, 10, 6, 'un dé : combien de 5'], [500, 250, 2, 'une pièce : combien de pile'], [80, 40, 2, 'une pièce : combien de face']]); return { q: `On lance ${n} fois ${t}, environ ?`, why: `${n} ÷ ${d} = ${q}.`, choices: choix(q, [2 * q, q / 2, n - q, d, q + 60].filter(Number.isInteger)) }; },
    () => { const [k, n] = pick([[7, 10], [30, 50], [12, 60], [20, 100], [50, 200], [90, 300]]); return { q: `${k} succès sur ${n} essais.<br>Fréquence ?`, why: `${k} ÷ ${n} = ${nb(k / n)}.`, choices: choixF(k, n, [[n - k, n], [k / 10, n], [k + n / 10, n], [k / 2, n]], dc) }; },
    () => { const [l, H] = pick([[5, 4], [6, 5], [3, 4], [2, 5], [8, 5], [4, 4]]); return { q: `Parquet de 100 dalles, tapis de ${l * H} dalles.<br>P(tomber sur le tapis) = ?`, why: `${frac(l * H, 100)} = ${nb(l * H / 100)}.`, choices: choixF(l * H, 100, [[100 - l * H, 100], [l * H / 10, 100], [l + H, 100], [l * H + 10, 100]], dc) }; },
    () => { const [e, r, f] = pick([['obtenir au moins 5', '4 ou moins', ['5 ou moins', '5 ou 6', 'au plus 5']], ['obtenir plus de 2', '1 ou 2', ['moins de 2', '3 ou plus', 'un 2']], ['obtenir un pair', 'un impair', ['un 1', '2, 4 ou 6', 'un 3']], ['obtenir au moins 2', 'un 1', ['un 2', '2 ou moins', '3 ou plus']]]); return { q: `Avec un dé, le contraire de<br>« ${e} » ?`, why: `Le contraire est « ${r} ».`, choices: choix(r, f) }; },
    () => { const [q, r, F, why] = pick([
      ['Probabilité d’un événement impossible ?', '0', ['1', '0,5', '−1'], 'Il ne se réalise jamais : P = 0.'],
      ['Probabilité d’un événement certain ?', '1', ['0', '0,5', '100'], 'Il se réalise toujours : P = 1.'],
      ['Lequel n’est pas une probabilité ?', '1,2', ['0,02', '85 %', frac(3, 25)], 'Une probabilité est comprise entre 0 et 1.'],
      ['Somme des probabilités de toutes les issues ?', '1', ['0', '10', '0,5'], 'Cette somme est toujours égale à 1.'],
      ['Pile est sorti 5 fois de suite.<br>P(pile) au lancer suivant ?', frac(1, 2), [frac(1, 6), '0', frac(5, 6)], 'Le hasard n’a pas de mémoire : toujours 1/2.'],
      ['Un résultat possible s’appelle…', 'une issue', ['une chance', 'un essai', 'un pari'], 'Chaque résultat possible est une issue.'],
      ['Avec beaucoup d’essais, la fréquence se rapproche de la…', 'probabilité', ['moyenne', 'médiane', 'somme'], 'La fréquence se rapproche de la probabilité.']
    ]); return { q, why, choices: choix(r, F) }; }
  ];
  let pile = [];
  C.QB = QB;   // pour les vérifications
  C.bubbleQuestion = () => { if (!pile.length) pile = shuffle(QB); return pile.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles d’ectoplasme', intro: 'Une question s’affiche en haut. Vise avec ton lance-gelée la bulle qui porte la bonne réponse avant qu’elle traverse le plafond.',
    feu: '👻 C’est parti !', perdu: 'Plus de gelée !', fini: 'Minuit sonne au manoir !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch14'] = C;
})(window.MJ);
