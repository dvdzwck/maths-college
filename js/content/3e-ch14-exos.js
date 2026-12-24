/* Exercices (type A) du chapitre 14 de 3e « Identités remarquables ».
   Un exercice par grande partie du cours (I. Les trois identités, II. Développer, III. Factoriser, IV. Résoudre une équation).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : x² + 6x + 9 = 9 + 6x + x² = x^2+6x+9 ; (x + 3)(x − 3) = (x − 3)(x + 3) ;
   « 7 et −7 » = « x = −7 ou x = 7 » = « ±7 ». Un développement doit être réduit, une factorisation doit être un produit.
   Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, dec } = MJ.U;
  const { nb, num } = MJ.Aff;
  const { expr } = MJ.Lit;
  const { poly, bin } = MJ.Dist;
  const { v, terme, facteurs, developpe, detail, carre, facto, sols, NB } = MJ.Idr;
  const C = MJ.CONTENT['3e/ch14'];
  const [a_, b_] = ['a', 'b'].map(v);

  const mot = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(m => normTexte(m) === normTexte(s)) }) });
  const vraiFaux = x => (x ? mot('vraie', 'vrai') : mot('fausse', 'faux'));
  const ouiNon = x => (x ? mot('oui') : mot('non'));
  /* Expression développée et réduite / expression égale sous n'importe quelle forme */
  const R = (attendu, msgs = {}) => expr(attendu, { forme: 'reduite', rep: attendu, msgs });
  const L = (attendu, msgs = {}) => expr(attendu, { rep: attendu, msgs });
  /* Grand nombre : la correction s’écrit avec l’espace des milliers (9 801) */
  const grand = (n, msgs) => ({ ...num(n, msgs), rep: dec(n) });
  const tirer = (gens, n) => shuffle(gens).slice(0, n).map(g => g());

  const AIDE_DEV = 'Développe et réduis : tape par exemple x² + 6x + 9 (pour un carré, tape ² ou ^2).';
  const AIDE_FAC = 'Factorise : tape un produit comme (x + 3)(x − 3).';
  const AIDE_SOL = 'Tape toutes les solutions, par exemple « 7 et −7 », ou « aucune ».';

  /* Développer (ax ± b)² ou (ax + b)(ax − b), avec les erreurs classiques */
  function dev(k, a, b) {
    const r = developpe(k, a, b);
    const msgs = k
      ? { [poly(a * a, 0, b * b)]: `Il manque le double produit : 2 × ${terme(a)} × ${nb(b)}.`, [poly(a * a, 0, -b * b)]: `Il manque le double produit : 2 × ${terme(a)} × ${nb(b)}.`, [poly(a * a, k * a * b, b * b)]: 'Le double produit se compte deux fois : 2ab.' }
      : { [poly(a * a, 0, b * b)]: 'Regarde le signe : (a + b)(a − b) = a² − b².' };
    if (a > 1) { msgs[k ? poly(a, 2 * k * a * b, b * b) : poly(a, 0, -b * b)] = `(${terme(a)})² = ${a * a}x² : le ${a} aussi est au carré.`; }
    if (k < 0) msgs[poly(a * a, -2 * a * b, -b * b)] = `Le dernier terme est un carré : +${nb(b * b)}.`;
    return { consigne: 'Développe et réduis.', html: `${facteurs(k, a, b)} = {0}`, trous: [R(r, msgs)], pourquoi: `${facteurs(k, a, b)} = ${detail(k, a, b)} = ${r}.`, aide: AIDE_DEV, taille: 12 };
  }

  const FORMULES = ['a² + 2ab + b²', 'a² − 2ab + b²', 'a² − b²'];

  /* ================= Partie I : les trois identités remarquables ================= */
  const P1 = [
    () => ({
      consigne: 'Complète les trois identités remarquables.', html: '(a + b)² = {0}<br>(a − b)² = {1}<br>(a + b)(a − b) = {2}',
      trous: FORMULES.map(f => L(f)), etiquettes: shuffle([...FORMULES, 'a² + b²']), pourquoi: 'Les deux carrés ont un double produit 2ab ; dans (a + b)(a − b), les termes du milieu s’annulent.', taille: 13
    }),
    () => {
      const a = rand(3, 7), b = rand(1, 3), k = pick([1, -1]), s = k > 0 ? '+' : '−', r = (a + k * b) ** 2;
      return { consigne: 'Vérifie l’identité avec des nombres.', html: `Avec ${a_} = ${a} et ${b_} = ${b} :<br>(a ${s} b)² = {0}<br>a² ${s} 2ab + b² = {1}`,
        trous: [num(r, { [a * a + k * b * b]: `Calcule d’abord la parenthèse : ${a} ${s} ${b} = ${a + k * b}.` }), num(r)],
        pourquoi: `${a + k * b}² = ${r} et ${a * a} ${s} ${2 * a * b} + ${b * b} = ${r} : les deux calculs donnent le même résultat.` };
    },
    () => {
      const a = rand(4, 9), b = rand(1, 3), r = a * a - b * b;
      return { consigne: 'Vérifie l’identité avec des nombres.', html: `Avec ${a_} = ${a} et ${b_} = ${b} :<br>(a + b)(a − b) = {0}<br>a² − b² = {1}`,
        trous: [num(r), num(r)], pourquoi: `${a + b} × ${a - b} = ${r} et ${a * a} − ${b * b} = ${r}.` };
    },
    () => {
      const n = rand(2, 9);
      return { consigne: 'Le jardin agrandi : complète les aires des morceaux.', html: `${carre('x', String(n), [['x²', '?'], ['?', '?']], 'lab-carre-q')}
          Chaque bande a pour aire {0} et le petit carré a pour aire {1}.<br>Aire totale : (x + ${n})² = {2}`,
        trous: [R(`${n}x`), num(n * n), R(developpe(1, 1, n), { [poly(1, n, n * n)]: 'Il y a deux bandes, pas une seule.', [poly(1, 0, n * n)]: 'N’oublie pas les deux bandes.' })],
        pourquoi: `x² + ${n}x + ${n}x + ${n * n} = ${developpe(1, 1, n)}.`, aide: AIDE_DEV, taille: 9 };
    },
    () => {
      const [a, b] = pick([[3, 4], [2, 3], [1, 4], [5, 2], [6, 4]]);
      return { consigne: 'L’erreur classique.', html: `(${a} + ${b})² = {0}<br>${a}² + ${b}² = {1}<br>L’égalité « (a + b)² = a² + b² pour tous les nombres » est {2}.`,
        trous: [num((a + b) ** 2), num(a * a + b * b), vraiFaux(false)], pourquoi: `${(a + b) ** 2} ≠ ${a * a + b * b} : il manque le double produit 2 × ${a} × ${b} = ${2 * a * b}.`, aide: 'Tape deux nombres, puis « vraie » ou « fausse ».', taille: 6 };
    },
    () => ({
      consigne: 'Complète la démonstration.', html: '(a + b)(a − b) = a² − {0} + {1} − b²<br>= {2}',
      trous: [L('ab'), L('ba'), L('a² − b²')], etiquettes: shuffle(['ab', 'ba', 'a² − b²', 'a² + b²', '2ab']), pourquoi: 'ab et ba sont égaux : −ab + ba = 0, il reste a² − b².', taille: 8
    }),
    () => ({
      consigne: 'Complète la démonstration.', html: '(a + b)² = (a + b)(a + b) = a² + ab + {0} + {1}<br>= {2}',
      trous: [L('ba'), L('b²'), L('a² + 2ab + b²')], verifier: ([p, q, r]) => {
        const ab = L('ba'), carreB = L('b²'), inverse = ab.check(q).ok && carreB.check(p).ok;
        return [inverse ? { ok: true } : ab.check(p), inverse ? { ok: true } : carreB.check(q), L('a² + 2ab + b²').check(r)];
      },
      etiquettes: shuffle(['ba', 'b²', 'a² + 2ab + b²', 'a² + b²', '2b']), pourquoi: 'ab + ba = 2ab : c’est le double produit.', taille: 13
    }),
    () => {
      const Q = shuffle([['(x + 6)²', 0], ['(4 − x)²', 1], ['(2x + 5)(2x − 5)', 2], ['(3x − 1)²', 1], ['(x − 8)(x + 8)', 2], ['(5x + 2)²', 0]]).slice(0, 3);
      const N = ['(a + b)²', '(a − b)²', '(a + b)(a − b)'];
      return { consigne: 'Quelle identité remarquable reconnais-tu ?', html: Q.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Q.map(([, i]) => ({ rep: N[i], check: s => ({ ok: normForme(s) === normForme(N[i]) }) })), etiquettes: N,
        pourquoi: 'Un carré avec +, un carré avec −, ou le produit d’une somme par une différence.', taille: 13 };
    },
    () => {
      const Q = shuffle([['(x + 2)² = x² + 4', false], ['(x + 2)² = x² + 4x + 4', true], ['(x + 3)(x − 3) = x² − 9', true], ['(x − 1)² = x² − 1', false], ['(−x)² = x²', true], ['(x + 5)(x − 5) = x² + 25', false], ['(x − 4)² = x² − 8x + 16', true]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: Q.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Q.map(([, x]) => vraiFaux(x)), etiquettes: ['vraie', 'fausse'],
        pourquoi: 'Un carré donne toujours trois termes, avec le double produit ; (a + b)(a − b) donne seulement a² − b².' };
    }
  ];
  /* Forme d'une identité tapée, sans espaces : (a + b)² = (a+b)^2, (a − b)(a + b) = (a + b)(a − b) */
  function normForme(s) {
    const t = String(s).toLowerCase().replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/\^2/g, '²');
    return t === '(a-b)(a+b)' ? '(a+b)(a-b)' : t;
  }

  /* ================= Partie II : développer ================= */
  const P2 = [
    () => dev(1, 1, rand(2, 10)),
    () => dev(-1, 1, rand(2, 10)),
    () => dev(0, pick([1, 2, 3]), rand(2, 9)),
    () => dev(pick([1, -1]), rand(2, 4), rand(1, 5)),
    () => {
      const a = rand(2, 5), b = rand(1, 5), k = pick([1, -1]);
      return { consigne: `Repère ${a_} et ${b_}.`, html: `Dans ${facteurs(k, a, b)}, ${a_} = {0} et ${b_} = {1}.<br>${v('a')}² = {2} et 2ab = {3}`,
        trous: [L(terme(a)), num(b, { [-b]: 'Le signe − est déjà dans l’identité (a − b)² : ici b est positif.' }), R(`${a * a}x²`, { [`${a}x²`]: `(${a}x)² = ${a}x × ${a}x.` }), R(`${2 * a * b}x`)],
        pourquoi: `a² = (${a}x)² = ${a * a}x² et 2ab = 2 × ${a}x × ${b} = ${2 * a * b}x.`, aide: 'Tape un nombre ou une expression comme 3x ou 9x².', taille: 5 };
    },
    () => {
      const k = pick([1, -1]), b = pick([0.5, 1.5]);
      return dev(k, 1, b);
    },
    () => {
      const N = NB.carre();
      return { consigne: 'Calcule de tête avec une identité remarquable.', html: `${N.texte} = ${N.dec} = {0}`, trous: [grand(N.res, { [N.sansDouble]: 'Il manque le double produit 2ab.' })], pourquoi: `${N.dec} = ${N.calcul} = ${dec(N.res)}.`, aide: 'Tape le résultat.', taille: 7 };
    },
    () => {
      const N = NB.produit();
      return { consigne: 'Calcule de tête avec une identité remarquable.', html: `${N.texte} = ${N.dec} = {0}`, trous: [grand(N.res, { [N.sansDouble]: 'C’est a² − b², avec un signe −.' })], pourquoi: `${N.dec} = ${N.calcul} = ${dec(N.res)}.`, aide: 'Tape le résultat.', taille: 7 };
    },
    () => {
      const p = rand(1, 5), q = rand(1, 5);
      return { consigne: 'Développe et réduis.', html: `(x + ${p})² + (x + ${q})(x − ${q}) = {0}`, trous: [R(poly(2, 2 * p, p * p - q * q), { [poly(2, 0, p * p - q * q)]: 'Il manque un double produit.' })],
        pourquoi: `${developpe(1, 1, p)} + ${developpe(0, 1, q)} = ${poly(2, 2 * p, p * p - q * q)}.`, aide: AIDE_DEV, taille: 12 };
    },
    () => {
      const n = rand(1, 5);
      return { consigne: 'Le jardin carré.', html: `Un jardin carré a un côté de x mètres. On y trace une allée de ${n} m de large le long de deux côtés qui se touchent. La partie plantée est un carré de côté x − ${n}.<br>Aire plantée : (x − ${n})² = {0}<br>Aire de l’allée : x² − (x − ${n})² = {1}`,
        trous: [R(developpe(-1, 1, n)), R(bin(2 * n, -n * n), { [bin(-2 * n, n * n)]: 'Le signe − devant la parenthèse change tous les signes.', [bin(-2 * n, -n * n)]: 'Le signe − devant la parenthèse change tous les signes.' })],
        pourquoi: `x² − (${developpe(-1, 1, n)}) = ${bin(2 * n, -n * n)}.`, aide: AIDE_DEV, taille: 11 };
    }
  ];

  /* ================= Partie III : factoriser ================= */
  const fac = (texte, a, b, inverse) => {
    const r = inverse ? `(${b} + ${terme(a)})(${b} − ${terme(a)})` : facteurs(0, a, b);
    const msgs = { [facteurs(-1, a, b)]: `(${bin(a, -b)})² donnerait un double produit : utilise (a + b)(a − b).` };
    if (inverse) msgs[facteurs(0, a, b)] = `L’ordre compte : c’est ${b}² qui est en premier.`;
    if (a > 1) msgs[facteurs(0, a * a, b)] = `${a * a}x² est le carré de ${a}x.`;
    if (b > 1) msgs[facteurs(0, a, b * b)] = `${b * b} est le carré de ${b}.`;
    return { consigne: 'Factorise.', html: `${texte} = {0}`, trous: [facto(r, msgs)], pourquoi: `${texte} = ${inverse ? `${b}² − ${a === 1 ? 'x²' : `(${terme(a)})²`}` : detail(0, a, b)} = ${r}.`, aide: AIDE_FAC, taille: 14 };
  };
  const P3 = [
    () => { const b = rand(2, 10); return fac(`x² − ${b * b}`, 1, b); },
    () => { const a = rand(2, 5), b = pick([1, 3, 7]); return fac(`${a * a}x² − ${b * b}`, a, b); },
    () => { const b = rand(2, 10); return fac(`${b * b} − x²`, 1, b, true); },
    () => {
      const a = rand(2, 6), b = rand(2, 10);
      return { consigne: 'Écris chaque terme comme un carré, puis factorise.', html: `${a * a}x² − ${b * b} = ({0})² − ({1})²<br>= {2}`,
        trous: [L(terme(a), { [terme(a * a)]: `Cherche l’expression dont le carré est ${a * a}x².` }), num(b), facto(facteurs(0, a, b))],
        pourquoi: `(${terme(a)})² = ${a * a}x² et ${b}² = ${b * b}, donc ${facteurs(0, a, b)}.`, aide: AIDE_FAC, taille: 12 };
    },
    () => {
      const c = rand(1, 4), b = rand(c + 1, 7), r = `(${bin(1, c + b)})(${bin(1, c - b)})`;
      return { consigne: 'Factorise.', html: `(x + ${c})² − ${b * b} = (x + ${c})² − ${b}²<br>= {0}`,
        trous: [facto(r)], pourquoi: `(x + ${c} + ${b})(x + ${c} − ${b}) = ${r}.`, aide: AIDE_FAC, taille: 14 };
    },
    () => {
      const b = rand(2, 9), k = pick([1, -1]), e = developpe(k, 1, b);
      return { consigne: 'Pour aller plus loin : factorise.', html: `${e} = {0}`,
        trous: [facto(facteurs(k, 1, b), { [facteurs(-k, 1, b)]: 'Regarde le signe du double produit.', [facteurs(0, 1, b)]: 'Il y a trois termes : c’est le carré d’une somme ou d’une différence.' })],
        pourquoi: `${e} = ${detail(k, 1, b)} = ${facteurs(k, 1, b)}.`, aide: 'Factorise : tape par exemple (x + 3)² ou (x + 3)^2.', taille: 10 };
    },
    () => {
      const Q = shuffle([['x² − 16', true], ['x² + 16', false], ['9x² − 1', true], ['x² + 9', false], ['25 − x²', true], ['4x² + 25', false]]).slice(0, 3);
      return { consigne: 'Peut-on factoriser avec a² − b² ?', html: Q.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Q.map(([, x]) => ouiNon(x)), etiquettes: ['oui', 'non'],
        pourquoi: 'Il faut deux carrés séparés par un signe −. Une somme de deux carrés ne se factorise pas avec les identités remarquables.' };
    },
    () => {
      const N = NB.difference();
      return { consigne: 'Calcule de tête en factorisant.', html: `${N.texte} = ${N.dec} = {0}`, trous: [grand(N.res)], pourquoi: `${N.calcul} = ${dec(N.res)}.`, aide: 'Tape le résultat.', taille: 6 };
    },
    () => {
      const b = rand(2, 9);
      return { consigne: 'Retrouve les dimensions du rectangle.', html: `Un rectangle a une aire de x² − ${b * b} cm² et une longueur de (x + ${b}) cm.<br>Sa largeur est {0} cm.`,
        trous: [L(`x − ${b}`)], pourquoi: `x² − ${b * b} = (x + ${b})(x − ${b}) : la largeur est x − ${b}.`, aide: 'Tape une expression avec x.', taille: 7 };
    },
    () => ({
      consigne: 'Complète la méthode.', html: 'Transformer une somme en produit, c’est {0}.<br>Pour reconnaître a² − b², il faut deux {1} séparés par un signe {2}.',
      trous: [mot('factoriser'), mot('carrés', 'carré'), { rep: '−', check: s => ({ ok: /^([-−–]|moins)$/i.test(s.trim()) }) }], etiquettes: shuffle(['factoriser', 'développer', 'carrés', 'doubles', '−', '+']),
      pourquoi: 'Factoriser, c’est écrire sous la forme d’un produit : a² − b² = (a + b)(a − b).', taille: 11
    })
  ];

  /* ================= Partie IV : résoudre une équation ================= */
  const P4 = [
    () => {
      const k = rand(2, 10);
      return { consigne: 'Résous l’équation.', html: `x² = ${k * k}<br>Solutions : {0}`, trous: [sols([k, -k], { [k * k / 2]: 'x² n’est pas 2x : cherche le nombre dont le carré convient.' })], pourquoi: `${k}² = ${k * k} et (−${k})² = ${k * k} : x = ${k} ou x = −${k}.`, aide: AIDE_SOL, taille: 11 };
    },
    () => {
      const k = rand(2, 10);
      return { consigne: 'Factorise, puis résous.', html: `x² − ${k * k} = 0<br>{0} = 0<br>Solutions : {1}`, trous: [facto(facteurs(0, 1, k)), sols([-k, k])],
        pourquoi: `${facteurs(0, 1, k)} = 0 : un produit est nul si l’un des facteurs est nul, donc x = −${k} ou x = ${k}.`, aide: 'Tape le produit, puis les solutions, par exemple « 7 et −7 ».', taille: 13 };
    },
    () => {
      const [a, b] = pick([[2, 1], [2, 3], [2, 5], [2, 7], [2, 9], [4, 2], [5, 1], [5, 2]]), s = b / a;
      return { consigne: 'Résous l’équation.', html: `${a * a}x² − ${b * b} = 0<br>${facteurs(0, a, b)} = 0<br>Solutions : {0}`, trous: [sols([-s, s], { [b]: `${a}x = ${b}, donc x = ${b} ÷ ${a}.` })],
        pourquoi: `${terme(a)} + ${b} = 0 donne x = −${nb(s)} ; ${terme(a)} − ${b} = 0 donne x = ${nb(s)}.`, aide: AIDE_SOL, taille: 12 };
    },
    () => {
      const k = rand(1, 9), f = pick([`x² = −${k * k}`, `x² + ${k * k} = 0`]);
      return { consigne: 'Résous l’équation.', html: `${f}<br>Solutions : {0}`, trous: [sols([])], pourquoi: `x² = −${k * k} est impossible : un carré n’est jamais négatif.`, aide: AIDE_SOL, taille: 11 };
    },
    () => ({
      consigne: 'Combien de solutions ?', html: 'x² = 25 : {0}<br>x² = 0 : {1}<br>x² = −1 : {2}',
      trous: [num(2), num(1), num(0)].map((t, i) => ({ rep: ['deux', 'une', 'aucune'][i], check: s => ({ ok: normTexte(s) === ['deux', 'une', 'aucune'][i] || t.check(s).ok }) })), etiquettes: ['aucune', 'une', 'deux'],
      pourquoi: 'x² = k a deux solutions si k > 0, une seule (0) si k = 0, aucune si k < 0.', taille: 8
    }),
    () => {
      const c = rand(1, 5), b = rand(c + 1, 8), s1 = c + b, s2 = c - b;
      return { consigne: 'Résous l’équation.', html: `(x − ${c})² − ${b * b} = 0<br>(x − ${c} + ${b})(x − ${c} − ${b}) = 0<br>Solutions : {0}`, trous: [sols([s2, s1], { [-s1]: `x − ${s1} = 0 donne x = ${s1}.`, [-s2]: `x + ${-s2} = 0 donne x = ${s2 < 0 ? nb(s2) : s2}.` })],
        pourquoi: `(${bin(1, -s2)})(${bin(1, -s1)}) = 0 donne x = ${nb(s2)} ou x = ${s1}.`, aide: AIDE_SOL, taille: 11 };
    },
    () => {
      const k = rand(4, 12);
      return { consigne: 'Le potager carré.', html: `Un potager carré a une aire de ${k * k} m². Son côté x vérifie x² = ${k * k}.<br>Les solutions de l’équation sont {0}.<br>Le côté mesure {1} m.`,
        trous: [sols([k, -k]), num(k, { [-k]: 'Une longueur est positive.' })], pourquoi: `x = ${k} ou x = −${k}, mais une longueur est positive : le côté mesure ${k} m.`, aide: 'Tape les solutions, par exemple « 7 et −7 », puis la longueur.', taille: 10 };
    },
    () => {
      const n = pick([1, 2]), c = 2 * n, p = rand(4, 12), x = p + c;
      return { consigne: 'Le cadre photo.', html: `Un cadre carré a un côté de x cm. La photo carrée est entourée d’une bordure de ${n} cm de large tout autour : son côté est x − ${c}.<br>L’aire de la photo est ${p * p} cm², donc (x − ${c})² = ${p * p}.<br>Le côté du cadre mesure x = {0} cm.`,
        trous: [num(x, { [p]: 'C’est le côté de la photo : ajoute la bordure.', [p + n]: 'La bordure est présente des deux côtés.' })], pourquoi: `x − ${c} = ${p} (une longueur est positive), donc x = ${x}.`, aide: 'Tape un nombre.', taille: 5 };
    },
    () => {
      const Q = shuffle([['−6 est solution de x² = 36', true], ['x² = 16 a une seule solution', false], ['x² + 4 = 0 n’a aucune solution', true], ['x² = 0 a deux solutions', false], ['8 est la moitié de 16, donc 8 est solution de x² = 16', false], ['les solutions de x² − 1 = 0 sont 1 et −1', true]]).slice(0, 3);
      return { consigne: 'Ces affirmations sont-elles vraies ou fausses ?', html: Q.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: Q.map(([, x]) => vraiFaux(x)), etiquettes: ['vraie', 'fausse'],
        pourquoi: 'Remplace x par le nombre pour vérifier, et pense au nombre négatif : (−6)² = 36.' };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };
  C.exosTous = { p1: P1, p2: P2, p3: P3, p4: P4 };   // toutes les questions, pour les vérifications
  C.aideSaisie = 'Tape ta réponse : un nombre, une expression (x² ou x^2) ou un mot.';
})(window.MJ);
