/* Exercices (type A) du chapitre 18 de 3e « Puissances et écriture scientifique ».
   Un exercice par grande partie du cours (I. Puissances, II. Règles de calcul, III. Puissances de 10 et préfixes, IV. Écriture scientifique).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Les puissances sont écrites « 2^5 » : la fonction Q les met en forme. Toutes les écritures correctes sont acceptées (voir MJ.Puis).
   Calculs simples, à faire de tête. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const { H, T, P, v, ent, deci, scient, expo, val, dcm, pui, sci, PREFIXES } = MJ.Puis;
  const C = MJ.CONTENT['3e/ch18'];

  const mot = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(m => normTexte(m) === normTexte(s)) }) });
  const vraiFaux = x => (x ? mot('vraie', 'vrai') : mot('fausse', 'faux'));
  const signeC = s => ({ rep: s, check: t => ({ ok: t.trim() === s }) });
  const Q = q => ({ ...q, consigne: H(q.consigne), html: H(q.html), pourquoi: H(q.pourquoi || ''), etiquettes: q.etiquettes && q.etiquettes.map(T) });
  const tirer = (gens, n) => shuffle(gens).slice(0, n).map(g => Q(g()));
  const X = { lettre: true };

  const AIDE_N = 'Tape un nombre.';
  const AIDE_P = 'Tape une puissance avec ^ : 2^5 devient 2⁵ et 10^−3 devient 10⁻³.';
  const AIDE_S = 'Tape par exemple 5,2 × 10^−4 (x ou * pour ×, ^ pour l’exposant).';

  /* ================= Partie I : puissances d'un nombre ================= */
  const P1 = [
    () => {
      const [b, n] = pick([[2, 3], [2, 4], [2, 5], [2, 6], [3, 3], [3, 4], [4, 3], [5, 3], [10, 4]]);
      return { consigne: 'Calcule.', html: `${b}^${n} = {0}`, trous: [val(deci(b ** n), { [b * n]: `${b}^${n} n’est pas ${b} × ${n} : c’est ${n} facteurs égaux à ${b}.` })],
        pourquoi: `${b}^${n} = ${Array(n).fill(b).join(' × ')} = ${deci(b ** n)}.`, aide: AIDE_N };
    },
    () => {
      const b = pick([3, 5, 6, 7]), n = rand(3, 6), c = pick([2, 3, 4]);
      return { consigne: 'Écris chaque produit avec une puissance.', html: `${Array(n).fill(b).join(' × ')} = {0}<br>${frac(1, `${c} × ${c} × ${c}`)} = {1}`,
        trous: [pui(`${b}^${n}`), pui(`${c}^−3`, { [`${c}^3`]: `C’est l’inverse de ${c}^3 : l’exposant est négatif.` })], pourquoi: `${n} facteurs égaux à ${b} : ${b}^${n}. L’inverse de ${c}^3 s’écrit ${c}^−3.`, aide: AIDE_P, taille: 6 };
    },
    () => {
      const a = rand(2, 10);
      return { consigne: 'Attention aux parenthèses !', html: `(−${a})^2 = {0}<br>−${a}^2 = {1}`,
        trous: [val(a * a, { [-a * a]: `(−${a}) × (−${a}) est un produit de deux négatifs.` }), val(ent(-a * a), { [a * a]: `Sans parenthèses, seul ${a} est au carré.` })],
        pourquoi: `(−${a})^2 = (−${a}) × (−${a}) = ${a * a} et −${a}^2 = −(${a} × ${a}) = −${a * a}.`, aide: AIDE_N };
    },
    () => {
      const L = shuffle([['(−7)^12', 1, 'exposant pair'], ['(−3)^9', 0, 'exposant impair'], ['−4^6', 0, 'pas de parenthèses'], ['(−2)^0', 1, 'il vaut 1'], ['(−5)^7', 0, 'exposant impair'], ['(−6)^4', 1, 'exposant pair'], ['3^−2', 1, 'c’est l’inverse de 9']]).slice(0, 3);
      return { consigne: 'Sans calculer, donne le signe.', html: L.map(([e], i) => `${e} est {${i}}`).join('<br>'), trous: L.map(([, s]) => (s ? mot('positif') : mot('négatif'))), etiquettes: ['positif', 'négatif'],
        pourquoi: L.map(([e, s, m]) => `${e} est ${s ? 'positif' : 'négatif'} (${m})`).join(' ; ') + '.' };
    },
    () => {
      const [a, b, c] = shuffle([4, 6, 7, 9, 12, 15]);
      return { consigne: 'Utilise les conventions du cours.', html: `${a}^0 = {0}<br>${b}^1 = {1}<br>(−${c})^0 = {2}`,
        trous: [val(1, { 0: `${a}^0 vaut 1, pas 0.` }), val(b), val(1, { '-1': 'Avec les parenthèses, le résultat est 1.', 0: 'Un nombre non nul exposant 0 vaut 1.' })], pourquoi: 'Un nombre non nul exposant 0 vaut 1, et exposant 1 il ne change pas.', aide: AIDE_N };
    },
    () => {
      const [b, n, r] = pick([[2, 1, '0,5'], [2, 2, '0,25'], [5, 1, '0,2'], [5, 2, '0,04'], [10, 2, '0,01'], [10, 3, '0,001'], [4, 1, '0,25']]);
      return { consigne: 'Complète avec l’inverse, puis l’écriture décimale.', html: `${b}^−${n} = ${frac(1, '{0}')} = {1}`,
        trous: [val(deci(b ** n)), dcm(r, { [-(b ** n)]: 'Un exposant négatif donne un inverse, pas un nombre négatif.', [-(b * n)]: 'Un exposant négatif donne un inverse, pas un nombre négatif.' })],
        pourquoi: `${b}^−${n} est l’inverse de ${b}^${n} = ${deci(b ** n)}, donc ${r}.`, aide: AIDE_N };
    },
    () => {
      const [a, b, n] = pick([[2, 3, 3], [1, 2, 4], [3, 4, 2], [1, 3, 2], [2, 5, 2], [1, 2, 3], [5, 6, 2]]);
      return { consigne: 'Calcule. Donne une fraction.', html: `<span class="fm-pw">(${frac(a, b)})<sup>${n}</sup></span> = {0}`,
        trous: [val(`${a ** n}/${b ** n}`, { [`${a * n}/${b * n}`]: 'On multiplie la fraction par elle-même : il n’y a pas d’addition.', [`${a ** n}/${b}`]: 'Le dénominateur aussi est élevé à la puissance.', [`${a * n}/${b}`]: `L’exposant ${n} ne veut pas dire « fois ${n} ».` })],
        pourquoi: `${Array(n).fill(frac(a, b)).join(' × ')} = ${frac(a ** n, b ** n)}.`, aide: 'Tape une fraction comme 8/27.', taille: 6 };
    },
    () => {
      const b = pick([2, 3]), n = b === 2 ? 5 : 4;
      return { consigne: 'La piste des fourmis.', html: `Une fourmi trouve du sucre. Le 1er jour, elle prévient ${b} fourmis. Le 2e jour, chacune en prévient ${b} nouvelles, et ainsi de suite.<br>Le 3e jour, {0} fourmis sont prévenues.<br>Le ${n + 5}e jour, le nombre de fourmis prévenues est la puissance {1}.`,
        trous: [val(b ** 3, { [b * 3]: `On multiplie par ${b} chaque jour : ${b} × ${b} × ${b}.` }), pui(`${b}^${n + 5}`)], pourquoi: `Chaque jour, on multiplie par ${b} : ${b}^3 = ${b ** 3} le 3e jour, et ${b}^${n + 5} le ${n + 5}e jour.`, aide: 'Tape un nombre, puis une puissance avec ^ (par exemple 5^7).', taille: 6 };
    },
    () => ({
      consigne: 'Complète avec le vocabulaire du cours.', html: 'Dans 3^8, le nombre 8 est l’{0}.<br>3^8 est le {1} de 8 facteurs égaux à 3.<br>3^−8 est l’{2} de 3^8.',
      trous: [mot('exposant'), mot('produit'), mot('inverse')], etiquettes: shuffle(['exposant', 'produit', 'inverse', 'opposé', 'somme']), pourquoi: '3^8 se lit « 3 exposant 8 » ; un exposant négatif donne l’inverse.'
    }),
    () => {
      const L = shuffle([['2^5 = 2 × 5', false], ['10^−2 = −100', false], ['(−1)^2027 = −1', true], ['5^0 = 0', false], ['(−2)^4 = −16', false], ['4^−1 = 0,25', true], ['3^3 = 27', true]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: L.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: L.map(([, x]) => vraiFaux(x)), etiquettes: ['vraie', 'fausse'],
        pourquoi: '2^5 = 32 ; 10^−2 = 0,01 ; (−2)^4 = 16 ; 5^0 = 1 ; 4^−1 = 1 ÷ 4 = 0,25.' };
    }
  ];

  /* ================= Partie II : règles de calcul ================= */
  const uneP = 'Écris sous la forme d’une seule puissance.';
  const base = () => pick([2, 3, 5, 6, 7, 10]);
  const prod = (b, m, n, o) => ({ consigne: uneP, html: `${P(b, m)} × ${P(b, n)} = {0}`, trous: [pui(P(b, m + n), { [P(b, m * n)]: `On ajoute les exposants : ${ent(m)} + ${n < 0 ? `(${ent(n)})` : n}.` }, o)],
    pourquoi: `${ent(m)} + ${n < 0 ? `(${ent(n)})` : n} = ${ent(m + n)}, donc ${P(b, m + n)}.`, aide: AIDE_P, taille: 7 });
  const quot = (b, m, n) => ({ consigne: uneP, html: `${frac(P(b, m), P(b, n))} = {0}`, trous: [pui(P(b, m - n), { [P(b, m + n)]: 'Pour un quotient, on soustrait les exposants.' })],
    pourquoi: `${ent(m)} − ${n < 0 ? `(${ent(n)})` : n} = ${ent(m - n)}, donc ${P(b, m - n)}.`, aide: AIDE_P, taille: 7 });
  const P2 = [
    () => prod(base(), rand(2, 7), rand(3, 6)),
    () => { const n = rand(2, 5); return quot(base(), n + rand(2, 6), n); },
    () => {
      const b = base(), m = rand(2, 5), n = pick([2, 3, 4]);
      return { consigne: uneP, html: `<span class="fm-pw">(${b}^${m})<sup>${n}</sup></span> = {0}`, trous: [pui(`${b}^${m * n}`, { [`${b}^${m + n}`]: `Il y a ${n} paquets de ${m} facteurs : on multiplie.` })], pourquoi: `${n} paquets de ${m} facteurs : ${m} × ${n} = ${m * n}, donc ${b}^${m * n}.`, aide: AIDE_P, taille: 7 };
    },
    () => { let m, n; do { m = -rand(1, 6); n = rand(2, 9); } while (Math.abs(m + n) < 2); return Math.random() < .5 ? prod(pick([10, 7, 10]), m, n) : prod(pick([10, 7, 10]), n, m); },
    () => quot(pick([10, 10, 3]), rand(2, 5), -rand(2, 5)),
    () => {
      const [a, b] = pick([[2, 5], [2, 3], [2, 5], [4, 5], [3, 5]]), n = rand(3, 6);
      return { consigne: uneP, html: `${a}^${n} × ${b}^${n} = {0}`, trous: [pui(`${a * b}^${n}`, { [`${a * b}^${2 * n}`]: `Il y a ${n} paires (${a} × ${b}), pas ${2 * n}.`, [`${a + b}^${n}`]: 'On multiplie les deux nombres.' })],
        pourquoi: `On regroupe ${n} fois ${a} × ${b} : (${a} × ${b})^${n} = ${a * b}^${n}.`, aide: AIDE_P, taille: 7 };
    },
    () => {
      const b = pick([2, 3, 5]), m = rand(2, 4), n = rand(2, 4);
      return { consigne: 'Compte les facteurs.', html: `${b}^${m} × ${b}^${n} = (${Array(m).fill(b).join(' × ')}) × (${Array(n).fill(b).join(' × ')})<br>Il y a {0} facteurs, donc ${b}^${m} × ${b}^${n} = {1}`,
        trous: [val(m + n), pui(`${b}^${m + n}`)], pourquoi: `${m} + ${n} = ${m + n} facteurs égaux à ${b}.`, aide: 'Tape un nombre, puis une puissance avec ^.', taille: 6 };
    },
    () => {
      const [b, m, n] = pick([[2, 3, 2], [3, 2, 1], [10, 2, 1], [2, 4, 1], [10, 3, 2]]);
      return { consigne: 'Pas de règle pour une somme !', html: `${b}^${m} + ${b}^${n} = {0}<br>${b}^${m + n} = {1}<br>L’égalité ${b}^${m} + ${b}^${n} = ${b}^${m + n} est {2}.`,
        trous: [val(deci(b ** m + b ** n)), val(deci(b ** (m + n))), vraiFaux(false)], pourquoi: `${deci(b ** m)} + ${deci(b ** n)} = ${deci(b ** m + b ** n)}, alors que ${b}^${m + n} = ${deci(b ** (m + n))}.`, aide: 'Tape deux nombres, puis « vraie » ou « fausse ».', taille: 7 };
    },
    () => {
      const m = rand(3, 6), n = -rand(m + 1, 9), k = pick([-2, -3, 2, 3]), s = m + n, r = s - k;
      if (Math.abs(r) < 2) return P2[8]();
      return { consigne: 'Écris le numérateur puis le résultat avec une seule puissance.', html: `${frac(`${P(10, m)} × ${P(10, n)}`, P(10, k))} = ${frac('{0}', P(10, k))} = {1}`,
        trous: [pui(P(10, s)), pui(P(10, r), { [P(10, s + k)]: 'Pour le quotient, on soustrait l’exposant du dénominateur.' })],
        pourquoi: `${m} + (${ent(n)}) = ${ent(s)}, puis ${ent(s)} − ${k < 0 ? `(${ent(k)})` : k} = ${ent(r)}.`, aide: AIDE_P, taille: 6 };
    },
    () => ({
      consigne: 'Complète les règles.', html: 'Pour multiplier deux puissances d’un même nombre, on {0} les exposants.<br>Pour les diviser, on {1} les exposants.<br>Pour une puissance de puissance, on {2} les exposants.',
      trous: [mot('additionne', 'ajoute'), mot('soustrait'), mot('multiplie')], etiquettes: shuffle(['additionne', 'soustrait', 'multiplie', 'divise']), pourquoi: 'En cas de doute, on revient à la définition et on compte les facteurs.'
    }),
    () => {
      const b = base(), m = rand(2, 5), n = rand(2, 6), d = Math.random() < .5;
      return { consigne: 'Trouve l’exposant qui manque.', html: d ? `${b}^${m} × <span class="fm-pw">${b}<sup>?</sup></span> = ${b}^${m + n}<br>L’exposant caché est {0}` : `<span class="fm-pw">${b}<sup>?</sup></span> ÷ ${b}^${m} = ${b}^${n}<br>L’exposant caché est {0}`,
        trous: [val(d ? n : m + n)], pourquoi: d ? `${m} + ${n} = ${m + n}.` : `${m + n} − ${m} = ${n}.`, aide: AIDE_N };
    },
    () => prod('x', rand(2, 5), rand(2, 6), X)
  ];

  /* ================= Partie III : puissances de 10 et préfixes ================= */
  const P3 = [
    () => {
      const n = rand(3, 6), k = rand(2, 5);
      return { consigne: 'Donne l’écriture décimale.', html: `10^${n} = {0}<br>10^−${k} = {1}`,
        trous: [dcm(deci(1, n), { [10 * n]: `10^${n}, c’est 1 suivi de ${n} zéros.` }), dcm(deci(1, -k), { [`−${deci(1, k)}`]: 'Un exposant négatif ne donne pas un nombre négatif.', [deci(1, -k - 1)]: `Le 1 est au ${k}e rang après la virgule.` })],
        pourquoi: `${n} zéros après le 1 ; pour 10^−${k}, le 1 est au ${k}e rang après la virgule.`, aide: AIDE_N, taille: 10 };
    },
    () => {
      const n = rand(4, 7), k = rand(3, 6);
      return { consigne: 'Écris avec une puissance de 10.', html: `${deci(1, n)} = {0}<br>${deci(1, -k)} = {1}`, trous: [pui(`10^${n}`), pui(`10^−${k}`, { [`10^${k}`]: 'Ce nombre est plus petit que 1 : l’exposant est négatif.', [`10^−${k - 1}`]: 'Compte tous les chiffres après la virgule, le 1 compris.' })],
        pourquoi: `${n} zéros donnent 10^${n} ; ${k} chiffres après la virgule donnent 10^−${k}.`, aide: AIDE_P, taille: 7 };
    },
    () => {
      const L = shuffle(PREFIXES).slice(0, 3);
      return { consigne: 'Associe chaque préfixe à sa puissance de 10.', html: L.map(([nom, s], i) => `${nom} (${s}) : {${i}}`).join('<br>'), trous: L.map(([, , e]) => pui(P(10, e))), etiquettes: shuffle(PREFIXES.map(([, , e]) => P(10, e))),
        pourquoi: L.map(([nom, , e]) => `${nom} = ${P(10, e)}`).join(' ; ') + '.', taille: 6 };
    },
    () => {
      const L = shuffle([['mille', 'kilo'], ['un million', 'méga'], ['un milliard', 'giga'], ['un millième', 'milli'], ['un millionième', 'micro'], ['un milliardième', 'nano']]).slice(0, 3);
      return { consigne: 'Quel préfixe ?', html: L.map(([t], i) => `${t} : {${i}}`).join('<br>'), trous: L.map(([, r]) => mot(r)), etiquettes: shuffle(PREFIXES.map(p => p[0])), pourquoi: L.map(([t, r]) => `${r} = ${t}`).join(' ; ') + '.' };
    },
    () => {
      const [u, e, b] = pick([['km', 3, 'm'], ['nm', -9, 'm'], ['µm', -6, 'm'], ['mm', -3, 'm'], ['GHz', 9, 'Hz'], ['ms', -3, 's'], ['Mo', 6, 'octets'], ['Go', 9, 'octets']]), k = rand(2, 9);
      return { consigne: 'Complète avec une puissance de 10.', html: `${k} ${u} = ${k} × {0} ${b}`, trous: [pui(P(10, e), { [P(10, -e)]: 'Regarde si le préfixe agrandit ou réduit l’unité.' })], pourquoi: `Le préfixe de « ${u} » correspond à ${P(10, e)}.`, aide: AIDE_P, taille: 6 };
    },
    () => {
      const [g, p, f] = pick([['Go', 'Mo', 1], ['Mo', 'ko', 1], ['km', 'm', 1], ['m', 'mm', 1], ['mm', 'µm', 1], ['Go', 'ko', 2]]), k = pick([2, 5, 8]);
      const e = 3 * f;
      return { consigne: 'Convertis.', html: `1 ${g} = {0} ${p}<br>${k} ${g} = {1} ${p}`, trous: [1, k].map(m => ({ ...val(deci(m, e)), check: s => { const L = MJ.Puis.lire(s), ref = MJ.Puis.lire(`${m} × 10^${e}`); return !L ? { ok: false, msg: 'Écris un nombre.' } : { ok: MJ.Puis.egal(L, ref) }; } })),
        pourquoi: `1 ${g} = 10^${e} ${p} = ${deci(1, e)} ${p}.`, aide: 'Tape un nombre ou une puissance de 10.', taille: 10 };
    },
    () => {
      const m = rand(2, 9), n = -rand(2, 9); if (Math.abs(m + n) < 2) return P3[6]();
      return prod(10, m, n);
    },
    () => {
      const m = pick([32, 45, 64, 27]), n = rand(2, 4), a = rand(2, 9), k = rand(2, 4), t = `${String(m)[0]},${String(m)[1]}`;
      return { consigne: 'Donne l’écriture décimale.', html: `${t} × 10^${n} = {0}<br>${a} × 10^−${k} = {1}`, trous: [dcm(deci(m, n - 1), { [deci(m, n)]: `La virgule avance de ${n} rangs : le premier rang est pris par le ${String(m)[1]}.` }), dcm(deci(a, -k))],
        pourquoi: `La virgule se décale de ${n} rangs vers la droite, puis de ${k} rangs vers la gauche.`, aide: AIDE_N, taille: 9 };
    },
    () => {
      const [nom, m, u, e] = pick([['Une bactérie', 2, 'µm', -6], ['Une fourmi', 5, 'mm', -3], ['Un grain de pollen', 30, 'µm', -6], ['Un globule rouge', 7, 'µm', -6], ['Une antenne de fourmi', 2, 'mm', -3]]);
      return { consigne: 'Sous la loupe.', html: `${nom} mesure ${m} ${u}.<br>${m} ${u} = ${m} × {0} m = {1} m (écriture décimale)`, trous: [pui(P(10, e)), dcm(deci(m, e), {}, { unite: 'm' })], pourquoi: `${m} × ${P(10, e)} = ${deci(m, e)}.`, aide: 'Tape une puissance de 10, puis un nombre décimal.', taille: 9 };
    },
    () => {
      const n = rand(5, 12), k = rand(4, 9);
      return { consigne: 'Compte les zéros.', html: `10^${n} s’écrit avec un 1 suivi de {0} zéros.<br>Dans l’écriture décimale de 10^−${k}, il y a {1} chiffres après la virgule.`, trous: [val(n), val(k, { [k - 1]: `Il y a ${k - 1} zéros après la virgule, puis le 1.` })],
        pourquoi: `10^${n} a ${n} zéros ; pour 10^−${k}, il y a ${k - 1} zéros après la virgule puis le 1, donc ${k} chiffres.`, aide: AIDE_N, taille: 4 };
    }
  ];

  /* ================= Partie IV : écriture scientifique ================= */
  const M2 = () => pick([12, 15, 23, 34, 45, 52, 67, 72, 84, 96]);
  const enSci = (texte, m, e, detail) => ({ consigne: 'Donne l’écriture scientifique.', html: `${texte} = {0}`,
    trous: [sci(scient(m, e), { [scient(m, e + 1)]: 'Compte encore les rangs : la virgule s’est déplacée d’un rang de moins.', [scient(m, e - 1)]: 'Compte encore les rangs : la virgule s’est déplacée d’un rang de plus.', [scient(m, -e - 2 * (String(m).length - 1))]: 'Vérifie le signe de l’exposant : le nombre est-il plus grand ou plus petit que 1 ?' })],
    pourquoi: detail || `${texte} = ${scient(m, e)}.`, aide: AIDE_S, taille: 11 });
  const P4 = [
    () => { const m = M2(), e = rand(2, 6); return enSci(deci(m, e), m, e); },
    () => { const un = Math.random() < .4, m = un ? rand(2, 9) : M2(), e = -rand(un ? 3 : 4, 6); return enSci(deci(m, e), m, e); },
    () => { const m = M2(), k = pick([3, 5, 7, -4, -6, -8]); return enSci(`${m} × 10^${ent(k)}`, m, k, `${m} = ${scient(m)}, donc ${m} × 10^${ent(k)} = ${scient(m, k)}.`); },
    () => { const a = rand(2, 9), k = pick([4, 6, -2, -3, -5]); return enSci(`0,${a} × 10^${ent(k)}`, a, k - 1, `0,${a} = ${a} × 10^−1, donc on obtient ${scient(a, k - 1)}.`); },
    () => {
      const L = shuffle([['3,2 × 10^5', true], ['32 × 10^4', false], ['0,8 × 10^−3', false], ['9,05 × 10^−7', true], ['10 × 10^6', false], ['7 × 10^−2', true], ['4,1 × 5^3', false]]).slice(0, 3);
      return { consigne: 'Est-ce une écriture scientifique ?', html: L.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: L.map(([, x]) => mot(x ? 'oui' : 'non')), etiquettes: ['oui', 'non'], pourquoi: 'Il faut un seul chiffre non nul avant la virgule, multiplié par une puissance de 10.' };
    },
    () => {
      const m = M2(), e = rand(1, 4), k = -rand(3, 5), m2 = rand(2, 9);
      return { consigne: 'Donne l’écriture décimale.', html: `${scient(m, e)} = {0}<br>${scient(m2, k)} = {1}`, trous: [dcm(deci(m, e)), dcm(deci(m2, k))], pourquoi: `${scient(m, e)} = ${deci(m, e)} et ${scient(m2, k)} = ${deci(m2, k)}.`, aide: AIDE_N, taille: 10 };
    },
    () => {
      const [a, b] = pick([[2, 3], [2, 4], [3, 3], [3, 5], [4, 5], [6, 2], [4, 3]]), m = rand(3, 8), n = pick([2, 3, -2, -5, -7]), r = a * b;
      return { consigne: 'Calcule. Donne l’écriture scientifique.', html: `${a} × 10^${m} × ${b} × 10^${ent(n)} = {0}`, trous: [sci(scient(r, m + n), { [`${r} × 10^${ent(m * n)}`]: 'On ajoute les exposants de 10.', [`${a + b} × 10^${ent(m + n)}`]: `${a} et ${b} sont multipliés, pas ajoutés.` })],
        pourquoi: `${a} × ${b} = ${r} et 10^${m} × 10^${ent(n)} = 10^${ent(m + n)} : on obtient ${r} × 10^${ent(m + n)}${r >= 10 ? ` = ${scient(r, m + n)}` : ''}.`, aide: AIDE_S, taille: 11 };
    },
    () => {
      const b = pick([2, 3, 4]), q = pick([2, 3]), n = rand(2, 4), m = n + rand(2, 5);
      return { consigne: 'Calcule. Donne l’écriture scientifique.', html: `${frac(`${b * q} × 10^${m}`, `${b} × 10^${n}`)} = {0}`, trous: [sci(`${q} × 10^${m - n}`, { [`${q} × 10^${m + n}`]: 'Pour un quotient, on soustrait les exposants.' })],
        pourquoi: `${b * q} ÷ ${b} = ${q} et ${m} − ${n} = ${m - n}.`, aide: AIDE_S, taille: 11 };
    },
    () => {
      const L = shuffle([['3 × 10^−4', '9 × 10^−5'], ['8 × 10^5', '2 × 10^6'], ['4,2 × 10^7', '4,5 × 10^7'], ['7 × 10^−3', '7 × 10^−2'], ['6,1 × 10^3', '9,9 × 10^2'], ['1,3 × 10^−6', '1,2 × 10^−6']]).slice(0, 2).map(p => (Math.random() < .5 ? p : [p[1], p[0]]));
      const cmp = ([a, b]) => { const x = MJ.Puis.lire(a).val, y = MJ.Puis.lire(b).val; return x.n * y.d < y.n * x.d ? '<' : '>'; };
      return { consigne: 'Compare avec < ou >.'.replace('<', '&lt;').replace('>.', '&gt;.'), html: L.map(([a, b], i) => `${a} {${i}} ${b}`).join('<br>'), trous: L.map(p => signeC(cmp(p))), etiquettes: ['<', '>'], pourquoi: 'On compare d’abord les puissances de 10, puis les nombres devant si elles sont égales.', taille: 3 };
    },
    () => {
      const m = M2(), k = pick([-5, -8, 9, 12]), a = `${String(m)[0]}.${String(m)[1]}`;
      return { consigne: 'Lis l’écran de la calculatrice.', html: `L’écran affiche <code class="fm-ecran">${a}E${k}</code><br>En écriture scientifique : {0}`, trous: [sci(`${a.replace('.', ',')} × 10^${ent(k)}`)], pourquoi: `E${ent(k)} veut dire « × 10^${ent(k)} ».`, aide: AIDE_S, taille: 11 };
    },
    () => ({
      consigne: 'Complète la définition.', html: `En écriture scientifique, un nombre s’écrit ${v('a')} × <span class="fm-pw">10<sup>${v('n')}</sup></span>.<br>Le nombre ${v('a')} a un seul chiffre {0} avant la {1}.<br>La puissance de 10 donne l’ordre de {2}.`,
      trous: [mot('non nul'), mot('virgule'), mot('grandeur')], etiquettes: shuffle(['non nul', 'virgule', 'grandeur', 'pair', 'fraction']), pourquoi: 'Le nombre devant est compris entre 1 et 10 (10 exclu).'
    }),
    () => {
      const [n, a] = pick([[5, 3], [3, 4], [2, 6], [5, 5]]), r = n * a;
      return { consigne: 'La colonie sur la balance.', html: `Une fourmilière compte ${n} × 10^5 fourmis. Une fourmi pèse environ ${a} × 10^−3 g.<br>Masse totale, en écriture scientifique : {0} g`, trous: [sci(scient(r, 2), {}, { unite: 'g' })], pourquoi: `${n} × ${a} = ${r} et 10^5 × 10^−3 = 10^2 : ${r} × 10^2 = ${scient(r, 2)} g.`, aide: AIDE_S, taille: 11 };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8), p4: () => tirer(P4, 8) };
  C.exosTous = { p1: P1, p2: P2, p3: P3, p4: P4 };   // toutes les questions, pour les vérifications
  C.exosForme = Q;
  C.aideSaisie = 'Tape ta réponse : un nombre, une puissance (2^5) ou un mot.';
})(window.MJ);
