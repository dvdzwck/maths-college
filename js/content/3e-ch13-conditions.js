/* Contenu du chapitre 13 de 3e « Algorithmique : instructions conditionnelles » (univers « La Salle d’arcade Pixel Club »).
   Ce fichier contient :
   - MJ.Cond : écriture rapide des conditions (K.inf, K.sup, K.eg, K.et, K.ou, K.non), condition en texte,
     lecture d’une condition tapée par l’élève (« x > 9 », « non (x < 10) », « (x>0) et (x<7) », « x modulo 3 = 0 »),
     comparaison de deux conditions sur les nombres entiers, droite graduée des solutions ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Les blocs (si… alors, si… alors… sinon, répéter jusqu’à, conditions hexagonales) et leur exécution sont dans MJ.Scr
   (js/content/3e-ch04-scratch.js).
   Source : la leçon de David « [cours]Scratch instructions conditionnelles.tex », l’interrogation et le contrôle du même dossier
   (Drive, Mes cours de collège, 3e, chapitre 13) : I. Conditions, II. Les instructions conditionnelles,
   III. Capteurs et boucles conditionnelles. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, fr = S.fr;

  /* ================= Écriture des conditions ================= */
  const v = nom => ({ v: nom });
  const inf = (a, b) => ({ cmp: [a, '<', b] }), sup = (a, b) => ({ cmp: [a, '>', b] }), eg = (a, b) => ({ cmp: [a, '=', b] });
  const et = (a, b) => ({ et: [a, b] }), ou = (a, b) => ({ ou: [a, b] }), non = a => ({ non: a });
  const X = v('x');

  const lettre = t => (t.length === 1 && /[a-z]/i.test(t) ? `<i class="ro-var">${t}</i>` : t);
  /* Espaces insécables devant : ; ? ! » et après « (hors balises) */
  const typo = t => String(t == null ? '' : t).replace(/(<[^>]*>)|« | ([:;?!»])/g, (m, balise, p) => balise || (p ? '\u00a0' + p : '«\u00a0'));
  if (MJ.Lit && MJ.Lit.themesItalique && !MJ.Lit.themesItalique.includes('arcade')) MJ.Lit.themesItalique.push('arcade');

  const valTxt = a => typeof a === 'number' ? fr(a) : typeof a === 'string' ? a : a.v ? lettre(a.v) : a.rep ? 'réponse'
    : a.mod ? `${valTxt(a.mod[0])} modulo ${valTxt(a.mod[1])}` : a.plus ? `${valTxt(a.plus[0])} + ${valTxt(a.plus[1])}`
    : a.moins ? `${valTxt(a.moins[0])} − ${valTxt(a.moins[1])}` : a.fois ? `${valTxt(a.fois[0])} × ${valTxt(a.fois[1])}` : '';
  /* Condition en texte (HTML) : (x > 0) et (x < 7) */
  const txt = c => c.cmp ? `${valTxt(c.cmp[0])} ${{ '<': '&lt;', '>': '&gt;', '=': '=' }[c.cmp[1]]} ${valTxt(c.cmp[2])}`
    : c.et ? `(${txt(c.et[0])}) et (${txt(c.et[1])})` : c.ou ? `(${txt(c.ou[0])}) ou (${txt(c.ou[1])})` : `non (${txt(c.non)})`;
  const brut = html => html.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  const texte = c => brut(txt(c));
  const mot = b => (b ? 'vraie' : 'fausse');

  /* ================= Lecture d'une condition tapée =================
     lire('non (x < 10)', 'x') -> une condition, ou { erreur: message } */
  function lire(saisie, nom = 'x') {
    const s = String(saisie || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[−–]/g, '-').replace(/[×]/g, '*').replace(/(\d),(\d)/g, '$1.$2').replace(/[⟨⟩]/g, '');
    const cle = nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/[≥≤⩾⩽]|>=|<=|=>|=</.test(s)) return { erreur: 'Scratch n’a pas de bloc ≥ ou ≤ : utilise &lt;, &gt; ou =.' };
    if (/≠|!=/.test(s)) return { erreur: 'Scratch n’a pas de bloc ≠ : utilise « non ».' };
    const jetons = s.match(/\d+(?:\.\d+)?|[a-z]+|[()<>=+*\/-]/g) || [];
    let i = 0;
    const vu = t => jetons[i] === t, prendre = t => (vu(t) ? (i++, true) : false);
    const exiger = ok => { if (!ok) throw new Error('syntaxe'); };
    const atome = () => {
      const t = jetons[i];
      if (t === '-') { i++; const a = atome(); return typeof a === 'number' ? -a : { fois: [-1, a] }; }
      if (t === '(') { i++; const a = somme(); exiger(prendre(')')); return a; }
      if (/^\d/.test(t || '')) { i++; return Number(t); }
      exiger(t === cle || (cle !== 'reponse' && t === 'reponse')); i++;
      return v(nom);
    };
    const produit = () => { let a = atome(); for (;;) { if (prendre('*')) a = { fois: [a, atome()] }; else if (prendre('modulo') || prendre('mod')) a = { mod: [a, atome()] }; else return a; } };
    const somme = () => { let a = produit(); for (;;) { if (prendre('+')) a = { plus: [a, produit()] }; else if (prendre('-')) a = { moins: [a, produit()] }; else return a; } };
    const compare = () => { const a = somme(), op = jetons[i]; exiger(['<', '>', '='].includes(op)); i++; return { cmp: [a, op, somme()] }; };
    const simple = () => {
      if (prendre('non')) return { non: simple() };
      if (vu('(')) { const j = i; try { i++; const c = tout(); exiger(prendre(')')); return c; } catch (e) { i = j; } }
      return compare();
    };
    const etc = () => { let a = simple(); while (prendre('et')) a = { et: [a, simple()] }; return a; };
    const tout = () => { let a = etc(); while (prendre('ou')) a = { ou: [a, etc()] }; return a; };
    try { const c = tout(); exiger(i === jetons.length && jetons.length); return c; }
    catch (e) { return { erreur: `Écris une condition avec &lt;, = ou &gt;, par exemple « ${lettre(nom)} &gt; 3 ».` }; }
  }
  /* Deux conditions disent-elles la même chose pour tous les entiers ? Renvoie le premier contre-exemple, ou null */
  const ENTIERS = Array.from({ length: 401 }, (_, i) => (i % 2 ? 1 : -1) * Math.ceil(i / 2));   // 0, 1, −1, 2, −2… jusqu'à ±200
  const difference = (c, d, nom = 'x', ou_ = ENTIERS) => { const k = ou_.find(n => S.evaluer(c, { [nom]: n }) !== S.evaluer(d, { [nom]: n })); return k === undefined ? null : k; };
  /* Trou « condition » : toute condition équivalente (pour un nombre entier) est acceptée */
  const trou = (c, nom = 'x') => ({
    rep: texte(c),
    check: s => {
      const d = lire(s, nom);
      if (d.erreur) return { ok: false, msg: d.erreur };
      const k = difference(c, d, nom);
      return k === null ? { ok: true } : { ok: false, msg: `Teste avec ${lettre(nom)} = ${fr(k)} : ta condition est ${mot(S.evaluer(d, { [nom]: k }))}, elle devrait être ${mot(!S.evaluer(d, { [nom]: k }))}.` };
    }
  });

  /* Droite graduée : les entiers de lo à hi, en couleur quand la condition est vraie */
  function droite(c, lo, hi, reperes, o = {}) {
    const n = hi - lo, W = 100, pas = 84 / n;
    let s = `<svg class="ar-droite" viewBox="0 0 ${W} 46" role="img" aria-label="${o.label || 'Droite graduée : les nombres qui conviennent sont en couleur'}"><path d="M2 18 H97 M93 14 l4 4 l-4 4" fill="none" stroke="#2a1657" stroke-width="2.4"/>`;
    for (let i = 0; i <= n; i++) {
      const x = 7 + i * pas, k = lo + i, ok = S.evaluer(c, { x: k });
      s += `<circle cx="${x}" cy="18" r="${pas * .36}" fill="${ok ? '#e0218a' : '#fff'}" stroke="#2a1657" stroke-width="1.8"/>`;
      if (reperes.includes(k)) s += `<text x="${x}" y="42" text-anchor="middle" font-family="Baloo 2, sans-serif" font-weight="800" font-size="17" fill="#2a1657">${fr(k)}</text>`;
    }
    return s + '</svg>';
  }

  MJ.Cond = { typo, v, X, inf, sup, eg, et, ou, non, txt, texte, brut, valTxt, mot, lire, difference, trou, droite, lettre, ENTIERS };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quel bloc pour cette règle du jeu ? ---------- */
  C.triCategories = [
    { id: 'si', label: 'Si… alors', hint: 'une action, ou rien' },
    { id: 'sinon', label: 'Si… sinon', hint: 'deux actions au choix' },
    { id: 'jusqua', label: 'Jusqu’à', hint: 'on répète, puis on s’arrête' }
  ];
  const TRI = {
    si: [
      ['Le joueur touche une étoile : il gagne 10 points. Rien d’autre à prévoir.', 'une action si l’étoile est touchée, rien dans l’autre cas'],
      ['Score au-dessus de 1 000 : la borne affiche « Record ! ». Dans les autres cas, elle ne fait rien.', 'il n’y a qu’une action possible'],
      ['La voiture touche le bord noir : elle tourne de 15°. Ailleurs, elle garde sa direction.', 'ailleurs, il n’y a rien à faire'],
      ['Flèche droite pressée : le lutin avance de 5. Pas pressée : il ne bouge pas.', 'touche pas pressée : aucune action'],
      ['Batterie sous 10 % : un voyant s’allume. Au-dessus, rien ne change.', 'une seule action, le voyant'],
      ['Carte de fidélité : on enlève 2 € du prix. Pas de carte : le prix ne change pas.', 'sans carte, il n’y a rien à faire']
    ],
    sinon: [
      ['Moins de 14 ans : 4,50 €. Tous les autres : 9 €.', 'deux prix, on choisit l’un ou l’autre'],
      ['Vitesse au-dessus de 50 : « Ralentissez ! ». Autrement : « Merci ! ».', 'deux messages, un seul est affiché'],
      ['Nombre pair : on le divise par 2. Nombre impair : on lui ajoute 1.', 'deux calculs, un seul est fait'],
      ['Assez de jetons : la borne démarre. Pas assez : elle dit « Crédit insuffisant ».', 'deux actions, une seule est faite'],
      ['140 cm ou plus : « Bon voyage ! ». Plus petit : « Accès refusé ».', 'deux messages, un seul est affiché'],
      ['Au moins 50 € d’achats : livraison gratuite. En dessous : 4,90 € de livraison.', 'deux tarifs, on choisit l’un ou l’autre']
    ],
    jusqua: [
      ['La porte reste fermée, encore et encore, et s’ouvre quand quelqu’un s’approche.', 'elle répète « rester fermée » jusqu’à détecter quelqu’un'],
      ['Le lutin avance sans arrêt, puis stoppe en touchant la ligne d’arrivée.', 'on répète « avancer » jusqu’à toucher la ligne'],
      ['La borne redemande le mot de passe tant qu’il est faux.', 'on redemande jusqu’à ce que le mot de passe soit juste'],
      ['La pince descend petit à petit et s’arrête au contact d’une peluche.', 'on répète « descendre » jusqu’à toucher la peluche'],
      ['Le joueur propose des nombres et recommence tant qu’il n’a pas trouvé.', 'on répète jusqu’à ce que la réponse soit égale au nombre mystère'],
      ['On divise un nombre par 2, puis encore par 2… et on s’arrête à 1.', 'on répète la division jusqu’à obtenir 1']
    ]
  };
  const NOMBLOC = { si: 'si… alors', sinon: 'si… alors… sinon', jusqua: 'répéter jusqu’à' };
  C.triItems = function (count = 12) {
    const items = Object.entries(TRI).flatMap(([cat, l]) => shuffle(l).slice(0, 4).map(([t, why]) => ({ cat, html: `<span class="ar-carte-tri">${typo(t)}</span>`, why: `Bloc « ${NOMBLOC[cat]} » : ${why}.` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Bornes branchées !', parfait: 'Aucune erreur : la salle peut ouvrir !', reste: 'Règles', unite: 'règle',
    consigne: 'Glisse chaque règle du jeu dans la borne du bloc Scratch qui la programme.',
    choisir: 'Choisis maintenant une borne.', rate: 'Pas cette borne !', nomCible: 'Borne'
  };

  /* ---------- Dominos : une même condition sur un entier x, plusieurs écritures ---------- */
  const xi = S.xi;
  const dtxt = t => ({ html: `<span class="ar-dom-txt">${t}</span>` });
  const dmath = t => ({ html: `<span class="ar-dom">${t}</span>` });
  /* Une condition hexagonale ; « et » est écrit sur trois lignes pour tenir dans un demi-domino */
  const dhex = c => ({ html: c.et ? `<span class="ar-dom-hex">${S.condition(c.et[0])}<b>et</b>${S.condition(c.et[1])}</span>` : `<span class="ar-dom-hex">${c.non ? `<b>non</b>${S.condition(c.non)}` : S.condition(c)}</span>`, c });
  const ge = (a, b) => `${a}&nbsp;⩾&nbsp;${b}`, le = (a, b) => `${a}&nbsp;⩽&nbsp;${b}`;
  const DOM = {
    min: k => { const c = sup(X, k - 1); return { c, w: [dmath(ge(xi, k)), dhex(c), dhex(non(inf(X, k))), dtxt(`${xi} vaut au moins ${k}`), { html: droite(c, k - 3, k + 3, [k]), c }] }; },
    max: k => { const c = inf(X, k + 1); return { c, w: [dmath(le(xi, k)), dhex(c), dhex(non(sup(X, k))), dtxt(`${xi} vaut au plus ${k}`), { html: droite(c, k - 3, k + 3, [k]), c }] }; },
    dif: k => { const c = non(eg(X, k)); return { c, w: [dmath(`${xi} ≠ ${k}`), dhex(c), dtxt(`${xi} est différent de ${k}`)] }; },
    mul: k => { const c = eg({ mod: [X, k] }, 0); return { c, w: [dhex(c), dtxt(`${xi} est un multiple de ${k}`), dtxt(k === 2 ? `${xi} est pair` : `${xi} est dans la table de ${k}`)] }; },
    ent: (a, b) => { const c = et(sup(X, a - 1), inf(X, b + 1)); return { c, w: [dmath(`${a} ⩽ ${xi} ⩽ ${b}`), dhex(c), dtxt(`${xi} va de ${a} à ${b} inclus`), { html: droite(c, a - 1, b + 1, [a, b]), c }] }; }
  };
  C.dominos = function (nb = 8, intrus = 2) {
    const k = shuffle([5, 6, 8, 10, 12, 15, 18, 20]), m = shuffle([2, 3, 5, 10]), e = shuffle([[1, 6], [2, 5], [3, 7], [10, 14], [4, 9]]);
    const P = shuffle([DOM.min(k[0]), DOM.min(k[1]), DOM.min(k[0] + 1), DOM.max(k[2]), DOM.max(k[3]), DOM.max(k[0]), DOM.dif(k[4]), DOM.dif(0), DOM.mul(m[0]), DOM.mul(m[1]), DOM.mul(m[2]), DOM.ent(...e[0]), DOM.ent(...e[1])]);
    /* chaque valeur est un numéro ; deux conditions équivalentes ne sont jamais gardées ensemble */
    const uniques = P.filter((p, i) => !P.slice(0, i).some(q => difference(p.c, q.c) === null));
    const chaine = uniques.slice(0, nb + 2), autres = uniques.slice(nb + 2, nb + 2 + intrus);
    const W = chaine.map(p => shuffle(p.w)), dominos = [];
    for (let i = 0; i <= nb; i++) dominos.push({ g: i === 0 ? W[0][0] : W[i][1], d: W[i + 1][0], vg: i, vd: i + 1 });
    const pieges = autres.map((p, i) => { const j = rand(2, nb); return { g: shuffle(p.w)[0], d: shuffle(chaine[j].w)[0], vg: 100 + i, vd: j, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Ici, x est un nombre entier. Accroche le domino dont la moitié gauche dit la même chose sur x : phrase, inégalité, bloc Scratch ou droite graduée.',
    faux: 'Ces deux conditions ne disent pas la même chose. Teste-les avec le nombre écrit, puis avec celui juste avant et celui juste après.'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="ar-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([String(bon)]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(String(f))) { vus.add(String(f)); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const p = t => `<small>${t}</small>`;
  const vf = ok => choix(mot(ok), [mot(!ok)]);
  const QB = [
    () => { const x = rand(-5, 12), k = x + pick([-2, -1, 0, 1, 2]), c = pick([inf, sup])(X, k), r = S.evaluer(c, { x }); return { q: `${xi} = ${fr(x)}<br>${p(`${txt(c)} est…`)}`, why: `${fr(x)} ${c.cmp[1] === '<' ? '&lt;' : '&gt;'} ${fr(k)} est ${mot(r)}.`, choices: vf(r) }; },
    () => { const x = rand(1, 12), A = pick([true, false]), B = pick([true, false]), c1 = A ? sup(X, x - pick([1, 3])) : sup(X, x + pick([0, 2])), c2 = B ? inf(X, x + pick([1, 4])) : inf(X, x - pick([0, 1])), op = pick(['et', 'ou']), r = op === 'et' ? A && B : A || B;
      return { q: `${xi} = ${x}<br>${p(`(${txt(c1)}) ${op} (${txt(c2)}) est…`)}`, why: `La première est ${mot(A)}, la seconde est ${mot(B)} : avec « ${op} », c’est ${mot(r)}.`, choices: vf(r) }; },
    () => { const x = rand(1, 9), k = pick([x, x + 1]), r = x !== k; return { q: `${xi} = ${x}<br>${p(`non (${xi} = ${k}) est…`)}`, why: `${xi} = ${k} est ${mot(!r)}, donc « non » donne ${mot(r)}.`, choices: vf(r) }; },
    () => { const m = pick([2, 3, 5, 10]), a = m * rand(2, 6) + rand(0, m - 1), r = a % m; return { q: `${a} modulo ${m} = ?`, why: `${a} = ${m} × ${Math.floor(a / m)} + ${r} : le reste est ${r}.`, choices: choix(String(r), [String(Math.floor(a / m)), String(r + 1), String(a - m), String(m)]) }; },
    () => { const k = rand(3, 20); return { q: `${xi} entier, ${ge(xi, k)}<br>${p('dans Scratch ?')}`, why: `Pour un entier, ${ge(xi, k)} s’écrit ${xi} &gt; ${k - 1}.`, choices: choix(`${xi} &gt; ${k - 1}`, [`${xi} &gt; ${k}`, `${xi} &lt; ${k}`, `${xi} = ${k}`, `${xi} &gt; ${k + 1}`]) }; },
    () => { const k = rand(3, 20); return { q: `${xi} entier, ${le(xi, k)}<br>${p('dans Scratch ?')}`, why: `Pour un entier, ${le(xi, k)} s’écrit ${xi} &lt; ${k + 1}.`, choices: choix(`${xi} &lt; ${k + 1}`, [`${xi} &lt; ${k}`, `${xi} &gt; ${k}`, `${xi} = ${k}`, `${xi} &lt; ${k - 1}`]) }; },
    () => { const x = pick([4, 7, 10, 12, 15, 20]), r = x > 10 ? x - 10 : x * 2; return { q: `${xi} = ${x}<br>${p(`si ${xi} &gt; 10 : dire ${xi} − 10<br>sinon : dire ${xi} × 2`)}`, why: `${x} &gt; 10 est ${mot(x > 10)} : ${x > 10 ? `${x} − 10` : `${x} × 2`} = ${r}.`, choices: choix(String(r), [String(x > 10 ? x * 2 : x - 10), String(x), String(r + 10), String(r + 1)].map(t => t.replace('-', '−'))) }; },
    () => { const a = pick([9, 12, 13, 14, 15, 30]), r = a < 14 ? '4,50 €' : '9 €'; return { q: `Âge : ${a} ans<br>${p('si âge &lt; 14 : 4,50 €<br>sinon : 9 €')}`, why: `${a} &lt; 14 est ${mot(a < 14)} : ${r}.`, choices: choix(r, ['4,50 €', '9 €', '13,50 €']) }; },
    () => { const pas = pick([2, 3, 5, 10]), l = pick([10, 12, 15, 20]); let x = 0; while (!(x > l)) x += pas; return { q: `${xi} = 0<br>${p(`répéter jusqu’à ${xi} &gt; ${l} :<br>ajouter ${pas} à ${xi}`)}<br>fin : ${xi} = ?`, why: `${fr(x - pas)} n’est pas plus grand que ${l}, ${x} oui : on s’arrête à ${x}.`, choices: choix(String(x), [String(x - pas), String(x + pas), String(l), String(l + 1)]) }; },
    () => pick([
      { q: '« et » est vraie quand…', why: '« et » : les deux conditions doivent être vraies.', choices: choix('les deux sont vraies', ['une seule est vraie', 'les deux sont fausses']) },
      { q: '« ou » est fausse quand…', why: '« ou » : il suffit d’une vraie. Elle est fausse si les deux sont fausses.', choices: choix('les deux sont fausses', ['une seule est fausse', 'les deux sont vraies']) },
      { q: `« répéter jusqu’à » :<br>${p('on sort quand la condition est…')}`, why: 'On répète tant que la condition est fausse ; on sort dès qu’elle est vraie.', choices: vf(true) },
      { q: `Forme d’une condition<br>${p('dans Scratch ?')}`, why: 'Les conditions sont des blocs hexagonaux.', choices: choix('hexagone', ['ovale', 'carré', 'triangle']) },
      { q: `si… alors… sinon :<br>${p('combien de groupes exécutés ?')}`, why: 'Un seul des deux groupes est exécuté.', choices: choix('un seul', ['les deux', 'aucun']) },
      { q: `Tester si ${xi} est pair :<br>${p(`${xi} modulo 2 = ?`)}`, why: 'Un nombre pair a pour reste 0 dans la division par 2.', choices: choix('0', ['1', '2', 'pair']) },
      { q: `Savoir si la touche espace<br>${p('est enfoncée ?')}`, why: '« touche espace pressée ? » est un capteur.', choices: choix('un capteur', ['une variable', 'le stylo', 'un angle']) },
      { q: `« si » dans un « sinon » :<br>${p('des conditions…')}`, why: 'On imbrique deux « si » pour traiter plus de deux cas.', choices: choix('imbriquées', ['parallèles', 'répétées']) }
    ])
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les capsules folles', intro: 'Les capsules du distributeur s’échappent ! Une question s’affiche en haut : tire avec le joystick laser sur la capsule qui porte la bonne réponse.',
    feu: '🕹️ Insérer un jeton', perdu: 'Game over !', fini: 'La salle ferme !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch13'] = C;
})(window.MJ);
