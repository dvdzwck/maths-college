/* Contenu du chapitre 2 de 4e « Arithmétique et nombres premiers » (univers « La Fabrique de bonbons »).
   Ce fichier contient :
   - MJ.Bonb : outils du chapitre (bonbons-facteurs colorés, tablettes de chocolat, arbre et colonne de décomposition, crible,
     plaque de nougat découpée en carrés, facteurs communs expliqués) ;
   - le jeu de tri et les questions du jeu de bulles.
   L'arithmétique (nombres premiers, diviseurs, lecture des listes, des produits et des fractions) vient de MJ.Arith (3e, chapitre 1),
   les critères de divisibilité expliqués de MJ.Enq (5e, chapitre 12) : ces deux fichiers sont chargés avant.
   Source : la leçon de David « [cours]Arithmetique et nombres premiers » (Drive, Mes cours de collège, 4e, chapitre 2).
   Les calculs restent faisables de tête. */
(function (MJ) {
  const { rand, pick, shuffle, gcd } = MJ.U;
  const { estPremier, diviseurs, facteurs, fmt, ecrDecomp, PREMIERS } = MJ.Arith;
  const { critere, pourquoiPremier, dev } = MJ.Enq;
  const O = '#4a2338';

  /* ================= Outils ================= */
  const produitDe = l => l.reduce((a, b) => a * b, 1);
  /* « 2 × 2 × 3 = 2² × 3 » ; une seule écriture quand les deux sont pareilles */
  const deux = n => (dev(n) === ecrDecomp(n) ? dev(n) : `${dev(n)} = ${ecrDecomp(n)}`);
  /* Les facteurs communs à a et b, avec répétition : 12 et 18 → [2, 3] */
  const communs = (a, b) => facteurs(gcd(a, b));
  /* Une couleur par nombre premier ; les nombres non premiers sont en chocolat */
  const COUL = { 2: '#ff6b8b', 3: '#ffc93c', 5: '#5ab8f5', 7: '#6fd08c', 11: '#b78cf0', 13: '#ff9a52' };
  const couleur = p => COUL[p] || (estPremier(p) ? '#7fdcd2' : '#d9a066');
  /* Un bonbon rond qui porte un nombre (HTML) ; la couleur ne sert que de repère, le nombre est toujours écrit */
  const bonbon = (p, cl = '') => `<span class="bb-bonbon ${cl}" style="--c:${couleur(p)}">${p}</span>`;
  /* Une rangée de bonbons-facteurs ; o.parti(i) : ce bonbon est barré */
  const rangee = (l, o = {}) => `<span class="bb-rangee">${l.map((p, i) => bonbon(p, o.parti && o.parti(i) ? 'bb-parti' : '')).join('<i>×</i>')}</span>`;
  /* Retire de l les éléments de m : renvoie l'ensemble des indices retirés */
  const indices = (l, m) => { const pris = new Set(); m.forEach(x => { const i = l.findIndex((y, k) => y === x && !pris.has(k)); if (i >= 0) pris.add(i); }); return pris; };

  /* Tablette de chocolat : k rangées complètes de c carrés, et r carrés tout seuls à côté */
  function tablette(k, c, r = 0, o = {}) {
    const t = o.t || 26, W = c * t + 8, long = Math.max(1, Math.min(r, Math.max(c, 6))), H = k * t + 8, H2 = r ? Math.ceil(r / long) * t + 14 : 0;
    const carre = (x, y, f) => `<rect x="${x}" y="${y}" width="${t}" height="${t}" fill="${f}" stroke="${O}" stroke-width="2"/><rect x="${x + t * .2}" y="${y + t * .2}" width="${t * .6}" height="${t * .6}" rx="2" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
    let s = '';
    for (let i = 0; i < k; i++) for (let j = 0; j < c; j++) s += carre(4 + j * t, 4 + i * t, '#8a4b2d');
    for (let i = 0; i < r; i++) s += carre(4 + (i % long) * t, H + 6 + Math.floor(i / long) * t, '#e8a07c');
    const L = Math.max(W, r ? long * t + 8 : 0);
    return `<svg class="bb-tablette" viewBox="0 0 ${L} ${H + H2}" style="width:${L * (o.k || 1)}px" role="img" aria-label="${k} rangée${k > 1 ? 's' : ''} de ${c} carrés${r ? `, il reste ${r} carré${r > 1 ? 's' : ''}` : ''}">${s}</svg>`;
  }

  /* Arbre de décomposition : A = nombre ou [nombre, A, A] ; les nombres premiers sont des bonbons */
  function arbre(A) {
    const LX = 54, LY = 62, feuilles = []; let traits = '', noms = '';
    const prof = a => (Array.isArray(a) ? 1 + Math.max(prof(a[1]), prof(a[2])) : 0);
    const place = (a, y) => {
      if (!Array.isArray(a)) { const x = feuilles.push(a) * LX - LX / 2; noms += `<circle cx="${x}" cy="${y}" r="19" fill="${couleur(a)}" stroke="${O}" stroke-width="3"/><text x="${x}" y="${y + 7}">${a}</text>`; return x; }
      const g = place(a[1], y + LY), d = place(a[2], y + LY), x = (g + d) / 2;
      traits += `<path d="M${x} ${y} L${g} ${y + LY} M${x} ${y} L${d} ${y + LY}"/>`;
      noms += `<rect x="${x - 21}" y="${y - 17}" width="42" height="34" rx="8" fill="#fff8ee" stroke="${O}" stroke-width="3"/><text x="${x}" y="${y + 7}">${a[0]}</text>`;
      return x;
    };
    place(A, 22);
    return `<svg class="bb-arbre" viewBox="0 0 ${feuilles.length * LX} ${prof(A) * LY + 46}" role="img" aria-label="Arbre de décomposition de ${A[0]} : ${feuilles.join(' × ')}"><g stroke="${O}" stroke-width="3">${traits}</g><g text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="19" fill="${O}">${noms}</g></svg>`;
  }
  /* Divisions successives, comme dans la leçon : 780 | 2, 390 | 2… */
  function colonne(n) {
    let m = n, s = '';
    facteurs(n).forEach(p => { s += `<tr><td>${fmt(m)}</td><td>${p}</td></tr>`; m /= p; });
    return `<table class="bb-colonne">${s}<tr><td>1</td><td></td></tr></table>`;
  }
  /* Le crible de 1 à 100 : les nombres premiers sont en couleur, les autres sont barrés */
  const crible = () => `<div class="bb-crible">${Array.from({ length: 100 }, (_, i) => `<span${estPremier(i + 1) ? ' class="bb-prem"' : ''}>${i + 1}</span>`).join('')}</div>`;

  /* Plaque de nougat de a cm sur b cm. o.c : côté des carrés découpés (les chutes sont hachurées) ; o.coin : un seul carré posé dans le coin */
  let nId = 0;
  function nougat(a, b, o = {}) {
    const k = Math.min(420 / a, 250 / b), W = a * k, H = b * k, X = 14, Y = 34, id = `bbNg${++nId}`;
    let s = `<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="3" fill="${o.c ? `url(#${id})` : '#fff1d6'}" stroke="${O}" stroke-width="4"/>`;
    if (!o.c) for (let i = 0; i < 26; i++) s += `<ellipse cx="${X + 12 + (i * 71) % (W - 24)}" cy="${Y + 12 + (i * 47) % (H - 24)}" rx="6" ry="3.5" transform="rotate(${i * 40} ${X + 12 + (i * 71) % (W - 24)} ${Y + 12 + (i * 47) % (H - 24)})" fill="${i % 3 ? '#d9a066' : '#9ccf8a'}"/>`;
    if (o.c) for (let i = 0; i + o.c <= b; i += o.c) for (let j = 0; j + o.c <= a; j += o.c) s += `<rect x="${X + j * k}" y="${Y + i * k}" width="${o.c * k}" height="${o.c * k}" fill="${(i + j) / o.c % 2 ? '#ffe3b0' : '#fff6e2'}" stroke="${O}" stroke-width="2"/>`;
    if (o.coin) s += `<rect x="${X}" y="${Y}" width="${o.coin * k}" height="${o.coin * k}" fill="#ff8fb7" fill-opacity=".75" stroke="${O}" stroke-width="3"/>`;
    return `<svg class="bb-nougat" viewBox="0 0 ${W + 80} ${H + 48}" role="img" aria-label="Plaque de nougat de ${a} cm sur ${b} cm"><defs><pattern id="${id}" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#ffd0d0"/><rect width="4" height="10" fill="#d8434e"/></pattern></defs>${s}
      <g font-family="Baloo 2" font-weight="800" font-size="21" fill="${O}"><text x="${X + W / 2}" y="24" text-anchor="middle">${a} cm</text><text x="${X + W + 8}" y="${Y + H / 2 + 7}">${b} cm</text></g></svg>`;
  }

  /* Pourquoi A est (ou n'est pas) divisible par d, en lisant sa décomposition */
  function lireDecomp(A, d) {
    if (A % d === 0) return `${d} = ${dev(d)} : ${facteurs(d).length > 1 ? 'tous ces facteurs sont' : 'ce facteur est'} dans A. Donc A est divisible par ${d}.`;
    const fa = facteurs(A), fd = facteurs(d), p = fd.find(x => fd.filter(y => y === x).length > fa.filter(y => y === x).length), nb = fa.filter(x => x === p).length;
    return `${d} = ${fd.length > 1 ? dev(d) : `${d}, un nombre premier`}. ${nb ? `Il faut ${fd.filter(x => x === p).length} facteurs ${p}, et A n’en contient que ${nb}` : `A ne contient pas le facteur ${p}`}. Donc A n’est pas divisible par ${d}.`;
  }

  /* Sur téléphone, le message du haut peut sortir de l'écran : on le répète sous les boutons (masqué sur ordinateur) */
  function echo(api) {
    if (api.echoBonb) api.echoBonb.disconnect();
    const el = MJ.U.h('p', { class: 'bb-echo', 'aria-hidden': 'true' });
    api.echoBonb = new MutationObserver(() => { el.innerHTML = api.info.innerHTML; });
    api.echoBonb.observe(api.info, { childList: true });
    return el;
  }

  MJ.Bonb = { produitDe, deux, communs, couleur, bonbon, rangee, indices, tablette, arbre, colonne, crible, nougat, lireDecomp, echo };

  /* ================= Jeux de la page ================= */
  const C = {};

  /* ---------- Glisser-déposer : le contrôle des étiquettes ---------- */
  C.triCategories = [
    { id: 'bon', label: 'Bien emballé', hint: 'que des facteurs premiers' },
    { id: 'casser', label: 'À recasser', hint: 'un facteur n’est pas premier' },
    { id: 'faux', label: 'Recette ratée', hint: 'le produit est faux' }
  ];
  const NB_TRI = [12, 18, 20, 24, 28, 30, 36, 40, 42, 44, 45, 50, 54, 60, 63, 66, 70, 75, 90, 100];
  const joint = l => l.join(' × ');
  function etiquette(cat, n) {
    const f = facteurs(n);
    if (cat === 'bon') { const t = Math.random() < .5 ? ecrDecomp(n) : dev(n); return { cat, n, t, why: `${n} = ${dev(n)} : le calcul est juste et tous les facteurs sont premiers.` }; }
    if (cat === 'casser') {
      const i = rand(0, f.length - 2), g = [...f.slice(0, i), f[i] * f[i + 1], ...f.slice(i + 2)], c = f[i] * f[i + 1];
      const l = f.length === 3 || Math.random() < .5 ? g : (() => { const a = f[0] * f[f.length - 1]; return [a, n / a]; })();
      const x = l.find(y => !estPremier(y)) || c;
      return { cat, n, t: joint(l), why: `Le calcul est juste, mais ${x} n’est pas premier : ${x} = ${dev(x)}.` };
    }
    for (;;) {   // un seul facteur premier changé, ajouté ou oublié
      const g = f.slice(), i = rand(0, g.length - 1), m = pick(['change', 'ajoute', 'oublie']);
      if (m === 'change') g[i] = pick([2, 3, 5, 7]); else if (m === 'ajoute') g.push(pick([2, 3])); else if (g.length > 2) g.splice(i, 1);
      g.sort((a, b) => a - b);
      const p = produitDe(g);
      if (p !== n && p < 200) return { cat, n, t: joint(g), why: `${joint(g)} = ${p}, et pas ${n}.` };
    }
  }
  C.triItems = function (count = 12) {
    const ns = shuffle(NB_TRI);
    return shuffle(['bon', 'casser', 'faux'].flatMap(c => Array(count / 3).fill(c)).map((c, i) => { const e = etiquette(c, ns[i]); return { ...e, html: `<span class="bb-etiq">${e.n} = ${e.t}</span>` }; }));
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Étiquettes contrôlées !', parfait: 'Aucune erreur : Praline t’offre un bonbon !', reste: 'Étiquettes', unite: 'étiquette',
    consigne: 'Chaque étiquette annonce une décomposition en facteurs premiers. Vérifie le calcul, puis les facteurs.',
    choisir: 'Choisis maintenant une caisse.', rate: 'Pas cette caisse !', nomCible: 'Caisse'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = s => `<span class="bb-bul${String(s).replace(/<[^>]*>/g, '').length > 7 ? ' bb-petit' : ''}">${s}</span>`;
  const fr = (n, d) => MJ.U.frac(n, d);
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const PETITS = PREMIERS.filter(p => p > 10 && p < 80);
  const COMPOSES = [1, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91];
  const autres = n => shuffle([12, 18, 20, 28, 30, 42, 45, 50, 63, 70].filter(x => x !== n)).slice(0, 3).map(ecrDecomp);
  const FRACS = [[6, 9], [8, 12], [10, 15], [12, 18], [14, 21], [15, 25], [18, 24], [20, 30], [21, 28], [12, 20], [30, 50], [9, 15]];
  const QB = [
    () => { const n = pick([18, 24, 28, 30, 36, 40, 42, 45, 60]), d = pick(diviseurs(n).filter(x => x > 2 && x < n)); return { q: `Un diviseur de ${n} ?`, why: `${n} = ${d} × ${n / d}.`, choices: choix(d, [7, 8, 9, 11, 13, 14, 16, 25, 26, 80, 90, 100].filter(x => n % x)) }; },
    () => { const k = pick([6, 7, 8, 9, 12]), m = k * rand(4, 9); return { q: `Un multiple de ${k} ?`, why: `${m} = ${k} × ${m / k}.`, choices: choix(m, [m + 1, m - 1, m + 2, m - 2, m + 3].filter(x => x % k)) }; },
    () => { const d = pick([3, 9]); let bon; do { bon = rand(101, 700); } while (bon % d || MJ.Enq.somme(bon) > 18); const f = []; while (f.length < 4) { const x = rand(101, 700); if (x % 3) f.push(x); } return { q: `Divisible par ${d} ?`, why: critere(bon, d), choices: choix(bon, f) }; },
    () => { const p = pick(PETITS); return { q: 'Lequel est premier ?', why: pourquoiPremier(p), choices: choix(p, COMPOSES) }; },
    () => { const n = pick(COMPOSES.slice(1)); return { q: 'Lequel n’est pas premier ?', why: pourquoiPremier(n), choices: choix(n, shuffle(PETITS)) }; },
    () => { const n = pick([15, 21, 33, 35, 39, 49, 51, 57, 87, 91]), p = facteurs(n)[0]; return { q: `${n} est divisible par… ?`, why: `${n} = ${p} × ${n / p}.`, choices: choix(p, [2, 4, 6, 8, 9, 10, 11].filter(x => n % x)) }; },
    () => { const n = pick([12, 18, 20, 28, 30, 42, 45, 50, 63, 70]); return { q: `${n} = … ?<br><small>en facteurs premiers</small>`, why: `${n} = ${deux(n)}.`, choices: choix(ecrDecomp(n), autres(n)) }; },
    () => { const n = pick([12, 18, 20, 28, 30, 42, 45, 50, 60, 70]); return { q: `${ecrDecomp(n)} = … ?`, why: `${deux(n)} = ${n}.`, choices: choix(n, [n + 2, n + 6, n * 2, n - 2, n + 10]) }; },
    () => { const [a, c] = pick(FRACS), g = gcd(a, c), N = a / g, D = c / g; return { q: `${fr(a, c)} simplifiée au maximum ?`, why: `On divise ${a} et ${c} par ${g}.`, choices: choix(fr(N, D), [fr(D, N), fr(N, D + 1), fr(N + 1, D + 2), fr(N, D + 2)].filter(x => x !== fr(N, D))) }; },
    () => { const [a, c] = pick([[12, 18], [10, 15], [20, 30], [14, 21], [8, 12], [16, 24], [18, 27], [20, 25]]), g = gcd(a, c); return { q: `Le plus grand diviseur commun<br>de ${a} et ${c} ?`, why: `${a} = ${dev(a)} et ${c} = ${dev(c)} : c’est ${g}.`, choices: choix(g, [g * 2, g + 1, a * 2, c, facteurs(g)[0] === g ? 1 : facteurs(g)[0]]) }; },
    () => ({ q: 'Le seul nombre premier pair ?', why: '2 a exactement deux diviseurs. Tous les autres nombres pairs sont divisibles par 2.', choices: choix(2, [0, 4, 6]) }),
    () => ({ q: 'Combien de diviseurs a un nombre premier ?', why: 'Exactement deux : 1 et lui-même.', choices: choix(2, [1, 3, 0]) }),
    () => { const d = pick([6, 12, 14, 21]); return { q: 'A = 2² × 3 × 7<br>A est divisible par… ?', why: lireDecomp(84, d), choices: choix(d, [5, 8, 9, 10, 11, 49]) }; }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesQuestions = QB;   // pour les vérifications automatiques
  C.bullesTextes = {
    titre: 'Les bulles de chewing-gum', intro: 'La machine à chewing-gum s’emballe ! Lis la question en haut et éclate la bulle qui porte la bonne réponse.',
    feu: '🍬 Éclater !', perdu: 'La machine colle !', fini: 'La machine s’arrête !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch02'] = C;
})(window.MJ);
