/* Exercices (type A) du chapitre 6 de 5e « Utiliser le calcul littéral ».
   Un exercice par grande partie du cours. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi, aide?, taille? }
   Toutes les écritures correctes sont acceptées : 3x + 2 = 2 + 3x = 3*x+2 ; x ÷ 2 = x/2 = 0,5x ; x² = x^2 ;
   2,5 = 2.5 = 5/2 ; majuscules, accents et articles dans les mots.
   Quand on demande de simplifier ou de réduire, l'écriture doit aussi respecter les conventions du cours. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { nb, num } = MJ.Aff;
  const { expr, etapes, MOTIFS, AIDE_EXPR } = MJ.Lit;
  const C = MJ.CONTENT['5e/ch06'];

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
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const vraiFaux = v => mot(v ? ['vraie', 'vrai'] : ['fausse', 'faux']);
  const AIDE_SIMPLE = 'Écris sans signe × quand c’est possible, le nombre devant la lettre. Pour un carré, tape ² ou ^2.';
  const AIDE_REDUIRE = 'Écris l’expression réduite, par exemple 7x + 5. Pour un carré, tape ² ou ^2.';

  /* ================= Partie I : produire une expression littérale ================= */
  const P1 = [
    () => {
      const [txt, e, why, msgs] = pick([
        ['Le double de x', '2x', 'Le double, c’est 2 × x = 2x (ou x + x).', { 'x^2': 'x² est le carré de x (x × x), pas le double.', 'x+2': 'x + 2, c’est « x plus 2 », pas le double.' }],
        ['Le triple de x', '3x', 'Le triple, c’est 3 × x = 3x.', { 'x^3': 'x³ est le cube de x.', 'x+3': 'x + 3, c’est « x plus 3 ».' }],
        ['Le quadruple de x', '4x', 'Le quadruple, c’est 4 × x = 4x.', { 'x+4': 'x + 4, c’est « x plus 4 ».' }],
        ['La moitié de x', 'x/2', 'La moitié de x, c’est x ÷ 2 (ou 0,5x).', { '2x': '2x, c’est le double.' }],
        ['Le carré de x', 'x^2', 'Le carré de x, c’est x × x = x².', { '2x': '2x, c’est le double : x + x. Le carré, c’est x × x.' }],
        ['Le successeur de x', 'x+1', 'L’entier suivant, c’est x + 1.', { 'x-1': 'x − 1, c’est l’entier précédent.' }],
        ['Le prédécesseur de x', 'x-1', 'L’entier précédent, c’est x − 1.', { 'x+1': 'x + 1, c’est l’entier suivant.' }],
        ['Un multiple de 3', '3x', 'Un multiple de 3 s’écrit 3 × x avec x entier.', {}],
        ['La somme de x et de 7', 'x+7', 'Une somme, c’est une addition : x + 7.', { '7x': '7x, c’est le produit 7 × x.' }],
        ['Le produit de x par 7', '7x', 'Un produit, c’est une multiplication : 7 × x = 7x.', { 'x+7': 'x + 7, c’est une somme.' }]
      ]);
      return { consigne: 'Traduis avec la lettre x.', html: `${txt} : {0}`, trous: [expr(e, { msgs })], pourquoi: why, aide: AIDE_EXPR, taille: 9 };
    },
    () => {
      const parite = pick([true, false]);
      return {
        consigne: 'Complète avec une expression (n est un nombre entier).', html: `Un nombre ${parite ? 'pair' : 'impair'} s’écrit {0}.`,
        trous: [parite ? expr('2n', { msgs: { '2n+1': '2n + 1 est impair.' } }) : {
          rep: '2n + 1', check: s => {
            const ok = ['2n+1', '2n-1'].some(r => expr(r).check(s).ok);
            return ok ? { ok: true } : { ok: false, msg: expr('2n').check(s).ok ? '2n est pair : ajoute 1.' : '' };
          }
        }],
        pourquoi: parite ? 'Un nombre pair est un multiple de 2 : 2 × n.' : 'Un nombre impair, c’est un nombre pair plus 1 : 2n + 1.', aide: AIDE_EXPR, taille: 9
      };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 5), c = rand(1, 9);
      const forme = pick(['ajmul', 'mulaj']);
      if (forme === 'ajmul') {
        const ref = `${b}(x+${a})-${c}`;
        return { consigne: 'Écris l’expression obtenue avec le programme de calcul, en notant x le nombre choisi.', html: `« Choisir un nombre, lui ajouter ${a}, multiplier le résultat par ${b}, puis enlever ${c}. »<br>Expression : {0}`,
          trous: [expr(ref, { rep: `${b} × (x + ${a}) − ${c}`, msgs: { [`${b}x+${a}-${c}`]: 'Mets des parenthèses : c’est tout le résultat (x + ' + a + ') qu’on multiplie.', [`x+${a}*${b}-${c}`]: 'Mets des parenthèses : on multiplie le résultat x + ' + a + ', pas seulement ' + a + '.' } })],
          pourquoi: `x ⟶ x + ${a} ⟶ ${b} × (x + ${a}) ⟶ ${b} × (x + ${a}) − ${c}.`, aide: 'Tape par exemple 3(x + 2) − 6 ou 3*(x+2)-6.', taille: 14 };
      }
      return { consigne: 'Écris l’expression obtenue avec le programme de calcul.', html: `« Choisir un nombre x, le multiplier par ${b}, puis soustraire ${c}. »<br>Expression : {0}`,
        trous: [expr(`${b}x-${c}`, { msgs: { [`${b}(x-${c})`]: 'On multiplie d’abord x par ' + b + ', puis on soustrait : pas de parenthèses.' } })],
        pourquoi: `x ⟶ ${b} × x ⟶ ${b} × x − ${c} = ${b}x − ${c}.`, aide: AIDE_EXPR, taille: 12 };
    },
    () => {
      const [o1, p1, o2, p2] = pick([['cahier', 2.5, 'stylo', 1.2], ['croissant', 1.1, 'pain', 1.3], ['livre de sorts', 12, 'plume', 3.5], ['ticket de bus', 1.8, 'ticket de métro', 2.1]]);
      return { consigne: 'Écris le prix avec les lettres x et y.', html: `Un ${o1} coûte ${nb(p1)} € et un ${o2} coûte ${nb(p2)} €.<br>Prix de x ${o1}s et de y ${o2}s : {0} €`,
        trous: [expr(`${p1}x+${p2}y`, { msgs: { [`${p1 + p2}xy`]: 'On ne peut pas regrouper les x et les y : ce ne sont pas les mêmes objets.', [`${p1 + p2}x`]: 'Il y a deux sortes d’objets : x et y.' } })],
        pourquoi: `x objets à ${nb(p1)} € coûtent ${nb(p1)} × x, y objets à ${nb(p2)} € coûtent ${nb(p2)} × y : ${nb(p1)}x + ${nb(p2)}y.`, aide: AIDE_EXPR, taille: 12 };
    },
    () => {
      const type = pick(Object.keys(MOTIFS)), M = MOTIFS[type], k = rand(6, 12);
      return { consigne: 'Observe le motif qui grandit.', html: `${etapes(type, { cote: 12 })}Nombre de ${M.elt} à l’étape ${k} : {0}<br>Nombre de ${M.elt} à l’étape n : {1}`,
        trous: [num(M.f(k)), expr(M.expr.replace('−', '-'))],
        pourquoi: `On compte ${M.f(1)}, ${M.f(2)}, ${M.f(3)}… À l’étape n, il y a ${M.expr} ${M.elt} ; à l’étape ${k} : ${M.f(k)}.`, aide: 'Tape un nombre, puis une expression avec la lettre n (par exemple 2n + 1).', taille: 8 };
    },
    () => {
      const [txt, e, why] = pick([
        ['Le périmètre d’un carré de côté x', '4x', 'Le carré a 4 côtés de longueur x : x + x + x + x = 4x.'],
        ['L’aire d’un carré de côté x', 'x^2', 'Aire = côté × côté = x × x = x².'],
        ['Le périmètre d’un rectangle de longueur x et de largeur y', '2x+2y', 'P = x + y + x + y = 2x + 2y, ou 2(x + y).'],
        ['L’aire d’un rectangle de longueur x et de largeur y', 'xy', 'Aire = longueur × largeur = x × y = xy.'],
        ['Le périmètre d’un triangle équilatéral de côté x', '3x', 'Trois côtés égaux : 3 × x = 3x.']
      ]);
      return { consigne: 'Écris la formule avec les lettres.', html: `${txt} : {0}`, trous: [expr(e)], pourquoi: why, aide: AIDE_EXPR, taille: 10 };
    },
    () => ({
      consigne: 'Complète la définition.', html: 'Une expression {0} est une expression mathématique dans laquelle un ou plusieurs nombres sont désignés par des {1}.',
      trous: [mot(['littérale', 'litterale']), mot(['lettres', 'lettre'], { chiffres: 'Les chiffres servent à écrire les nombres connus.' })], etiquettes: ['littérale', 'numérique', 'lettres', 'chiffres'], pourquoi: '« Littéral » vient du latin littera, la lettre.'
    }),
    () => {
      const [e, rep, et] = pick([['3x + 1', 'triple', ['double', 'triple', 'carré', 'moitié']], ['2x − 5', 'double', ['double', 'triple', 'carré', 'moitié']], ['x² + 4', 'carré', ['double', 'cube', 'carré', 'quadruple']], ['4x + 3', 'quadruple', ['double', 'triple', 'quadruple', 'carré']], ['x³ − 1', 'cube', ['carré', 'cube', 'triple', 'double']]]);
      const verbe = e.includes('−') ? 'diminué' : 'augmenté';
      const k = e.split(/[+−]/)[1].trim();
      return { consigne: 'Complète la phrase.', html: `${e}, c’est le {0} de x, ${verbe} de ${k}.`, trous: [mot([rep])], etiquettes: et, pourquoi: `${e.split(' ')[0]} = ${{ triple: '3 × x', double: '2 × x', carré: 'x × x', quadruple: '4 × x', cube: 'x × x × x' }[rep]} : c’est le ${rep} de x.` };
    },
    () => {
      const age = rand(10, 14), d = rand(2, 6), f = rand(3, 10);
      return { consigne: 'Écris les âges avec la lettre x.', html: `Léa a x ans. Son frère a ${d} ans de plus qu’elle.<br>Âge du frère : {0} ; âge de Léa dans ${f} ans : {1}`,
        trous: [expr(`x+${d}`, { msgs: { [`${d}x`]: `${d}x, c’est ${d} fois l’âge de Léa.` } }), expr(`x+${f}`)],
        pourquoi: `« De plus » et « dans ${f} ans » : on ajoute. Frère : x + ${d} ; Léa dans ${f} ans : x + ${f}. Si x = ${age}, le frère a ${age + d} ans.`, aide: AIDE_EXPR, taille: 7 };
    }
  ];

  /* ================= Partie II : simplifier et réduire ================= */
  const P2 = [
    () => {
      const L = shuffle([
        () => { const k = rand(2, 9); return [`${k} × x`, `${k}x`]; },
        () => { const k = rand(2, 9); return [`b × ${k}`, `${k}b`]; },
        () => ['1 × y', 'y'], () => ['0 × a', '0'], () => ['a × b', 'ab'],
        () => ['c × c × c', 'c^3'], () => ['x × x', 'x^2'],
        () => { const k = rand(2, 7); return [`${k} × (x + 1)`, `${k}(x+1)`]; },
        () => ['2 × π × r', '2πr'], () => ['π × r × r', 'πr^2']
      ]).slice(0, 2).map(g => g());
      return { consigne: 'Simplifie l’écriture (supprime les signes × inutiles).', html: `${L[0][0]} = {0}<br>${L[1][0]} = {1}`,
        trous: L.map(([, r]) => expr(r, { forme: 'simple' })), pourquoi: L.map(([q, r]) => `${q} = ${MJ.Lit.joli(r)}`).join(' ; ') + '. Le nombre se place devant la lettre, a × a = a².', aide: AIDE_SIMPLE, taille: 6 };
    },
    () => {
      const a = rand(2, 6), b = rand(2, 5);
      const v = pick(['x', 'x', 'y']);
      return { consigne: 'Simplifie au maximum.', html: `${a}${v} × ${b}${v} = {0}`, trous: [expr(`${a * b}${v}^2`, { forme: 'simple', msgs: { [`${a * b}${v}`]: `Il manque le carré : ${v} × ${v} = ${v}².`, [`${a + b}${v}^2`]: 'Dans un produit, on multiplie les nombres entre eux.' } })],
        pourquoi: `${a}${v} × ${b}${v} = ${a} × ${b} × ${v} × ${v} = ${a * b}${v}².`, aide: AIDE_SIMPLE, taille: 6 };
    },
    () => {
      const a = rand(2, 12), b = rand(2, 9);
      const moins = Math.random() < .4 && a > b;
      const v = pick(['x', 'x', 'y']);
      const r = moins ? a - b : a + b, rv = r === 1 ? v : `${r}${v}`;
      return { consigne: 'Réduis l’expression.', html: `${a}${v} ${moins ? '−' : '+'} ${b}${v} = {0}`, trous: [expr(rv, { forme: 'reduite', msgs: { [`${r}${v}^2`]: `${v} + ${v} = 2${v}, pas ${v}² : on ajoute des ${v}, on ne les multiplie pas.`, [`${a * b}${v}`]: 'On additionne (ou soustrait) les nombres devant la lettre, on ne les multiplie pas.' } })],
        pourquoi: `${a}${v} ${moins ? '−' : '+'} ${b}${v} = (${a} ${moins ? '−' : '+'} ${b})${v} = ${rv}.`, aide: AIDE_REDUIRE, taille: 6 };
    },
    () => {
      const [a, b] = pick([[5.2, 3.4], [2.4, 2.1], [9.5, 3.5], [1.5, 2.5], [0.8, 1.7], [6.3, 2.8]]);
      const moins = a > b && Math.random() < .5;
      const r = Math.round((moins ? a - b : a + b) * 10) / 10;
      return { consigne: 'Réduis l’expression.', html: `${nb(a)}x ${moins ? '−' : '+'} ${nb(b)}x = {0}`, trous: [expr(`${r}x`, { forme: 'reduite' })],
        pourquoi: `${nb(a)}x ${moins ? '−' : '+'} ${nb(b)}x = (${nb(a)} ${moins ? '−' : '+'} ${nb(b)})x = ${nb(r)}x.`, aide: AIDE_REDUIRE, taille: 6 };
    },
    () => {
      const a = rand(2, 8), b = rand(2, 9), c = rand(2, 7), d = rand(1, 9);
      return { consigne: 'Réduis l’expression.', html: `${a}x + ${b} + ${c}x + ${d} = {0}`, trous: [expr(`${a + c}x+${b + d}`, { forme: 'reduite', msgs: { [`${a + b + c + d}x`]: `On ne peut pas additionner des x et des nombres seuls : ${a + c}x + ${b + d} ne se réduit pas plus.` } })],
        pourquoi: `${a}x + ${c}x + ${b} + ${d} = ${a + c}x + ${b + d}. On ne peut pas additionner ${a + c}x et ${b + d} !`, aide: AIDE_REDUIRE, taille: 9 };
    },
    () => {
      const a = rand(3, 9);
      const [q, r, why] = pick([[`${a}y + y`, `${a + 1}y`, `y = 1y, donc ${a}y + y = ${a + 1}y.`], [`${a}x − x`, `${a - 1}x`, `x = 1x, donc ${a}x − x = ${a - 1}x.`], [`x + x + x`, '3x', 'x + x + x = 3x (et pas x³).'], [`y + y`, '2y', 'y + y = 2y (et pas y²).']]);
      return { consigne: 'Réduis l’expression.', html: `${q} = {0}`, trous: [expr(r, { forme: 'reduite' })], pourquoi: why, aide: AIDE_REDUIRE, taille: 6 };
    },
    () => {
      const L = shuffle([['2 × a = 2a', true], ['3 × 5 = 35', false], ['a × a = 2a', false], ['x + x = x²', false], ['x + x = 2x', true], ['7x + 5 = 12x', false], ['1 × a = a', true], ['a × 3 = 3a', true], ['b × b × b = b³', true], ['4 × 0 × x = 4x', false]]).slice(0, 3);
      return { consigne: 'Ces égalités sont-elles vraies ou fausses ?', html: L.map(([e], i) => `${e} : {${i}}`).join('<br>'), trous: L.map(([, v]) => vraiFaux(v)), etiquettes: ['vraie', 'fausse'],
        pourquoi: 'Rappels : 3 × 5 = 15 (pas de suppression du × entre deux nombres), a × a = a², x + x = 2x, et on ne peut pas additionner 7x et 5.' };
    },
    () => {
      const a = rand(3, 9), b = rand(2, 8);
      return { consigne: 'Complète en utilisant la distributivité.', html: `${a}x + ${b}x = ({0})x = {1}`, trous: [expr(`${a}+${b}`, { rep: `${a} + ${b}` }), expr(`${a + b}x`, { forme: 'reduite' })],
        pourquoi: `ax + bx = (a + b)x : ${a}x + ${b}x = (${a} + ${b})x = ${a + b}x.`, aide: 'Tape une somme (3 + 5) ou un nombre, puis l’expression réduite.', taille: 6 };
    },
    () => {
      const a = rand(2, 5), b = rand(2, 4), c = rand(2, 6);
      return { consigne: 'Réduis l’expression.', html: `${a}x² + ${c}x + ${b}x² = {0}`, trous: [expr(`${a + b}x^2+${c}x`, { forme: 'reduite', msgs: { [`${a + b + c}x^2`]: 'x² et x ne sont pas de la même famille.', [`${a + b + c}x`]: 'x² et x ne sont pas de la même famille.' } })],
        pourquoi: `On regroupe les x² entre eux : ${a}x² + ${b}x² = ${a + b}x², et ${c}x reste seul : ${a + b}x² + ${c}x.`, aide: AIDE_REDUIRE, taille: 9 };
    }
  ];

  /* ================= Partie III : substituer et tester une égalité ================= */
  const P3 = [
    () => {
      const a = rand(2, 6), b = rand(2, 6), x = rand(1, 6), y = rand(1, 6);
      return { consigne: 'Calcule.', html: `A = ${a}x + ${b}y pour x = ${x} et y = ${y}.<br>A = {0}`, trous: [num(a * x + b * y, { [(a + b) * (x + y)]: 'Fais les multiplications d’abord.' })],
        pourquoi: `A = ${a} × ${x} + ${b} × ${y} = ${a * x} + ${b * y} = ${a * x + b * y}.` };
    },
    () => {
      const a = rand(2, 4), b = rand(1, 9), x = rand(2, 6);
      return { consigne: 'Calcule.', html: `B = ${a}x² + ${b} pour x = ${x}.<br>B = {0}`, trous: [num(a * x * x + b, { [a * x * 2 + b]: `Attention : ${x}² = ${x} × ${x} = ${x * x}, et pas ${x} × 2.`, [(a * x) ** 2 + b]: `On calcule ${x}² d’abord, puis on multiplie par ${a}.` })],
        pourquoi: `B = ${a} × ${x}² + ${b} = ${a} × ${x * x} + ${b} = ${a * x * x} + ${b} = ${a * x * x + b}.` };
    },
    () => {
      const a = rand(2, 6), b = rand(1, 5), x = pick([1.5, 2.5, 0.5, 3.5, 1.2]);
      const r = Math.round((a * x - b) * 100) / 100;
      return { consigne: 'Calcule.', html: `C = ${a}x − ${b} pour x = ${nb(x)}.<br>C = {0}`, trous: [num(r)], pourquoi: `C = ${a} × ${nb(x)} − ${b} = ${nb(a * x)} − ${b} = ${nb(r)}.` };
    },
    () => {
      const a = rand(2, 5), b = rand(1, 8), x = rand(3, 8);
      return { consigne: 'Calcule.', html: `D = ${a}(x + ${b}) pour x = ${x}.<br>D = {0}`, trous: [num(a * (x + b), { [a * x + b]: 'Les parenthèses passent avant : x + ' + b + ' = ' + (x + b) + '.' })],
        pourquoi: `D = ${a} × (${x} + ${b}) = ${a} × ${x + b} = ${a * (x + b)}.` };
    },
    () => {
      // ax + b = cx + d, vraie pour x0
      const x0 = rand(2, 6), a = rand(3, 7), c = rand(1, a - 1), b = rand(1, 6), d = (a - c) * x0 + b;
      const x = pick([x0, x0, x0 + 1, x0 - 1]);
      const g = a * x + b, dr = c * x + d;
      return { consigne: 'Teste l’égalité.', html: `${a}x + ${b} = ${c === 1 ? '' : c}x + ${d} pour x = ${x}.<br>Membre de gauche : {0} ; membre de droite : {1}<br>L’égalité est {2} pour x = ${x}.`,
        trous: [num(g), num(dr), vraiFaux(g === dr)], etiquettes: ['vraie', 'fausse'],
        pourquoi: `${a} × ${x} + ${b} = ${g} et ${c} × ${x} + ${d} = ${dr}. ${g === dr ? `${g} = ${dr} : l’égalité est vraie pour x = ${x}.` : `${g} ≠ ${dr} : l’égalité est fausse pour x = ${x}.`}`, taille: 6 };
    },
    () => {
      const [g, d, x, ok] = pick([['4 + 3x', '7x', 2, false], ['x + x', 'x²', 3, false], ['2x + 3x', '5x', 2, true], ['3x + 4', '7x', 3, false], ['x × x', '2x', 5, false], ['x + 5', '5x', 3, false]]);
      const vg = MJ.Lit.valeurDe(g, { x, a: x }), vd = MJ.Lit.valeurDe(d, { x, a: x });
      const l = g.includes('a') ? 'a' : 'x';
      return { consigne: 'Calcule puis conclus.', html: `Pour ${l} = ${x} : ${g} = {0} et ${d} = {1}.<br>Les expressions ${g} et ${d} sont-elles toujours égales ? {2}`,
        trous: [num(vg), num(vd), ok ? mot(['oui']) : mot(['non'], { oui: 'Pour ' + l + ' = ' + x + ', les deux valeurs sont différentes : c’est un contre-exemple.' })], etiquettes: ['oui', 'non'],
        pourquoi: ok ? `${g} = ${d} en réduisant : elles sont toujours égales.` : `${vg} ≠ ${vd} : ${l} = ${x} est un contre-exemple, les expressions ne sont pas toujours égales.`, taille: 5 };
    },
    () => ({
      consigne: 'Complète la démonstration.', html: 'Soit n un entier. Les deux entiers suivants sont n + 1 et n + 2.<br>n + (n + 1) + (n + 2) = {0} = 3 × ({1})<br>C’est donc toujours un multiple de 3.',
      trous: [expr('3n+3', { forme: 'reduite' }), expr('n+1')], pourquoi: 'n + n + n = 3n et 1 + 2 = 3 : la somme vaut 3n + 3 = 3 × (n + 1).', aide: 'Tape l’expression réduite (3n + …), puis ce qui est entre parenthèses.', taille: 7
    }),
    () => ({
      consigne: 'Complète le vocabulaire.', html: 'Dans une égalité, les deux {0} sont séparés par le signe =. Un exemple qui montre qu’une égalité n’est pas toujours vraie s’appelle un {1}.',
      trous: [mot(['membres', 'membre']), mot(['contre-exemple', 'contre exemple', 'contreexemple'])], etiquettes: ['membres', 'termes', 'contre-exemple', 'exemple'],
      pourquoi: 'Membre de gauche = membre de droite. Un seul contre-exemple suffit pour montrer qu’une égalité est fausse en général.'
    }),
    () => {
      const x0 = rand(2, 5), a = rand(3, 5), c = a - 1, b = rand(1, 5), d = x0 + b;
      const choix = shuffle([1, 2, 3, 4, 5, 6].filter(v => v !== x0)).slice(0, 3).concat(x0).sort((p, q) => p - q);
      return { consigne: 'Trouve la valeur qui rend l’égalité vraie.', html: `Parmi ${choix.join(', ')}, l’égalité ${a}x + ${b} = ${c}x + ${d} est vraie pour x = {0}`, trous: [num(x0)], etiquettes: choix.map(String),
        pourquoi: `Pour x = ${x0} : ${a} × ${x0} + ${b} = ${a * x0 + b} et ${c} × ${x0} + ${d} = ${c * x0 + d}.` };
    }
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8), p3: () => tirer(P3, 8) };
  C.aideSaisie = 'Tape ta réponse : un nombre (2,5), une expression (3x + 2, x² ou x^2) ou un mot.';
})(window.MJ);
