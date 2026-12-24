/* Exercices (type A) du chapitre 9 de 3e « Fonctions affines et linéaires ».
   Un exercice par grande partie du cours. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : 2,5 = 2.5 = 5/2 ; 2x − 1 = −1 + 2x = 2×x−1 = f(x)=2x-1 ;
   majuscules, accents et articles dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { nb, par, expr, fx, num, fonction } = MJ.Aff;
  const C = MJ.CONTENT['3e/ch09'];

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
  const ouiNon = rep => mot(rep ? ['oui', 'vrai'] : ['non', 'faux']);
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const AIDE_EXPR = 'Tape une expression comme 3x − 2 (ou 3*x-2), ou un nombre : 2,5 ou 5/2.';
  const graphe = (a, b, opts = {}) => {
    const R = MJ.Repere(Object.assign({ xmin: -4, xmax: 4, ymin: -5, ymax: 5, ux: 26, classe: 'q-rep' }, opts));
    return R.svg(R.droite(a, b, { col: '#e8590c', nom: '(d)' }));
  };

  /* ================= Partie I : fonctions linéaires ================= */
  const P1 = [
    () => {
      const [e, ok, why] = pick([
        ['f(x) = −7x', true, 'f(x) = −7x est de la forme ax avec a = −7.'],
        ['g(x) = x + 7', false, 'g(x) = x + 7 : il y a un nombre ajouté, elle est affine mais pas linéaire.'],
        ['h(x) = <span class="frac"><span>2x</span><span>3</span></span>', true, 'h(x) = (2/3)x : elle est linéaire de coefficient 2/3.'],
        ['k(x) = 5', false, 'k(x) = 5 est constante : ce n’est pas de la forme ax.'],
        ['m(x) = 0,3x', true, 'm(x) = 0,3x est linéaire de coefficient 0,3.'],
        ['p(x) = x²', false, 'x² = x × x : ce n’est pas « un nombre fois x ».'],
        ['q(x) = 2x + 1', false, 'q(x) = 2x + 1 : le « + 1 » l’empêche d’être linéaire.']
      ]);
      return { consigne: 'Réponds par oui ou non.', html: `La fonction ${e} est-elle linéaire ? {0}`, trous: [ouiNon(ok)], etiquettes: ['oui', 'non'], pourquoi: why };
    },
    () => {
      const [e, a, why] = pick([
        ['f(x) = −7x', -7, ''], ['g(x) = 0,3x', 0.3, ''], ['h(x) = <span class="frac"><span>x</span><span>4</span></span>', 0.25, 'x/4 = (1/4) × x, donc a = 1/4 = 0,25.'],
        ['k(x) = −x', -1, '−x = (−1) × x, donc a = −1.'], ['m(x) = <span class="frac"><span>2x</span><span>5</span></span>', 0.4, '2x/5 = (2/5) × x, donc a = 2/5 = 0,4.']
      ]);
      return { consigne: 'Donne le coefficient de la fonction linéaire.', html: `${e}<br>Coefficient a = {0}`, trous: [num(a)], pourquoi: why || `Le coefficient est le nombre qui multiplie x : a = ${nb(a)}.`, aide: 'Tape un nombre : décimal (0,25) ou fraction (1/4).' };
    },
    () => {
      const a = pick([3, -2, 4, -5, 1.5, -0.5]), x = pick([-4, -3, 2, 5, 6, -8]);
      return { consigne: 'Calcule l’image.', html: `${fx(a, 0)}<br>f(${nb(x)}) = {0}`, trous: [num(a * x, { [-a * x]: 'Attention à la règle des signes.' })], pourquoi: `f(${nb(x)}) = ${nb(a)} × ${par(x)} = ${nb(a * x)}.` };
    },
    () => {
      const a = pick([3, -2, 4, 5, -6, 2.5]), x = pick([-4, -3, 2, 6, 7, 4]);
      const y = a * x;
      return { consigne: 'Calcule l’antécédent.', html: `${fx(a, 0)}<br>L’antécédent de ${nb(y)} par f est {0}.`, trous: [num(x, { [y * a]: 'Ça, c’est l’image de ' + nb(y) + '. On cherche x tel que f(x) = ' + nb(y) + '.' })], pourquoi: `On résout ${nb(a)}x = ${nb(y)}, donc x = ${nb(y)} ÷ ${par(a)} = ${nb(x)}.` };
    },
    () => {
      const [txt, k] = pick([['augmenter de 20 %', 1.2], ['baisser de 15 %', 0.85], ['faire une remise de 30 %', 0.7], ['augmenter de 5 %', 1.05], ['baisser de 40 %', 0.6], ['augmenter de 100 %', 2]]);
      const t = Math.round(Math.abs(k - 1) * 100);
      return { consigne: 'Complète avec le coefficient multiplicateur.', html: `${txt[0].toUpperCase() + txt.slice(1)} un prix, c’est appliquer la fonction linéaire x ↦ {0}`, trous: [fonction(k, 0)], pourquoi: `${k > 1 ? `100 % + ${t} %` : `100 % − ${t} %`} = ${nb(k * 100)} %, donc on multiplie par ${nb(k)}.`, aide: 'Tape un nombre suivi de x, par exemple 3,4x.', taille: 8 };
    },
    () => {
      const a = pick([2.5, 3, 1.5, -2, 4, 0.5]), x = pick([2, 4, 6, 10]);
      return { consigne: 'Détermine la fonction linéaire.', html: `f est linéaire et f(${x}) = ${nb(a * x)}.<br>f(x) = {0}`, trous: [fonction(a, 0)], pourquoi: `f(x) = ax avec ${x}a = ${nb(a * x)}, donc a = ${nb(a * x)} ÷ ${x} = ${nb(a)} : f(x) = ${expr(a, 0)}.`, aide: AIDE_EXPR, taille: 10 };
    },
    () => ({
      consigne: 'Complète la propriété.', html: 'La représentation graphique d’une fonction linéaire est une {0} qui passe par l’{1} du repère.',
      trous: [mot(['droite']), mot(['origine', 'point O', 'O'])], etiquettes: ['droite', 'courbe', 'origine', 'axe'], pourquoi: 'Pour x = 0, f(0) = a × 0 = 0 : la droite passe par O(0 ; 0).'
    }),
    () => {
      const a = pick([2, 3, -1, -2, 0.5, -3]);
      return { consigne: 'Lis le graphique.', html: `${graphe(a, 0)}<br>La droite (d) représente la fonction linéaire f(x) = {0}`, trous: [fonction(a, 0)], pourquoi: `La droite passe par O et par le point (1 ; ${nb(a)}) : quand x augmente de 1, y ${a > 0 ? 'augmente' : 'diminue'} de ${nb(Math.abs(a))}. Donc f(x) = ${expr(a, 0)}.`, aide: AIDE_EXPR, taille: 10 };
    },
    () => {
      const a = pick([2.4, 1.5, 3, 0.8]), xs = [1, 2, pick([3, 4, 5])];
      return { consigne: 'Complète le tableau de proportionnalité.', html: `<table class="e-tab"><tr><th>Masse x (kg)</th>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>Prix p(x) (€)</th><td>${nb(a)}</td><td>{0}</td><td>{1}</td></tr></table>`, trous: [num(a * xs[1]), num(a * xs[2])], pourquoi: `On multiplie par ${nb(a)} : p(x) = ${nb(a)}x.` };
    },
    () => {
      const a = pick([2, -3, 0.5, -0.5, 4]);
      return { consigne: 'Complète avec « monte » ou « descend ».', html: `La droite de f(x) = ${expr(a, 0)} {0}.`, trous: [mot([a > 0 ? 'monte' : 'descend'])], etiquettes: ['monte', 'descend'], pourquoi: a > 0 ? `a = ${nb(a)} > 0 : la droite monte.` : `a = ${nb(a)} < 0 : la droite descend.` };
    }
  ];

  /* ================= Partie II : fonctions affines ================= */
  const P2 = [
    () => {
      const [e, a, b] = pick([['f(x) = 3x − 5', 3, -5], ['g(x) = 7 − 2x', -2, 7], ['h(x) = 4', 0, 4], ['k(x) = 9 − x', -1, 9], ['m(x) = <span class="frac"><span>x</span><span>2</span></span> − 3', 0.5, -3], ['p(x) = −4x + 1', -4, 1]]);
      return { consigne: 'Donne a et b.', html: `${e}<br>a = {0} et b = {1}`, trous: [num(a, { [b]: 'Tu as pris b à la place de a.' }), num(b, { [a]: 'Tu as pris a à la place de b.' })], pourquoi: `a multiplie x (a = ${nb(a)}) et b est le nombre ajouté (b = ${nb(b)}).` };
    },
    () => {
      const [e, ok, why] = pick([
        ['f(x) = −4x + 1', true, 'C’est de la forme ax + b avec a = −4 et b = 1.'],
        ['h(x) = 2x² + 1', false, 'Il y a un x² : ce n’est pas affine.'],
        ['k(x) = 9 − x', true, '9 − x = −x + 9 : a = −1 et b = 9.'],
        ['m(x) = <span class="frac"><span>3</span><span>x</span></span> + 1', false, 'x est au dénominateur : ce n’est pas affine.'],
        ['p(x) = 5', true, 'Une fonction constante est affine, avec a = 0.'],
        ['q(x) = 3x', true, 'Une fonction linéaire est une fonction affine particulière (b = 0).'],
        ['r(x) = x × x − 1', false, 'x × x = x² : ce n’est pas affine.']
      ]);
      return { consigne: 'Réponds par oui ou non.', html: `La fonction ${e} est-elle affine ? {0}`, trous: [ouiNon(ok)], etiquettes: ['oui', 'non'], pourquoi: why };
    },
    () => {
      const a = pick([3, -4, 2, -2, 5]), b = pick([-5, 1, 3, -1, 4]), x = pick([-2, 3, -1, 4, 2]);
      const y = a * x + b;
      return { consigne: 'Calcule l’image.', html: `${fx(a, b)}<br>f(${nb(x)}) = {0}`, trous: [num(y)], pourquoi: `f(${nb(x)}) = ${nb(a)} × ${par(x)} ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))} = ${nb(a * x)} ${b < 0 ? '−' : '+'} ${nb(Math.abs(b))} = ${nb(y)}.` };
    },
    () => {
      const a = pick([3, -4, 2, 5, -2]), b = pick([-5, 1, 3, -1, 4]), x = pick([-3, 2, 4, 5, -1]);
      const y = a * x + b;
      return { consigne: 'Calcule l’antécédent.', html: `${fx(a, b)}<br>L’antécédent de ${nb(y)} par f est {0}.`, trous: [num(x, { [a * y + b]: 'Ça, c’est l’image de ' + nb(y) + '. On cherche x tel que f(x) = ' + nb(y) + '.' })], pourquoi: `${expr(a, b)} = ${nb(y)}, donc ${nb(a)}x = ${nb(y)} ${b < 0 ? '+' : '−'} ${nb(Math.abs(b))} = ${nb(y - b)}, et x = ${nb(y - b)} ÷ ${par(a)} = ${nb(x)}.` };
    },
    () => {
      const a = pick([1, 2, -1, -2, 0.5, 3]), b = pick([-2, -1, 1, 2, 3]);
      return { consigne: 'Lis graphiquement a et b.', html: `${graphe(a, b)}<br>Ordonnée à l’origine b = {0} ; coefficient directeur a = {1}`, trous: [num(b), num(a)], pourquoi: `La droite coupe l’axe des ordonnées en ${nb(b)} : b = ${nb(b)}. Quand on avance de 1, on ${a > 0 ? 'monte' : 'descend'} de ${nb(Math.abs(a))} : a = ${nb(a)}.` };
    },
    () => {
      const a = pick([1, 2, -1, -2, 3]), b = pick([-3, -1, 1, 2, 4]);
      return { consigne: 'Lis le graphique.', html: `${graphe(a, b)}<br>La droite (d) représente f(x) = {0}`, trous: [fonction(a, b)], pourquoi: `b = ${nb(b)} (on lit sur l’axe des ordonnées) et a = ${nb(a)} (pour +1 en x, ${a > 0 ? '+' : ''}${nb(a)} en y). Donc f(x) = ${expr(a, b)}.`, aide: AIDE_EXPR, taille: 10 };
    },
    () => ({
      consigne: 'Complète le vocabulaire.', html: 'Pour f(x) = ax + b, a est le coefficient {0} et b est l’ordonnée à l’{1}.',
      trous: [mot(['directeur']), mot(['origine'])], etiquettes: ['directeur', 'multiplicateur', 'origine', 'abscisse'], pourquoi: 'a donne la « pente » de la droite, b est l’ordonnée du point où elle coupe l’axe des ordonnées.'
    }),
    () => {
      const a = pick([2, 3, -1, -2, 4]), b = pick([1, -1, 2, 3, -2]), x1 = pick([1, 2, -1]), x2 = x1 + pick([2, 3, 4]);
      const y1 = a * x1 + b, y2 = a * x2 + b;
      return { consigne: 'Calcule le coefficient directeur.', html: `f est affine, f(${nb(x1)}) = ${nb(y1)} et f(${nb(x2)}) = ${nb(y2)}.<br>a = {0}`, trous: [num(a, { [(x2 - x1) / (y2 - y1)]: 'Tu as inversé le quotient : on divise la différence des images par la différence des x.' })], pourquoi: `a = (${nb(y2)} − ${par(y1)}) ÷ (${nb(x2)} − ${par(x1)}) = ${nb(y2 - y1)} ÷ ${nb(x2 - x1)} = ${nb(a)}.` };
    },
    () => {
      const a = pick([2, 3, -1, -2]), b = pick([1, -1, 2, 5, -3]), x1 = pick([1, 2]), x2 = x1 + pick([1, 2, 3]);
      const y1 = a * x1 + b, y2 = a * x2 + b;
      return { consigne: 'Détermine la fonction affine.', html: `f est affine, f(${x1}) = ${nb(y1)} et f(${x2}) = ${nb(y2)}.<br>f(x) = {0}`, trous: [fonction(a, b)], pourquoi: `a = (${nb(y2)} − ${par(y1)}) ÷ (${x2} − ${x1}) = ${nb(a)}, puis ${nb(a)} × ${x1} + b = ${nb(y1)} donc b = ${nb(b)}. f(x) = ${expr(a, b)}.`, aide: AIDE_EXPR, taille: 10 };
    },
    () => {
      const [txt, a, b] = pick([['Une salle de sport demande 20 € d’inscription puis 8 € par séance. Prix pour x séances', 8, 20], ['Un loueur demande 3 € de frais fixes puis 1,50 € par heure. Prix pour x heures', 1.5, 3], ['Un taxi facture 2,80 € de prise en charge puis 1,60 € par km. Prix pour x km', 1.6, 2.8], ['Un parc d’attractions coûte 12 € l’entrée puis 2 € par manège. Prix pour x manèges', 2, 12]]);
      return { consigne: 'Modélise la situation.', html: `${txt} : p(x) = {0}`, trous: [fonction(a, b)], pourquoi: `La partie fixe donne b = ${nb(b)}, le prix par unité donne a = ${nb(a)} : p(x) = ${expr(a, b)}.`, aide: AIDE_EXPR, taille: 10 };
    }
  ];

  /* ================= Partie III : modéliser et comparer ================= */
  const P3 = [
    () => {
      const n = pick([6, 10, 12, 20, 25, 30]);
      const A = 0.5 * n, B = 0.2 * n + 4;
      const rep = A < B ? 'A' : B < A ? 'B' : 'aucune';
      return { consigne: 'Compare les deux offres.', html: `Offre A : A(x) = 0,5x. Offre B : B(x) = 0,2x + 4.<br>Pour ${n} films : A = {0} € ; B = {1} €. La moins chère est l’offre {2}.`, trous: [num(A), num(B), mot([rep], { aucune: '' })], etiquettes: ['A', 'B'], pourquoi: `A(${n}) = 0,5 × ${n} = ${nb(A)} € et B(${n}) = 0,2 × ${n} + 4 = ${nb(B)} €.` };
    },
    () => {
      const x = pick([5, 10, 12.5, 8, 15]);
      return { consigne: 'Calcule le prix de la course.', html: `Un taxi facture 2,80 € de prise en charge puis 1,60 € par km : p(x) = 1,6x + 2,8.<br>Une course de ${nb(x)} km coûte {0} €.`, trous: [num(1.6 * x + 2.8)], pourquoi: `p(${nb(x)}) = 1,6 × ${nb(x)} + 2,8 = ${nb(1.6 * x)} + 2,8 = ${nb(1.6 * x + 2.8)} €.` };
    },
    () => {
      const [budget, a, b, unite] = pick([[30, 1.6, 2.8, 'km'], [100, 8, 20, 'séances'], [24, 1.5, 3, 'heures']]);
      const max = Math.floor((budget - b) / a + 1e-9);
      return { consigne: 'Résous le problème.', html: `p(x) = ${expr(a, b)}. Avec ${budget} €, on peut payer au maximum {0} ${unite} (nombre entier).`, trous: [num(max)], pourquoi: `${expr(a, b)} ≤ ${budget} donne ${nb(a)}x ≤ ${nb(budget - b)}, soit x ≤ ${nb(Math.round((budget - b) / a * 100) / 100)}. Donc ${max} ${unite} au maximum.` };
    },
    () => ({
      consigne: 'Complète la méthode.', html: 'Sur un graphique, l’offre la moins chère est celle dont la droite est en {0} de l’autre.',
      trous: [mot(['dessous', 'bas'], { dessus: 'Au-dessus, c’est plus cher : le prix est plus grand.' })], etiquettes: ['dessous', 'dessus'], pourquoi: 'Pour une même quantité x, la droite la plus basse donne le prix le plus petit.'
    }),
    () => {
      const [txt, lin] = pick([['Un abonnement de 4 € par mois puis 0,20 € par film', false], ['0,50 € par film, sans abonnement', true], ['Des clémentines à 2,40 € le kg', true], ['Un taxi : 2,80 € de prise en charge puis 1,60 € par km', false], ['L’essence à 1,90 € le litre', true], ['Une inscription de 20 € puis 8 € par séance', false]]);
      return { consigne: 'Linéaire ou affine (non linéaire) ?', html: `${txt} : le prix est une fonction {0}.`, trous: [mot([lin ? 'linéaire' : 'affine'], lin ? { affine: 'Elle est aussi affine, mais sois plus précis : sans partie fixe, elle est linéaire.' } : { 'linéaire': 'Il y a une partie fixe : le prix n’est pas proportionnel.' })], etiquettes: ['linéaire', 'affine'], pourquoi: lin ? 'Pas de partie fixe : le prix est proportionnel à la quantité, la fonction est linéaire.' : 'Il y a une partie fixe : la fonction est affine, pas linéaire.' };
    },
    () => {
      const [a1, a2, b2] = pick([[0.5, 0.2, 4], [3, 2, 5], [6, 4, 10], [2, 1.5, 3]]);
      const xi = b2 / (a1 - a2);
      return { consigne: 'Trouve la quantité pour laquelle les deux offres coûtent pareil.', html: `A(x) = ${expr(a1, 0)} et B(x) = ${expr(a2, b2)}.<br>A(x) = B(x) pour x = {0}`, trous: [num(xi)], pourquoi: `${expr(a1, 0)} = ${expr(a2, b2)} donne ${nb(a1 - a2)}x = ${nb(b2)}, donc x = ${nb(b2)} ÷ ${nb(a1 - a2)} = ${nb(Math.round(xi * 1000) / 1000)}.`, aide: 'Tape un nombre : décimal ou fraction (40/3).' };
    },
    () => {
      const [a, b, x] = pick([[1.5, 3, 4], [8, 20, 5], [0.2, 4, 10], [2, 12, 6]]);
      return { consigne: 'Partie fixe et partie variable.', html: `p(x) = ${expr(a, b)} pour x = ${x} : partie variable = {0} € ; partie fixe = {1} €.`, trous: [num(a * x), num(b)], pourquoi: `La partie variable est ${nb(a)} × ${x} = ${nb(a * x)} € ; la partie fixe est ${nb(b)} €. Total : ${nb(a * x + b)} €.` };
    },
    () => {
      const n = pick([8, 13, 14, 20]);
      const rep = n <= 13 ? 'A' : 'B';
      const R = MJ.Repere({ xmin: 0, xmax: 25, ymin: 0, ymax: 13, ux: 11, uy: 15, sx: 5, sy: 2, gx: 5, gy: 2, xlabel: 'films', ylabel: '€', classe: 'q-rep' });
      const svg = R.svg(R.droite(0.5, 0, { col: '#e5484d', nom: 'A' }) + R.droite(0.2, 4, { col: '#1d6fa3', nom: 'B' }) + `<line x1="${R.X(n)}" y1="${R.Y(0)}" x2="${R.X(n)}" y2="${R.Y(13)}" stroke="#7048e8" stroke-width="2" stroke-dasharray="4 3"/>`);
      return { consigne: 'Lis le graphique.', html: `${svg}<br>Pour ${n} films (trait violet), l’offre la moins chère est l’offre {0}.`, trous: [mot([rep])], etiquettes: ['A', 'B'], pourquoi: `Pour ${n} films, la droite ${rep} est en dessous : A(${n}) = ${nb(0.5 * n)} € et B(${n}) = ${nb(0.2 * n + 4)} €.` };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.aideSaisie = 'Tape ta réponse : un nombre (2,5 ou 5/2), une expression (3x − 2) ou un mot.';
})(window.MJ);
