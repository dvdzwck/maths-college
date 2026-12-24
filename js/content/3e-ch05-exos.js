/* Exercices (type A) du chapitre 5 de 3e « Calcul littéral : distributivité simple et double ».
   Un exercice par grande partie du cours (I. Réduire, II. Opposé et parenthèses, III. Simple distributivité,
   IV. Double distributivité, V. Prouver). Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : x² + 5x + 6 = 6 + 5x + x² = x^2+5x+6 ;
   quand on demande de réduire ou de développer, l’expression doit être réduite (pas de parenthèses, termes regroupés).
   Majuscules, accents et articles ignorés dans les mots. Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { nb, num } = MJ.Aff;
  const { expr } = MJ.Lit;
  const { somme, poly, bin, par, fac, pn, G } = MJ.Dist;
  const C = MJ.CONTENT['3e/ch05'];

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
  const vraiFaux = v => mot(v ? ['vraie', 'vrai'] : ['fausse', 'faux']);
  /* Expression réduite attendue (développée et réduite) */
  const R = (attendu, msgs = {}) => expr(attendu, { forme: 'reduite', rep: attendu, msgs });
  /* Expression attendue sous n'importe quelle forme égale */
  const L = (attendu, msgs = {}) => expr(attendu, { rep: attendu, msgs });
  /* Écriture propre des textes générés : 1x -> x, « + −x » -> « − x » */
  const propre = t => (typeof t === 'string' ? t.replace(/(^|[^\d,])1(x)/g, '$1$2').replace(/\+ −/g, '− ') : t);
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) {
      if (!pool.length) pool = shuffle(gens);
      const q = pool.pop()();
      q.html = propre(q.html); q.pourquoi = propre(q.pourquoi);
      q.trous.forEach(t => { t.rep = propre(t.rep); });
      out.push(q);
    }
    return out;
  };
  const sg = (s, t) => (s < 0 ? ' − ' : ' + ') + t;
  const AIDE = 'Tape l’expression réduite, par exemple 3x² − 5x + 2 (pour un carré, tape ² ou ^2).';
  const AIDE_DEV = 'Développe puis réduis : tape par exemple x² + 8x + 15 (pour un carré, tape ² ou ^2).';

  /* ================= Partie I : réduire ================= */
  const P1 = [
    () => {
      const a = rand(3, 9), b = rand(2, 9), c = rand(1, a - 1), d = rand(2, 9), moins = Math.random() < .4 && d < b;
      const e = `${a}x + ${b} − ${MJ.Dist.corps(c, 'x')} ${moins ? '−' : '+'} ${d}`, r = bin(a - c, moins ? b - d : b + d);
      return { consigne: 'Réduis l’expression.', html: `A = ${e} = {0}`, trous: [R(r, { [`${a - c + (moins ? b - d : b + d)}x`]: `On ne peut pas ajouter des x et des nombres : ${r} ne se réduit pas plus.` })],
        pourquoi: `Les x ensemble : ${a}x − ${MJ.Dist.corps(c, 'x')} = ${bin(a - c, 0)} ; les nombres ensemble : ${b} ${moins ? '−' : '+'} ${d} = ${moins ? b - d : b + d}. A = ${r}.`, aide: AIDE, taille: 9 };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 6), c = rand(1, a - 1), d = rand(1, 5), e = rand(1, 9);
      const t = somme([[a, 'x²'], [b, 'x'], [-c, 'x²'], [d, 'x'], [-e, '']]), r = poly(a - c, b + d, -e);
      return { consigne: 'Réduis l’expression.', html: `B = ${t} = {0}`, trous: [R(r, { [`${a - c + b + d}x^2-${e}`]: 'On ne peut pas ajouter des x² et des x : ce ne sont pas des termes de même famille.' })],
        pourquoi: `Les x² : ${a}x² − ${MJ.Dist.corps(c, 'x²')} = ${poly(a - c, 0, 0)} ; les x : ${b}x + ${MJ.Dist.corps(d, 'x')} = ${b + d}x ; le nombre : −${e}. B = ${r}.`, aide: AIDE, taille: 11 };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 5), neg = Math.random() < .4;
      const r = `${neg ? '−' : ''}${a * b}x²`;
      return { consigne: 'Réduis le produit.', html: `C = ${neg ? '−' : ''}${a}x × ${b}x = {0}`,
        trous: [R(r, { [`${neg ? '-' : ''}${a * b}x`]: `Il manque le carré : x × x = x².`, [`${neg ? '-' : ''}${a + b}x^2`]: 'Dans un produit, on multiplie les nombres entre eux.' })],
        pourquoi: `${neg ? '−' : ''}${a} × ${b} = ${neg ? '−' : ''}${a * b} et x × x = x² : C = ${r}.`, aide: AIDE, taille: 6 };
    },
    () => {
      const [u, k] = pick([[2.5, 4], [0.5, 6], [1.5, 2], [0.5, 8], [2.5, 2], [1.5, 4]]);
      return { consigne: 'Réduis le produit.', html: `D = ${nb(u)}x × ${k} = {0}`, trous: [R(`${nb(u * k)}x`)],
        pourquoi: `${nb(u)} × ${k} = ${nb(u * k)} : D = ${nb(u * k)}x.`, aide: AIDE, taille: 6 };
    },
    () => {
      const [a, b, c] = pick([[0.5, 1.5, 2], [1.5, 2.5, 3], [0.5, 3, 1.5], [2.5, 1, 0.5]]);
      const r = bin(Math.round((a - c) * 10) / 10, b);
      return { consigne: 'Réduis l’expression.', html: `J = ${nb(a)}x + ${nb(b)} − ${nb(c)}x = {0}`, trous: [R(r)],
        pourquoi: `${nb(a)}x − ${nb(c)}x = ${bin(Math.round((a - c) * 10) / 10, 0)} et le nombre ${nb(b)} reste seul : J = ${r}.`, aide: AIDE, taille: 8 };
    },
    () => {
      const p1 = rand(2, 6), b1 = rand(1, 5), p2 = rand(1, 5), b2 = rand(2, 6);
      return { consigne: 'Le panier de fruits : p désigne une pomme et b une banane. Réduis.', html: `${p1}p + ${b1}b + ${p2}p + ${b2}b = {0}`,
        trous: [R(`${p1 + p2}p + ${b1 + b2}b`, { [`${p1 + p2 + b1 + b2}pb`]: 'Pas de « pommes-bananes » : on regroupe les p ensemble et les b ensemble.' })],
        pourquoi: `${p1 + p2} pommes et ${b1 + b2} bananes : ${p1 + p2}p + ${b1 + b2}b.`, aide: 'Tape une expression comme 7p + 7b.', taille: 8 };
    },
    () => {
      const Lv = shuffle([['x + x = x²', false], ['x × x = x²', true], ['3x² + 2x = 5x³', false], ['2x + 3 = 5x', false], ['4x × 2 = 8x', true], ['−3x × 5x = −15x²', true], ['5x − 5x = 0', true], ['x² + x² = x⁴', false], ['x² + x² = 2x²', true]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: Lv.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Lv.map(([, v]) => vraiFaux(v)), etiquettes: ['vraie', 'fausse'],
        pourquoi: 'Rappels : x + x = 2x mais x × x = x² ; x² + x² = 2x² ; on ne peut pas ajouter des termes de familles différentes (3x² et 2x, 2x et 3).' };
    },
    () => ({
      consigne: 'Complète la définition.', html: '{0} une expression, c’est regrouper les termes de même {1} : les x² ensemble, les x ensemble, les nombres ensemble.',
      trous: [mot(['réduire', 'reduire'], { développer: 'Développer, c’est transformer un produit en somme.' }), mot(['famille'])], etiquettes: ['Réduire', 'Développer', 'famille', 'valeur'],
      pourquoi: 'Réduire, c’est regrouper les termes de même famille.', taille: 10
    }),
    () => {
      const a = rand(2, 5), b = rand(2, 9), c = rand(2, 4);
      const t = `${a}x × ${c} + ${b}x`, r = `${a * c + b}x`;
      return { consigne: 'Réduis l’expression.', html: `K = ${t} = {0}`, trous: [R(r, { [`${a * c}x+${b}x`]: 'Tu peux encore regrouper les x.' })],
        pourquoi: `${a}x × ${c} = ${a * c}x, puis ${a * c}x + ${b}x = ${r}.`, aide: AIDE, taille: 6 };
    }
  ];

  /* ================= Partie II : opposé et suppression de parenthèses ================= */
  const P2 = [
    () => {
      const a = rand(2, 9), b = rand(1, 9), s = pick([1, -1]);
      const e = bin(a, s * b), r = bin(-a, -s * b);
      return { consigne: 'Donne l’opposé de l’expression.', html: `L’opposé de ${e} est {0}`,
        trous: [R(r, { [bin(-a, s * b)]: 'Change tous les signes, pas seulement le premier.', [bin(a, -s * b)]: 'Change tous les signes, y compris celui du premier terme.' })],
        pourquoi: `−(${e}) = ${r} : on change tous les signes. Vérification : (${e}) + (${r}) = 0.`, aide: AIDE, taille: 8 };
    },
    () => {
      const a = rand(2, 9), b = rand(1, 9);
      const e = bin(-a, b), r = bin(a, -b);
      return { consigne: 'Donne l’opposé de l’expression.', html: `L’opposé de ${e} est {0}`, trous: [R(r, { [bin(a, b)]: `Le +${b} devient −${b}.` })],
        pourquoi: `−(${e}) = ${r}.`, aide: AIDE, taille: 8 };
    },
    () => {
      const c = rand(2, 9), a = rand(2, 6), b = rand(1, 9);
      return { consigne: 'Supprime les parenthèses puis réduis.', html: `${c} + (${a}x − ${b}) = {0}`, trous: [R(bin(a, c - b))],
        pourquoi: `Signe + devant la parenthèse : on ne change rien. ${c} + ${a}x − ${b} = ${bin(a, c - b)}.`, aide: AIDE, taille: 8 };
    },
    () => {
      const c = rand(4, 9), a = rand(1, c - 1), b = rand(1, 9), s = pick([1, -1]);
      const r = bin(c - a, -s * b);
      return { consigne: 'Supprime les parenthèses puis réduis.', html: `${c}x − (${bin(a, s * b)}) = {0}`,
        trous: [R(r, { [bin(c - a, s * b)]: `Le signe − devant la parenthèse change aussi le signe de ${s * b > 0 ? '+' : '−'}${b}.` })],
        pourquoi: `${c}x − ${a === 1 ? '' : a}x ${s > 0 ? '−' : '+'} ${b} = ${r} : on change tous les signes de la parenthèse.`, aide: AIDE, taille: 8 };
    },
    () => {
      const b = rand(2, 6), c = rand(1, 7), d = rand(1, 5);
      const r = poly(-1, b + d, -c);
      return { consigne: 'Supprime les parenthèses puis réduis.', html: `M = −(x² − ${b}x + ${c}) + ${d}x = {0}`, trous: [R(r, { [poly(-1, -b + d, c)]: 'Change tous les signes de la parenthèse : −x² + ' + b + 'x − ' + c + '.' })],
        pourquoi: `M = −x² + ${b}x − ${c} + ${d}x = ${r}.`, aide: AIDE, taille: 11 };
    },
    () => {
      const t = pick([40, 50, 60, 30]), p = rand(10, 19), r = rand(2, 5);
      return { consigne: 'Le ticket de caisse.', html: `Léa a ${t} €. Elle paie un article à ${p} € avec une remise de ${r} €.<br>${t} − (${p} − ${r}) = ${t} − {0} + {1} = {2} €`,
        trous: [num(p), num(r), num(t - p + r, { [t - p - r]: `On lui rend les ${r} € : on les ajoute.` })],
        pourquoi: `Enlever (${p} − ${r}), c’est enlever ${p} et ajouter ${r} : ${t} − ${p} + ${r} = ${t - p + r} €.`, taille: 4 };
    },
    () => ({
      consigne: 'Complète la propriété.', html: 'Des parenthèses précédées d’un signe − : on les supprime en {0} tous les signes à l’intérieur.<br>Précédées d’un signe + : on les supprime {1} les signes.',
      trous: [mot(['changeant']), mot(['sans changer'])], etiquettes: ['changeant', 'sans changer', 'gardant'], pourquoi: '−(a − b + c) = −a + b − c et +(a − b + c) = a − b + c.', taille: 11
    }),
    () => {
      const Lv = shuffle([['−(x − 4) = −x − 4', false], ['−(x − 4) = −x + 4', true], ['5 − (x + 2) = 3 − x', true], ['5 − (x + 2) = 7 − x', false], ['+(2x − 1) = 2x − 1', true], ['x − (3 − x) = 2x − 3', true], ['x − (3 − x) = −3', false]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: Lv.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Lv.map(([, v]) => vraiFaux(v)), etiquettes: ['vraie', 'fausse'],
        pourquoi: 'Avec un signe − devant la parenthèse, on change tous les signes à l’intérieur : −(x − 4) = −x + 4 ; x − (3 − x) = x − 3 + x = 2x − 3.' };
    },
    () => {
      const a = rand(2, 9), b = rand(1, 9);
      return { consigne: 'Complète.', html: `L’opposé de ${bin(a, -b)} est {0}.<br>La somme d’une expression et de son opposé est égale à {1}.`,
        trous: [R(bin(-a, b)), num(0)], pourquoi: `(${bin(a, -b)}) + (${bin(-a, b)}) = 0 : deux expressions opposées ont une somme nulle.`, aide: AIDE, taille: 8 };
    }
  ];

  /* ================= Partie III : simple distributivité ================= */
  const P3 = [
    () => { const D = G.simple();
      return { consigne: 'Développe.', html: `${D.texte} = {0}`, trous: [R(D.rep, { [bin(D.k * D.a, D.b)]: `${D.k} multiplie chaque terme de la parenthèse, aussi ${pn(D.b)}.` })],
        pourquoi: `${D.k} × ${D.a === 1 ? 'x' : D.a + 'x'} + ${D.k} × ${pn(D.b)} = ${D.rep}.`, aide: AIDE_DEV, taille: 8 }; },
    () => { const D = G.simple({ a: true });
      return { consigne: 'Développe.', html: `${D.texte} = {0}`, trous: [R(D.rep, { [bin(D.k * D.a, D.b)]: `${D.k} multiplie chaque terme de la parenthèse.` })],
        pourquoi: `${D.k} × ${bin(D.a, 0)} + ${D.k} × ${pn(D.b)} = ${D.rep}.`, aide: AIDE_DEV, taille: 8 }; },
    () => {
      const k = rand(2, 6), b = rand(1, 9);
      const r = bin(-k, k * b);
      return { consigne: 'Développe (attention aux signes).', html: `−${k}(x − ${b}) = {0}`,
        trous: [R(r, { [bin(-k, -k * b)]: `−${k} × (−${b}) = +${k * b} : moins par moins donne plus.` })],
        pourquoi: `−${k} × x + (−${k}) × (−${b}) = ${r}.`, aide: AIDE_DEV, taille: 8 };
    },
    () => { const D = G.simpleX({ negatif: Math.random() < .3 });
      return { consigne: 'Développe.', html: `${D.texte} = {0}`, trous: [R(D.rep, { [poly(0, D.k * D.a, D.k * D.b)]: 'x × x = x² : il y a un x² dans le résultat.' })],
        pourquoi: `${fac(D.k, 'x')} × ${bin(D.a, 0)} + ${fac(D.k, 'x')} × ${pn(D.b)} = ${D.rep}.`, aide: AIDE_DEV, taille: 9 }; },
    () => {
      const k = rand(2, 9), b = rand(2, 9);
      return { consigne: 'Le rectangle des aires.', html: `${MJ.Dist.aire({ haut: ['x', String(b)], gauche: [String(k)], cases: [['?', '?']], classe: 'oc-aire oc-aire-q' })}
          Aires des deux petits rectangles : {0} et {1}<br>Donc ${k}(x + ${b}) = {2}`,
        trous: [R(`${k}x`), num(k * b), R(`${k}x + ${k * b}`)], pourquoi: `${k} × x = ${k}x et ${k} × ${b} = ${k * b} : ${k}(x + ${b}) = ${k}x + ${k * b}.`, aide: AIDE_DEV, taille: 7 };
    },
    () => {
      const a = rand(2, 5), b = rand(1, 5), c = rand(2, 4), d = rand(1, 5);
      const r = bin(a - c, a * b + c * d);
      return { consigne: 'Développe et réduis.', html: `L = ${a}(x + ${b}) − ${c}(x − ${d}) = {0}`,
        trous: [R(r, { [bin(a - c, a * b - c * d)]: `−${c} × (−${d}) = +${c * d}.` })],
        pourquoi: `L = ${a}x + ${a * b} − ${c}x + ${c * d} = ${r}.`, aide: AIDE_DEV, taille: 9 };
    },
    () => {
      const n = pick([3, 4, 5, 6]), p = rand(6, 12), q = rand(2, 6);
      return { consigne: 'La sortie au cinéma : calcule de deux façons.', html: `${n} amis paient chacun une place à ${p} € et un pop-corn à ${q} €.<br>${n} × (${p} + ${q}) = ${n} × ${p} + ${n} × {0} = {1} €`,
        trous: [num(q), num(n * (p + q))], pourquoi: `${n} × ${p} + ${n} × ${q} = ${n * p} + ${n * q} = ${n * (p + q)} € (et ${n} × ${p + q} = ${n * (p + q)} €).`, taille: 4 };
    },
    () => {
      const k = rand(3, 9), [c, e] = pick([[102, 2], [101, 1], [98, -2], [99, -1], [103, 3]]);
      return { consigne: 'Calcule de tête avec la distributivité.', html: `${k} × ${c} = ${k} × (100 ${e > 0 ? '+' : '−'} ${Math.abs(e)}) = {0} ${e > 0 ? '+' : '−'} {1} = {2}`,
        trous: [num(100 * k), num(Math.abs(e) * k), num(k * c)], pourquoi: `${k} × 100 ${e > 0 ? '+' : '−'} ${k} × ${Math.abs(e)} = ${100 * k} ${e > 0 ? '+' : '−'} ${Math.abs(e) * k} = ${k * c}.`, taille: 4 };
    },
    () => ({
      consigne: 'Complète la propriété.', html: 'k(a + b) = {0}<br>Développer un produit, c’est le transformer en {1}.',
      trous: [L('ka + kb', { 'ka + b': 'k multiplie a et aussi b.' }), mot(['somme', 'une somme', 'somme ou difference', 'difference'], { produit: 'C’est le contraire : on part d’un produit.' })], etiquettes: ['ka + kb', 'ka + b', 'somme', 'produit'],
      pourquoi: 'k(a + b) = ka + kb : le produit devient une somme.', taille: 8
    })
  ];

  /* ================= Partie IV : double distributivité ================= */
  const P4 = [
    () => { const D = G.double();
      return { consigne: 'Développe et réduis.', html: `${D.texte} = {0}`, trous: [R(D.rep, { [poly(1, 0, D.a * D.b)]: 'Il manque des produits : chaque terme multiplie chaque terme, cela fait 4 produits.' })],
        pourquoi: `${D.texte} = ${somme(D.etapes)} = ${D.rep}.`, aide: AIDE_DEV, taille: 11 }; },
    () => { const D = G.double({ signes: true, max: 5 });
      return { consigne: 'Développe et réduis (attention aux signes).', html: `${D.texte} = {0}`, trous: [R(D.rep, { [poly(1, D.a + D.b, Math.abs(D.a * D.b))]: `Le dernier produit vaut ${pn(D.a)} × ${pn(D.b)} = ${nb(D.a * D.b)}.` })],
        pourquoi: `${D.texte} = ${somme(D.etapes)} = ${D.rep}.`, aide: AIDE_DEV, taille: 11 }; },
    () => { const D = G.double({ coef: true, max: 4 });
      return { consigne: 'Développe et réduis.', html: `${D.texte} = {0}`, trous: [R(D.rep)], pourquoi: `${D.texte} = ${somme(D.etapes)} = ${D.rep}.`, aide: AIDE_DEV, taille: 11 }; },
    () => {
      const a = rand(1, 7), b = rand(1, 7);
      return { consigne: 'Développe pas à pas.', html: `(x + ${a})(x + ${b}) = x² + {0} + {1} + {2} = {3}`,
        trous: [L(`${b}x`), L(`${a}x`), num(a * b), R(poly(1, a + b, a * b))],
        verifier: vals => {
          const ok1 = [`${b}x`, `${a}x`], v0 = L(ok1[0]).check(vals[0]).ok || L(ok1[1]).check(vals[0]).ok, v1 = L(ok1[0]).check(vals[1]).ok || L(ok1[1]).check(vals[1]).ok;
          const deux = v0 && v1 && (L(`${a + b}x`).check(`${vals[0]}+${vals[1]}`).ok);
          return [{ ok: v0 && deux }, { ok: v1 && deux }, num(a * b).check(vals[2]), R(poly(1, a + b, a * b)).check(vals[3])];
        },
        pourquoi: `x × x = x², x × ${b} = ${b}x, ${a} × x = ${a}x et ${a} × ${b} = ${a * b}. Puis ${b}x + ${a}x = ${a + b}x.`, aide: AIDE_DEV, taille: 7 };
    },
    () => {
      const a = rand(1, 4), m = rand(3, 8), p = rand(1, 4);
      const r = bin(m + p, a * (m + p));
      return { consigne: 'Le potager agrandi : développe et réduis son aire.', html: `Un potager de x m sur ${m} m est agrandi de ${a} m en longueur et de ${p} m en largeur.<br>Aire : (x + ${a})(${m} + ${p}) = {0}`,
        trous: [R(r)], pourquoi: `(x + ${a})(${m} + ${p}) = ${m}x + ${p}x + ${a * m} + ${a * p} = ${r}.`, aide: AIDE_DEV, taille: 9 };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 6);
      return { consigne: 'Le rectangle des aires : complète les aires des petits rectangles.', html: `${MJ.Dist.aire({ haut: ['x', String(b)], gauche: ['x', String(a)], cases: [['x²', '?'], ['?', '?']], classe: 'oc-aire oc-aire-q' })}
          En haut à droite : {0} ; en bas à gauche : {1} ; en bas à droite : {2}<br>(x + ${a})(x + ${b}) = {3}`,
        trous: [R(`${b}x`), R(`${a}x`), num(a * b), R(poly(1, a + b, a * b))], pourquoi: `x × ${b} = ${b}x, ${a} × x = ${a}x, ${a} × ${b} = ${a * b} : l’aire totale est x² + ${b}x + ${a}x + ${a * b} = ${poly(1, a + b, a * b)}.`, aide: AIDE_DEV, taille: 6 };
    },
    () => ({
      consigne: 'Combien de produits faut-il calculer ?', html: '(a + b)(c + d) donne {0} produits.<br>(a + b + c)(d + e) donne {1} produits.',
      trous: [num(4), num(6)], etiquettes: ['2', '3', '4', '5', '6'], pourquoi: 'Chaque terme de la première parenthèse multiplie chaque terme de la seconde : 2 × 2 = 4, et 3 × 2 = 6.'
    }),
    () => {
      const a = rand(1, 5);
      const Lv = shuffle([[`(x + ${a})(x + ${a}) = x² + ${a * a}`, false], [`(x + ${a})(x + ${a}) = x² + ${2 * a}x + ${a * a}`, true], [`(x + 1)(x + ${a}) = x² + ${a + 1}x + ${a}`, true], [`(x − ${a})(x + ${a}) = x² − ${a * a}`, true], [`(x − ${a})(x + ${a}) = x² + ${a * a}`, false], [`(2x + 1)(x + 1) = 2x² + 1`, false]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: Lv.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Lv.map(([, v]) => vraiFaux(v)), etiquettes: ['vraie', 'fausse'],
        pourquoi: `Il faut toujours les 4 produits : (x + ${a})(x + ${a}) = x² + ${a}x + ${a}x + ${a * a} = x² + ${2 * a}x + ${a * a}. Et (x − ${a})(x + ${a}) = x² + ${a}x − ${a}x − ${a * a} = x² − ${a * a}.` };
    },
    () => {
      const x = pick([1, 2, 3]), a = rand(1, 4), b = rand(1, 4);
      return { consigne: 'Vérifie le développement avec une valeur de x.', html: `Pour x = ${x} : (x + ${a})(x + ${b}) = {0} et x² + ${a + b}x + ${a * b} = {1}`,
        trous: [num((x + a) * (x + b)), num(x * x + (a + b) * x + a * b)], pourquoi: `${x + a} × ${x + b} = ${(x + a) * (x + b)} et ${x * x} + ${(a + b) * x} + ${a * b} = ${x * x + (a + b) * x + a * b} : les deux formes donnent bien le même résultat.`, taille: 4 };
    }
  ];

  /* ================= Partie V : prouver avec le calcul littéral ================= */
  const P5 = [
    () => {
      const a = rand(2, 6), k = rand(2, 5);
      return { consigne: 'Le tour de magie : prouve-le avec x.', html: `« Pense à un nombre x. Ajoute ${a}. Multiplie par ${k}. Enlève ${a * k}. Divise par ${k}. »<br>Avant de diviser : ${k}(x + ${a}) − ${a * k} = {0}<br>Résultat final : {1}`,
        trous: [R(`${k}x`, { [`${k}x+${a}-${a * k}`]: `${k} multiplie aussi ${a} : ${k}(x + ${a}) = ${k}x + ${k * a}.` }), R('x')],
        pourquoi: `${k}(x + ${a}) − ${a * k} = ${k}x + ${k * a} − ${k * a} = ${k}x, puis ${k}x ÷ ${k} = x : on retrouve toujours le nombre de départ.`, aide: AIDE, taille: 6 };
    },
    () => ({
      consigne: 'La conjecture de Tom : démontre-la.', html: '3 × 5 = 4² − 1 ; 6 × 8 = 7² − 1 ; 9 × 11 = 10² − 1…<br>(n − 1)(n + 1) = n² + n − n − 1 = {0}',
      trous: [R('n² − 1', { 'n^2+1': '(−1) × (+1) = −1.' })], pourquoi: '(n − 1)(n + 1) = n² − 1 pour tout nombre n : la conjecture est démontrée.', aide: 'Tape l’expression réduite avec la lettre n (n² ou n^2).', taille: 7
    }),
    () => ({
      consigne: 'Le produit de deux entiers qui se suivent, plus le suivant.', html: 'n(n + 1) + (n + 1) = {0}<br>C’est aussi (n + 1)(n + 1) : le résultat est toujours le carré de {1}.',
      trous: [R('n² + 2n + 1'), L('n + 1')], pourquoi: 'n² + n + n + 1 = n² + 2n + 1 = (n + 1)² : c’est le carré du suivant.', aide: 'Tape une expression avec la lettre n (n² ou n^2).', taille: 9
    }),
    () => {
      const c = rand(2, 5);
      return { consigne: 'Le carré troué.', html: `On retire un carré de côté ${c} cm dans un coin d’un carré de côté x + ${c} (en cm).<br>Aire restante : (x + ${c})(x + ${c}) − ${c * c} = {0}`,
        trous: [R(poly(1, 2 * c, 0), { [poly(1, 0, 0)]: `(x + ${c})(x + ${c}) ≠ x² + ${c * c} : il manque les produits x × ${c} et ${c} × x.` })],
        pourquoi: `(x + ${c})(x + ${c}) = x² + ${c}x + ${c}x + ${c * c} = x² + ${2 * c}x + ${c * c}, puis − ${c * c} : x² + ${2 * c}x.`, aide: AIDE_DEV, taille: 8 };
    },
    () => ({
      consigne: 'La somme de trois entiers qui se suivent.', html: 'n + (n + 1) + (n + 2) = {0} = 3 × ({1})<br>C’est donc toujours un multiple de 3.',
      trous: [R('3n + 3'), L('n + 1')], pourquoi: 'n + n + n = 3n et 1 + 2 = 3 : la somme vaut 3n + 3 = 3(n + 1).', aide: 'Tape l’expression réduite, puis ce qui est entre parenthèses.', taille: 7
    }),
    () => ({
      consigne: 'Complète le vocabulaire.', html: 'Un exemple qui montre qu’une affirmation est fausse s’appelle un {0}.<br>Pour prouver qu’une affirmation est toujours vraie, on la {1} avec le calcul littéral.',
      trous: [mot(['contre-exemple', 'contre exemple', 'contreexemple']), mot(['démontre', 'demontre', 'prouve'], { teste: 'Tester quelques exemples ne suffit pas.' })], etiquettes: ['contre-exemple', 'exemple', 'démontre', 'teste'],
      pourquoi: 'Un seul contre-exemple suffit pour montrer qu’une affirmation est fausse ; seul un calcul littéral prouve qu’elle est toujours vraie.', taille: 12
    }),
    () => {
      const x = pick([1, 2, 3]), a = pick([1, 2, 3]);
      return { consigne: 'Teste l’affirmation.', html: `La tortue affirme : « (x + ${a})² = x² + ${a * a} pour tout x. »<br>Pour x = ${x} : (x + ${a})² = {0} et x² + ${a * a} = {1}.<br>L’affirmation est {2}.`,
        trous: [num((x + a) ** 2), num(x * x + a * a), vraiFaux(false)], etiquettes: ['vraie', 'fausse'],
        pourquoi: `${(x + a) ** 2} ≠ ${x * x + a * a} : x = ${x} est un contre-exemple. En fait (x + ${a})² = x² + ${2 * a}x + ${a * a}.`, taille: 5 };
    },
    () => ({
      consigne: 'Exemple ou preuve ?', html: 'Tom a vérifié sa conjecture sur 10 nombres. A-t-il prouvé qu’elle est toujours vraie ? {0}<br>Un seul contre-exemple suffit-il pour prouver qu’une affirmation est fausse ? {1}',
      trous: [mot(['non'], { oui: 'Des exemples ne suffisent pas : il faut un calcul littéral valable pour tous les nombres.' }), mot(['oui'])], etiquettes: ['oui', 'non'],
      pourquoi: 'Des exemples ne prouvent rien pour tous les nombres ; un seul contre-exemple suffit à montrer qu’une affirmation est fausse.'
    }),
    () => ({
      consigne: 'Deux carrés qui se suivent.', html: '(n + 1)² − n² = (n + 1)(n + 1) − n² = {0}<br>Exemple : 8² − 7² = {1}.',
      trous: [R('2n + 1'), num(15)], pourquoi: '(n + 1)² − n² = n² + 2n + 1 − n² = 2n + 1 = n + (n + 1) : c’est la somme des deux nombres. Ici, 7 + 8 = 15.', aide: 'Tape l’expression réduite avec la lettre n.', taille: 7
    })
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8), p5: () => tirer(P5, 8) };
  C.aideSaisie = 'Tape ta réponse : un nombre, une expression (3x + 2, x² ou x^2) ou un mot.';
})(window.MJ);
