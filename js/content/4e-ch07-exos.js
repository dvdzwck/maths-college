/* Exercices (type A) du chapitre 7 de 4e « Calcul littéral » : un exercice par grande partie du cours.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées (3x + 6 = 6 + 3x ; x² = x^2 ; (x + 2) × 3 = 3(x + 2)).
   Quand on demande de réduire ou de développer, l'expression doit être réduite ; quand on demande de factoriser, il faut un
   produit, factorisé le plus possible. Les générateurs sont dans C.gens (pour les vérifications). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { num } = MJ.Aff;
  const { expr } = MJ.Lit;
  const { somme, poly, bin, pn, corps } = MJ.Dist;
  const { tirer, factorisee, svgX } = MJ.Dojo;
  const C = MJ.CONTENT['4e/ch07'];

  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|en) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  const vraiFaux = b => mot(b ? ['vraie', 'vrai'] : ['fausse', 'faux']);
  const R = (attendu, msgs = {}) => expr(attendu, { forme: 'reduite', rep: attendu, msgs });
  const L = (attendu, msgs = {}) => expr(attendu, { rep: attendu, msgs });
  const AIDE = 'Tape l’expression réduite, par exemple 3x² − 5x + 2 (pour un carré, utilise la touche ou tape ^2).';
  const AIDE_F = 'Tape un produit, par exemple 3(x + 2) ou x(x − 5).';
  /* Trois égalités à juger : [texte, vraie ?] */
  const egalites = (liste, pourquoi) => {
    const T = shuffle(liste).slice(0, 3);
    return { consigne: 'Ces égalités sont-elles vraies pour tous les nombres x ?', html: T.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: T.map(([, b]) => vraiFaux(b)), etiquettes: ['vraie', 'fausse'], pourquoi };
  };

  /* ================= Partie I : sommes et produits ================= */
  const P1 = [
    () => {
      const S = [['7x − 2', 'd'], ['4 + 2(x − 1)', 's'], ['5x + 8', 's'], ['x² − 4', 'd'], ['7 − 3(x + 1)', 'd'], ['5x × 2 − x', 'd']], P = [['(x + 1)(x − 3)', 'p'], ['5(x + 8)', 'p'], ['3x × 2x', 'p'], ['5x(2 − x)', 'p']];
      const T = shuffle([...shuffle(S).slice(0, 2), pick(P)]);
      const chk = { s: mot(['somme']), d: mot(['différence', 'somme']), p: mot(['produit']) };
      return { consigne: 'Somme, différence ou produit ? Cherche la dernière opération à effectuer.', html: T.map(([e], i) => `${e} est un(e) {${i}}`).join('<br>'), trous: T.map(([, c]) => chk[c]), etiquettes: ['somme', 'différence', 'produit'],
        pourquoi: T.map(([e, c]) => `${e} se termine par une ${{ s: 'addition', d: 'soustraction', p: 'multiplication' }[c]}`).join(' ; ') + '.' };
    },
    () => {
      const k = rand(2, 6), b = rand(2, 9);
      return { consigne: 'Complète avec le bon vocabulaire.', html: `${k}x + ${b} est une {0} : ${k}x et ${b} sont ses {1}.<br>${k}(x + ${b}) est un {2} : ${k} et x + ${b} sont ses {3}.`,
        trous: [mot(['somme']), mot(['termes', 'terme']), mot(['produit']), mot(['facteurs', 'facteur'])], etiquettes: ['somme', 'produit', 'termes', 'facteurs'], pourquoi: 'On ajoute des termes dans une somme, on multiplie des facteurs dans un produit.', taille: 9 };
    },
    () => {
      const c = rand(2, 6);
      return { consigne: 'L’aire du dojo : compte-la de deux façons.', html: `${MJ.Dist.aire({ haut: [String(c), 'x'], gauche: [String(c)], cases: [['?', '?']], classe: 'oc-aire oc-aire-q', larg: [90, 140] })}Somme des deux aires : {0} + {1}<br>Un seul grand rectangle : ${c} × ({2})`,
        trous: [num(c * c), R(`${c}x`), L(`${c} + x`)],
        verifier: s => { const A = num(c * c), B = R(`${c}x`), i = A.check(s[1]).ok && B.check(s[0]).ok; return [i ? { ok: true } : A.check(s[0]), i ? { ok: true } : B.check(s[1]), L(`${c} + x`).check(s[2])]; },
        pourquoi: `Les aires valent ${c} × ${c} = ${c * c} et ${c} × x = ${c}x. Donc ${c}(${c} + x) = ${c * c} + ${c}x.`, aide: 'Tape un nombre ou une expression comme 4x ou 5 + x. Les longueurs sont en mètres.', taille: 6 };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 9), c = rand(2, 5), d = rand(2, 9), r = bin(a - c, b + d);
      return { consigne: 'Réduis la somme.', html: `${a}x + ${b} − ${c}x + ${d} = {0}`, trous: [R(r)],
        pourquoi: `Les x ensemble : ${a}x − ${c}x = ${bin(a - c, 0)} ; les nombres ensemble : ${b} + ${d} = ${b + d}. Résultat : ${r}.`, aide: AIDE, taille: 8 };
    },
    () => {
      const a = rand(3, 6), b = rand(1, 5), c = rand(1, a - 1), d = rand(2, 5), r = poly(a - c, b + d, 0);
      return { consigne: 'Réduis la somme.', html: `${somme([[a, 'x²'], [b, 'x'], [-c, 'x²'], [d, 'x']])} = {0}`, trous: [R(r, { [`${a - c + b + d}x^2`]: 'On ne regroupe pas les x² et les x : ils ne sont pas de même nature.', [`${a - c + b + d}x^3`]: 'On ne regroupe pas les x² et les x : ils ne sont pas de même nature.' })],
        pourquoi: `Les x² : ${a}x² − ${corps(c, 'x²')} = ${poly(a - c, 0, 0)} ; les x : ${corps(b, 'x')} + ${d}x = ${b + d}x. Résultat : ${r}.`, aide: AIDE, taille: 9 };
    },
    () => {
      const a = rand(2, 5), b = rand(2, 5), neg = Math.random() < .5, r = `${neg ? '−' : ''}${a * b}x²`;
      return { consigne: 'Réduis le produit.', html: `${a}x × ${neg ? `(−${b}x)` : `${b}x`} = {0}`,
        trous: [R(r, { [`${neg ? '-' : ''}${a * b}x`]: 'x × x = x² : il manque le carré.', [`${neg ? '' : '-'}${a * b}x^2`]: 'Regarde bien le signe.' })],
        pourquoi: `${a} × ${neg ? `(−${b}) = −${a * b}` : `${b} = ${a * b}`} et x × x = x². Résultat : ${r}.`, aide: AIDE, taille: 6 };
    },
    () => {
      const [u, k, r] = pick([['2,5x', '4x', '10x²'], ['0,5x', '6x', '3x²'], ['1,5x', '2x', '3x²'], ['0,5x', '4', '2x'], ['2,5x', '2', '5x']]);
      return { consigne: 'Réduis le produit.', html: `${u} × ${k} = {0}`, trous: [R(r)], pourquoi: `On multiplie les nombres entre eux${r.includes('²') ? ' et x × x = x²' : ''} : ${r}.`, aide: AIDE, taille: 6 };
    },
    () => {
      const a = rand(4, 9);
      return { consigne: 'Réduis.', html: `${a}x − x = {0}<br>x + x = {1}<br>x × x = {2}`, trous: [R(`${a - 1}x`, { [a]: `x, c’est 1x : ${a}x − 1x.` }), R('2x', { 'x^2': 'x + x, c’est deux fois x.' }), R('x²', { '2x': 'x × x s’écrit avec un carré.' })],
        pourquoi: `${a}x − 1x = ${a - 1}x ; x + x = 2x ; x × x = x².`, aide: AIDE, taille: 5 };
    },
    () => egalites([['3x² + 5x = 8x³', false], ['7x − x = 6x', true], ['7x − x = 7', false], ['2x × 3x = 6x²', true], ['2x + 3 = 5x', false], ['x² + x² = 2x²', true], ['x² + x² = x⁴', false]],
      'On regroupe seulement ce qui est de même nature : les x² ensemble, les x ensemble, les nombres ensemble.')
  ];

  /* ================= Partie II : développer ================= */
  const P2 = [
    () => { const E = tirer({ maxA: 1 }); return { consigne: 'Développe.', html: `${E.fact} = {0}`, trous: [R(E.dev, { [bin(E.k, E.b)]: `${E.k} multiplie chaque terme, aussi ${pn(E.b)}.` })], pourquoi: `${E.k} × x = ${E.k}x et ${E.k} × ${pn(E.b)} = ${E.t2}. Résultat : ${E.dev}.`, aide: AIDE, taille: 8 }; },
    () => { const E = tirer({ maxK: 5, maxA: 4 }); return { consigne: 'Développe.', html: `${E.fact} = {0}`, trous: [R(E.dev, { [bin(E.k * E.a, E.b)]: `${E.k} multiplie chaque terme, aussi ${pn(E.b)}.` })], pourquoi: `${E.k} × ${corps(E.a, 'x')} = ${E.t1} et ${E.k} × ${pn(E.b)} = ${E.t2}. Résultat : ${E.dev}.`, aide: AIDE, taille: 8 }; },
    () => {
      const k = rand(2, 6), b = rand(2, 9), r = bin(-k, k * b);
      return { consigne: 'Développe (attention aux signes).', html: `−${k}(x − ${b}) = {0}`, trous: [R(r, { [bin(-k, -k * b)]: `(−${k}) × (−${b}) = +${k * b}.` })], pourquoi: `(−${k}) × x = −${k}x et (−${k}) × (−${b}) = +${k * b}. Résultat : ${r}.`, aide: AIDE, taille: 8 };
    },
    () => { const E = tirer({ x: true, maxB: 5 }); return { consigne: 'Développe.', html: `${E.fact} = {0}`, trous: [R(E.dev, { [bin(E.k * E.a + E.k * E.b, 0)]: 'x × x = x² : il y a un x² dans le résultat.' })], pourquoi: `${E.f} × ${corps(E.a, 'x')} = ${E.t1} et ${E.f} × ${pn(E.b)} = ${E.t2}. Résultat : ${E.dev}.`, aide: AIDE, taille: 9 }; },
    () => {
      const c = rand(6, 9), a = rand(2, 5), b = rand(1, 5), s = pick([1, -1]), r = bin(-a, c - s * b);
      return { consigne: 'Supprime les parenthèses, puis réduis.', html: `${c} − (${bin(a, s * b)}) = {0}`, trous: [R(r, { [bin(-a, c + s * b)]: 'Le signe − change le signe de tous les termes de la parenthèse.' })],
        pourquoi: `${c} − ${a}x ${s > 0 ? '−' : '+'} ${b} = ${r} : on change tous les signes de la parenthèse.`, aide: AIDE, taille: 8 };
    },
    () => {
      const n = pick([5, 10, 12, 20]), p = rand(2, 4);
      return { consigne: 'Le menu du centre aéré : développe le prix total.', html: `Chaque enfant reçoit un sandwich à ${p} € et une boisson à x €.<br>Pour ${n} enfants : ${n}(${p} + x) = {0} + {1}`,
        trous: [num(n * p), R(`${n}x`)],
        verifier: s => { const A = num(n * p), B = R(`${n}x`); return A.check(s[1]).ok && B.check(s[0]).ok ? [{ ok: true }, { ok: true }] : [A.check(s[0]), B.check(s[1])]; },
        pourquoi: `Sandwichs : ${n} × ${p} = ${n * p} €. Boissons : ${n} × x = ${n}x €.`, aide: 'Tape un nombre puis une expression comme 8x.', taille: 6 };
    },
    () => {
      const k = rand(2, 5), a = rand(1, 3), b = rand(1, 5), c = rand(2, 5), r = bin(k * a + c, k * b);
      return { consigne: 'Développe, puis réduis.', html: `${k}(${bin(a, b)}) + ${c}x = {0}`, trous: [R(r, { [bin(k * a + c, b)]: `${k} multiplie aussi ${b}.` })], pourquoi: `${bin(k * a, k * b)} + ${c}x = ${r}.`, aide: AIDE, taille: 8 };
    },
    () => {
      const [t, r, w] = pick([['0,5(8x + 4)', '4x + 2', '0,5 × 8 = 4 et 0,5 × 4 = 2'], ['0,5(6x + 10)', '3x + 5', '0,5 × 6 = 3 et 0,5 × 10 = 5'], ['0,5(2x − 8)', 'x − 4', '0,5 × 2 = 1 et 0,5 × 8 = 4']]);
      return { consigne: 'Développe. Multiplier par 0,5, c’est prendre la moitié.', html: `${t} = {0}`, trous: [R(r)], pourquoi: `${w}. Résultat : ${r}.`, aide: AIDE, taille: 7 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'Développer, c’est transformer un {0} en une {1}.<br>k × (a + b) = k × a + {2}', trous: [mot(['produit'], { somme: 'C’est l’inverse : ça, c’est factoriser.' }), mot(['somme', 'différence'], { produit: 'C’est l’inverse : ça, c’est factoriser.' }), L('k × b', { b: 'k multiplie aussi b.' })],
      etiquettes: ['produit', 'somme', 'k × b', 'b'], pourquoi: 'Le facteur k se distribue à chaque terme de la parenthèse.', taille: 9 }),
    () => egalites([['3(x + 5) = 3x + 5', false], ['3(x + 5) = 3x + 15', true], ['9 − (x − 2) = 7 − x', false], ['9 − (x − 2) = 11 − x', true], ['−2(x − 4) = −2x − 8', false], ['x(x + 3) = x² + 3x', true], ['x(5 − x) = 5x − x²', true]],
      'Le facteur multiplie tous les termes, et un signe − devant une parenthèse change tous les signes.')
  ];

  /* ================= Partie III : factoriser ================= */
  const P3 = [
    () => {
      const [k, a, b] = pick([[37, 13, 87], [24, 30, 70], [56, 45, 55], [18, 99, 1], [63, 60, 40], [45, 8, 2], [73, 6, 4]]);
      return { consigne: 'Le calcul éclair : calcule de tête en factorisant.', html: `${k} × ${a} + ${k} × ${b} = ${k} × ({0}) = {1}`,
        trous: [{ rep: `${a} + ${b}`, check: s => (MJ.Lit.lire(s) && MJ.Lit.egales(MJ.Lit.lire(s), MJ.Lit.lire(String(a + b))) ? { ok: true } : { ok: false, msg: `Combien de fois ${k} en tout ?` }) }, num(k * (a + b))],
        pourquoi: `${a} fois ${k} plus ${b} fois ${k}, cela fait ${a + b} fois ${k} : ${MJ.U.dec(k * (a + b))}.`, aide: 'Tape une somme (ou son résultat), puis le résultat final.', taille: 7 };
    },
    () => {
      const E = tirer({ maxK: 7, maxA: 4, maxB: 5 }), g = E.b < 0 ? '−' : '+';
      return { consigne: 'Fais apparaître le facteur commun, puis factorise.', html: `${E.dev} = ${E.k} × {0} ${g} ${E.k} × {1} = {2}`, trous: [R(corps(E.a, 'x')), num(Math.abs(E.b)), factorisee(E.fact)],
        pourquoi: `${E.t1} = ${E.k} × ${corps(E.a, 'x')} et ${E.k * Math.abs(E.b)} = ${E.k} × ${Math.abs(E.b)}. Donc ${E.dev} = ${E.fact}.`, aide: 'Complète les deux produits, puis tape une expression comme 3(x + 2).', taille: 7 };
    },
    () => { const E = tirer({ maxA: 1 }); return { consigne: 'Factorise.', html: `${E.dev} = {0}`, trous: [factorisee(E.fact)], pourquoi: `${E.dev} = ${E.k} × x ${E.b < 0 ? '−' : '+'} ${E.k} × ${Math.abs(E.b)} = ${E.fact}.`, aide: AIDE_F, taille: 8 }; },
    () => { const E = tirer({ maxK: 6, maxA: 3, maxB: 5 }); return { consigne: 'Factorise le plus possible.', html: `${E.dev} = {0}`, trous: [factorisee(E.fact)], pourquoi: `Facteur commun : ${E.k}. ${E.dev} = ${E.fact}.`, aide: AIDE_F, taille: 8 }; },
    () => {
      const b = rand(2, 9), s = pick([1, -1]), d = poly(1, s * b, 0), f = `x(${bin(1, s * b)})`;
      return { consigne: 'Factorise.', html: `${d} = {0}`, trous: [factorisee(f)], pourquoi: `${d} = x × x ${s > 0 ? '+' : '−'} x × ${b} = ${f}.`, aide: AIDE_F, taille: 8 };
    },
    () => {
      const k = rand(2, 4), [a, b] = pick([[2, 3], [1, 2], [3, 2], [2, 1], [1, 3], [2, 5]]), E = MJ.Dojo.expression(k, 'x', a, pick([1, -1]) * b);
      return { consigne: 'Factorise le plus possible.', html: `${E.dev} = {0}`, trous: [factorisee(E.fact)], pourquoi: `Facteur commun : ${E.f}. ${E.dev} = ${E.fact}.`, aide: AIDE_F, taille: 9 };
    },
    () => {
      const a = rand(3, 12);
      return { consigne: 'Factorise.', html: `${a}x + ${a} = {0}`, trous: [factorisee(`${a}(x + 1)`, { [`${a}x`]: 'N’oublie pas le 1 dans la parenthèse.', [`${a}(x+${a})`]: `${a} = ${a} × 1.` })], pourquoi: `${a}x + ${a} = ${a} × x + ${a} × 1 = ${a}(x + 1). Ne pas oublier le 1 !`, aide: AIDE_F, taille: 8 };
    },
    () => ({ consigne: 'Complète la définition.', html: 'Factoriser, c’est transformer une {0} en un {1}.<br>Le nombre présent dans chaque terme s’appelle le {2}.', trous: [mot(['somme', 'différence'], { produit: 'C’est l’inverse : ça, c’est développer.' }), mot(['produit'], { somme: 'C’est l’inverse : ça, c’est développer.' }), mot(['facteur commun', 'facteur'])],
      etiquettes: ['somme', 'produit', 'facteur commun', 'terme'], pourquoi: 'Factoriser, c’est la distributivité à l’envers : k × a + k × b = k × (a + b).', taille: 16 }),
    () => {
      const k = rand(12, 48), [m, e] = pick([[101, 1], [99, -1], [102, 2], [98, -2]]);
      return { consigne: 'Calcule astucieusement.', html: `${k} × ${m} = ${k} × 100 ${e > 0 ? '+' : '−'} ${k} × {0} = {1}`, trous: [num(Math.abs(e)), num(k * m)], pourquoi: `${m} = 100 ${e > 0 ? '+' : '−'} ${Math.abs(e)} : ${k * 100} ${e > 0 ? '+' : '−'} ${k * Math.abs(e)} = ${MJ.U.dec(k * m)}.`, aide: 'Tape des nombres.', taille: 6 };
    }
  ];

  /* ================= Partie IV : démontrer ================= */
  /* Figure du cours : un carré de côté x posé sur un rectangle de x + a sur b */
  const figure = (a, b) => `<svg class="nj-figure" viewBox="0 0 330 226" role="img" aria-label="Un carré de côté x posé sur un rectangle de longueur x + ${a} et de largeur ${b}">
    <path d="M56 28 H166 V138 H290 V188 H56 Z" fill="#d9ecc0" stroke="#20264a" stroke-width="4" stroke-linejoin="round"/><path d="M56 138 H166" stroke="#20264a" stroke-width="2" stroke-dasharray="7 5"/>
    ${[[111, 20, 'x'], [180, 88, 'x'], [228, 130, String(a)], [306, 170, String(b)], [173, 214, `x + ${a}`]].map(([X, Y, t]) => `<text x="${X}" y="${Y}" text-anchor="middle" class="nj-cote">${svgX(t)}</text>`).join('')}<text x="48" y="114" text-anchor="end" class="nj-cote" style="font-size:17px">${svgX(`x + ${b}`)}</text></svg>`;
  const P4 = [
    () => {
      const b = rand(1, 3), a = b + rand(1, 4);
      return { consigne: 'Le tour de magie : note x le nombre pensé.', html: `« Ajoute ${a}, multiplie par 2, enlève ${2 * b}. »<br>On obtient 2(x + ${a}) − ${2 * b} = {0}<br>« Divise par 2 et enlève ton nombre. » Résultat : {1}`, trous: [R(bin(2, 2 * (a - b)), { [bin(2, a - 2 * b)]: `2 multiplie aussi ${a}.` }), num(a - b)],
        pourquoi: `2x + ${2 * a} − ${2 * b} = ${bin(2, 2 * (a - b))} ; la moitié est x + ${a - b}, et il reste ${a - b} quel que soit x.`, aide: AIDE, taille: 8 };
    },
    () => {
      const a = rand(2, 6), k = rand(2, 5);
      return { consigne: 'Ces deux programmes sont-ils équivalents ?', html: `A : multiplier par ${k}, puis ajouter ${a * k}. Avec x : {0}<br>B : ajouter ${a}, puis multiplier par ${k}. Avec x : ${k}(x + ${a}) = {1}<br>Équivalents ? {2}`, trous: [R(`${k}x + ${a * k}`), R(`${k}x + ${a * k}`, { [`${k}x + ${a}`]: `${k} multiplie aussi ${a}.` }), mot(['oui'])],
        pourquoi: `Les deux donnent ${k}x + ${a * k} : ils sont équivalents, c’est démontré pour tous les nombres.`, aide: 'Tape deux expressions réduites, puis oui ou non.', taille: 8 };
    },
    () => {
      const a = rand(2, 5), x = pick([1, 2]);
      return { consigne: 'Cherche un contre-exemple.', html: `Lou affirme : (x + ${a})² = x² + ${a * a} pour tout x.<br>Pour x = ${x} : (x + ${a})² = {0} et x² + ${a * a} = {1}<br>L’affirmation est {2}.`, trous: [num((x + a) ** 2), num(x * x + a * a), vraiFaux(false)],
        pourquoi: `${x + a}² = ${(x + a) ** 2}, mais ${x * x} + ${a * a} = ${x * x + a * a}. Un seul contre-exemple suffit : l’affirmation est fausse.`, aide: 'Tape deux nombres, puis vraie ou fausse.', taille: 6 };
    },
    () => {
      const [a, b] = pick([[4, 5], [2, 6], [3, 4], [6, 3]]);
      return { consigne: `L’égalité ${a}x + ${b} = ${a + b}x est-elle vraie pour tous les nombres ?`, html: `Pour x = 1 : ${a}x + ${b} = {0} et ${a + b}x = {1}<br>Pour x = 0 : ${a}x + ${b} = {2} et ${a + b}x = {3}<br>Vraie pour tous les nombres ? {4}`, trous: [num(a + b), num(a + b), num(b), num(0), mot(['non'], { oui: 'Regarde ce qui se passe pour x = 0.' })],
        pourquoi: `Elle est vraie pour x = 1, mais pas pour x = 0 : ${b} ≠ 0. C’est un contre-exemple.`, aide: 'Tape des nombres, puis oui ou non.', taille: 4 };
    },
    () => ({ consigne: 'Deux nombres impairs qui se suivent : démontre que leur somme est un multiple de 4.', html: '(2n + 1) + (2n + 3) = {0}<br>On factorise : 4 × ({1})', trous: [R('4n + 4'), L('n + 1')], pourquoi: '2n + 1 + 2n + 3 = 4n + 4 = 4(n + 1) : c’est toujours un multiple de 4.', aide: 'Tape une expression avec la lettre n.', taille: 7 }),
    () => ({ consigne: 'Le secret du calendrier : on entoure un carré de 4 dates.', html: '<table class="nj-cal"><tr><td>n</td><td>n + 1</td></tr><tr><td>n + 7</td><td>n + 8</td></tr></table>Somme des 4 dates : {0}<br>On divise par 4 : {1}. On enlève 4 : {2}.', trous: [R('4n + 16'), R('n + 4'), R('n')], pourquoi: 'n + n + 1 + n + 7 + n + 8 = 4n + 16 ; divisé par 4 : n + 4 ; on enlève 4 : on retrouve toujours la première date, n.', aide: 'Tape des expressions réduites avec la lettre n.', taille: 7 }),
    () => {
      const a = rand(3, 6), b = 2;
      return { consigne: 'Exprime le périmètre et l’aire en fonction de x (longueurs en cm).', html: `${figure(a, b)}Périmètre réduit : {0} cm<br>Aire du carré : {1} cm² ; aire du rectangle : ${b}(x + ${a}) = {2} cm²`, trous: [R(bin(4, 2 * a + 2 * b)), R('x²'), R(bin(b, a * b))],
        pourquoi: `Périmètre : (x + ${a}) + ${b} + ${a} + x + x + (x + ${b}) = 4x + ${2 * a + 2 * b}. Aires : x × x = x² et ${b}(x + ${a}) = ${bin(b, a * b)}.`, aide: AIDE, taille: 8 };
    },
    () => ({ consigne: 'Complète la méthode.', html: 'Pour montrer que deux expressions sont toujours égales, on {0}, puis on réduit.<br>Pour montrer qu’elles ne sont pas toujours égales, un seul {1} suffit.<br>Dix exemples suffisent-ils à démontrer ? {2}',
      trous: [mot(['développe']), mot(['contre-exemple', 'contre exemple', 'contreexemple']), mot(['non'], { oui: 'Il y a une infinité de nombres à tester !' })], etiquettes: ['développe', 'contre-exemple', 'exemple', 'oui', 'non'], pourquoi: 'Des exemples ne prouvent rien : il y a une infinité de nombres. Un seul contre-exemple suffit pour réfuter.', taille: 15 })
  ];

  const tirage = (gens, n) => () => { const out = []; let sac = []; while (out.length < n) { if (!sac.length) sac = shuffle(gens); out.push(sac.pop()()); } return out; };
  C.gens = { p1: P1, p2: P2, p3: P3, p4: P4 };
  C.exos = Object.fromEntries(Object.entries(C.gens).map(([p, g]) => [p, tirage(g, 8)]));
  C.touches = [['x', 'x'], ['x²', 'x²'], ['+', ' + '], ['−', ' − '], ['(', '('], [')', ')']].map(([texte, ajoute]) => ({ texte, ajoute }));
  C.aideSaisie = 'Tape ta réponse : un nombre, une expression (3x + 2, x² ou x^2) ou un mot.';
})(window.MJ);
