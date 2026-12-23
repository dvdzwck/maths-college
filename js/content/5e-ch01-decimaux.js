/* Contenu du chapitre 1 de 5e « Utiliser les nombres décimaux » (univers « La Clinique des virgules »).
   Ce fichier contient :
   - MJ.Vet : le repère du plan en SVG (plan), le thermomètre gradué (thermo), l'écriture des coordonnées (cpl) ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les nombres décimaux passent par MJ.Dec (6e, chapitre 8) : ils sont manipulés en MILLIÈMES ENTIERS (2,35 → 2350).
   Dans le repère, les coordonnées sont des nombres ordinaires, entiers ou demi-entiers (4,5).
   Source : la leçon de David « [cours]Utiliser les nombres decimaux.tex », sa fiche d'exercices et ses questions flash
   (Drive, 5e, « Chapitre 1 - Utiliser les nombres décimaux »). */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { ecr, ent, numSur, fd, denMin, decomp, droite, tirer, chiffreRang, RANGS } = MJ.Dec;
  const O = '#17364a';

  /* ================= Écriture ================= */
  const co = v => ecr(Math.round(v * 1000));                      // coordonnée : 4.5 → « 4,5 »
  const cpl = (x, y) => `<span class="vet-cpl">(${co(x)}&nbsp;; ${co(y)})</span>`;
  const NOM_RANG = { 10: 'dixième', 100: 'centième', 1000: 'millième' };
  /* Tout dans le dernier rang : 2350 → « 235 centièmes » */
  const enRang = (m, d = denMin(m)) => { const k = numSur(m, d); return `${ent(k)} ${NOM_RANG[d]}${k > 1 ? 's' : ''}`; };

  /* ================= Repère du plan =================
     plan({ xmax, ymax, points: [{ x, y, nom, couleur, img, texte, pos }], pointilles: { x, y }, relier: [[x, y]…], demi, fond, viseur, axes, loin })
     demi : lignes intermédiaires de 0,5 en 0,5 ; fond : morceau de SVG sous le quadrillage ; loin : nombres écrits plus loin des axes. */
  const U = 46, ML = 36, MH = 26, MD = 34, MB = 36;
  const px = x => ML + x * U, py = (o, y) => MH + (o.ymax - y) * U;
  function plan(o) {
    const W = ML + o.xmax * U + MD, H = MH + o.ymax * U + MB, x0 = px(0), y0 = py(o, 0), x1 = px(o.xmax), y1 = py(o, o.ymax);
    let s = `<svg class="vet-plan ${o.classe || ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Repère du plan, abscisses de 0 à ${o.xmax}, ordonnées de 0 à ${o.ymax}"><rect class="vet-feuille" x="${x0}" y="${y1}" width="${x1 - x0}" height="${y0 - y1}"/>${o.fond || ''}`;
    if (o.demi) {
      let d = '';
      for (let i = 0; i < o.xmax; i++) d += `M${px(i + .5)} ${y0}V${y1}`;
      for (let j = 0; j < o.ymax; j++) d += `M${x0} ${py(o, j + .5)}H${x1}`;
      s += `<path class="vet-demi" d="${d}"/>`;
    }
    let g = '';
    for (let i = 1; i <= o.xmax; i++) g += `M${px(i)} ${y0}V${y1}`;
    for (let j = 1; j <= o.ymax; j++) g += `M${x0} ${py(o, j)}H${x1}`;
    s += `<path class="vet-grille" d="${g}"/><path class="vet-axe" d="M${x0} ${y0 + 6}V${y1 - 14}M${x0 - 6} ${y0}H${x1 + 16}"/><path class="vet-fleche" d="M${x1 + 26} ${y0}l-13 -6v12zM${x0} ${y1 - 24}l-6 13h12z"/>`;
    for (let i = 1; i <= o.xmax; i++) s += `<text class="vet-num" x="${px(i)}" y="${y0 + (o.loin ? 32 : 22)}" text-anchor="middle">${i}</text>`;
    for (let j = 1; j <= o.ymax; j++) s += `<text class="vet-num" x="${x0 - (o.loin ? 20 : 11)}" y="${py(o, j) + 6}" text-anchor="end">${j}</text>`;
    s += `<text class="vet-num vet-orig" x="${x0 - 10}" y="${y0 + 21}" text-anchor="end">O</text>`;
    if (o.axes) s += `<text class="vet-num vet-orig" x="${x1 + 24}" y="${y0 + 24}" text-anchor="middle">x</text><text class="vet-num vet-orig" x="${x0 + 14}" y="${y1 - 12}">y</text>`;
    if (o.relier) s += `<path class="vet-relie" d="M${o.relier.map(([x, y]) => `${px(x)} ${py(o, y)}`).join('L')}"/>`;
    if (o.pointilles) s += `<path class="vet-point" d="M${px(o.pointilles.x)} ${y0}V${py(o, o.pointilles.y)}H${x0}"/>`;
    (o.points || []).forEach(p => {
      const X = px(p.x), Y = py(o, p.y), c = p.couleur || '#1d5fbf', g2 = p.pos === 'g';
      if (p.texte) s += `<circle cx="${X + 19}" cy="${Y - 20}" r="18" fill="#fff" stroke="${O}" stroke-width="1.5"/><text x="${X + 19}" y="${Y - 12}" text-anchor="middle" font-size="24">${p.texte}</text>`;   // le dessin est à côté du point exact
      s += `<circle class="${p.classe || ''}" cx="${X}" cy="${Y}" r="6" fill="${c}"/>`;
      if (p.nom) s += `<text class="vet-nom" x="${X + (g2 || p.texte ? -9 : 9)}" y="${Y - 9}" text-anchor="${g2 || p.texte ? 'end' : 'start'}" fill="${c}">${p.nom}</text>`;
    });
    if (o.viseur) { const X = px(o.viseur.x), Y = py(o, o.viseur.y); s += `<g class="vet-viseur"><circle cx="${X}" cy="${Y}" r="15"/><path d="M${X - 23} ${Y}h46M${X} ${Y - 23}v46"/></g>`; }
    return s + '</svg>';
  }
  /* Position d'un clic dans le repère, arrondie au pas (1 ou 0,5) ; null hors du quadrillage */
  function lirePlan(svg, o, e, pas) {
    const r = svg.getBoundingClientRect(), k = svg.viewBox.baseVal.width / r.width;
    const x = ((e.clientX - r.left) * k - ML) / U, y = o.ymax - ((e.clientY - r.top) * k - MH) / U;
    if (x < -.4 || y < -.4 || x > o.xmax + .4 || y > o.ymax + .4) return null;
    const a = (v, m) => Math.min(m, Math.max(0, Math.round(v / pas) * pas));
    return { x: a(x, o.xmax), y: a(y, o.ymax) };
  }

  /* ================= Thermomètre gradué =================
     thermo({ debut, pas, n, tous, i }) : debut et pas en millièmes, n intervalles, un nombre écrit toutes les `tous` graduations ;
     i : hauteur du mercure, en nombre d'intervalles (peut être un demi). */
  const TH = { W: 174, H: 400, haut: 28, bas: 318 };
  const thY = (o, i) => TH.bas - i * (TH.bas - TH.haut) / o.n;
  function thermo(o) {
    const y = thY(o, o.i);
    let s = `<svg class="vet-thermo" viewBox="38 0 ${TH.W} ${TH.H}" role="img" aria-label="Thermomètre gradué">
      <rect x="86" y="6" width="38" height="350" rx="19" fill="#fff" stroke="${O}" stroke-width="4"/><circle cx="105" cy="358" r="34" fill="#fff" stroke="${O}" stroke-width="4"/>
      <circle cx="105" cy="358" r="25" fill="#e5484d"/><rect class="vet-mercure" x="96" y="${y}" width="18" height="${358 - y}" fill="#e5484d"/>`;
    for (let i = 0; i <= o.n; i++) {
      const g = i % o.tous === 0, Y = thY(o, i);
      s += `<path d="M126 ${Y}h${g ? 26 : 15}" stroke="${O}" stroke-width="${g ? 4 : 2.5}"/>`;
      if (g) s += `<text class="vet-num vet-tnum" x="157" y="${Y + 6}">${ecr(o.debut + i * o.pas)}</text>`;
    }
    return s + `<path d="M62 ${y}l22 0m-8 -7l8 7l-8 7" stroke="#e5484d" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/><text class="vet-num" x="42" y="28">°C</text></svg>`;
  }
  /* Position d'un clic sur le thermomètre, en nombre d'intervalles */
  function lireThermo(svg, o, e) {
    const r = svg.getBoundingClientRect(), y = (e.clientY - r.top) * TH.H / r.height;
    return Math.min(o.n, Math.max(0, Math.round((TH.bas - y) * o.n / (TH.bas - TH.haut))));
  }

  MJ.Vet = { co, cpl, enRang, plan, lirePlan, thermo, lireThermo, NOM_RANG };

  /* ================= Données du chapitre ================= */
  const C = {};
  const b = t => `<span class="vet-bul">${t}</span>`;

  /* ---------- Glisser-déposer : comparer à une masse de référence ---------- */
  let pivot = 2500;
  Object.defineProperty(C, 'triCategories', { enumerable: true, get: () => [
    { id: '<', label: `moins de ${ecr(pivot)}`, hint: 'plus petit' },
    { id: '=', label: `égal à ${ecr(pivot)}`, hint: 'le même nombre' },
    { id: '>', label: `plus de ${ecr(pivot)}`, hint: 'plus grand' }
  ] });
  const carte = t => `<span class="vet-carte${t.length > 12 && !t.includes('class="frac"') ? ' vet-petit' : ''}">${t}</span>`;
  C.triItems = function (count = 12) {
    pivot = pick([2500, 1400, 3200, 4700, 1600]);
    const e = Math.floor(pivot / 1000) * 1000, d = pivot % 1000;   // 2,5 → 2 000 et 500
    const items = [];
    const egaux = [ecr(pivot, 2), ecr(pivot, 3), fd(pivot, 10), fd(pivot, 100), decomp(pivot), enRang(pivot, 10), enRang(pivot, 100)];
    shuffle(egaux).slice(0, 4).forEach(t => items.push({ cat: '=', html: carte(t), why: `C’est exactement ${ecr(pivot)}.` }));
    const petits = [e + d / 10, e + d - 10, e + d - 1, e + d - 100, e + d / 10 + 9, e + d - 50, e + 99];   // 2,05 ; 2,49 ; 2,499 ; 2,4 ; 2,059…
    const grands = [e + d + 10, e + d + 1, e + d + 100, e + d + 5, e + d + 55, e + 1000, e + 1000 + d / 10];  // 2,51 ; 2,501 ; 2,6 ; 2,505 ; 2,555 ; 3…
    [['<', petits], ['>', grands]].forEach(([cat, L]) => shuffle([...new Set(L)]).slice(0, 4).forEach((m, i) => {
      const t = i === 0 ? fd(m, denMin(m)) : i === 1 && m % 1000 && (decomp(m).match(/\+/g) || []).length < 2 ? decomp(m) : ecr(m);
      items.push({ cat, html: carte(t), why: `${t === ecr(m) ? '' : `${t} = ${ecr(m)}. `}${ecr(m, 3)} ${cat === '<' ? '&lt;' : '&gt;'} ${ecr(pivot, 3)}.` });
    }));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout le monde est casé !', parfait: 'Aucune erreur : la véto te félicite !', reste: 'Médailles', unite: 'médaille',
    consigne: 'Compare chaque masse, en kilogrammes, à celle qui est écrite sur les paniers, puis glisse la médaille dans le bon panier.', choisir: 'Choisis maintenant un panier.', rate: 'Pas ce panier !', nomCible: 'Panier'
  };

  /* ---------- Dominos : un même nombre, plusieurs écritures ---------- */
  function ecrituresDom(m) {
    const d = denMin(m), t = (s, petit) => ({ html: `<span class="${petit ? 'vet-dom vet-petit' : 'vet-dom'}">${s}</span>` });
    const w = [t(ecr(m)), t(fd(m, d)), t(decomp(m), true), t(enRang(m), true)];
    if (d === 10) w.push(t(ecr(m, 2)));
    return shuffle(w);
  }
  C.dominos = function (nb = 8, intrus = 2) {
    const vus = new Set(), vals = [];
    while (vals.length < nb + 2 + intrus) {
      let m = tirer(9, rand(1, 2));   // moins de 10, au plus deux décimales
      if (vals.length && Math.random() < .45) {   // des nombres qui se ressemblent : 6,4 ; 6,04 ; 7,4…
        const base = pick(vals), z = Math.floor(base / 1000) * 1000;
        m = pick([base * 10, Math.round(base / 10), z + Math.round((base - z) / 10), base + 1000]);
        if (m <= 0 || m >= 10000 || m % 10 || m % 1000 === 0) continue;
      }
      if (!vus.has(m)) { vus.add(m); vals.push(m); }
    }
    const chaine = vals.slice(0, nb + 2), autres = vals.slice(nb + 2), W = chaine.map(ecrituresDom), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: chaine[i], vd: chaine[i + 1] });
    const pieges = autres.map(k => { const c = pick(chaine.slice(2)); return { g: ecrituresDom(k)[0], d: ecrituresDom(c)[0], vg: k, vd: c, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est le même nombre : écriture à virgule, fraction décimale, décomposition ou « 235 centièmes ».',
    faux: 'Ces deux moitiés ne sont pas le même nombre : regarde bien le rang de chaque chiffre.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const QB = [
    () => { // chiffre d'un rang
      let m; do { m = 1000 * rand(100, 999) + rand(100, 999); } while (new Set(ecr(m, 3).replace(',', '')).size < 6);
      const r = pick([4, 5, 6, 2, 1]), c = chiffreRang(m, r);
      return { q: `${ecr(m)}${petit(`chiffre des ${RANGS[r]} ?`)}`, why: `Dans ${ecr(m)}, le chiffre des ${RANGS[r]} est ${c}.`, choices: choix(String(c), [1, 2, 3, 4, 5, 6].map(i => String(chiffreRang(m, i)))) };
    },
    () => { // nombre de dixièmes, de centièmes
      const m = rand(11, 99) * 100 + rand(1, 9) * 10, d = pick([10, 100]), k = Math.floor(m * d / 1000);
      return { q: `${ecr(m)}${petit(`nombre de ${NOM_RANG[d]}s ?`)}`, why: `On lit tout ce qui est à gauche du chiffre des ${NOM_RANG[d]}s, lui compris : ${k}.`, choices: choix(String(k), [String(k % 10), String(Math.floor(m / 1000)), String(d === 10 ? m / 10 : Math.floor(m / 100)), String(k + 1)]) };
    },
    () => { // fraction → écriture décimale
      const m = tirer(12), d = denMin(m), z = String(d).length - 1;
      return { q: `${fd(m, d)} = ?`, why: `${ent(d)} a ${z} zéro${z > 1 ? 's' : ''} : ${z} chiffre${z > 1 ? 's' : ''} après la virgule, donc ${ecr(m)}.`, choices: choix(ecr(m), [ecr(m * 10), ecr(m * 100), m % 10 ? ecr(m + 1000) : ecr(m / 10)]) };
    },
    () => { // e + c/100
      const e = rand(2, 9), c = rand(1, 9), d = pick([10, 100, 1000]), v = e * 1000 + c * 1000 / d;
      return { q: `${e} + ${frac(c, ent(d))} = ?`, why: `${c} au rang des ${NOM_RANG[d]}s : ${ecr(v)}.`, choices: choix(ecr(v), [10, 100, 1000].map(k => ecr(e * 1000 + c * 1000 / k)).concat(ecr((e + c) * 1000))) };
    },
    () => { // le plus grand / le plus petit
      const e = rand(0, 9) * 1000, a = rand(2, 9), L = [e + a * 100, e + (a - 1) * 100 + rand(5, 9) * 10 + rand(1, 9), e + a * 10, e + a * 100 + rand(1, 9)], max = Math.random() < .5, v = max ? Math.max(...L) : Math.min(...L);
      return { q: `Le plus ${max ? 'grand' : 'petit'} ?`, why: `Avec trois chiffres après la virgule : ${L.slice().sort((x, y) => x - y).map(x => ecr(x, 3)).join(' &lt; ')}.`, choices: choix(ecr(v), L.map(x => ecr(x))) };
    },
    () => { // intercaler
      const a = rand(10, 89) * 100;
      return { q: `Entre ${ecr(a)} et ${ecr(a + 100)} ?`, why: `${ecr(a, 2)} &lt; ${ecr(a + 50)} &lt; ${ecr(a + 100, 2)}.`, choices: choix(ecr(a + rand(1, 9) * 10), [ecr(a + 110), ecr(a - 50), ecr(a + 200)]) };
    },
    () => { // encadrer
      const m = rand(1, 9) * 1000 + rand(1, 8) * 100 + rand(1, 9) * 10, u = Math.random() < .5 ? 1000 : 100, i = Math.floor(m / u) * u, f = u === 1000 ? 100 : 1000, j = Math.floor(m / f) * f;
      return { q: `Encadrer ${ecr(m)}${petit(u === 1000 ? 'à l’unité' : 'au dixième')}`, why: `${ecr(i)} &lt; ${ecr(m)} &lt; ${ecr(i + u)}.`, choices: choix(`${ecr(i)} et ${ecr(i + u)}`, [`${ecr(j)} et ${ecr(j + f)}`, `${ecr(i + u)} et ${ecr(i + 2 * u)}`]) };
    },
    () => { // droite graduée
      const n = pick([4, 5, 10]), p = 1000 / n, e = rand(0, 7), i = rand(1, n - 1), v = e * 1000 + i * p;
      return { q: `${droite({ debut: e * 1000, pas: p, n, largeur: 400, points: [{ i, nom: 'A' }] })}<small>abscisse de A ?</small>`, why: `${n} intervalles entre ${e} et ${e + 1} : une graduation vaut ${ecr(p)}, donc A(${ecr(v)}).`, choices: choix(ecr(v), [ecr(e * 1000 + i * 100), ecr(e * 1000 + i * 10), ecr(v + p), ecr(v - p > 0 ? v - p : v + 2 * p)]) };
    },
    () => { // coordonnées, sans figure
      const x = rand(1, 9); let y; do { y = rand(1, 9); } while (y === x);
      return pick([
        { q: `M${cpl(x, y)}${petit('ordonnée de M ?')}`, why: `L’abscisse d’abord, l’ordonnée ensuite : ${y}.`, choices: choix(String(y), [String(x), '0', String(x + y)]) },
        { q: `M${cpl(x, y)}${petit('abscisse de M ?')}`, why: `Le premier nombre est l’abscisse : ${x}.`, choices: choix(String(x), [String(y), '0', String(x + y)]) },
        { q: `Abscisse ${x},<br>ordonnée ${y}`, why: 'On écrit toujours l’abscisse en premier.', choices: choix(`(${x} ; ${y})`, [`(${y} ; ${x})`, `(${x} ; 0)`, `(0 ; ${y})`]) },
        { q: 'Coordonnées de l’origine ?', why: 'L’origine O a pour coordonnées (0 ; 0).', choices: choix('(0 ; 0)', ['(1 ; 1)', '(0 ; 1)', '(1 ; 0)']) }
      ]);
    },
    () => { // zéros inutiles
      const a = rand(1, 9), k = rand(1, 9), [t, u, v] = pick([[`${a},${k}0`, `${a},${k}`, true], [`${a},0${k}`, `${a},${k}`, false], [`${a},00`, `${a}`, true], [`${a},${k}00`, `${a},${k}`, true], [`${a}0,${k}`, `${a},${k}`, false]]);
      return { q: `${t} = ${u} ?`, why: v ? 'Les zéros à la fin de la partie décimale sont inutiles.' : 'Ce zéro change le rang des chiffres : les nombres sont différents.', choices: choix(v ? 'vrai' : 'faux', [v ? 'faux' : 'vrai']) };
    }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Le bain moussant', intro: 'Biscuit prend son bain ! Une question s’affiche en haut : vise la bulle de savon qui porte la bonne réponse.',
    feu: '🛁 Dans la mousse !', perdu: 'Il y a de l’eau partout !', fini: 'Biscuit est tout propre !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['5e/ch01'] = C;
})(window.MJ);
