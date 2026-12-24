/* Contenu du chapitre 12 de 4e « Puissances » (univers « L'Élevage des petits monstres »).
   Source : « [cours]Puissances » (Drive, 4e, chapitre 12), 3 parties :
   I. Puissances d'un nombre, II. Puissances de 10 (et préfixes), III. Notation scientifique.
   En 4e, il n'y a pas de formule sur les exposants : on revient toujours au sens de l'écriture, et l'exposant négatif ne concerne que 10.
   À charger après MJ.Puis (3e, chapitre 18), qui écrit les puissances (« 2^5 », H, T) et corrige les réponses tapées.
   MJ.Monst :
   - essaim(n) : n petits monstres rangés dans un enclos (SVG) ;
   - NURSERIE : nombres de monstres à obtenir et leurs écritures b^n ;
   - expr(texte), aFaire(jetons), faire(jetons, i), rendu(jetons) : calcul avec priorités, opération par opération ;
   - signes() : expressions dont on cherche le signe ;
   - TAILLES : objets et ordres de grandeur en mètres ;
   - le jeu de tri, les dominos et les questions du jeu de bulles. */
(function (MJ) {
  const { rand, pick, shuffle, frac } = MJ.U;
  const { H, P, ent, deci, scient, PREFIXES } = MJ.Puis;
  MJ.Puis.themes.push('monstres');     // 10^-3 devient 10⁻³ pendant la frappe

  /* ================= L'essaim : n monstres dans un enclos ================= */
  function essaim(n) {
    const W = 440, HH = 200, k = Math.min(n, 1000), cols = Math.max(1, Math.ceil(Math.sqrt(k * W / HH))), rows = Math.ceil(k / cols), px = W / cols, py = HH / rows, t = Math.min(px, py, 74);
    let s = '';
    for (let i = 0; i < k; i++) {
      const r = Math.floor(i / cols), dans = r === rows - 1 ? k - r * cols : cols, x = 20 + (i % cols + .5 + (cols - dans) / 2) * px, y = 20 + (r + .5) * py;
      s += k > 300 ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(t * .4).toFixed(1)}"/>` : `<use href="#mn-mini" x="${(x - t * .46).toFixed(1)}" y="${(y - t * .46).toFixed(1)}" width="${(t * .92).toFixed(1)}" height="${(t * .92).toFixed(1)}"/>`;
    }
    return `<svg viewBox="0 0 480 240" class="mn-enclos" role="img" aria-label="${deci(n)} monstre${n > 1 ? 's' : ''}"><defs>${MJ.ART.monstres.mini}</defs><rect x="4" y="4" width="472" height="232" rx="26" fill="#d6f5d9" stroke="#2c2350" stroke-width="6"/><g fill="#23a75a">${s}</g></svg>`;
  }

  /* Nombre à obtenir et puissances possibles (nombre de petits de 2 à 10, au moins 2 nuits) ; fixe : nombre de petits imposé */
  const NURSERIE = [
    { n: 8, s: [[2, 3]] }, { n: 16, s: [[2, 4], [4, 2]] }, { n: 32, s: [[2, 5]] }, { n: 9, s: [[3, 2]] }, { n: 27, s: [[3, 3]] }, { n: 81, s: [[3, 4], [9, 2]] },
    { n: 25, s: [[5, 2]] }, { n: 36, s: [[6, 2]] }, { n: 49, s: [[7, 2]] }, { n: 64, s: [[2, 6], [4, 3], [8, 2]] }, { n: 100, s: [[10, 2]] }, { n: 1000, s: [[10, 3]] }, { n: 125, s: [[5, 3]] },
    { n: 16, s: [[2, 4]], fixe: 2 }, { n: 81, s: [[3, 4]], fixe: 3 }, { n: 64, s: [[4, 3]], fixe: 4 }, { n: 64, s: [[2, 6]], fixe: 2 }
  ];

  /* ================= Calculs avec priorités =================
     expr('(7 − 9)^4 − 10') -> jetons : { t: 'n', v } nombre, { t: 'op', o } + − × ÷, { t: '^', e } exposant du jeton précédent, { t: '(' }, { t: ')' }. */
  function expr(s) {
    const J = [];
    (s.match(/\(−\d+\)|\d+|\^\d+|[()+−×÷]/g) || []).forEach(m => {
      if (/^\(−/.test(m)) J.push({ t: 'n', v: -Number(m.slice(2, -1)) });
      else if (/^\d/.test(m)) J.push({ t: 'n', v: Number(m) });
      else if (m[0] === '^') J.push({ t: '^', e: Number(m.slice(1)) });
      else J.push(/[()]/.test(m) ? { t: m } : { t: 'op', o: m });
    });
    return J;
  }
  const rang = j => (j.t === '^' ? 0 : j.o === '×' || j.o === '÷' ? 1 : 2);
  const estOp = j => j.t === '^' || j.t === 'op';
  /* Indices des opérations que l'on peut faire maintenant : dans les parenthèses d'abord, puis puissances, × et ÷, + et − */
  function aFaire(J) {
    const a = J.findIndex(j => j.t === '('), b = J.findIndex(j => j.t === ')');
    const L = J.map((j, i) => i).filter(i => estOp(J[i]) && (a < 0 || (i > a && i < b)));
    if (!L.length) return [];
    const r = Math.min(...L.map(i => rang(J[i]))), M = L.filter(i => rang(J[i]) === r);
    return r === 0 ? M : M.slice(0, 1);     // plusieurs puissances : l'ordre est libre
  }
  const calc = (a, o, b) => ({ '+': a + b, '−': a - b, '×': a * b, '÷': a / b })[o];
  const resultat = (J, i) => (J[i].t === '^' ? J[i - 1].v ** J[i].e : calc(J[i - 1].v, J[i].o, J[i + 1].v));
  /* Fait l'opération i et enlève les parenthèses devenues inutiles */
  function faire(J, i) {
    const K = J.slice(), v = resultat(J, i);
    if (J[i].t === '^') K.splice(i - 1, 2, { t: 'n', v }); else K.splice(i - 1, 3, { t: 'n', v });
    const a = K.findIndex(j => j.t === '(');
    if (a >= 0 && K[a + 2] && K[a + 2].t === ')') K.splice(a, 3, K[a + 1]);
    return K;
  }
  /* Un nombre négatif prend des parenthèses après un signe ou sous un exposant */
  const nombre = (J, i) => { const v = J[i].v; return v < 0 && ((i && J[i - 1].t === 'op') || (J[i + 1] && J[i + 1].t === '^')) ? `(${ent(v)})` : ent(v); };
  const texteOp = (J, i) => (J[i].t === '^' ? `${nombre(J, i - 1)}^${J[i].e}` : `${nombre(J, i - 1)} ${J[i].o} ${nombre(J, i + 1)}`);
  const texte = J => J.map((j, i) => (j.t === 'n' ? nombre(J, i) : j.t === '^' ? `^${j.e}` : j.t === 'op' ? ` ${j.o} ` : j.t)).join('');
  /* Résultats faux probables, avec leur explication */
  function erreurs(J, i) {
    const r = resultat(J, i), j = J[i], a = J[i - 1].v, L = [];
    if (j.t === '^') {
      const e = j.e, prod = Array(e).fill(a < 0 ? `(${ent(a)})` : a).join(' × ');
      const why = e === 0 ? 'Un nombre non nul exposant 0 vaut 1.' : `${P(a, e)} = ${prod} : il y a ${e} facteurs, on ne multiplie pas par ${e}.`;
      if (e === 0) L.push([0, why], [a, why], [10, why]);
      else L.push([a * e, why], [-r, a < 0 ? `Compte les facteurs négatifs : ${prod}.` : `${a} est positif : le résultat aussi.`], [a ** (e - 1) * (e === 2 ? 10 : 1), why], [a + e, why]);
    } else {
      const b = J[i + 1].v, why = 'Refais ce calcul de tête, en faisant attention au signe.';
      if (r < 0 || a < 0 || b < 0) L.push([-r, why]);
      L.push([j.o === '+' ? a - b : j.o === '−' ? a + b : r + a, why], [r + (Math.abs(r) > 9 ? 10 : 2), why], [r - 1, why], [r + 1, why]);
    }
    return L.filter(([v], k) => v !== r && !Object.is(v, -0) && L.findIndex(x => x[0] === v) === k).slice(0, 3);
  }
  const REPAS = ['7 + 2 × 3^2', '(7 − 9)^4 − 10', '50 − 3 × 2^4', '(5 − 8)^2 + 4^0', '5 × 2^3 − 7', '(5 × 2)^3 − 7', '4 − (−3)^2 × 2', '6^2 − 2^4', '4 + 3 × 10^2', '(1 + 2)^3 − 20', '10 − 2 × 3^2', '(6 − 4)^5 + 1', '100 − 4 × 5^2', '3^2 + 4^2', '(4 − 5)^7 + 6', '2 × (3 + 1)^2'];

  /* ================= Signe d'une expression ================= */
  const PAIR = n => `${n} facteurs négatifs, un nombre pair : le résultat est positif`, IMPAIR = n => `${n} facteurs négatifs, un nombre impair : le résultat est négatif`;
  const SIGNES = [
    () => { const a = rand(2, 9), n = pick([2, 4, 6, 8]); return { e: P(-a, n), pos: true, why: PAIR(n) }; },
    () => { const a = rand(2, 9), n = pick([3, 5, 7, 9]); return { e: P(-a, n), pos: false, why: IMPAIR(n) }; },
    () => { const a = rand(2, 9), n = pick([2, 4, 6]); return { e: `−${a}^${n}`, pos: false, why: `sans parenthèses, seul ${a} est à la puissance ${n} : on calcule ${a}^${n}, puis on met le signe −` }; },
    () => { const n = rand(1, 9); return { e: `10^−${n}`, pos: true, why: `c’est 1 ÷ 10^${n}, un nombre très proche de 0 mais positif` }; },
    () => { const n = pick([10, 15, 20, 27, 100, 101]); return { e: `(−1)^${n}`, pos: n % 2 === 0, why: n % 2 ? IMPAIR(n) : PAIR(n) }; },
    () => { const a = rand(2, 9); return { e: `(−${a})^0`, pos: true, why: 'un nombre non nul exposant 0 vaut 1' }; },
    () => { const n = rand(2, 6); return { e: `−10^${n}`, pos: false, why: `c’est l’opposé de ${deci(1, n)}` }; },
    () => { const a = rand(2, 9), n = rand(2, 7); return { e: `${a}^${n}`, pos: true, why: 'tous les facteurs sont positifs' }; }
  ];
  let sacS = [];
  const signes = () => { if (!sacS.length) sacS = shuffle(SIGNES); return sacS.pop()(); };

  /* ================= Ordres de grandeur en mètres : [nom, émoji, mesure, exposant, explication] ================= */
  const TAILLES = [
    ['Un atome', '⚛️', '0,1 nm', -10, '0,1 × 10^−9 m = 10^−10 m'], ['Un virus', '🦠', '100 nm', -7, '100 × 10^−9 m = 10^−7 m'], ['Une bactérie', '🧫', '1 µm', -6, '« micro » veut dire 10^−6'], ['Un cheveu (épaisseur)', '💇', '0,1 mm', -4, '0,000 1 m = 10^−4 m'],
    ['Un grain de sable', '🏖️', '1 mm', -3, '« milli » veut dire 10^−3'], ['Une fourmi', '🐜', '1 cm', -2, '1 cm = 0,01 m = 10^−2 m'], ['Une souris', '🐁', '10 cm', -1, '10 cm = 0,1 m = 10^−1 m'], ['Un bébé monstre', 'bebe', '1 m', 0, '1 = 10^0'],
    ['Une maison', '🏠', '10 m', 1, '10 = 10^1'], ['Un terrain de foot', '⚽', '100 m', 2, '100 = 10^2'], ['Un grand pont', '🌉', '1 km', 3, '« kilo » veut dire 10^3'], ['Un avion (altitude)', '✈️', '10 km', 4, '10 × 1 000 m = 10^4 m'],
    ['La France', '🗺️', '1 000 km', 6, '1 000 × 1 000 m = 10^6 m'], ['La Terre (diamètre)', '🌍', '10 000 km', 7, '10 000 × 1 000 m = 10^7 m'], ['Le Soleil (diamètre)', '☀️', '1 million de km', 9, '10^6 × 1 000 m = 10^9 m']
  ].map(([nom, img, mesure, x, why]) => ({ nom, img, mesure, x, why }));

  MJ.Monst = { essaim, NURSERIE, expr, aFaire, faire, resultat, erreurs, texte, texteOp, nombre, estOp, REPAS, SIGNES, signes, TAILLES };

  const C = {};
  C.touches = [{ texte: 'exposant ^', ajoute: '^' }, { texte: '× 10^', ajoute: ' × 10^' }, { texte: '−', ajoute: '−' }];

  /* ================= Glisser-déposer : le pèse-monstre (notation scientifique ou pas) ================= */
  C.triCategories = [
    { id: 'gros', label: 'trop gros', hint: 'nombre devant : 10 ou plus' },
    { id: 'ok', label: 'parfait', hint: 'notation scientifique' },
    { id: 'petit', label: 'trop petit', hint: 'nombre devant : moins de 1' }
  ];
  const ITEMS = {                                     // [écriture, notation scientifique]
    gros: [['56 × 10^3', '5,6 × 10^4'], ['12 × 10^3', '1,2 × 10^4'], ['10 × 10^6', '1 × 10^7'], ['450 × 10^2', '4,5 × 10^4'], ['32 × 10^−5', '3,2 × 10^−4'], ['25,3 × 10^4', '2,53 × 10^5'], ['725 × 10^4', '7,25 × 10^6']],
    ok: [['4,5 × 10^7', ''], ['1 × 10^−6', ''], ['9,99 × 10^4', ''], ['7,2 × 10^−4', ''], ['3 × 10^8', ''], ['6,02 × 10^3', ''], ['5 × 10^−1', '']],
    petit: [['0,8 × 10^−2', '8 × 10^−3'], ['0,6 × 10^4', '6 × 10^3'], ['0,45 × 10^6', '4,5 × 10^5'], ['0,1 × 10^3', '1 × 10^2'], ['0,07 × 10^5', '7 × 10^3'], ['0,9 × 10^9', '9 × 10^8'], ['0,32 × 10^−3', '3,2 × 10^−4']]
  };
  C.triTous = ITEMS;
  C.triItems = function (count = 12) {
    const items = [];
    Object.keys(ITEMS).forEach(cat => shuffle(ITEMS[cat]).slice(0, 4).forEach(([t, res]) => items.push({ cat, t, res, html: `<span class="mn-piece">${H(t)}</span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => H(it.cat === 'ok' ? `${it.t} : un seul chiffre non nul avant la virgule, c’est parfait.` : `${it.t} = ${it.res} : le nombre devant doit avoir un seul chiffre non nul avant la virgule.`);
  C.triTextes = {
    titre: 'Pesée terminée !', parfait: 'Aucune erreur : quelle balance de précision !', reste: 'Étiquettes', unite: 'étiquette',
    consigne: 'Regarde le nombre devant la puissance de 10, puis glisse l’étiquette sur le bon plateau.', choisir: 'Choisis maintenant un plateau.', rate: 'Pas ce plateau !', nomCible: 'Plateau'
  };

  /* ================= Dominos : un même nombre, plusieurs écritures ================= */
  const f1 = d => ({ html: frac(1, d) });
  const FAMILLES = [
    ['2^3', '8', '2 × 2 × 2'], ['5^2', '25', '5 × 5'], ['2^5', '32', '8 × 4'], ['3^4', '81', '9 × 9'], ['10^3', '1 000', 'kilo'], ['10^6', '1 million', 'méga'], ['10^9', '1 milliard', 'giga'],
    ['10^−3', '0,001', 'milli'], ['10^−6', '0,000 001', 'micro'], ['10^−2', '0,01', f1(100)], ['10^−1', '0,1', f1(10)], ['7^0', '1', '1^7'], ['(−3)^2', '9', '3 × 3'], ['−3^2', '−9', '−(3 × 3)'], ['(−2)^3', '−8', '4 × (−2)'],
    ['10^4', '10 000', '100 × 100'], ['10^5', '100 000', '10^2 × 10^3'], ['4,5 × 10^3', '4 500', '45 × 100'], ['5,2 × 10^−2', '0,052', '5,2 ÷ 100']
  ];
  const dom = t => ({ html: `<span class="mn-dom">${t.html || H(t)}</span>` });
  C.FAMILLES = FAMILLES;   // pour les vérifications
  C.dominos = function (nb = 8, intrus = 2) {
    const E = shuffle(FAMILLES.map((f, i) => ({ i, t: shuffle(f) })));
    const chaine = E.slice(0, nb + 2), autres = E.slice(nb + 2, nb + 2 + intrus), dominos = [];
    for (let k = 0; k <= nb; k++) dominos.push({ g: dom(chaine[k].t[1]), d: dom(chaine[k + 1].t[0]), vg: chaine[k].i, vd: chaine[k + 1].i });
    const pieges = autres.map(f => { const c = pick(chaine.slice(2)); return { g: dom(f.t[0]), d: dom(c.t[2]), vg: f.i, vd: c.i, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: nb };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est égale à la moitié qui l’attend.',
    faux: 'Ces deux moitiés ne désignent pas le même nombre : écris les facteurs un par un, ou compte les zéros.'
  };

  /* ================= Jeu de bulles ================= */
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: H(bon), good: true }];
    for (const f of shuffle(faux.map(String))) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: H(f), good: false }); } }
    return shuffle(out);
  };
  const B = (q, bon, faux, why) => ({ q: H(q), why: H(why), choices: choix(String(bon), faux) });
  const QB = [
    () => { const [b, n] = pick([[2, 3], [2, 4], [2, 5], [3, 3], [4, 2], [5, 2], [6, 2], [10, 3]]), r = b ** n;
      return B(`${b}^${n} = ?`, deci(r), [b * n, deci(b ** (n - 1)), b + n, deci(b ** (n + 1))], `${b}^${n} = ${Array(n).fill(b).join(' × ')} = ${deci(r)}.`); },
    () => { const a = rand(3, 9), par = Math.random() < .5;
      return B(`${par ? `(−${a})` : `−${a}`}^2 = ?`, par ? a * a : `−${a * a}`, [par ? `−${a * a}` : a * a, 2 * a, `−${2 * a}`], par ? `(−${a}) × (−${a}) = ${a * a}.` : `Sans parenthèses, −${a}^2 = −(${a} × ${a}) = −${a * a}.`); },
    () => { const a = pick([3, 5, 8, 12, 17]); return B(`${a}^0 = ?`, 1, [0, a, 10], 'Un nombre non nul exposant 0 vaut 1.'); },
    () => { const [a, r, n] = pick([['0,1', '0,01', 2], ['0,1', '0,001', 3], ['0,2', '0,04', 2], ['0,3', '0,09', 2], ['0,5', '0,25', 2]]), d = a[2];
      return B(`${a}^${n} = ?`, r, [`0,${d ** n}`, `0,${d * n}`, deci(d ** n), `0,000${d ** n}`].filter(x => x.replace(/\s/g, '') !== r), `${Array(n).fill(a).join(' × ')} = ${r}.`); },
    () => { const [a, b, c] = pick([[2, 3, 2], [1, 2, 3], [5, 2, 2], [10, 2, 3], [4, 3, 2], [3, 5, 2]]), n = b ** c;
      return B(`${a} + ${b}^${c} = ?`, a + n, [deci((a + b) ** c), a + b * c, a * n].filter(x => x !== a + n), `La puissance d’abord : ${a} + ${n} = ${a + n}.`); },
    () => { const [a, b, c] = pick([[2, 3, 2], [3, 2, 3], [5, 2, 2], [2, 5, 2], [4, 10, 2]]), n = b ** c;
      return B(`${a} × ${b}^${c} = ?`, a * n, [deci((a * b) ** c), a * b * c, a + n].filter(x => x !== a * n), `La puissance d’abord : ${a} × ${n} = ${a * n}.`); },
    () => { const n = rand(2, 5); return B(`10^−${n} = ?`, deci(1, -n), [deci(1, -n - 1), deci(1, -n + 1), `−${deci(1, n)}`, deci(1, n)], `Le 1 est au ${n}e rang après la virgule : 10^−${n} = ${deci(1, -n)}.`); },
    () => { const m = rand(2, 4), n = rand(2, 4); return B(`10^${m} × 10^${n}`, `10^${m + n}`, [`10^${m * n}`, `100^${m + n}`, `10^${m + n + 1}`, `10^${m + n - 1}`].filter(x => x !== `10^${m + n}`), `${m} facteurs 10, puis ${n} facteurs 10 : cela fait ${m + n} facteurs.`); },
    () => { const n = rand(2, 4), d = rand(1, 4); return B(`10^${n + d} ÷ 10^${n}`, `10^${d}`, [`10^${n + n + d}`, `1^${d}`, `10^${d + 1}`, `10^−${d}`], `${deci(1, n + d)} ÷ ${deci(1, n)} = ${deci(1, d)}.`); },
    () => { const m = pick([12, 25, 34, 45, 62, 78]), n = rand(2, 4), t = deci(m, -1); return B(`${t} × 10^${n} = ?`, deci(m, n - 1), [deci(m, n), deci(m, n - 2), deci(m, -n - 1)], `La virgule se place ${n} rangs plus à droite : ${deci(m, n - 1)}.`); },
    () => { const [nom, , e] = pick(PREFIXES); return B(`${nom} = ?`, P(10, e), PREFIXES.map(p => P(10, p[2])).filter(x => x !== P(10, e)), `${nom} correspond à ${P(10, e)}.`); },
    () => { const m = pick([12, 25, 34, 45, 62, 78]), e = pick([2, 3, 4, -4, -5]); return B(`Notation scientifique de<br>${deci(m, e)}`, scient(m, e), [`${m} × 10^${ent(e)}`, scient(m, e + 1), scient(m, e - 1), scient(m, -e - 2)], `${deci(m, e)} = ${scient(m, e)}.`); },
    () => { const a = rand(2, 5), b = a + rand(2, 4), e = rand(4, 8), bon = `${a} × 10^${e}`; return B('Le plus grand ?', bon, [`${b} × 10^${e - 1}`, `${a - 1} × 10^${e}`, `${b} × 10^−${e}`], `On compare d’abord les exposants : ${e} est le plus grand, et ${a} > ${a - 1}.`.replace('>', '&gt;')); }
  ];
  let sac = [];
  C.QB = QB;   // pour les vérifications
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.bullesTextes = {
    titre: 'Les bulles de chewing-gum', intro: 'Les petits monstres font des bulles ! Une question s’affiche en haut : vise la bulle qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '🫧 Premier « pop ! »', perdu: 'Il y a du chewing-gum partout !', fini: 'Plus de chewing-gum !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch12'] = C;
})(window.MJ);
