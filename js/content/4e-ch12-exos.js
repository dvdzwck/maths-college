/* Exercices (type A) du chapitre 12 de 4e « Puissances » : un exercice par grande partie du cours
   (I. Puissances d'un nombre, II. Puissances de 10, III. Notation scientifique).
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, pourquoi, aide?, taille? }
   Les puissances sont écrites « 2^5 » : la fonction Q les met en forme. Toutes les écritures correctes sont acceptées (voir MJ.Puis).
   Calculs simples, à faire de tête, sans formule sur les exposants. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const { H, T, P, v, ent, deci, scient, lire, val, dcm, pui, sci, PREFIXES } = MJ.Puis;
  const C = MJ.CONTENT['4e/ch12'];

  const mot = (...ok) => ({ rep: ok[0], check: s => ({ ok: ok.some(m => normTexte(m) === normTexte(s)) }) });
  const vraiFaux = x => (x ? mot('vraie', 'vrai') : mot('fausse', 'faux'));
  const signeC = s => ({ rep: s, check: t => ({ ok: t.trim() === s }) });
  const Q = q => ({ ...q, consigne: H(q.consigne), html: H(q.html), pourquoi: H(q.pourquoi || ''), etiquettes: q.etiquettes && q.etiquettes.map(T) });
  const tirer = (gens, n) => shuffle(gens).slice(0, n).map(g => Q(g()));
  const par = b => (b < 0 ? `(${ent(b)})` : b), produit = (b, n) => Array(n).fill(par(b)).join(' × ');
  const compare = (a, b) => { const x = lire(a).val, y = lire(b).val, g = x.n * y.d, d = y.n * x.d; return g < d ? -1 : g > d ? 1 : 0; };

  const AIDE_N = 'Tape un nombre.';
  const AIDE_P = 'Tape une puissance avec ^ : 2^5 devient 2⁵ et 10^−3 devient 10⁻³.';
  const AIDE_S = 'Tape par exemple 5,2 × 10^−4 (x ou * pour ×, ^ pour l’exposant).';

  /* ================= Partie I : puissances d'un nombre ================= */
  const P1 = [
    () => {
      const [b, n] = pick([[2, 3], [2, 4], [2, 5], [3, 3], [3, 4], [4, 2], [5, 3], [6, 2], [10, 4]]);
      return { consigne: 'Calcule.', html: `${b}^${n} = {0}`, trous: [val(deci(b ** n), { [b * n]: `${b}^${n} n’est pas ${b} × ${n} : c’est ${n} facteurs égaux à ${b}.` })], pourquoi: `${b}^${n} = ${produit(b, n)} = ${deci(b ** n)}.`, aide: AIDE_N };
    },
    () => {
      const b = pick([3, 5, 6, 7]), n = rand(3, 6), c = pick([-2, -4, -5]), m = rand(3, 4);
      return { consigne: 'Écris chaque produit avec une puissance.', html: `${produit(b, n)} = {0}<br>${produit(c, m)} = {1}`, trous: [pui(P(b, n)), pui(P(c, m))],
        pourquoi: `${n} facteurs égaux à ${b} : ${P(b, n)}. ${m} facteurs égaux à ${ent(c)} : ${P(c, m)}, avec des parenthèses.`, aide: AIDE_P, taille: 7 };
    },
    () => {
      const a = rand(2, 10);
      return { consigne: 'Attention aux parenthèses !', html: `(−${a})^2 = {0}<br>−${a}^2 = {1}`, trous: [val(a * a, { [-a * a]: `(−${a}) × (−${a}) est un produit de deux négatifs.` }), val(ent(-a * a), { [a * a]: `Sans parenthèses, seul ${a} est au carré.` })],
        pourquoi: `(−${a})^2 = (−${a}) × (−${a}) = ${a * a} et −${a}^2 = −(${a} × ${a}) = −${a * a}.`, aide: AIDE_N };
    },
    () => {
      const [b, n] = pick([[-2, 3], [-1, 6], [-3, 3], [-1, 15], [-2, 4], [-10, 3], [-4, 2]]), r = b ** n;
      return { consigne: 'Calcule. Pense au signe !', html: `${P(b, n)} = {0}`, trous: [val(deci(r), { [ent(-r)]: `Compte les facteurs négatifs : il y en a ${n}.`, [ent(b * n)]: `Il y a ${n} facteurs égaux à ${ent(b)} : on ne multiplie pas par ${n}.` })],
        pourquoi: `Il y a ${n} facteurs négatifs, un nombre ${n % 2 ? 'impair : le résultat est négatif' : 'pair : le résultat est positif'}. ${P(b, n)} = ${deci(r)}.`, aide: AIDE_N, taille: 7 };
    },
    () => {
      const [a, b, c] = shuffle([4, 6, 7, 9, 12, 17]);
      return { consigne: 'Utilise les conventions du cours.', html: `${a}^0 = {0}<br>${b}^1 = {1}<br>(−${c})^0 = {2}`, trous: [val(1, { 0: `${a}^0 vaut 1, pas 0.` }), val(b), val(1, { '-1': 'Avec les parenthèses, le résultat est 1.', 0: 'Un nombre non nul exposant 0 vaut 1.' })],
        pourquoi: 'Un nombre non nul exposant 0 vaut 1, et exposant 1 il ne change pas.', aide: AIDE_N };
    },
    () => {
      const [a, n, r] = pick([['0,1', 2, '0,01'], ['0,1', 3, '0,001'], ['0,2', 2, '0,04'], ['0,3', 2, '0,09'], ['0,2', 3, '0,008'], ['0,5', 2, '0,25']]), k = Number(a[2]) ** n;
      return { consigne: 'Calcule. Donne un nombre décimal.', html: `${a}^${n} = {0}`, trous: [dcm(r, { [`0,${k}`]: `Place bien la virgule : ${a} × ${a} = ${deci(Number(a[2]) ** 2, -2)}.` })], pourquoi: `${Array(n).fill(a).join(' × ')} = ${r}.`, aide: AIDE_N, taille: 7 };
    },
    () => {
      const [a, b, n] = pick([[2, 3, 3], [1, 2, 4], [3, 4, 2], [1, 3, 2], [2, 5, 2], [1, 2, 3], [5, 6, 2]]);
      return { consigne: 'Calcule. Donne une fraction.', html: `<span class="fm-pw">(${frac(a, b)})<sup>${n}</sup></span> = {0}`, trous: [val(`${a ** n}/${b ** n}`, { [`${a * n}/${b * n}`]: 'On multiplie la fraction par elle-même : il n’y a pas d’addition.', [`${a ** n}/${b}`]: 'Le dénominateur aussi est élevé à la puissance.', [`${a * n}/${b}`]: `L’exposant ${n} ne veut pas dire « fois ${n} ».` })],
        pourquoi: `${Array(n).fill(frac(a, b)).join(' × ')} = ${frac(a ** n, b ** n)}.`, aide: 'Tape une fraction comme 8/27.', taille: 6 };
    },
    () => {
      const [a, b, c, n] = pick([[7, 2, 3, 2], [4, 3, 10, 2], [5, 2, 2, 3], [1, 5, 2, 4], [10, 4, 5, 2]]), q = c ** n, r = a + b * q;
      return { consigne: 'La puissance passe en premier.', html: `${a} + ${b} × ${c}^${n} = ${a} + ${b} × {0} = {1}`, trous: [val(q, { [c * n]: `${c}^${n} n’est pas ${c} × ${n}.` }), val(r, { [(a + b) * q]: 'Fais la multiplication avant l’addition.' })], pourquoi: `${c}^${n} = ${q}, puis ${b} × ${q} = ${b * q}, et ${a} + ${b * q} = ${r}.`, aide: AIDE_N };
    },
    () => {
      const [a, b, c] = pick([[5, 2, 3], [2, 3, 2], [2, 5, 2], [3, 2, 3], [2, 10, 2]]), r1 = a * b ** c, r2 = (a * b) ** c;
      return { consigne: 'Avec ou sans parenthèses ?', html: `${a} × ${b}^${c} = {0}<br>(${a} × ${b})^${c} = {1}`, trous: [val(r1, { [r2]: `Sans parenthèses, seul ${b} est à la puissance ${c}.` }), val(deci(r2), { [r1]: `Calcule d’abord ${a} × ${b}.` })],
        pourquoi: `${a} × ${b ** c} = ${r1}, mais ${a * b}^${c} = ${deci(r2)}.`, aide: AIDE_N, taille: 6 };
    },
    () => {
      const [a, b, n, c] = pick([[7, 9, 4, 10], [5, 8, 2, 4], [2, 4, 3, 10], [3, 4, 5, 6], [1, 6, 2, 5]]), d = a - b, q = d ** n, r = q - c;
      return { consigne: 'Les parenthèses d’abord, puis la puissance.', html: `(${a} − ${b})^${n} − ${c} = (${ent(d)})^${n} − ${c} = {0} − ${c} = {1}`, trous: [val(ent(q), { [ent(-q)]: `Compte les facteurs négatifs : il y en a ${n}.` }), val(ent(r))], pourquoi: `${P(d, n)} = ${ent(q)} et ${ent(q)} − ${c} = ${ent(r)}.`, aide: AIDE_N };
    },
    () => {
      const [b, qui] = pick([[2, 'en 2'], [3, 'en 3']]), n = rand(10, 20), k = b === 2 ? 4 : 3;
      return { consigne: 'La nuit des monstres.', html: `Un monstre se divise ${qui} chaque nuit, et tous ses petits aussi.<br>Au départ, il est seul. Après ${k} nuits, il y a {0} monstres.<br>Après ${n} nuits, le nombre de monstres est la puissance {1}.`,
        trous: [val(b ** k, { [b * k]: `On multiplie par ${b} chaque nuit : ${produit(b, k)}.` }), pui(`${b}^${n}`)], pourquoi: `Chaque nuit, on multiplie par ${b} : ${b}^${k} = ${b ** k}, et ${b}^${n} après ${n} nuits.`, aide: 'Tape un nombre, puis une puissance avec ^ (par exemple 5^7).', taille: 6 };
    },
    () => ({
      consigne: 'Complète avec le vocabulaire du cours.', html: 'Dans 3^4, le nombre 4 est l’{0}.<br>3^4 est le {1} de 4 facteurs égaux à 3.<br>7^2 se lit « 7 au {2} » et 7^3 se lit « 7 au {3} ».',
      trous: [mot('exposant'), mot('produit'), mot('carré'), mot('cube')], etiquettes: shuffle(['exposant', 'produit', 'carré', 'cube', 'somme', 'double']), pourquoi: '3^4 = 3 × 3 × 3 × 3 se lit « 3 exposant 4 ».'
    }),
    () => {
      const L = shuffle([['2^5 = 2 × 5', false], ['3^4 = 81', true], ['(−1)^15 = −1', true], ['5^0 = 0', false], ['(−2)^4 = −16', false], ['−4^2 = −16', true], ['0,1^2 = 0,01', true], ['2 × 3^2 = 36', false]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: L.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: L.map(([, x]) => vraiFaux(x)), etiquettes: ['vraie', 'fausse'],
        pourquoi: L.map(([e]) => ({ '2^5 = 2 × 5': '2^5 = 32', '3^4 = 81': '3^4 = 9 × 9 = 81', '(−1)^15 = −1': '15 facteurs négatifs donnent un résultat négatif', '5^0 = 0': '5^0 = 1', '(−2)^4 = −16': '(−2)^4 = 16', '−4^2 = −16': '−4^2 = −(4 × 4)', '0,1^2 = 0,01': '0,1 × 0,1 = 0,01', '2 × 3^2 = 36': '2 × 3^2 = 2 × 9 = 18' })[e]).join(' ; ') + '.' };
    }
  ];

  /* ================= Partie II : puissances de 10 ================= */
  const zeros = n => `${n} facteur${n > 1 ? 's' : ''} 10`;
  const P2 = [
    () => {
      const n = rand(3, 6), k = rand(1, 5);
      return { consigne: 'Donne l’écriture décimale.', html: `10^${n} = {0}<br>10^−${k} = {1}`, trous: [dcm(deci(1, n), { [10 * n]: `10^${n}, c’est 1 suivi de ${n} zéros.` }), dcm(deci(1, -k), { [`−${deci(1, k)}`]: 'Un exposant négatif ne donne pas un nombre négatif.', [deci(1, -k - 1)]: `Compte ${k} zéro${k > 1 ? 's' : ''} en tout, celui des unités compris.` })],
        pourquoi: `10^${n} : 1 suivi de ${n} zéros. 10^−${k} : ${k} zéro${k > 1 ? 's' : ''} en tout, puis le 1.`, aide: AIDE_N, taille: 10 };
    },
    () => {
      const n = rand(4, 7), k = rand(2, 5);
      return { consigne: 'Écris avec une puissance de 10.', html: `${deci(1, n)} = {0}<br>${deci(1, -k)} = {1}`, trous: [pui(`10^${n}`), pui(`10^−${k}`, { [`10^${k}`]: 'Ce nombre est plus petit que 1 : l’exposant est négatif.', [`10^−${k - 1}`]: 'Compte tous les zéros, celui des unités compris.' })],
        pourquoi: `${n} zéros donnent 10^${n} ; le 1 est au ${k}e rang après la virgule, donc 10^−${k}.`, aide: AIDE_P, taille: 7 };
    },
    () => {
      const k = rand(2, 4);
      return { consigne: 'Un exposant négatif : quel nombre est-ce ?', html: `10^−${k} = ${frac(1, '{0}')} = {1}<br>Ce nombre est {2} et proche de 0.`, trous: [val(deci(1, k)), dcm(deci(1, -k), { [`−${deci(1, k)}`]: 'Un exposant négatif ne donne pas un nombre négatif.' }), mot('positif')],
        pourquoi: `10^−${k}, c’est 1 ÷ 10^${k} = 1 ÷ ${deci(1, k)} = ${deci(1, -k)}.`, aide: 'Tape deux nombres, puis « positif » ou « négatif ».', taille: 7 };
    },
    () => {
      const m = pick([32, 45, 64, 27, 81]), n = rand(2, 4), t = deci(m, -1);
      return { consigne: 'Donne l’écriture décimale.', html: `${t} × 10^${n} = {0}`, trous: [dcm(deci(m, n - 1), { [deci(m, n)]: `La virgule avance de ${n} rangs : le premier rang est pris par le ${m % 10}.` })], pourquoi: `La virgule se place ${n} rangs plus à droite : ${deci(m, n - 1)}.`, aide: AIDE_N, taille: 9 };
    },
    () => {
      const m = pick([27, 38, 451, 540, 6, 9]), n = rand(1, 3);
      return { consigne: 'Donne l’écriture décimale.', html: `${m} × 10^−${n} = {0}`, trous: [dcm(deci(m, -n), { [deci(m, n)]: `Multiplier par 10^−${n}, c’est diviser par 10^${n}.` })], pourquoi: `${m} ÷ ${deci(1, n)} = ${deci(m, -n)} : la virgule se place ${n} rang${n > 1 ? 's' : ''} plus à gauche.`, aide: AIDE_N, taille: 8 };
    },
    () => {
      const [m, e, n] = pick([[6, -3, 2], [5, -2, 4], [3, -2, 3], [12, -3, 2], [7, -1, 3]]);
      return { consigne: 'Donne l’écriture décimale.', html: `${deci(m, e)} × 10^${n} = {0}`, trous: [dcm(deci(m, e + n))], pourquoi: `La virgule se place ${n} rangs plus à droite : ${deci(m, e + n)}.`, aide: AIDE_N, taille: 8 };
    },
    () => {
      const m = rand(2, 4), n = rand(1, 4);
      return { consigne: 'Compte les facteurs 10.', html: `10^${m} × 10^${n} = ${deci(1, m)} × ${deci(1, n)} = {0}<br>Avec une seule puissance de 10 : {1}`, trous: [dcm(deci(1, m + n)), pui(`10^${m + n}`, { [`10^${m * n}`]: `Il y a ${zeros(m)}, puis ${zeros(n)}.` })],
        pourquoi: `${zeros(m)}, puis ${zeros(n)} : cela fait ${zeros(m + n)}, donc 10^${m + n}.`, aide: 'Tape un nombre, puis une puissance comme 10^5.', taille: 11 };
    },
    () => {
      const n = rand(1, 3), d = rand(2, 4);
      return { consigne: 'Reviens au sens de l’écriture.', html: `${frac(`10^${n + d}`, `10^${n}`)} = ${frac(deci(1, n + d), deci(1, n))} = {0}<br>Avec une puissance de 10 : {1}`, trous: [dcm(deci(1, d)), pui(`10^${d}`, { [`10^${2 * n + d}`]: `On divise par ${deci(1, n)} : il reste moins de zéros.` })],
        pourquoi: `${deci(1, n + d)} ÷ ${deci(1, n)} = ${deci(1, d)} = 10^${d}.`, aide: 'Tape un nombre, puis une puissance comme 10^4.', taille: 9 };
    },
    () => {
      const k = rand(1, 2), m = k + rand(2, 3);
      return { consigne: 'Reviens au sens de l’écriture.', html: `10^${m} × 10^−${k} = ${deci(1, m)} × ${deci(1, -k)} = {0}<br>Avec une puissance de 10 : {1}`, trous: [dcm(deci(1, m - k)), pui(`10^${m - k}`, { [`10^${m + k}`]: `Multiplier par ${deci(1, -k)}, c’est diviser par ${deci(1, k)}.` })],
        pourquoi: `Multiplier par ${deci(1, -k)}, c’est diviser par ${deci(1, k)} : on obtient ${deci(1, m - k)} = 10^${m - k}.`, aide: 'Tape un nombre, puis une puissance comme 10^3.', taille: 8 };
    },
    () => {
      const [m, n] = pick([[2, 3], [3, 2], [2, 2]]);
      return { consigne: 'Écris avec une seule puissance de 10.', html: `<span class="fm-pw">(10^${m})<sup>${n}</sup></span> = ${Array(n).fill(deci(1, m)).join(' × ')} = {0}`, trous: [pui(`10^${m * n}`, { [`10^${m + n}`]: `Compte les zéros : ${n} fois ${m} zéros.` })], pourquoi: `${n} fois ${m} zéros : ${m * n} zéros, donc 10^${m * n}.`, aide: AIDE_P, taille: 7 };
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
      const [t, k, u, e, b] = pick([['Une clé USB', 64, 'Go', 9, 'octets'], ['Une photo', 4, 'Mo', 6, 'octets'], ['Une bactérie', 2, 'µm', -6, 'm'], ['Une puce', 5, 'nm', -9, 'm'], ['Un acarien', 3, 'mm', -3, 'm'], ['Un trajet', 7, 'km', 3, 'm']]);
      return { consigne: 'Remplace le préfixe par une puissance de 10.', html: `${t} : ${k} ${u} = ${k} × {0} ${b}`, trous: [pui(P(10, e), { [P(10, -e)]: 'Regarde si le préfixe agrandit ou réduit l’unité.' })], pourquoi: `Le préfixe de « ${u} » correspond à ${P(10, e)}.`, aide: AIDE_P, taille: 6 };
    },
    () => {
      const m = pick([45, 32, 6, 8]), n = rand(2, 4), un = m < 10, t = un ? String(m) : deci(m, -1), r = deci(m, un ? n : n - 1);
      return { consigne: 'Trouve l’exposant qui manque.', html: `${t} × <span class="fm-pw">10<sup>?</sup></span> = ${r}<br>L’exposant caché est {0}`, trous: [val(n)], pourquoi: `De ${t} à ${r}, la virgule se place ${n} rangs plus à droite : ${t} × 10^${n}.`, aide: AIDE_N };
    }
  ];

  /* ================= Partie III : notation scientifique ================= */
  const M2 = () => pick([12, 15, 23, 34, 45, 52, 67, 72, 84, 96]);
  const enSci = (texte, m, e, detail) => ({ consigne: 'Donne la notation scientifique.', html: `${texte} = {0}`,
    trous: [sci(scient(m, e), { [scient(m, e + 1)]: 'Compte encore les rangs : la virgule s’est déplacée d’un rang de moins.', [scient(m, e - 1)]: 'Compte encore les rangs : la virgule s’est déplacée d’un rang de plus.', [scient(m, -e - 2 * (String(m).length - 1))]: 'Vérifie le signe de l’exposant : le nombre est-il plus grand ou plus petit que 1 ?' })],
    pourquoi: detail || `${texte} = ${scient(m, e)}.`, aide: AIDE_S, taille: 11 });
  const PLANETES = [['Mercure', '5,8 × 10^7'], ['Terre', '1,5 × 10^8'], ['Mars', '2,3 × 10^8'], ['Jupiter', '7,8 × 10^8'], ['Neptune', '4,5 × 10^9']];
  const P3 = [
    () => { const m = M2(), e = rand(2, 5); return enSci(deci(m, e), m, e); },
    () => { const un = Math.random() < .4, m = un ? rand(2, 9) : M2(), e = -rand(un ? 2 : 3, 5); return enSci(deci(m, e), m, e); },
    () => { const m = M2(), k = pick([3, 4, 5]); return enSci(`${m} × 10^${k}`, m, k, `${m} × 10^${k} = ${deci(m, k)} = ${scient(m, k)}.`); },
    () => { const a = rand(2, 9), k = pick([3, 4, 5]); return enSci(`0,${a} × 10^${k}`, a, k - 1, `0,${a} × 10^${k} = ${deci(a, k - 1)} = ${scient(a, k - 1)}.`); },
    () => {
      const L = shuffle([['4,5 × 10^7', true], ['12 × 10^3', false], ['0,8 × 10^−2', false], ['1 × 10^−6', true], ['10 × 10^6', false], ['7,03 × 10^−2', true], ['4,1 × 5^3', false]]).slice(0, 3);
      return { consigne: 'Est-ce une notation scientifique ?', html: L.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: L.map(([, x]) => mot(x ? 'oui' : 'non')), etiquettes: ['oui', 'non'], pourquoi: 'Il faut un seul chiffre non nul avant la virgule, multiplié par une puissance de 10.' };
    },
    () => {
      const m = M2(), e = rand(1, 4), k = -rand(2, 4), m2 = rand(2, 9);
      return { consigne: 'Donne l’écriture décimale.', html: `${scient(m, e)} = {0}<br>${scient(m2, k)} = {1}`, trous: [dcm(deci(m, e)), dcm(deci(m2, k))], pourquoi: `${scient(m, e)} = ${deci(m, e)} et ${scient(m2, k)} = ${deci(m2, k)}.`, aide: AIDE_N, taille: 10 };
    },
    () => {
      const L = shuffle([['3 × 10^−4', '9 × 10^−5'], ['8 × 10^5', '2 × 10^6'], ['4,2 × 10^7', '4,5 × 10^7'], ['7 × 10^−3', '7 × 10^−2'], ['6,1 × 10^3', '9,9 × 10^2'], ['1,3 × 10^−6', '1,2 × 10^−6']]).slice(0, 2).map(p => (Math.random() < .5 ? p : [p[1], p[0]]));
      return { consigne: 'Compare avec &lt; ou &gt;.', html: L.map(([a, b], i) => `${a} {${i}} ${b}`).join('<br>'), trous: L.map(([a, b]) => signeC(compare(a, b) < 0 ? '<' : '>')), etiquettes: ['<', '>'], pourquoi: 'On compare d’abord les exposants, puis les nombres devant si les exposants sont égaux.', taille: 3 };
    },
    () => {
      const L = shuffle(pick([['3,1 × 10^5', '9,8 × 10^−3', '2,7 × 10^5'], ['1,2 × 10^4', '8 × 10^3', '1,5 × 10^4'], ['5 × 10^−2', '6 × 10^−3', '2 × 10^1'], ['9 × 10^6', '1 × 10^7', '4 × 10^6']])), R = [...L].sort(compare);
      return { consigne: 'Range dans l’ordre croissant.', html: '{0} &lt; {1} &lt; {2}', trous: R.map(x => sci(x)), etiquettes: L, pourquoi: `${R.join(' &lt; ')} : on compare d’abord les exposants.`, taille: 9 };
    },
    () => {
      const L = shuffle(PLANETES).slice(0, 3), R = [...L].sort((a, b) => compare(a[1], b[1]));
      return { consigne: 'De la planète la plus proche du Soleil à la plus éloignée.', html: `Distance au Soleil, en kilomètres :<br>${L.map(([n, d]) => `${n} : ${d}`).join('<br>')}<br>{0}, puis {1}, puis {2}`, trous: R.map(([n]) => mot(n)), etiquettes: L.map(x => x[0]), pourquoi: `${R.map(x => x[1]).join(' &lt; ')}.` };
    },
    () => {
      const m = M2(), k = pick([-5, -8, 9, 12]), a = `${String(m)[0]}.${String(m)[1]}`;
      return { consigne: 'Lis l’écran de la calculatrice.', html: `L’écran affiche <code class="fm-ecran">${a}E${k}</code><br>En notation scientifique : {0}`, trous: [sci(`${a.replace('.', ',')} × 10^${ent(k)}`)], pourquoi: `E${ent(k)} veut dire « × 10^${ent(k)} ».`, aide: AIDE_S, taille: 11 };
    },
    () => ({
      consigne: 'Complète la définition.', html: `En notation scientifique, un nombre s’écrit ${v('a')} × <span class="fm-pw">10<sup>${v('n')}</sup></span>.<br>Le nombre ${v('a')} a un seul chiffre {0} avant la {1}.<br>Le nombre ${v('n')} est un nombre {2} relatif.`,
      trous: [mot('non nul'), mot('virgule'), mot('entier')], etiquettes: shuffle(['non nul', 'virgule', 'entier', 'pair', 'fraction']), pourquoi: 'Le nombre devant est compris entre 1 et 10 (10 exclu), et l’exposant est un entier positif, nul ou négatif.'
    }),
    () => {
      const [t, a, r] = pick([['Terre-Lune : 3,84 × 10^5 km', '3,84 × 10^5', '4 × 10^5'], ['Mars : 2,3 × 10^8 km du Soleil', '2,3 × 10^8', '2 × 10^8'], ['Jupiter : 7,8 × 10^8 km du Soleil', '7,8 × 10^8', '8 × 10^8'], ['Mercure : 5,8 × 10^7 km du Soleil', '5,8 × 10^7', '6 × 10^7']]);
      return { consigne: 'Donne un ordre de grandeur : arrondis le nombre devant à l’unité.', html: `${t}<br>${a} est proche de {0}`, trous: [sci(r)], pourquoi: `On arrondit le nombre devant : ${r}.`, aide: AIDE_S, taille: 10 };
    },
    () => {
      const [t, n, q] = pick([['Une bactérie mesure environ 10^−6 m et un atome 10^−10 m.<br>La bactérie est {0} fois plus grande que l’atome.', 4, '10^−6 ÷ 10^−10'], ['Une fourmi mesure environ 10^−2 m et un cheveu a une épaisseur de 10^−4 m.<br>La fourmi est {0} fois plus grande.', 2, '10^−2 ÷ 10^−4'], ['Une maison mesure environ 10^1 m et une fourmi 10^−2 m.<br>La maison est {0} fois plus grande que la fourmi.', 3, '10^1 ÷ 10^−2']]);
      const ref = lire(`10^${n}`);
      return { consigne: 'Combien de fois plus grand ?', html: t, trous: [{ rep: deci(1, n), check: s => { const L = lire(s); return L ? { ok: MJ.Puis.egal(L, ref) } : { ok: false, msg: 'Écris un nombre ou une puissance de 10.' }; } }], pourquoi: `D’un exposant à l’autre, il y a ${n} rangs : ${q} = 10^${n} = ${deci(1, n)}.`, aide: 'Tape un nombre ou une puissance de 10.', taille: 8 };
    },
    () => {
      const [p, g] = pick([[4, 8], [2, 6], [5, 10], [4, 2]]);
      return { consigne: 'La carte mémoire.', html: `1 Mo = 10^6 octets et 1 Go = 10^9 octets.<br>1 Go = {0} Mo<br>Une photo occupe ${p} Mo. Une carte de ${g} Go contient {1} photos.`, trous: [val('1 000', { 100: 'De 10^6 à 10^9, on multiplie par 10^3.' }), val(deci(g * 1000 / p))], pourquoi: `${g} Go = ${deci(g * 1000)} Mo, et ${deci(g * 1000)} ÷ ${p} = ${deci(g * 1000 / p)}.`, aide: AIDE_N, taille: 7 };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.exosTous = { p1: P1, p2: P2, p3: P3 };   // toutes les questions, pour les vérifications
  C.exosForme = Q;
  C.aideSaisie = 'Tape ta réponse : un nombre, une puissance (2^5) ou un mot.';
})(window.MJ);
