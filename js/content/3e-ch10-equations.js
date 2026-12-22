/* Contenu du chapitre 10 de 3e « Équations, équation produit nul et factorisation » (univers « La Ruée vers l’inconnue »).
   Source : « [cours]Equations » (Drive, 3e, chapitre 10), 5 parties :
   I. Vocabulaire, II. Équations du premier degré, III. Équations produit nul, IV. Équations du type x² = a,
   V. Mettre un problème en équation.
   Ce fichier contient :
   - MJ.Eq : lecture des solutions tapées (« 3 et −5 », « x = −5 ou x = 3 », « 3 ; -5 », « ±6 », « √7 », « racine de 7 », « aucune »),
     lecture d’une équation tapée (toutes les équations équivalentes sont acceptées, dans n’importe quel ordre),
     tirage d’équations aux solutions simples et banque de problèmes à mettre en équation ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Utilise MJ.Aff (nombres), MJ.Lit (expressions) et MJ.Dist (écriture de ax + b). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const { nb, proche } = MJ.Aff;
  const { bin, par, poly } = MJ.Dist;

  /* Lettres des formules en italique (x ≠ ×) : même mise en forme que le calcul littéral de 5e */
  if (MJ.Lit.themesItalique && !MJ.Lit.themesItalique.includes('farwest')) MJ.Lit.themesItalique.push('farwest');

  const signe = () => (Math.random() < .5 ? -1 : 1);
  /* Nombre entre parenthèses s'il est négatif : 3 × (−2) */
  const pn = x => (x < 0 ? `(${nb(x)})` : nb(x));

  /* ================= Solutions tapées ================= */
  /* Un nombre, avec ou sans racine carrée : −3 ; 4,5 ; 9/2 ; √7 ; −√7 ; racine de 7 (déjà ramenée à √7). null si illisible */
  function lireUn(t) {
    const m = t.match(/^(-?)√\(?([\d.,]+)\)?$/);
    if (m) { const v = MJ.Aff.valeur(m[2]); return v == null ? null : (m[1] ? -1 : 1) * Math.sqrt(v); }
    return MJ.Aff.valeur(t);
  }
  const AUCUNE = /^(aucune?|aucune? solutions?|pas de solutions?|il n y (en )?a pas( de solutions?)?|il n y a aucune solution|0 solutions?|zero solutions?|impossible|rien|vide|ensemble vide)$/;
  /* Liste de solutions tapée ; [] pour « aucune » ; null si la saisie est illisible */
  function lireSolutions(brut) {
    const s = String(brut == null ? '' : brut).trim();
    if (/^[∅{}\s]+$/.test(s) && s) return [];
    if (AUCUNE.test(normTexte(s))) return [];
    let t = s.toLowerCase().replace(/^s\s*=\s*/, '').replace(/[−–—]/g, '-')
      .replace(/racines?\s*(carr[ée]e?s?)?\s*(de\s*)?|sqrt|\brac\b/g, '√')
      .replace(/(les|la)?\s*solutions?\s*(sont|est|:)?/g, ' ')
      .replace(/x\s*[₁₂12]?\s*=/g, ' ; ').replace(/[{}[\]]/g, ' ')
      .replace(/√\s+/g, '√').replace(/([-±])\s+/g, '$1').replace(/\s*([/÷:])\s*/g, '$1')
      .replace(/,\s+/g, ' ; ');
    const mots = t.split(/\s*;\s*|\s+et\s+|\s+ou\s+|\s+/).map(m => m.trim()).filter(m => m && m !== 'et' && m !== 'ou');
    if (!mots.length) return null;
    const vals = [];
    for (const m of mots) {
      const pm = m.startsWith('±') || m.startsWith('+/-') || m.startsWith('+-');
      const v = lireUn(pm ? m.replace(/^(±|\+\/-|\+-)/, '') : m);
      if (v == null || !isFinite(v)) return null;
      vals.push(v); if (pm) vals.push(-v);
    }
    return vals;
  }
  /* Écriture des solutions attendues : 3 et −5 ; √7 et −√7 ; aucune */
  const ecrireSol = L => (L.length ? L.map(v => (typeof v === 'string' ? v : nb(v))).join(' et ') : 'aucune');
  const nombreDe = v => (typeof v === 'string' ? lireUn(v.replace(/−/g, '-')) : v);
  /* Trou « solutions » : attendus = [3, −5], ['√7', '−√7'] ou [] (aucune) ; msgs = { '5': 'message' } pour une valeur fausse fréquente */
  function sols(attendus, msgs = {}) {
    const A = attendus.map(nombreDe);
    const exact = attendus.some(v => typeof v === 'string');
    return {
      rep: ecrireSol(attendus),
      check: s => {
        const L = lireSolutions(s);
        if (L == null) return { ok: false, msg: attendus.length === 1 ? 'Écris un nombre (par exemple −3 ou 4,5).' : 'Écris les solutions séparées par « et » (par exemple 3 et −5), ou « aucune ».' };
        const dans = (x, T) => T.some(a => proche(a, x));
        if (L.every(x => dans(x, A)) && A.every(a => dans(a, L))) return { ok: true };
        if (!A.length) return { ok: false, msg: msgs.aucune || 'Aucun nombre ne convient : écris « aucune ».' };
        const k = Object.keys(msgs).find(m => L.some(x => !dans(x, A) && proche(Number(m), x)));
        if (k != null) return { ok: false, msg: msgs[k] };
        if (!L.length) return { ok: false, msg: 'Cette équation a bien une solution : cherche encore.' };
        if (L.every(x => dans(x, A))) return { ok: false, msg: 'Il manque une solution : trouve-les toutes !' };
        if (exact && L.every(x => A.some(a => Math.abs(a - x) < .06))) return { ok: false, msg: 'C’est une valeur approchée : donne la valeur exacte, avec le signe √ (tape √7 ou « racine de 7 »).' };
        return { ok: false, msg: '' };
      }
    };
  }

  /* ================= Équation tapée ================= */
  const membres = t => {
    const m = String(t == null ? '' : t).split('=');
    if (m.length !== 2) return null;
    const G = MJ.Lit.lire(m[0]), D = MJ.Lit.lire(m[1]);
    if (!G || !D) return null;
    const P = MJ.Lit.poly({ t: '-', a: G.arbre, b: D.arbre });
    return P ? { G, D, P } : null;
  };
  const estLettre = L => L.arbre.t === 'var', estNombre = L => L.jetons.every(j => j.t !== 'var');
  /* Trou « équation » : toute équation équivalente (mêmes termes, dans n'importe quel ordre, réduite ou non) */
  function equation(attendue, msgs = {}) {
    const R = membres(attendue);
    const meme = (E, F) => {
      const c = [...new Set([...Object.keys(E.P), ...Object.keys(F.P)])];
      const k0 = c.find(k => Math.abs(F.P[k] || 0) > 1e-9); if (k0 == null) return false;
      const r = (E.P[k0] || 0) / F.P[k0];
      return Math.abs(r) > 1e-9 && c.every(k => Math.abs((E.P[k] || 0) - r * (F.P[k] || 0)) < 1e-6);
    };
    return {
      rep: attendue,
      check: s => {
        if (!String(s).includes('=')) return { ok: false, msg: 'Une équation est une égalité : il faut un signe =.' };
        if (/[a-wyz]/i.test(String(s))) return { ok: false, msg: 'Utilise seulement la lettre x et des nombres, sans unité.' };
        const E = membres(s);
        if (!E) return { ok: false, msg: 'Écris une équation comme 2x + 3 = 15.' };
        if ((estLettre(E.G) && estNombre(E.D)) || (estLettre(E.D) && estNombre(E.G))) return { ok: false, msg: 'C’est déjà une solution : écris l’équation qui traduit l’énoncé.' };
        if (meme(E, R)) return { ok: true };
        const k = Object.keys(msgs).find(m => { const M = membres(m); return M && meme(E, M); });
        return { ok: false, msg: k ? msgs[k] : '' };
      }
    };
  }

  /* ================= Tirages d'équations (calculs simples, à faire de tête) ================= */
  const T = {
    /* ax + b = cx + d, a > c ≥ 0, solution entière */
    deuxCotes(o = {}) {
      const s = (o.positif ? 1 : signe()) * rand(1, o.max || 6), c = o.c != null ? o.c : rand(1, 4), a = c + rand(2, 4);
      let b, d, k = 0;
      do { b = (o.positif ? 1 : signe()) * rand(1, 9); d = (a - c) * s + b; k++; } while ((d === 0 || Math.abs(d) > 30 || (o.positif && d < 0)) && k < 50);
      return { a, b, c, d, s, texte: `${bin(a, b)} = ${bin(c, d)}` };
    },
    /* ax + b = d */
    simple(o = {}) {
      const s = (o.positif ? 1 : signe()) * rand(1, 8), a = rand(2, 6), b = (o.positif ? 1 : signe()) * rand(1, 9);
      return { a, b, c: 0, d: a * s + b, s, texte: `${bin(a, b)} = ${nb(a * s + b)}` };
    },
    /* (x + p)(kx + q) = 0 : deux facteurs [coefficient, constante], solutions distinctes */
    produit(o = {}) {
      const s1 = signe() * rand(1, 9); let s2, k = 0;
      do { s2 = signe() * rand(1, 6); k++; } while (s2 === s1 && k < 50);
      const c = o.coef ? rand(2, 4) : 1;
      const F = [[1, -s1], [c, -c * s2]];
      if (o.coef && Math.random() < .5) { F.reverse(); return { F, s: [s2, s1], texte: F.map(f => par(bin(...f))).join('') + ' = 0' }; }
      return { F, s: [s1, s2], texte: F.map(f => par(bin(...f))).join('') + ' = 0' };
    }
  };

  /* ================= Problèmes à mettre en équation =================
     { texte, x (ce que représente x), eq, fausses: [équations pièges], sol, unite, phrase, pourquoi } */
  const PB = [
    () => { // le nombre mystère : kx − a = x + b
      const s = rand(2, 9), k = rand(3, 5), a = rand(1, 9), b = (k - 1) * s - a;
      if (b <= 0) return PB[0]();
      return { nom: 'Le nombre mystère', texte: `Je pense à un nombre. Je le multiplie par ${k}, puis je retire ${a}. J’obtiens le même résultat que si j’avais ajouté ${b} à mon nombre.`, x: 'le nombre cherché',
        eq: `${k}x − ${a} = x + ${b}`, fausses: [`${k}x − ${a} = ${b}`, `${k}(x − ${a}) = x + ${b}`], sol: s, unite: '', phrase: `Le nombre est ${s}.`,
        pourquoi: `${k}x − x = ${b} + ${a}, donc ${k - 1}x = ${a + b} et x = ${s}.` };
    },
    () => { // la cagnotte
      const s = rand(4, 15), a = rand(2, 9), t = 4 * s + a;
      return { nom: 'La cagnotte', texte: `Trois amis réunissent ${t} $ : Paul donne ${a} $ de plus que Léa et Inès donne le double de Léa.`, x: 'la somme donnée par Léa, en dollars',
        eq: `x + (x + ${a}) + 2x = ${t}`, fausses: [`x + ${a}x + 2x = ${t}`, `x + ${a} + 2x = ${t}`], sol: s, unite: '$', phrase: `Léa donne ${s} $, Paul ${s + a} $ et Inès ${2 * s} $.`,
        pourquoi: `4x + ${a} = ${t}, donc 4x = ${4 * s} et x = ${s}.` };
    },
    () => { // la diligence : adultes et enfants
      const s = rand(3, 9), a = rand(2, 5), n = rand(2, 3), m = pick([2, 3, 4].filter(k => k !== n)), t = n * (s + a) + m * s;
      return { nom: 'La diligence', texte: `Un billet adulte coûte ${a} $ de plus qu’un billet enfant. Pour ${n} adultes et ${m} enfants, une famille paie ${t} $.`, x: 'le prix d’un billet enfant, en dollars',
        eq: `${n}(x + ${a}) + ${m}x = ${t}`, fausses: [`${n}x + ${m}(x + ${a}) = ${t}`, `${n}x + ${a} + ${m}x = ${t}`], sol: s, unite: '$', phrase: `Un billet enfant coûte ${s} $ et un billet adulte ${s + a} $.`,
        pourquoi: `${n}x + ${n * a} + ${m}x = ${t}, donc ${n + m}x = ${(n + m) * s} et x = ${s}.` };
    },
    () => { // les pièces de 1 et de 2
      const s = rand(4, 15), n = s + rand(3, 15), t = n + s;
      return { nom: 'La bourse de pièces', texte: `Une bourse contient ${n} pièces de 1 $ et de 2 $, pour un total de ${t} $.`, x: 'le nombre de pièces de 2 $',
        eq: `2x + (${n} − x) = ${t}`, fausses: [`2x + ${n} = ${t}`, `2x + x = ${t}`], sol: s, unite: 'pièces', phrase: `Il y a ${s} pièces de 2 $ et ${n - s} pièces de 1 $.`,
        pourquoi: `Les pièces de 1 $ sont ${n} − x. On obtient x + ${n} = ${t}, donc x = ${s}.` };
    },
    () => { // l'enclos rectangulaire
      const s = rand(3, 10), a = rand(1, 6), p = 2 * (3 * s + a);
      return { nom: 'L’enclos du ranch', texte: `Un enclos rectangulaire a une longueur égale au double de sa largeur, plus ${a} m. Son périmètre est de ${p} m.`, x: 'la largeur de l’enclos, en mètres',
        eq: `2(x + 2x + ${a}) = ${p}`, fausses: [`x + 2x + ${a} = ${p}`, `x(2x + ${a}) = ${p}`], sol: s, unite: 'm', phrase: `La largeur est ${s} m et la longueur ${2 * s + a} m.`,
        pourquoi: `Le demi-périmètre vaut ${p / 2} : 3x + ${a} = ${p / 2}, donc 3x = ${3 * s} et x = ${s}.` };
    },
    () => { // l'âge
      const k = pick([2, 3]), b = rand(2, 5), v = rand(3, 8), s = v + b, a = k * v - s;
      if (a <= 0) return PB[5]();
      return { nom: 'L’âge du shérif adjoint', texte: `Dans ${a} an${a > 1 ? 's' : ''}, Lucas aura le ${k === 2 ? 'double' : 'triple'} de l’âge qu’il avait il y a ${b} ans.`, x: 'l’âge actuel de Lucas, en années',
        eq: `x + ${a} = ${k}(x − ${b})`, fausses: [`x + ${a} = ${k}x − ${b}`, `${k}(x + ${a}) = x − ${b}`], sol: s, unite: 'ans', phrase: `Lucas a ${s} ans.`,
        pourquoi: `x + ${a} = ${k}x − ${k * b}, donc ${a + k * b} = ${k === 2 ? 'x' : '2x'} et x = ${s}.` };
    },
    () => { // les sacs de farine
      const s = rand(2, 9), n = rand(3, 5), b = rand(1, 9), t = n * s + b;
      return { nom: 'La balance de l’épicier', texte: `${n} sacs de farine identiques et un poids de ${b} kg équilibrent un poids de ${t} kg.`, x: 'la masse d’un sac, en kg',
        eq: `${n}x + ${b} = ${t}`, fausses: [`${n}(x + ${b}) = ${t}`, `${n}x = ${t} + ${b}`], sol: s, unite: 'kg', phrase: `Un sac pèse ${s} kg.`,
        pourquoi: `${n}x = ${t} − ${b} = ${n * s}, donc x = ${s}.` };
    },
    () => { // la concession carrée
      const s = rand(4, 12);
      return { nom: 'La concession carrée', texte: `Un chercheur d’or achète un terrain carré de ${s * s} m².`, x: 'la longueur du côté, en mètres',
        eq: `x² = ${s * s}`, fausses: [`4x = ${s * s}`, `2x = ${s * s}`], sol: s, unite: 'm', phrase: `Le côté mesure ${s} m (une longueur est positive : on rejette −${s}).`,
        pourquoi: `x² = ${s * s} donne x = ${s} ou x = −${s}, et une longueur est positive.`, carre: true };
    },
    () => { // la chevauchée
      const s = rand(6, 15), a = rand(2, 8), t = 2 * s + a;
      return { nom: 'La chevauchée', texte: `En deux jours, une cavalière parcourt ${t} km. Le deuxième jour, elle fait ${a} km de plus que le premier.`, x: 'la distance du premier jour, en km',
        eq: `x + (x + ${a}) = ${t}`, fausses: [`x + ${a} = ${t}`, `x + ${a}x = ${t}`], sol: s, unite: 'km', phrase: `Elle a parcouru ${s} km le premier jour et ${s + a} km le deuxième.`,
        pourquoi: `2x + ${a} = ${t}, donc 2x = ${2 * s} et x = ${s}.` };
    }
  ];
  let sacPB = [];
  const probleme = () => { if (!sacPB.length) sacPB = shuffle(PB); return sacPB.pop()(); };

  MJ.Eq = { lireSolutions, ecrireSol, sols, equation, membres, T, PB, probleme, pn, signe };

  const C = {};

  /* ================= Glisser-déposer : combien de solutions ? ================= */
  C.triCategories = [
    { id: 'a', label: 'Aucune solution', hint: 'aucun nombre ne convient' },
    { id: 'b', label: 'Une solution', hint: 'une seule valeur de x' },
    { id: 'c', label: 'Deux solutions', hint: 'deux valeurs de x' }
  ];
  const ITEMS_TRI = {
    a: [['x² = −4', 'un carré n’est jamais négatif'], ['x² + 9 = 0', 'x² = −9 et un carré n’est jamais négatif'], ['x + 1 = x + 5', 'on obtient 1 = 5, c’est impossible'], ['9x + 1 = 9x − 4', 'on obtient 1 = −4, c’est impossible'], ['x² = −1', 'un carré n’est jamais négatif'], ['2x = 2x + 3', 'on obtient 0 = 3, c’est impossible'], ['3x² = −12', 'x² = −4 et un carré n’est jamais négatif']],
    b: [['3x + 2 = 14', 'x = 4'], ['x² = 0', 'x = 0'], ['5x = −20', 'x = −4'], ['7x − 5 = 3x + 7', 'x = 3'], ['8 − x = 2', 'x = 6'], ['(x − 3)(x − 3) = 0', 'les deux facteurs donnent x = 3'], ['2(x + 1) = 10', 'x = 4'], ['4x = 0', 'x = 0']],
    c: [['x² = 49', 'x = 7 ou x = −7'], ['(x − 4)(x + 7) = 0', 'x = 4 ou x = −7'], ['x(x − 5) = 0', 'x = 0 ou x = 5'], ['x² = 10', 'x = √10 ou x = −√10'], ['x² − 7x = 0', 'x(x − 7) = 0 donne x = 0 ou x = 7'], ['x² − 3 = 46', 'x² = 49 donne x = 7 ou x = −7'], ['2x² = 50', 'x² = 25 donne x = 5 ou x = −5'], ['(x + 1)(2x − 6) = 0', 'x = −1 ou x = 3']]
  };
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, 4).forEach(([t, why]) => items.push({ cat, t, why, html: `<span class="fw-piece">${t}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.t} : ${it.why}.`;
  C.triTextes = {
    titre: 'Wagonnets chargés !', parfait: 'Aucune erreur : la mine tourne à plein régime !', reste: 'Pépites', unite: 'pépite',
    consigne: 'Combien de solutions a chaque équation ? Glisse la pépite dans le bon wagonnet.', choisir: 'Choisis maintenant un wagonnet.', rate: 'Pas ce wagonnet !', nomCible: 'Wagonnet'
  };

  /* ================= Dominos : deux moitiés qui ont les mêmes solutions ================= */
  const S = t => `solution<br><b>${t}</b>`, S2 = t => `solutions<br><b>${t}</b>`;
  const FAMILLES = [
    ['3x + 2 = 14', 'x + 3 = 7', '2x = 8', S('4')],
    ['x + 9 = 4', '−3x = 15', '2x + 10 = 0', S('−5')],
    ['x² − 7x = 0', 'x(x − 7) = 0', S2('0 et 7')],
    ['(x − 3)(x + 5) = 0', '(2x − 6)(x + 5) = 0', S2('3 et −5')],
    ['x² = 36', '(x − 6)(x + 6) = 0', S2('6 et −6')],
    ['x² = −4', 'x + 1 = x + 5', '<b>aucune</b><br>solution'],
    ['2x − 7 = 11', '10 − x = 1', '3x = 27', S('9')],
    ['4x = 2', '2x + 1 = 2', S('0,5'), S(frac(1, 2))],
    ['x² = 0', '5x = 0', 'x + 8 = 8', S('0')],
    ['x² = 25', '2x² = 50', S2('5 et −5')],
    ['x² + 6x = 0', 'x(x + 6) = 0', S2('0 et −6')],
    ['7x = 7', '4x − 1 = 3', '8 − x = 7', S('1')],
    ['x² = 7', 'x² − 7 = 0', S2('√7 et −√7')],
    [`${frac('x', 5)} = 2`, 'x − 4 = 6', S('10')],
    ['(x − 2)(x − 8) = 0', '(8 − x)(2 − x) = 0', S2('2 et 8')],
    ['5x + 3 = 2x − 3', '6x = −12', S('−2')]
  ];
  const dom = t => ({ html: `<span class="fw-dom${/solution/.test(t) ? ' fw-dom-sol' : ''}">${t}</span>` });
  C.dominos = function (n = 8, intrus = 2) {
    const idx = shuffle(FAMILLES.map((_, i) => i));
    const chaine = idx.slice(0, n + 2), autres = idx.slice(n + 2, n + 2 + intrus);
    const E = {};
    // au plus une moitié « solution » par famille : les deux moitiés à raccrocher sont donc différentes
    idx.forEach(i => { const s = FAMILLES[i].filter(t => /solution/.test(t)), e = shuffle(FAMILLES[i].filter(t => !/solution/.test(t))); E[i] = Math.random() < .75 ? shuffle([pick(s), e[0]]) : e.slice(0, 2); });
    const dominos = [];
    for (let k = 0; k <= n; k++) dominos.push({ g: dom(E[chaine[k]][k === 0 ? 0 : 1]), d: dom(E[chaine[k + 1]][0]), vg: chaine[k], vd: chaine[k + 1] });
    const pieges = autres.map(v => { const cible = pick(chaine.slice(2)); return { g: dom(E[v][0]), d: dom(pick(FAMILLES[cible])), vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche a les mêmes solutions que la moitié qui l’attend.',
    faux: 'Ces deux moitiés n’ont pas les mêmes solutions : résous de tête, ou teste la valeur dans l’équation.'
  };

  /* ================= Jeu de bulles : les pépites au lasso ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: bon, good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: f, good: false }); } }
    return shuffle(out);
  };
  const choixNb = (bon, faux) => {
    const L = faux.filter(x => x !== bon).map(nb);
    let k = 1; while (new Set(L).size < 3) { if (bon + k !== bon) L.push(nb(bon + (k % 2 ? k : -k))); k++; }
    return choix(nb(bon), L);
  };
  const QB = [
    () => { const s = signe() * rand(1, 9), a = rand(2, 9); return { q: `Résous<br>x + ${a} = ${nb(s + a)}`, why: `On retire ${a} des deux côtés : x = ${nb(s + a)} − ${a} = ${nb(s)}.`, choices: choixNb(s, [s + 2 * a, -s, s + a]) }; },
    () => { const s = signe() * rand(2, 9), a = rand(2, 6); return { q: `Résous<br>${a}x = ${nb(a * s)}`, why: `On divise par ${a} : x = ${nb(s)}.`, choices: choixNb(s, [a * s - a, -s, a * s * a]) }; },
    () => { const E = T.simple({ positif: true }); return { q: `Résous<br>${E.texte}`, why: `${E.a}x = ${E.d} − ${E.b} = ${E.a * E.s}, donc x = ${E.s}.`, choices: choixNb(E.s, [E.s + 1, E.a * E.s, E.d - E.b - E.a, E.s + E.b]) }; },
    () => { const s = rand(2, 9), a = rand(1, 9); return { q: `Résous<br>${s + a} − x = ${a}`, why: `x = ${s + a} − ${a} = ${s}.`, choices: choixNb(s, [-s, s + 2 * a, a]) }; },
    () => { const a = rand(2, 5), s = rand(2, 6); return { q: `Résous<br>${frac('x', a)} = ${s}`, why: `On multiplie par ${a} : x = ${s} × ${a} = ${a * s}.`, choices: choixNb(a * s, [a + s, s, s - a]) }; },
    () => { const s = rand(2, 9); return { q: `Résous<br>x² = ${s * s}`, why: `${s}² = ${s * s} et (−${s})² = ${s * s} : deux solutions.`, choices: choix(`${s} et −${s}`, [`${s} seulement`, `${nb(s * s / 2)}`, 'aucune', `${s * s} et −${s * s}`]) }; },
    () => { const a = rand(1, 9); return { q: `Résous<br>x² = −${a}`, why: 'Un carré n’est jamais négatif : aucune solution.', choices: choix('aucune', [`−${a}`, `√${a} et −√${a}`, `${nb(-a / 2)}`]) }; },
    () => { let E; do { E = T.produit(); } while (E.s[0] === -E.s[1]); const [p, q] = E.s; return { q: `Résous<br>${E.texte}`, why: `Un des facteurs est nul : x = ${nb(p)} ou x = ${nb(q)}.`, choices: choix(`${nb(p)} et ${nb(q)}`, [`${nb(-p)} et ${nb(-q)}`, `0 et ${nb(q)}`, `${nb(p)} et ${nb(-q)}`, `${nb(-p)} et ${nb(q)}`]) }; },
    () => { const a = rand(2, 9); return { q: `Résous<br>x(x − ${a}) = 0`, why: `x = 0 ou x − ${a} = 0 : les solutions sont 0 et ${a}.`, choices: choix(`0 et ${a}`, [`${a} seulement`, `0 et −${a}`, `${a} et −${a}`]) }; },
    () => { const a = rand(2, 9); return { q: `Factorise<br>x² − ${a}x`, why: `x × x − ${a} × x = x(x − ${a}).`, choices: choix(`x(x − ${a})`, [`x(x + ${a})`, `${a}(x − 1)`, `x²(1 − ${a})`, `(x − ${a})²`]) }; },
    () => { const a = rand(2, 5), v = rand(1, 5), b = rand(1, 9); return { q: `Quel nombre est solution de<br>${a}x + ${b} = ${a * v + b} ?`, why: `${a} × ${v} + ${b} = ${a * v + b} : ${v} est solution.`, choices: choixNb(v, [v + 1, v + 2, -v]) }; },
    () => { const [t, r, f] = pick([['Trouver toutes les solutions', 'résoudre', ['tester', 'réduire', 'développer']], ['Une égalité avec une inconnue', 'équation', ['solution', 'fonction', 'somme']], ['Une valeur qui rend l’égalité vraie', 'solution', ['inconnue', 'équation', 'facteur']]]); return { q: `<small>${t}, c’est :</small>`, why: `${t} : ${r}.`, choices: choix(r, f) }; }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Les pépites au lasso', intro: 'Une équation s’affiche en haut. Lance ton lasso sur la pépite qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '🤠 Yee-haw !', perdu: 'Le lasso est usé !', fini: 'Le soleil se couche !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch10'] = C;
})(window.MJ);
