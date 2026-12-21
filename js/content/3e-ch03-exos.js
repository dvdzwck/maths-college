/* Exercices (type A) du chapitre 3 de 3e « Fonctions : image et antécédent ».
   Un exercice par grande partie de la leçon de David (I. Notion de fonction, II. Image et antécédent,
   III. Tableau, courbe et formule, IV. Situations concrètes), avec ses exemples, ses « À toi de jouer » et les questions flash.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : −3 = -3 ; 1,5 = 1.5 = 3/2 ; « f(2) = 5 » ou « 5 » ; unités ignorées (12 °C, 19 €) ;
   listes d'antécédents dans n'importe quel ordre (« 2 et −2 », « −2 ; 2 », « aucun ») ;
   formules égales (2(x + 5) = 2x + 10, g(x) = 2*x+10) ; majuscules et accents ignorés dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const F = MJ.Fn;
  const { nb, par, v, X, fde, affine, carre, moinsCarre, num, liste, mot, vraiFaux, exprF, tableau, graphe, grapheTemperature, pointsCourbe, antecedentsPoints, TEMP } = F;
  const C = MJ.CONTENT['3e/ch03'];
  const T = n => `{${n}}`;   // trou
  const f = v('f'), g = v('g');

  const tirerSerie = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const PRENOMS = ['Emma', 'Hugo', 'Inès', 'Nolan', 'Jade', 'Yanis', 'Lina', 'Sacha'];

  /* ================= Partie I : notion de fonction ================= */
  const P1 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: `Une fonction est un processus qui, à un nombre ${X}, associe {0} nombre, noté {1}.`,
      trous: [mot(['un unique', 'un seul', 'unique', 'une seule', 'un'], { plusieurs: 'Une fonction donne un seul résultat pour chaque nombre.', deux: 'Une fonction donne un seul résultat pour chaque nombre.' }), mot(['f(x)', 'f de x', 'f (x)'])],
      etiquettes: ['un unique', 'plusieurs', 'f(x)', 'x(f)'], pourquoi: `À chaque nombre ${X}, la fonction associe un seul nombre ${fde()}.`, taille: 9
    }),
    () => { // ajouter puis multiplier
      const a = rand(2, 6), b = rand(2, 4), x = pick([-3, -2, -1, 0, 1, 2, 3, 4, 5]);
      return { consigne: 'Applique le programme de calcul.', html: `« Choisir un nombre, lui ajouter ${a}, puis multiplier le résultat par ${b}. »<br>En partant de ${nb(x)}, on obtient {0}.`,
        trous: [num((x + a) * b, { [x * b + a]: 'On ajoute d’abord, puis on multiplie le résultat.' })], pourquoi: `(${nb(x)} + ${a}) × ${b} = ${nb(x + a)} × ${b} = ${nb((x + a) * b)}.` };
    },
    () => { // multiplier par lui-même puis soustraire
      const c = rand(1, 5), x = pick([-4, -3, -2, -1, 2, 3, 4]);
      return { consigne: 'Applique le programme de calcul.', html: `« Choisir un nombre, le multiplier par lui-même, puis soustraire ${c}. »<br>En partant de ${nb(x)}, on obtient {0}.`,
        trous: [num(x * x - c, { [-x * x - c]: `${par(x)} × ${par(x)} est positif : moins par moins donne plus.`, [2 * x - c]: `Multiplier un nombre par lui-même, c’est ${par(x)} × ${par(x)}, pas 2 × ${par(x)}.` })], pourquoi: `${par(x)} × ${par(x)} − ${c} = ${x * x} − ${c} = ${nb(x * x - c)}.` };
    },
    () => { // écrire la formule
      const s = pick(['mult', 'ajout']), a = rand(2, 5), b = rand(1, 6);
      if (s === 'mult') return { consigne: 'Écris la fonction associée au programme.', html: `« Choisir un nombre, le multiplier par ${a}, puis ajouter ${b}. »<br>${fde('g')} = {0}`,
        trous: [exprF(`${a}x + ${b}`, { msgs: { [`${a}(x + ${b})`]: 'On multiplie d’abord, puis on ajoute : pas de parenthèses.' } })], pourquoi: `${X} × ${a} + ${b} s’écrit ${a}${X} + ${b}.`, aide: 'Tape une formule comme 3x + 2 (ou 3*x+2).', taille: 10 };
      return { consigne: 'Écris la fonction associée au programme.', html: `« Choisir un nombre, lui ajouter ${b}, puis multiplier le résultat par ${a}. »<br>${fde('g')} = {0}`,
        trous: [exprF(`${a}(x + ${b})`, { msgs: { [`${a}x + ${b}`]: 'On ajoute d’abord : il faut des parenthèses, ' + a + '(x + ' + b + ').' } })], pourquoi: `(${X} + ${b}) × ${a} s’écrit ${a}(${X} + ${b}), ou encore ${a}${X} + ${a * b}.`, aide: 'Tape une formule comme 3(x + 2) ou 3x + 6.', taille: 10 };
    },
    () => ({ // la variable
      consigne: 'Complète avec le bon mot.', html: `Dans ${f} : ${X} ⟼ 3${X} − 1, le nombre ${X} s’appelle la {0}.`,
      trous: [mot(['variable', 'variable x'], { image: `L’image, c’est le résultat ${fde()}.`, fonction: `La fonction, c’est ${f}.` })], etiquettes: ['variable', 'image', 'fonction'], pourquoi: `${X} est la variable ; ${fde()} se lit « ${f} de ${X} ».`, taille: 9
    }),
    () => { // notation f(a) = b
      const Fx = pick([carre(-3), affine(2, 5), affine(3, -1)]), x = rand(1, 4), y = Fx.f(x);
      return { consigne: 'Écris avec la notation f(x).', html: `Avec ${fde()} = ${Fx.txt}, le programme transforme ${x} en ${nb(y)}.<br>On écrit : ${f}( {0} ) = {1}`,
        trous: [num(x, { [y]: 'Entre les parenthèses, on écrit le nombre de départ.' }), num(y, { [x]: 'Après le =, on écrit le résultat.' })], pourquoi: `${fde('f', x)} = ${Fx.calc(x)}.`, taille: 4 };
    },
    () => pick([ // vrai ou faux
      { consigne: 'Vrai ou faux ?', html: 'Avec une fonction, un nombre peut avoir deux images. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Une fonction associe à chaque nombre une seule image.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: `${fde()} se lit « ${f} de ${X} ». {0}`, trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: `${fde()} se lit « ${f} de ${X} » : ce n’est pas ${f} × ${X}.`, taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'Un programme de calcul définit une fonction. {0}', trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: 'À chaque nombre de départ, le programme associe un seul résultat.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: `${fde()} veut dire ${f} × ${X}. {0}`, trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: `${fde()} est l’image de ${X} par ${f} : les parenthèses ne sont pas une multiplication.`, taille: 5 }
    ]),
    () => { // courbe de température
      const P = TEMP.filter(p => p[0] > 0 && p[0] < 24), [h, t] = pick(P);
      return { consigne: 'Lis la courbe de température du randonneur.', html: `${grapheTemperature()}À ${h} h, il faisait {0} °C.`,
        trous: [num(t)], pourquoi: `On part de ${h} sur l’axe horizontal, on monte jusqu’à la courbe et on lit ${nb(t)} °C sur l’axe vertical.` };
    },
    () => ({ // deux moments à 2 °C
      consigne: 'Lis la courbe de température du randonneur.', html: `${grapheTemperature({ horiz: 2 })}Il faisait 2 °C à {0} h et à {1} h.`,
      trous: [num(8), num(22)],
      verifier: vals => { const a = F.valeur(vals[0]), b = F.valeur(vals[1]), ok = s => s != null && (F.proche(s, 8) || F.proche(s, 22)); const diff = a != null && b != null && !F.proche(a, b); return [{ ok: ok(a) && diff }, { ok: ok(b) && diff }]; },
      pourquoi: 'La droite horizontale à 2 °C coupe la courbe deux fois : à 8 h et à 22 h. La température est une fonction de l’heure, mais une même température peut revenir à deux moments.', taille: 4
    })
  ];

  /* ================= Partie II : image et antécédent ================= */
  const P2 = [
    () => ({ // définition
      consigne: 'Complète la définition.', html: `Si ${f}(${v('a')}) = ${v('b')}, alors ${v('b')} est {0} de ${v('a')}, et ${v('a')} est {1} de ${v('b')}.`,
      trous: [mot(['l’image', 'image', 'l image']), mot(['un antécédent', 'antécédent', 'antecedent', 'un antecedent'])], etiquettes: ['l’image', 'un antécédent'], pourquoi: 'L’antécédent est au départ, l’image à l’arrivée.', taille: 12
    }),
    () => { // image par une fonction affine
      const Fx = affine(pick([2, 3, 4, 5, -2]), pick([-4, -1, 1, 3, 6])), x = pick([-3, -2, -1, 2, 3, 4, 5]);
      return { consigne: 'Calcule l’image.', html: `Soit ${fde()} = ${Fx.txt}. L’image de ${nb(x)} est {0}.`, trous: [num(Fx.f(x))], pourquoi: `${fde('f', x)} = ${Fx.calc(x)}.` };
    },
    () => { // antécédent de f(x) = 3x − 4 (exemple de la leçon) ou ax + b
      const a = pick([2, 3]), b = pick([-4, -1, 2, 5]), x = rand(1, 6), y = a * x + b, Fx = affine(a, b);
      return { consigne: 'Trouve l’antécédent.', html: `Soit ${fde()} = ${Fx.txt}.<br>${f}( {0} ) = ${nb(y)}, donc ce nombre est un antécédent de ${nb(y)}.`,
        trous: [num(x, { [Fx.f(y)]: `Ça, c’est l’image de ${nb(y)}. On cherche le nombre de départ.` })], pourquoi: `${fde('f', x)} = ${Fx.calc(x)}.`, taille: 4 };
    },
    () => { // antécédents par x²
      const k = pick([2, 3, 4, 5, 6, 7]), neg = Math.random() < .25;
      if (neg) return { consigne: 'Trouve tous les antécédents.', html: `Soit ${fde()} = ${X}². Antécédents de −${k * k} : {0}`, trous: [liste([])], pourquoi: `Un carré est toujours positif ou nul : −${k * k} n’a aucun antécédent.`, aide: 'Écris les nombres séparés par « et » (2 et −2), ou « aucun ».', taille: 10 };
      return { consigne: 'Trouve tous les antécédents.', html: `Soit ${fde()} = ${X}². Antécédents de ${k * k} : {0}`, trous: [liste([k, -k], { manque: `Il en manque un : (−${k})² = ${k * k} aussi !` })], pourquoi: `${k}² = ${k * k} et (−${k})² = ${k * k} : ${k * k} a deux antécédents, ${k} et −${k}.`, aide: 'Écris les nombres séparés par « et » (2 et −2), ou « aucun ».', taille: 10 };
    },
    () => { // traduire f(a) = b par une phrase
      const a = rand(-3, 6), b = rand(-6, 9);
      if (a === b) return P2[4]();
      return pick([
        { consigne: 'Traduis par une phrase.', html: `${fde('f', a)} = ${nb(b)} : l’{0} de ${nb(a)} par ${f} est ${nb(b)}.`, trous: [mot(['image'], { antecedent: 'Le résultat, c’est l’image.' })], etiquettes: ['image', 'antécédent'], pourquoi: `${nb(b)} est le résultat : c’est l’image de ${nb(a)}.`, taille: 10 },
        { consigne: 'Traduis par une phrase.', html: `${fde('f', a)} = ${nb(b)} : ${nb(a)} est un {0} de ${nb(b)} par ${f}.`, trous: [mot(['antécédent', 'antecedent'], { image: 'Le nombre de départ, c’est un antécédent.' })], etiquettes: ['image', 'antécédent'], pourquoi: `${nb(a)} est le nombre de départ : c’est un antécédent de ${nb(b)}.`, taille: 10 },
        { consigne: 'Écris avec la notation.', html: `L’image de ${nb(a)} par ${f} est ${nb(b)} : ${f}( {0} ) = {1}`, trous: [num(a), num(b)], pourquoi: `${fde('f', a)} = ${nb(b)}.`, taille: 4 }
      ]);
    },
    () => ({ // attention
      consigne: 'Complète la règle.', html: 'Un nombre a {0} image. Il peut avoir zéro, un ou {1} antécédents.',
      trous: [mot(['une seule', 'une', '1', 'une unique', 'qu une'], { plusieurs: 'Un nombre n’a qu’une image.' }), mot(['plusieurs', 'deux ou plus'])], etiquettes: ['une seule', 'plusieurs'], pourquoi: 'On dit « l’image » mais « un antécédent ».', taille: 10
    }),
    () => { // f(x) = x² − 3
      const x = pick([-3, -2, -1, 0, 1, 2, 3]), Fx = carre(-3);
      return { consigne: 'Calcule l’image.', html: `Soit ${fde()} = ${Fx.txt}. ${fde('f', x)} = {0}`, trous: [num(Fx.f(x), { [-x * x - 3]: `${par(x)}² = ${x * x} : un carré n’est jamais négatif.` })], pourquoi: `${fde('f', x)} = ${Fx.calc(x)}.` };
    },
    () => { // antécédent de f(x) = x + c
      const c = pick([3, 4, 7, -2, -5]), a = rand(-3, 8), Fx = affine(1, c);
      return { consigne: 'Trouve l’antécédent.', html: `Soit ${fde()} = ${Fx.txt}. L’antécédent de ${nb(a + c)} est {0}.`, trous: [num(a, { [a + 2 * c]: `Ça, c’est l’image de ${nb(a + c)}. Cherche le nombre qui donne ${nb(a + c)}.` })], pourquoi: `${nb(a)} ${c < 0 ? '−' : '+'} ${Math.abs(c)} = ${nb(a + c)}.` };
    },
    () => pick([ // vrai ou faux
      { consigne: 'Vrai ou faux ?', html: `Avec ${fde()} = ${X}² − 3, le nombre −5 a un antécédent. {0}`, trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: `${X}² − 3 est toujours supérieur ou égal à −3 : −5 n’a aucun antécédent.`, taille: 5 },
      { consigne: 'Vrai ou faux ?', html: `Avec ${fde()} = ${X}², 3 et −3 ont la même image. {0}`, trous: [vraiFaux(true)], etiquettes: ['vrai', 'faux'], pourquoi: '3² = 9 et (−3)² = 9.', taille: 5 },
      { consigne: 'Vrai ou faux ?', html: 'On dit « l’antécédent » car un nombre n’a qu’un antécédent. {0}', trous: [vraiFaux(false)], etiquettes: ['vrai', 'faux'], pourquoi: 'Un nombre peut avoir plusieurs antécédents : on dit « un antécédent ».', taille: 5 }
    ])
  ];

  /* ================= Partie III : tableau, courbe, formule ================= */
  /* Tableau de 7 valeurs où une image revient deux fois */
  function tableauDouble() {
    const xs = [-3, -2, -1, 0, 1, 2, 3, 4].slice(rand(0, 1)).slice(0, 7);
    const ys = xs.map(() => rand(-4, 8));
    const i = rand(0, 2), j = rand(4, 6); ys[j] = ys[i];
    return { xs, ys };
  }
  /* Courbe à points entiers et un nombre b avec des antécédents lisibles */
  function courbeLisible() {
    for (;;) {
      const P = pointsCourbe(-3, 5, -2, 5);
      const bs = shuffle([-2, -1, 0, 1, 2, 3, 4, 5, 6]).filter(b => antecedentsPoints(P, b) !== null);
      if (bs.length) return { P, bs };
    }
  }
  const REP = { xmin: -3, xmax: 5, ymin: -2, ymax: 6, ux: 32 };
  const P3 = [
    () => { // image dans un tableau
      const { xs, ys } = tableauDouble(), i = rand(0, xs.length - 1);
      return { consigne: 'Lis le tableau de valeurs.', html: `${tableau(xs, ys, { nom: 'g' })}${fde('g', xs[i])} = {0}`,
        trous: [num(ys[i], { [xs[i]]: 'Tu as recopié le nombre de départ. Lis la case en dessous.' })], pourquoi: `On part de ${nb(xs[i])} sur la 1<sup>re</sup> ligne et on lit en dessous : ${nb(ys[i])}.` };
    },
    () => { // antécédents dans un tableau
      const { xs, ys } = tableauDouble(), b = ys.find((y, k) => ys.indexOf(y) !== k), ant = xs.filter((_, k) => ys[k] === b);
      return { consigne: 'Lis le tableau de valeurs.', html: `${tableau(xs, ys, { nom: 'g' })}Antécédents de ${nb(b)} dans ce tableau : {0}`,
        trous: [liste(ant, { manque: `Il y a plusieurs cases ${nb(b)} sur la 2<sup>e</sup> ligne.` })], pourquoi: `On cherche ${nb(b)} sur la 2<sup>e</sup> ligne et on lit au-dessus : ${ant.map(nb).join(' et ')}.`, aide: 'Écris les nombres séparés par « et » (2 et −2), ou « aucun ».', taille: 10 };
    },
    () => ({ // valeur absente du tableau
      consigne: 'Réponds par oui ou non.', html: `${tableau([-3, -1, 0, 1.5, 2, 4, 7], [5, 0, -2, 5, 3, 0, -6], { nom: 'g' })}Peut-on connaître ${fde('g', 3)} avec ce tableau ? {0}`,
      trous: [vraiFaux(false)], etiquettes: ['oui', 'non'], pourquoi: 'On ne connaît que les valeurs du tableau : 3 n’est pas sur la 1re ligne.', taille: 5
    }),
    () => { // image sur une courbe
      const { P } = courbeLisible(), [a, b] = pick(P.slice(1, -1));
      return { consigne: 'Lis sur la courbe de f.', html: `${graphe({ P, rep: REP, nom: 'C<tspan font-size="12" baseline-shift="sub">f</tspan>' })}${fde('f', a)} = {0}`,
        trous: [num(b, { [a]: 'L’image se lit sur l’axe des ordonnées (vertical).' })], pourquoi: `On part de ${nb(a)} sur l’axe des abscisses, on rejoint la courbe verticalement et on lit l’ordonnée : ${nb(b)}.` };
    },
    () => { // antécédents sur une courbe
      const { P, bs } = courbeLisible(), b = bs[0], ant = antecedentsPoints(P, b);
      return { consigne: 'Lis sur la courbe de f.', html: `${graphe({ P, rep: REP, nom: 'C<tspan font-size="12" baseline-shift="sub">f</tspan>' })}Antécédents de ${nb(b)} par ${f} : {0}`,
        trous: [liste(ant, { manque: 'Trace l’horizontale jusqu’au bout : elle coupe la courbe plusieurs fois.' })], pourquoi: ant.length ? `La droite horizontale d’ordonnée ${nb(b)} coupe la courbe en ${ant.length} point${ant.length > 1 ? 's' : ''} d’abscisse${ant.length > 1 ? 's' : ''} ${ant.map(nb).join(' et ')}.` : `La droite horizontale d’ordonnée ${nb(b)} ne coupe pas la courbe : aucun antécédent.`,
        aide: 'Écris les nombres séparés par « et » (2 et −2), ou « aucun ».', taille: 10 };
    },
    () => { // point sur la courbe
      const a = rand(-4, 5), b = rand(-6, 9);
      return { consigne: 'Traduis avec la notation.', html: `Le point M(${nb(a)} ; ${nb(b)}) est sur la courbe de ${f}, donc ${f}( {0} ) = {1}.`,
        trous: [num(a, { [b]: 'Entre les parenthèses : l’abscisse, le nombre de départ.' }), num(b, { [a]: 'L’image, c’est l’ordonnée du point.' })], pourquoi: `M(${v('a')} ; ${v('b')}) sur la courbe ⟺ ${f}(${v('a')}) = ${v('b')} : ${fde('f', a)} = ${nb(b)}.`, taille: 4 };
    },
    () => { // formule f(x) = 10 − x²
      const c = pick([10, 8, 5]), Fx = moinsCarre(c), x1 = pick([0, 1, 2, 3]), x2 = pick([-4, -3, -2, -1]);
      return { consigne: 'Calcule les images avec la formule.', html: `Soit ${fde()} = ${Fx.txt}.<br>${fde('f', x1)} = {0} &nbsp; ${fde('f', x2)} = {1}`,
        trous: [num(Fx.f(x1)), num(Fx.f(x2), { [c + x2 * x2]: `${par(x2)}² = ${x2 * x2}, puis on le soustrait de ${c}.` })], pourquoi: `${fde('f', x1)} = ${Fx.calc(x1)} ; ${fde('f', x2)} = ${Fx.calc(x2)}.` };
    },
    () => { // le point est-il sur la courbe ?
      const Fx = pick([moinsCarre(10), carre(-1), affine(2, 3), affine(3, -2)]), a = rand(-2, 3), sur = Math.random() < .5, b = sur ? Fx.f(a) : Fx.f(a) + pick([-2, -1, 1, 2]);
      return { consigne: 'Réponds par oui ou non.', html: `Soit ${fde()} = ${Fx.txt}. Le point A(${nb(a)} ; ${nb(b)}) est-il sur la courbe de ${f} ? {0}`,
        trous: [vraiFaux(sur)], etiquettes: ['oui', 'non'], pourquoi: `${fde('f', a)} = ${Fx.calc(a)}${sur ? ' : c’est bien l’ordonnée de A.' : ` ≠ ${nb(b)} : A n’est pas sur la courbe.`}`, taille: 5 };
    },
    () => pick([ // méthode de lecture graphique
      { consigne: 'Complète la méthode.', html: 'Pour lire l’image d’un nombre, on part de l’axe des {0} et on lit le résultat sur l’axe des {1}.', trous: [mot(['abscisses', 'abscisse']), mot(['ordonnées', 'ordonnee', 'ordonnees'])], etiquettes: ['abscisses', 'ordonnées'], pourquoi: 'Le nombre de départ est en abscisse, son image en ordonnée.', taille: 10 },
      { consigne: 'Complète la méthode.', html: 'Pour lire les antécédents d’un nombre, on part de l’axe des {0}, on trace la droite {1}, puis on lit les abscisses de tous les points d’intersection.', trous: [mot(['ordonnées', 'ordonnee', 'ordonnees']), mot(['horizontale'])], etiquettes: ['abscisses', 'ordonnées', 'horizontale', 'verticale'], pourquoi: 'On part de l’image sur l’axe vertical et on trace l’horizontale.', taille: 10 }
    ])
  ];

  /* ================= Partie IV : situations concrètes ================= */
  const TARIFS = [
    { qui: 'Un taxi', fixe: 'de prise en charge', unite: 'km', par: 'par kilomètre' },
    { qui: 'La location d’un vélo', fixe: 'de caution', unite: 'h', par: 'par heure' },
    { qui: 'L’abonnement au cinéma', fixe: 'de carte', unite: 'séances', par: 'par séance' },
    { qui: 'La location du robot-livreur', fixe: 'de mise en route', unite: 'km', par: 'par kilomètre' }
  ];
  const tarif = () => { const t = pick(TARIFS), a = pick([2, 3, 4, 5, 10]), k = pick([2, 3, 4, 5]); return { ...t, a, k, p: x => a + k * x }; };
  const P4 = [
    () => { // calculer un prix (image)
      const t = tarif(), x = rand(2, 10);
      return { consigne: 'Calcule le prix.', html: `${t.qui} coûte ${t.a} € ${t.fixe} plus ${t.k} € ${t.par}. Le prix pour ${v('x')} ${t.unite} est ${fde('p')} = ${t.a} + ${t.k}${X}.<br>${fde('p', x)} = {0} €`,
        trous: [num(t.p(x), { [(t.a + t.k) * x]: 'On multiplie seulement le prix par unité, puis on ajoute le fixe.' })], pourquoi: `${fde('p', x)} = ${t.a} + ${t.k} × ${x} = ${t.p(x)} € : c’est l’image de ${x}.` };
    },
    () => { // retrouver la quantité (antécédent)
      const t = tarif(), x = rand(2, 10), P = t.p(x);
      return { consigne: 'Cherche l’antécédent.', html: `${t.qui} coûte ${t.a} € ${t.fixe} plus ${t.k} € ${t.par} : ${fde('p')} = ${t.a} + ${t.k}${X}.<br>On a payé ${P} €. Nombre de ${t.unite} : {0}`,
        trous: [num(x, { [t.p(P)]: 'Ça, c’est l’image de ' + P + '. On cherche le nombre de départ.', [P / t.k]: `N’oublie pas d’enlever les ${t.a} € fixes d’abord.` })], pourquoi: `${t.a} + ${t.k}${X} = ${P} donne ${t.k}${X} = ${P - t.a}, soit ${X} = ${x} : c’est l’antécédent de ${P}.` };
    },
    () => { // écrire la formule
      const t = tarif();
      return { consigne: 'Écris la formule.', html: `${t.qui} coûte ${t.a} € ${t.fixe} plus ${t.k} € ${t.par}. Pour ${X} ${t.unite} : ${fde('p')} = {0}`,
        trous: [exprF(`${t.k}x + ${t.a}`, { msgs: { [`${t.a}x + ${t.k}`]: 'Le prix fixe ne se multiplie pas par x.', [`${t.a + t.k}x`]: 'Le prix fixe ne se multiplie pas par x.' } })], pourquoi: `${fde('p')} = ${t.a} + ${t.k}${X} (ou ${t.k}${X} + ${t.a}).`, aide: 'Tape une formule comme 3 + 2x (ou 2*x+3).', taille: 10 };
    },
    () => pick([ // saut à l'élastique
      { consigne: 'Le saut à l’élastique : lis le tableau.', html: `${tableau([0, 1, 2, 3, 4, 5, 6], [50, 45, 30, 12, 20, 30, 25], { nom: 'h', var: 't', tete1: `${v('t')} (s)`, tete2: `${fde('h', 't')} (m)` })}Au bout de 3 s, le sauteur est à {0} m du sol.`, trous: [num(12)], pourquoi: `${fde('h', 3)} = 12 : on lit sous 3.` },
      { consigne: 'Le saut à l’élastique : lis le tableau.', html: `${tableau([0, 1, 2, 3, 4, 5, 6], [50, 45, 30, 12, 20, 30, 25], { nom: 'h', var: 't', tete1: `${v('t')} (s)`, tete2: `${fde('h', 't')} (m)` })}Antécédents de 30 : {0}`, trous: [liste([2, 5])], pourquoi: 'Le sauteur passe à 30 m deux fois : à 2 s (en descendant) et à 5 s (en remontant).', aide: 'Écris les nombres séparés par « et », ou « aucun ».', taille: 8 },
      { consigne: 'Le saut à l’élastique : lis le tableau.', html: `${tableau([0, 1, 2, 3, 4, 5, 6], [50, 45, 30, 12, 20, 30, 25], { nom: 'h', var: 't', tete1: `${v('t')} (s)`, tete2: `${fde('h', 't')} (m)` })}Le sauteur est le plus bas au bout de {0} s.`, trous: [num(3)], pourquoi: 'La plus petite hauteur est 12 m, au bout de 3 s.' }
    ]),
    () => { // aire du carré
      const c = rand(3, 10);
      return pick([
        { consigne: 'L’aire du carré.', html: `L’aire d’un carré de côté ${X} cm est ${fde('A')} = ${X}².<br>${fde('A', c)} = {0} cm²`, trous: [num(c * c, { [2 * c]: `${c}² = ${c} × ${c}, pas ${c} × 2.`, [4 * c]: 'Ça, c’est le périmètre.' })], pourquoi: `${c}² = ${c * c}.` },
        { consigne: 'L’aire du carré.', html: `L’aire d’un carré de côté ${X} cm est ${fde('A')} = ${X}².<br>Un carré a une aire de ${c * c} cm². Son côté mesure {0} cm.`, trous: [num(c, { [-c]: 'Une longueur est positive.' })], pourquoi: `On cherche l’antécédent positif de ${c * c} : ${c}² = ${c * c}.` }
      ]);
    },
    () => { // tournesol
      const i = rand(0, 3), S = [0, 2, 4, 6], H = [5, 20, 60, 110];
      return { consigne: 'La croissance du tournesol.', html: `${tableau(S, H, { tete1: 'semaine', tete2: 'hauteur (cm)' })}À la semaine ${S[i]}, le tournesol mesure {0} cm. La semaine où il mesure ${H[(i + 2) % 4]} cm est la semaine {1}.`,
        trous: [num(H[i]), num(S[(i + 2) % 4])], pourquoi: `On lit sous ${S[i]} : ${H[i]} cm (une image). On cherche ${H[(i + 2) % 4]} sur la 2<sup>e</sup> ligne : semaine ${S[(i + 2) % 4]} (un antécédent).` };
    },
    () => { // distance parcourue
      const vit = pick([50, 60, 80, 90]), t = rand(2, 4), t2 = rand(2, 5);
      return { consigne: 'La distance parcourue.', html: `Une voiture roule à ${vit} km/h. La distance parcourue en ${v('t')} heures est ${fde('d', 't')} = ${vit}${v('t')}.<br>${fde('d', t)} = {0} km &nbsp; ${v('d')}( {1} ) = ${vit * t2} km`,
        trous: [num(vit * t), num(t2)], pourquoi: `${fde('d', t)} = ${vit} × ${t} = ${vit * t} km ; ${vit} × ${t2} = ${vit * t2}, donc ${t2} est l’antécédent de ${vit * t2}.`, taille: 4 };
    },
    () => ({ // image ou antécédent ?
      consigne: 'Image ou antécédent ?', html: `Avec ${fde('p')} = 4 + 1,5${X}, le prix d’une course de ${X} km : <br>« Combien coûte une course de 10 km ? » On calcule une {0}.<br>« Combien de km avec 31 € ? » On cherche un {1}.`,
      trous: [mot(['image']), mot(['antécédent', 'antecedent'])], etiquettes: ['image', 'antécédent'], pourquoi: 'Le prix est le résultat (l’image) ; les km sont le nombre de départ (l’antécédent). 10 km coûtent 19 € et 31 € permettent 18 km.', taille: 10
    })
  ];

  C.exos = { p1: () => tirerSerie(P1, 8), p2: () => tirerSerie(P2, 8), p3: () => tirerSerie(P3, 8), p4: () => tirerSerie(P4, 8) };
  C.aideSaisie = 'Tape un nombre (−3, 1,5 ou 3/2), une liste (2 et −2), « aucun », ou un mot.';
})(window.MJ);
