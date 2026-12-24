/* Exercices (type A) du chapitre 18 de 4e « Algorithmique et programmation » : un exercice par partie de la leçon de David
   (I. Algorithme et programme, II. Les boucles, III. Les variables, IV. Les instructions conditionnelles),
   avec les exemples et les exercices de la leçon : robot obéissant, touches fléchées, octogone et escalier, losange de Hugo,
   rosace, programme de calcul, spirale, prix du cinéma, piscine, pair ou impair, nombre secret.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Les nombres restent simples, pour le calcul de tête. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const S = MJ.Scr, K = MJ.Cond, M = MJ.Mars;
  const { fr, script, executer, num, coord, xi, yi } = S;
  const { v, inf, eg } = K;
  const { av, g, d, met, aj, rp, dire, app, rep, stylo, DRAP } = MJ.Dnb, { touche, ajx, ajy, dem } = M;
  const C = MJ.CONTENT['4e/ch18'];
  const mot = (...a) => S.mot(...a);
  const vrai = b => ({ ...S.vraiFaux(b), rep: b ? 'vrai' : 'faux' });

  const tirer = (gens, n) => { const out = []; let pool = []; while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); } return out; };
  const sc = (...listes) => `<div class="ro-q-script rov-scripts">${listes.map(b => `<div class="ar-defile">${script(b)}</div>`).join('')}</div>`;
  const it = n => `<i class="ro-var">${n}</i>`;
  const trou = k => `<b>{${k}}</b>`;
  const POLY = [[3, 'triangle équilatéral'], [4, 'carré'], [5, 'pentagone'], [6, 'hexagone'], [8, 'octogone']];
  const nomP = ([n, nom]) => nom + (n > 4 ? ' régulier' : '');
  const repP = ([n, nom]) => mot(n === 3 ? ['triangle équilatéral', 'triangle'] : n === 4 ? ['carré'] : [nom, `${nom} régulier`]);
  const interieur = n => (n === 4 ? {} : { [180 - 360 / n]: 'C’est l’angle intérieur : le lutin tourne de l’angle extérieur.' });
  const COORD = 'Des coordonnées s’écrivent (3 ; −2).';

  /* ================= Partie I : algorithme et programme ================= */
  const P1 = [
    () => ({ consigne: 'Complète les définitions.', html: 'Un {0} est une suite finie d’instructions à exécuter dans l’{1}.<br>Écrit dans un langage compris par une machine, comme Scratch, il devient un {2}.',
      trous: [mot(['algorithme']), mot(['ordre']), mot(['programme'])], etiquettes: shuffle(['algorithme', 'programme', 'ordre', 'événement', 'hasard']), pourquoi: 'L’ordre des instructions compte : si on le change, le résultat peut changer.', taille: 13 }),
    () => ({ consigne: 'Complète la définition.', html: `${sc([{ op: 'touche', t: 'espace' }])}Ce bloc est un {0} : il {1} l’exécution d’un programme.`,
      trous: [mot(['événement']), mot(['déclenche', 'lance', 'démarre'])], etiquettes: shuffle(['événement', 'déclenche', 'variable', 'répète', 'arrête']), pourquoi: 'Un clic sur le drapeau vert, une touche pressée ou un message reçu sont des événements.', taille: 13 }),
    () => { // les touches fléchées de la leçon
      const a = rand(4, 9), b = rand(1, 3), p = pick([5, 10]);
      return { consigne: 'Le rover est au point (0 ; 0). Pilote-le au clavier.', html: `${sc(touche('flèche droite', ajx(p)), touche('flèche gauche', ajx(-p)))}On appuie ${a} fois sur la flèche droite et ${b} fois sur la flèche gauche. Son abscisse est {0}.`, trous: [num(p * (a - b), { [p * (a + b)]: 'La flèche gauche fait reculer.', [a - b]: `Chaque appui déplace de ${p}.` })], pourquoi: `${a} × ${p} − ${b} × ${p} = ${p * (a - b)}.`, taille: 4 };
    },
    () => { // monter et avancer
      const a = rand(2, 6), b = rand(2, 6), p = 10;
      return { consigne: 'Le rover est au point (0 ; 0). Où va-t-il ?', html: `${sc(touche('flèche droite', ajx(p)), touche('flèche haut', ajy(p)))}On appuie ${a} fois sur la flèche droite et ${b} fois sur la flèche haut. Il arrive au point {0}.`, trous: [coord(a * p, b * p)], aide: COORD, pourquoi: `${xi} = ${a} × 10 = ${a * p} et ${yi} = ${b} × 10 = ${b * p}.`, taille: 9 };
    },
    () => { // compléter le programme d'une touche
      const [t, l, n] = pick([['flèche haut', 'y', 10], ['flèche bas', 'y', -10], ['flèche droite', 'x', 10], ['flèche gauche', 'x', -10]]), o = { 'flèche haut': 'monter', 'flèche bas': 'descendre', 'flèche droite': 'aller à droite', 'flèche gauche': 'aller à gauche' }[t];
      return { consigne: `Complète pour faire ${o} le rover de 10 pas.`, html: sc([{ op: 'touche', t }, { op: 'bloc', nom: `ajouter <b>{0}</b> à <b>{1}</b>` }]).replace('sb-moi', 'sb-mvt'), trous: [num(n, { [-n]: 'Attention au signe !' }), mot([l])], etiquettes: ['10', '−10', 'x', 'y'], pourquoi: `${l === 'x' ? 'L’abscisse x change quand on va à droite ou à gauche' : 'L’ordonnée y change quand on monte ou qu’on descend'} : on ajoute ${fr(n)}.`, taille: 4 };
    },
    () => { // suivre le lutin (exercice 1)
      const a = pick([50, 100, 150]), b = pick([50, 100]), c = pick([50, 100]);
      return { consigne: 'Suis le lutin. Il part du point (0 ; 0) et regarde vers la droite.', html: `${sc([av(a), g(90), av(b), d(90), av(c)])}À la fin, ses coordonnées sont {0}.`, trous: [coord(a + c, b)], aide: COORD, pourquoi: `Vers la droite : ${a} + ${c} = ${a + c}. Vers le haut : ${b}.`, taille: 10 };
    },
    () => { // l'ordre compte
      const a = pick([50, 100]), b = pick([20, 30, 40]);
      return { consigne: 'Mêmes blocs, autre ordre ! Le lutin part de (0 ; 0) et regarde vers la droite.', html: `${sc([av(a), g(90), av(b)], [g(90), av(a), av(b)])}Avec le premier programme, il arrive en {0}. Avec le second, il arrive en {1}.`, trous: [coord(a, b), coord(0, a + b)], aide: COORD, pourquoi: `Premier : ${a} pas à droite, puis ${b} pas vers le haut. Second : il tourne d’abord, puis monte de ${a} + ${b} = ${a + b} pas.`, taille: 9 };
    },
    () => { // le robot obéissant
      const n = rand(2, 6);
      return { consigne: 'Le robot obéissant ne connaît que « avancer de 1 pas » et « tourner d’un quart de tour à droite ».', html: `Pour un côté de ${n} pas, puis le virage, il faut {0} ordres. Pour le carré entier, il faut {1} ordres.`, trous: [num(n + 1, { [n]: 'N’oublie pas le virage.' }), num(4 * (n + 1), { [4 * n]: 'N’oublie pas les virages.' })], pourquoi: `${n} pas et 1 virage : ${n + 1} ordres. 4 × ${n + 1} = ${4 * (n + 1)}.`, taille: 4 };
    },
    () => { // direction après les virages
      const s = pick([d, g]), k = pick([1, 2, 3]), E = executer(Array(k).fill(s(90))), m = S.DIR[E.d].replace(/^vers (le |la )/, '');
      return { consigne: 'Le lutin regarde vers la droite au début.', html: `${sc(Array(k).fill(s(90)))}À la fin, il regarde vers {0}. S’est-il déplacé ? {1}`, trous: [mot({ haut: ['le haut', 'haut'], bas: ['le bas', 'bas'], droite: ['la droite', 'droite'], gauche: ['la gauche', 'gauche'] }[m]), mot(['non'])], etiquettes: ['le haut', 'le bas', 'la droite', 'la gauche', 'oui', 'non'], pourquoi: `Tourner change la direction, pas la position : il regarde ${S.DIR[E.d]}.`, taille: 10 };
    }
  ];

  /* ================= Partie II : les boucles ================= */
  const P2 = [
    () => ({ consigne: 'Complète la définition.', html: 'Une {0} permet de {1} un bloc d’instructions, soit un nombre de fois fixé, soit jusqu’à ce qu’une {2} soit remplie.', trous: [mot(['boucle']), mot(['répéter']), mot(['condition'])], etiquettes: shuffle(['boucle', 'répéter', 'condition', 'variable', 'supprimer']), pourquoi: '« répéter 10 fois » ou « répéter jusqu’à ce que… ».', taille: 11 }),
    () => { // compléter un polygone
      const P = pick(POLY), [n] = P, c = pick([40, 50, 60, 80]);
      return { consigne: `Complète pour tracer un ${nomP(P)} de ${c} pas de côté.`, html: sc([DRAP, stylo, rp(trou(0), av(trou(1)), d(trou(2)))]), trous: [num(n), num(c), num(360 / n, interieur(n))], pourquoi: `${n} côtés de ${c} pas, et 360 ÷ ${n} = ${360 / n}°.`, taille: 4 };
    },
    () => { // quelle figure ?
      const P = pick(POLY), [n] = P, c = pick([20, 50, 80]);
      return { consigne: 'Quelle figure obtient-on ?', html: `${sc([rp(n, av(c), d(360 / n))])}Le lutin trace un {0}. Le stylo parcourt {1} pas.`, trous: [repP(P), num(n * c)], etiquettes: [...POLY.map(p => p[1]), String(n * c)], pourquoi: `${n} côtés égaux et ${n} × ${360 / n} = 360°. Longueur : ${n} × ${c} = ${n * c} pas.`, taille: 20 };
    },
    () => { // angle à calculer
      const [a, b] = shuffle(POLY).slice(0, 2);
      return { consigne: 'De quel angle faut-il tourner à chaque sommet ?', html: `Pour un ${nomP(a)} : 360 ÷ {0} = {1}°.<br>Pour un ${nomP(b)} : 360 ÷ {2} = {3}°.`, trous: [num(a[0]), num(360 / a[0], interieur(a[0])), num(b[0]), num(360 / b[0], interieur(b[0]))], pourquoi: 'On divise un tour complet, 360°, par le nombre de côtés.', taille: 4 };
    },
    () => { // rectangle (exercice 2, programme B)
      const a = pick([50, 60, 80, 100]), b = pick([20, 30, 40]);
      return { consigne: 'Lis la boucle.', html: `${sc([rp(2, av(a), d(90), av(b), d(90))])}Le lutin trace un {0} de ${a} pas sur {1} pas. Le stylo parcourt {2} pas.`, trous: [mot(['rectangle']), num(b), num(2 * (a + b), { [a + b]: 'La boucle tourne deux fois.' })], etiquettes: shuffle(['rectangle', 'carré', 'escalier', String(b), String(2 * (a + b)), String(a + b)]), pourquoi: `2 × (${a} + ${b}) = ${2 * (a + b)} pas.`, taille: 10 };
    },
    () => { // escalier (programme C)
      const n = rand(3, 5), a = pick([20, 30, 40]), b = pick([10, 20]);
      return { consigne: 'L’escalier. Le lutin part du point (0 ; 0) et regarde vers la droite.', html: `${sc([rp(n, av(a), g(90), av(b), d(90))])}L’escalier a {0} marches. À la fin, le lutin est au point {1}.`, trous: [num(n), coord(n * a, n * b)], aide: COORD, pourquoi: `${n} × ${a} = ${n * a} vers la droite et ${n} × ${b} = ${n * b} vers le haut.`, taille: 9 };
    },
    () => { // le losange de Hugo (exercice 3)
      const a = pick([60, 50, 40, 80, 70]), c = pick([50, 70]);
      return { consigne: `Hugo veut un losange de ${c} pas de côté, dont un angle mesure ${a}°. Corrige ses angles.`, html: `Avec quatre virages de 90°, il obtient un {0}.<br>À l’angle de ${a}°, il faut tourner de 180 − ${a} = {1}°. À l’angle suivant, qui mesure ${180 - a}°, il faut tourner de {2}°.`, trous: [mot(['carré']), num(180 - a), num(a)], etiquettes: shuffle(['carré', 'rectangle', ...new Set([String(180 - a), String(a), '90'])]), pourquoi: `Le lutin tourne de l’angle extérieur : ${180 - a}°, puis ${a}°.`, taille: 9 };
    },
    () => { // la rosace (exercice 7)
      const n = pick([6, 8, 9, 10, 12]);
      return { consigne: 'Le bloc « carré » trace un carré et revient à son départ.', html: `${sc([rp(8, app('carré'), d(45))])}Ce programme trace {0} carrés. Pour une rosace régulière de ${n} carrés, on répète ${n} fois et on tourne de {1}°.`, trous: [num(8), num(360 / n)], pourquoi: `8 × 45 = 360 : un tour complet. Pour ${n} carrés : 360 ÷ ${n} = ${360 / n}°.`, taille: 4 };
    },
    () => { // combien d'instructions exécutées ?
      const n = pick([3, 5, 10]);
      return { consigne: 'Pourquoi utiliser une boucle ?', html: `${sc([rp(n, av(20), d(36))])}Sans la boucle, il faudrait écrire {0} blocs à la suite. Le lutin avance de {1} pas en tout.`, trous: [num(2 * n, { [n]: 'La boucle contient deux blocs.' }), num(20 * n)], pourquoi: `${n} × 2 = ${2 * n} blocs, et ${n} × 20 = ${20 * n} pas.`, taille: 4 };
    }
  ];

  /* ================= Partie III : les variables ================= */
  const P3 = [
    () => ({ consigne: 'Complète la définition.', html: 'Une {0} est un emplacement de la mémoire qui porte un {1} et contient une {2}.', trous: [mot(['variable']), mot(['nom']), mot(['valeur'])], etiquettes: shuffle(['variable', 'nom', 'valeur', 'boucle', 'touche']), pourquoi: 'Elle ressemble à une boîte étiquetée : son contenu peut changer.', taille: 10 }),
    () => { // mettre ou ajouter
      const a = rand(5, 20), b = rand(2, 9);
      return { consigne: '« mettre » ou « ajouter » ?', html: `La variable « score » vaut ${a}.${sc([aj('score', b)])}Après ce bloc, elle vaut {0}.${sc([met('score', b)])}Après ce bloc, elle vaut {1}.`, trous: [num(a + b, { [b]: '« ajouter » augmente la valeur.' }), num(b, { [a + 2 * b]: '« mettre » remplace la valeur.' })], pourquoi: `« ajouter » augmente : ${a} + ${b} = ${a + b}. « mettre » remplace : ${b}.`, taille: 4 };
    },
    () => { // programme de calcul de la leçon
      const k = rand(2, 5), c = rand(1, 9), r = pick([2, 3, 4, 5, 10]), bl = [dem('Choisis un nombre'), met('x', rep), met('x', { fois: [v('x'), k] }), aj('x', -c), dire(v('x'))];
      return { consigne: 'Que dit le lutin ?', html: `${sc(bl)}On répond ${r}. Après la multiplication, ${xi} vaut {0}. Le lutin dit {1}.`, trous: [num(r * k), num(r * k - c)], pourquoi: `${r} × ${k} = ${r * k}, puis ${r * k} − ${c} = ${fr(r * k - c)}.`, taille: 4 };
    },
    () => { // avec un nombre négatif
      const k = rand(2, 4), c = rand(1, 5), r = -rand(1, 4), bl = [dem('Choisis un nombre'), met('x', { fois: [rep, k] }), aj('x', -c), dire(v('x'))];
      return { consigne: 'Et avec un nombre négatif ?', html: `${sc(bl)}On répond ${fr(r)}. Le lutin dit {0}.`, trous: [num(r * k - c, { [-r * k - c]: 'Attention au signe du produit.', [r * k + c]: `« ajouter ${fr(-c)} », c’est enlever ${c}.` })], pourquoi: `(${fr(r)}) × ${k} = ${fr(r * k)}, puis ${fr(r * k)} − ${c} = ${fr(r * k - c)}.`, taille: 4 };
    },
    () => { // retrouver le nombre de départ
      const k = pick([2, 3, 5]), s = rand(2, 9), c = rand(1, 6), bl = [dem('Choisis un nombre'), met('x', { fois: [rep, k] }), aj('x', c), dire(v('x'))];
      return { consigne: 'Remonte le programme.', html: `${sc(bl)}Le lutin dit ${k * s + c}. Avant d’ajouter ${c}, ${xi} valait {0}. Le nombre choisi est donc {1}.`, trous: [num(k * s), num(s)], pourquoi: `${k * s + c} − ${c} = ${k * s}, puis ${k * s} ÷ ${k} = ${s}.`, taille: 4 };
    },
    () => { // la valeur de n passage après passage (exercice 4)
      const [n0, k, m] = pick([[1, 3, 3], [1, 2, 4], [2, 2, 3], [5, 2, 3], [1, 10, 3]]), L = Array.from({ length: m }, (_, i) => n0 * k ** (i + 1));
      return { consigne: `Donne la valeur de n après chaque passage dans la boucle.`, html: `${sc([met('n', n0), rp(m, met('n', { fois: [v('n'), k] })), dire(v('n'))])}<div class="ar-defile"><table class="ro-tab rov-tab"><tr><th>Passage</th>${L.map((_, i) => `<th>${i + 1}</th>`).join('')}</tr><tr><th>${it('n')}</th>${L.map((_, i) => `<td>{${i}}</td>`).join('')}</tr></table></div>`, trous: L.map(x => num(x)), pourquoi: `On multiplie par ${k} à chaque passage : ${[n0, ...L].map(x => fr(x)).join(' → ')}. Le lutin dit ${fr(L[m - 1])}.`, taille: 4 };
    },
    () => { // compter dans une boucle
      const a = pick([0, 10, 20]), p = pick([2, 5, 10]), n = rand(3, 6);
      return { consigne: 'Combien de cristaux ?', html: `${sc([met('cristaux', a), rp(n, aj('cristaux', p)), dire(v('cristaux'))])}La boucle ajoute {0} cristaux en tout. Le lutin dit {1}.`, trous: [num(n * p), num(a + n * p, a ? { [n * p]: `Au départ, il y a déjà ${a} cristaux.` } : {})], pourquoi: `${n} × ${p} = ${n * p}, et ${a} + ${n * p} = ${a + n * p}.`, taille: 4 };
    },
    () => { // deux variables (exercice 5)
      const c = rand(1, 5), k = 2, r = rand(1, 5), bl = [dem('Un nombre ?'), met('a', { plus: [rep, c] }), met('b', { fois: [v('a'), k] }), dire(v('b'))];
      return { consigne: 'Deux variables.', html: `${sc(bl)}On répond ${r}. Alors ${it('a')} = {0} et ${it('b')} = {1}.`, trous: [num(r + c), num(k * (r + c), { [k * r]: `${it('b')} se calcule avec ${it('a')}, pas avec la réponse.` })], pourquoi: `${it('a')} = ${r} + ${c} = ${r + c}, puis ${it('b')} = ${r + c} × 2 = ${2 * (r + c)}.`, taille: 4 };
    },
    () => { // expression littérale de la leçon
      const k = rand(2, 5), c = rand(1, 9);
      return { consigne: 'Traduis le programme par une expression.', html: `${sc([dem('Choisis un nombre'), met('x', rep), met('x', { fois: [v('x'), k] }), aj('x', c), dire(v('x'))])}On choisit un nombre ${xi} quelconque. Le lutin dit : {0}`, trous: [MJ.Lit.expr(`${k}x + ${c}`, { rep: `${k}x + ${c}`, msgs: { [`${k}(x + ${c})`]: `On multiplie d’abord par ${k}, puis on ajoute ${c}.`, [`x + ${k + c}`]: 'On multiplie, puis on ajoute.' } })], aide: 'Tape une expression, par exemple 4x + 1. Toutes les écritures égales sont acceptées.', pourquoi: `${xi} × ${k} = ${k}${xi}, puis on ajoute ${c} : ${k}${xi} + ${c}.`, taille: 9 };
    },
    () => { // la spirale (exercice 10)
      const n = pick([4, 5, 6]), c = 10;
      return { consigne: 'La spirale.', html: `${sc([met('côté', c), rp(n, av(v('côté')), d(90), aj('côté', c))])}Le premier segment mesure {0} pas, le deuxième {1} pas et le dernier {2} pas.`, trous: [num(c), num(2 * c), num(n * c, { [(n + 1) * c]: '« côté » augmente encore après le dernier segment, mais on ne trace plus.' })], pourquoi: `Il y a ${n} segments : ${Array.from({ length: n }, (_, i) => (i + 1) * c).join(', ')}.`, taille: 4 };
    }
  ];

  /* ================= Partie IV : les instructions conditionnelles ================= */
  const P4 = [
    () => ({ consigne: 'Complète la leçon.', html: 'Avec « si… alors », les instructions sont exécutées seulement si la condition est {0}.<br>Avec « si… alors… sinon », les instructions du « sinon » sont exécutées si la condition est {1}.', trous: [mot(['vraie', 'vrai']), mot(['fausse', 'faux'])], etiquettes: ['vraie', 'fausse', 'répétée'], pourquoi: 'Une condition est un test : le résultat est vrai ou faux.', taille: 9 }),
    () => { // le prix du cinéma
      const s = pick([12, 14, 16]), [p, q] = pick([[6, 9], [5, 8], [4, 7]]), a = s - rand(1, 5);
      return { consigne: 'Le prix du cinéma. Teste aussi la valeur limite !', html: `${sc([dem('Quel âge as-tu ?'), { op: 'sinon', c: inf(rep, s), corps: [dire(p)], autre: [dire(q)] }])}À ${a} ans, le lutin dit {0}. À ${s} ans, il dit {1}.`, trous: [num(p), num(q, { [p]: `${s} &lt; ${s} est faux.` })], pourquoi: `${a} &lt; ${s} est vrai : ${p} €. ${s} &lt; ${s} est faux : ${q} €.`, taille: 4 };
    },
    () => { // la piscine (exercice de la leçon)
      const a = rand(3, 7), p = pick([3, 4, 5]);
      return { consigne: `La piscine est gratuite pour les enfants de ${a} ans ou moins. Pour les autres, l’entrée coûte ${p} €. Complète.`, html: sc([dem('Quel âge as-tu ?'), { op: 'sinon', c: inf(rep, trou(0)), corps: [dire(trou(1))], autre: [dire(trou(2))] }]), trous: [num(a + 1, { [a]: `À ${a} ans, ${a} &lt; ${a} serait faux : l’enfant paierait.` }), num(0), num(p)], aide: 'Tape des nombres. Un prix gratuit, c’est 0.', pourquoi: `Pour un âge entier, « ${a} ans ou moins » équivaut à « moins de ${a + 1} ».`, taille: 3 };
    },
    () => { // vrai ou faux ?
      const s = rand(6, 15), L = shuffle([s - rand(1, 4), s, s + rand(1, 4)]);
      return { consigne: 'La condition est-elle vraie ou fausse ?', html: `<div class="ro-ligne"><span class="sb-script">${S.condition(inf(v('x'), s))}</span></div>${L.map((x, i) => `Pour ${xi} = ${x} : {${i}}`).join('<br>')}`, trous: L.map(x => ({ ...vrai(x < s), ...(x === s ? { check: r => { const t = vrai(false).check(r); return t.ok ? t : { ok: false, msg: `${s} n’est pas plus petit que ${s}.` }; } } : {}) })), etiquettes: ['vrai', 'faux'], pourquoi: `Seuls les nombres plus petits que ${s} conviennent, et ${s} ne convient pas.`, taille: 6 };
    },
    () => { // modulo
      const m = pick([2, 3, 5, 7, 10]), q = rand(2, 6), r = rand(0, m - 1), n = m * q + r;
      return { consigne: '« modulo » donne le reste de la division euclidienne.', html: `${n} = ${m} × ${q} + {0}, donc ${n} modulo ${m} = {1}.`, trous: [num(r), num(r, { [q]: 'C’est le quotient : on veut le reste.' })], pourquoi: `${m} × ${q} = ${m * q}, et il reste ${r}.`, taille: 3 };
    },
    () => { // pair ou impair (exercice 6)
      const n = rand(11, 49);
      return { consigne: 'Pair ou impair ?', html: `${sc([dem('Un entier ?'), { op: 'sinon', c: eg({ mod: [rep, 2] }, 0), corps: [dire(trou(0))], autre: [dire(trou(1))] }])}${n} modulo 2 = {2}, donc le lutin dit que ${n} est {3}.`, trous: [mot(['pair']), mot(['impair']), num(n % 2), mot([n % 2 ? 'impair' : 'pair'])], etiquettes: ['pair', 'impair', '0', '1', '2'], pourquoi: `Un nombre pair a pour reste 0 dans la division par 2. Ici, ${n} = 2 × ${(n - n % 2) / 2} + ${n % 2}.`, taille: 7 };
    },
    () => { // multiple de…
      const m = pick([3, 5, 7, 9, 10]);
      return { consigne: `Complète le test pour savoir si un nombre est un multiple de ${m}.`, html: sc([dem('Un entier ?'), { op: 'si', c: eg({ mod: [rep, trou(0)] }, trou(1)), corps: [dire(`multiple de ${m}`)] }]), trous: [num(m), num(0, { 1: 'Le reste doit être nul.' })], pourquoi: `Un multiple de ${m} a pour reste 0 dans la division par ${m}.`, taille: 3 };
    },
    () => { // plus petit, plus grand (exercice 9)
      const s = rand(6, 15), a = rand(1, s - 1), b = rand(s + 1, 20);
      return { consigne: `Le nombre secret est ${s}. Que dit le lutin ?`, html: `${sc([{ op: 'si', c: inf(rep, v('secret')), corps: [dire('plus grand')] }, { op: 'si', c: K.sup(rep, v('secret')), corps: [dire('plus petit')] }])}On répond ${a} : il dit {0}.<br>On répond ${b} : il dit {1}.`, trous: [mot(['plus grand']), mot(['plus petit'])], etiquettes: ['plus grand', 'plus petit'], pourquoi: `${a} &lt; ${s} : le secret est plus grand. ${b} &gt; ${s} : le secret est plus petit.`, taille: 12 };
    },
    () => ({ // remettre dans l'ordre (exercice 8)
      consigne: 'Le jeu du nombre secret. Remets les instructions dans l’ordre.', html: '<span class="rov-lettres"><b>A</b> dire « Bravo ! »<br><b>B</b> mettre secret à un nombre au hasard entre 1 et 20<br><b>C</b> quand le drapeau vert est cliqué<br><b>D</b> répéter jusqu’à réponse = secret : demander « Ton nombre ? »</span><br>Ordre : {0} puis {1} puis {2} puis {3}',
      trous: ['C', 'B', 'D', 'A'].map(l => mot([l])), etiquettes: ['A', 'B', 'C', 'D'], pourquoi: 'On démarre, on choisit le secret, on demande jusqu’à ce que ce soit trouvé, puis on félicite.', taille: 2 }),
    () => { // le détecteur d'énergie
      const s = pick([20, 30, 50]), e = pick([s - 5, s, s + 10]);
      return { consigne: 'Le rover surveille sa batterie.', html: `${sc([met('énergie', e), { op: 'si', c: inf(v('énergie'), s), corps: [aj('énergie', 40)] }, dire(v('énergie'))])}La condition est {0}. Le rover dit {1}.`, trous: [mot(e < s ? ['vraie', 'vrai'] : ['fausse', 'faux']), num(e < s ? e + 40 : e)], etiquettes: shuffle(['vraie', 'fausse', String(e), String(e + 40)]), pourquoi: `${e} &lt; ${s} est ${K.mot(e < s)} : ${e < s ? `on ajoute 40, soit ${e + 40}` : `on n’ajoute rien, l’énergie reste à ${e}`}.`, taille: 7 };
    }
  ];

  const typo = K.typo, soigner = l => l.map(q => Object.assign(q, { html: typo(q.html), consigne: typo(q.consigne), pourquoi: typo(q.pourquoi) }));
  C.gens = { P1, P2, P3, P4 };
  C.exos = { p1: () => soigner(tirer(P1, 8)), p2: () => soigner(tirer(P2, 8)), p3: () => soigner(tirer(P3, 8)), p4: () => soigner(tirer(P4, 8)) };
  C.aideSaisie = 'Tape ta réponse : un nombre ou un mot.';
})(window.MJ);
