/* Exercices (type A) du chapitre 10 de 6e « Opérations avec les nombres décimaux » : un par grande partie de la leçon de David,
   avec ses situations, sa fiche d'exercices et ses questions flash. Calculs faisables de tête.
   Chaque question : { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?, aide?, taille?, pourquoi }
   Toutes les écritures correctes sont acceptées : 3,5 = 3,50 = 3.5 = 3,50 € ; 1000 = 1 000 ; oui/non ; majuscules et accents ignorés. */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { ecr, num, mot } = MJ.Dec;
  const { ent, ouiNon } = MJ.Arith;
  const { K, eur, poser, glisse, pourquoiGlisse, produit, pourquoiProduit, cheminMonnaie, monnaie } = MJ.Ope;
  const C = MJ.CONTENT['6e/ch10'];

  const serie = (gens, n) => shuffle(gens).slice(0, n).map(g => g());
  const ON = ['oui', 'non'];
  const OUBLI = 'Aligne bien les virgules : unités sous unités, dixièmes sous dixièmes.';

  /* ================= Partie I : additionner et soustraire ================= */
  const P1 = [
    () => { // compléments à l'unité
      const d = rand(1, 9) * 100, x = rand(1, 7) * K + d, y = rand(1, 3) * K + K - d;
      return { consigne: 'Calcule de tête.', html: `${ecr(x)} + ${ecr(y)} = {0}`, trous: [num(x + y, { [x + y - K]: 'N’oublie pas l’unité formée par les dixièmes.' })], pourquoi: `${ecr(d)} + ${ecr(K - d)} = 1 : on complète à l’unité.` };
    },
    () => { // trois nombres
      const d = rand(1, 9) * 100, x = rand(2, 8) * K + d, y = K + K - d, z = pick([3750, 2500, 4200, 1250]);
      return { consigne: 'Regroupe malin !', html: `${ecr(x)} + ${ecr(z)} + ${ecr(y)} = {0}`, trous: [num(x + y + z)], pourquoi: `On commence par ${ecr(x)} + ${ecr(y)} = ${ecr(x + y)}, puis on ajoute ${ecr(z)}.` };
    },
    () => { // soustraire d'un entier
      const t = pick([5, 10]) * K, x = rand(0, 3) * K + rand(1, 9) * 100;
      return { consigne: 'Calcule de tête.', html: `${ecr(t)} − ${ecr(x)} = {0}`, trous: [num(t - x, { [t - x + K]: `Vérifie : ${ecr(x)} + ${ecr(t - x + K)} dépasse ${ecr(t)}.` })], pourquoi: `Vérification : ${ecr(x)} + ${ecr(t - x)} = ${ecr(t)}.` };
    },
    () => { // rendre la monnaie
      const m = monnaie(pick([1, 2]));
      return { consigne: 'Rends la monnaie.', html: `Un jouet coûte ${eur(m.prix)}. Le client paie avec un billet de ${eur(m.billet)}.<br>On lui rend {0} €.`, trous: [num(m.rendu, { [m.rendu + K]: 'Vérifie en ajoutant le prix : c’est 1 € de trop.' })], pourquoi: cheminMonnaie(m.prix, m.billet) };
    },
    () => { // sans aligner : le piège
      const x = rand(2, 8) * K + rand(1, 4) * 100, y = rand(1, 5) * 10, r = x + y, faux = x + y * 10;
      return { consigne: 'Attention aux rangs !', html: `${ecr(x)} + ${ecr(y)} = {0}`, trous: [num(r, { [faux]: OUBLI })], pourquoi: `${ecr(x, 2)} + ${ecr(y, 2)} = ${ecr(r, 2)} : on ajoute des centièmes à des centièmes.` };
    },
    () => { // opération posée, chiffres manquants
      const x = (rand(1, 4) * 10 + rand(1, 4)) * K + rand(1, 4) * 100 + rand(1, 9) * 10, y = rand(1, 5) * K + rand(1, 5) * 100, r = x + y, w = Math.max(ecr(x, 2).length, ecr(r, 2).length);
      return { consigne: 'Termine l’addition posée.', html: `${poser([ecr(x, 2), `+ ${ecr(y, 2).padStart(w - 1)}`, '?'], `${ecr(x, 2)} plus ${ecr(y, 2)}`)}Résultat : {0}`, trous: [num(r)], pourquoi: `Les virgules sont alignées : ${ecr(x, 2)} + ${ecr(y, 2)} = ${ecr(r, 2)}.`, taille: 6 };
    },
    () => { // ordre de grandeur
      const [t, r, f, w] = pick([['38,7 + 21,4', 60, 600, '40 + 20'], ['19,9 + 31,2', 50, 500, '20 + 30'], ['102,5 − 49,8', 50, 150, '100 − 50'], ['70,3 − 29,5', 40, 100, '70 − 30'], ['198 + 301,5', 500, 5000, '200 + 300']]);
      return { consigne: 'Choisis le bon ordre de grandeur.', html: `${t} est proche de {0}`, trous: [ent(r)], etiquettes: shuffle([r, f, r === 50 ? 10 : 20]).map(String), pourquoi: `${w} = ${r}.` };
    },
    () => { // le résultat est-il possible ?
      const [t, z, ok, w] = pick([['59,8 + 40,3', '100,1', true, '60 + 40 = 100'], ['9,9 + 5,2', '61,9', false, '10 + 5 = 15'], ['50 − 9,8', '40,2', true, '50 − 10 = 40'], ['81,2 − 20,5', '6,07', false, '80 − 20 = 60'], ['3,9 + 6,2', '10,1', true, '4 + 6 = 10']]);
      return { consigne: 'Contrôle avec un ordre de grandeur, sans poser le calcul.', html: `Léo trouve ${t} = ${z}.<br>Est-ce possible ? {0}`, trous: [ouiNon(ok)], etiquettes: ON, pourquoi: `Environ ${w}.`, taille: 5 };
    },
    () => ({ consigne: 'Complète la méthode.', html: 'Pour poser une addition de nombres décimaux, on aligne les {0}. On peut compléter avec des {1}.', trous: [mot(['virgules', 'virgule']), mot(['zéros', 'zéro', '0'])], etiquettes: shuffle(['virgules', 'zéros', 'premiers chiffres']), pourquoi: 'Unités sous unités, dixièmes sous dixièmes : 12,45 + 3,80.', taille: 11 }),
    () => ({ consigne: 'Complète la définition.', html: 'Une valeur approchée simple, qui sert à contrôler un résultat, s’appelle un {0}.', trous: [mot(['ordre de grandeur'])], etiquettes: shuffle(['ordre de grandeur', 'quotient', 'nombre décimal']), pourquoi: 'On remplace les nombres par des nombres proches, faciles à calculer.', taille: 17 }),
    () => { // la course de relais, en plus simple
      const x = pick([12500, 11500, 13500]), y = x + pick([-300, 200, 400]);
      return { consigne: 'La course des petites voitures.', html: `La voiture rouge met ${ecr(x)} s, la bleue ${ecr(y)} s.<br>Écart entre les deux : {0} s`, trous: [num(Math.abs(x - y))], pourquoi: `${ecr(Math.max(x, y))} − ${ecr(Math.min(x, y))} = ${ecr(Math.abs(x - y))}.` };
    }
  ];

  /* ================= Partie II : par 10, 100, 1 000 ; 0,1 ; 0,01 ; 0,001 ================= */
  const gl = (ops, consigne) => () => {
    const { op, m, r } = glisse(ops);
    return { consigne, html: `${ecr(m)} ${op} = {0}`, trous: [num(r, { [m]: 'Le nombre doit changer !', [r * 10]: 'Compte bien les rangs.', [r * 100]: 'Compte bien les rangs.' })], pourquoi: pourquoiGlisse(m, op), taille: 7 };
  };
  const P2 = [
    gl(['× 10', '× 100'], 'Multiplie.'), gl(['× 1 000', '× 100'], 'Multiplie.'), gl(['÷ 10', '÷ 100'], 'Divise.'), gl(['÷ 1 000', '÷ 100'], 'Divise.'), gl(['× 0,1'], 'Multiplie par un dixième.'), gl(['× 0,01', '× 0,001'], 'Multiplie par un nombre tout petit.'),
    () => { // nombre manquant
      const { op, m, r } = glisse(['× 10', '× 100', '× 1 000', '÷ 10', '÷ 100', '÷ 1 000']), [s, k] = [op[0], op.slice(2)];
      return { consigne: 'Le nombre manquant : 10, 100 ou 1 000 ?', html: `${ecr(m)} ${s} {0} = ${ecr(r)}`, trous: [ent(Number(k.replace(/\s/g, '')))], etiquettes: ['10', '100', '1 000'], pourquoi: pourquoiGlisse(m, op), taille: 6 };
    },
    () => { const [x, k] = pick([['0,1', '10'], ['0,01', '100'], ['0,001', '1 000']]); return { consigne: 'Complète la propriété.', html: `Multiplier par ${x}, c’est {0} par {1}.`, trous: [mot(['diviser'], { multiplier: 'Le résultat devient plus petit !' }), ent(Number(k.replace(/\s/g, '')))], etiquettes: shuffle(['diviser', 'multiplier', '10', '100', '1 000']), pourquoi: `${x} est ${{ 10: 'un dixième', 100: 'un centième', '1 000': 'un millième' }[k]}.`, taille: 10 }; },
    () => { const [x, n, g] = pick([['Multiplier par 100', 2, 1], ['Diviser par 10', 1, 0], ['Multiplier par 10', 1, 1], ['Diviser par 1 000', 3, 0], ['Diviser par 100', 2, 0]]); return { consigne: 'Dans le tableau de numération.', html: `${x} : les chiffres se décalent de {0} rang${n > 1 ? 's' : ''} vers la {1}.`, trous: [ent(n), mot([g ? 'gauche' : 'droite'], { [g ? 'droite' : 'gauche']: g ? 'Le nombre devient plus grand.' : 'Le nombre devient plus petit.' })], etiquettes: shuffle(['1', '2', '3', 'gauche', 'droite']), pourquoi: g ? 'Vers la gauche, chaque chiffre vaut plus.' : 'Vers la droite, chaque chiffre vaut moins.', taille: 8 }; },
    () => { const [o, u, p, n] = pick([['Une bille', 'g', 4500, 10], ['Un bonbon', 'g', 3250, 100], ['Une feuille de papier', 'mm', 100, 500], ['Un cube', 'g', 7200, 100]]); const r = p * n; return { consigne: 'Un petit problème.', html: `${o} ${u === 'g' ? 'pèse' : 'a une épaisseur de'} ${ecr(p)} ${u}.<br>${n} ${{ 'Une bille': 'billes', 'Un bonbon': 'bonbons', 'Un cube': 'cubes', 'Une feuille de papier': 'feuilles' }[o]} ${u === 'g' ? 'pèsent' : 'empilées font'} {0} ${u}.`, trous: [num(r)], pourquoi: `${ecr(p)} × ${n} = ${ecr(r)}.`, taille: 6 }; },
    () => { const x = pick([35, 48, 72, 60, 25]); return { consigne: 'Un dixième de…', html: `Le magasin offre un dixième du prix d’un train électrique à ${x} €.<br>${x} × 0,1 = {0} €`, trous: [num(x * 100, { [x * 10000]: 'Un dixième du prix, c’est plus petit que le prix !' })], pourquoi: `C’est partager ${x} € en 10 : ${ecr(x * 100)} €.` }; }
  ];

  /* ================= Partie III : multiplier deux nombres décimaux ================= */
  const P3 = [
    ...[1, 2, 3].map(niv => () => { // placer la virgule
      const p = produit(niv);
      return { consigne: 'Place la virgule.', html: `On sait que ${p.a} × ${p.b} = ${MJ.Dec.ent(p.n)}.<br>Donc ${ecr(p.A)} × ${ecr(p.B)} = {0}`, trous: [num(p.r, { [p.r * 10]: 'Compte les chiffres après la virgule dans les deux facteurs.', [p.r / 10]: 'Il y a trop de chiffres après la virgule.' })], pourquoi: pourquoiProduit(p), taille: 7 };
    }),
    () => { const x = rand(2, 9), y = rand(2, 9); return { consigne: 'Calcule de tête.', html: `0,${x} × ${y} = {0}`, trous: [num(x * y * 100, { [x * y * 10]: 'Un seul chiffre après la virgule dans les facteurs.' })], pourquoi: `${x} × ${y} = ${x * y}, avec 1 chiffre après la virgule.` }; },
    () => { const x = rand(2, 9), y = rand(2, 9); return { consigne: 'Calcule de tête.', html: `0,${x} × 0,${y} = {0}`, trous: [num(x * y * 10, { [x * y * 100]: 'Un chiffre après la virgule dans chaque facteur : deux en tout !' })], pourquoi: `${x} × ${y} = ${x * y}, avec 2 chiffres après la virgule.` }; },
    () => { const [x, y] = pick([[1500, 4], [2500, 2], [2500, 4], [3500, 2], [1200, 5], [1500, 6]]); return { consigne: 'Calcule de tête.', html: `${ecr(x)} × ${y} = {0}`, trous: [num(x * y)], pourquoi: `${ecr(x)} × ${y} = ${ecr(x * y)}.` }; },
    () => { const a = pick([25, 80, 12, 40]), [f, g] = pick([['0,9', 0], ['1,02', 1], ['0,99', 0], ['0,5', 0], ['1,5', 1], ['2', 1], ['0,001', 0]]); return { consigne: 'Sans calculer !', html: `${a} × ${f} est plus {0} que ${a}.`, trous: [mot([g ? 'grand' : 'petit'])], etiquettes: ['grand', 'petit'], pourquoi: `${f} est plus ${g ? 'grand' : 'petit'} que 1.`, taille: 7 }; },
    () => { const [k, u, q] = pick([[4, '0,5', 500], [6, '0,5', 500], [10, '0,7', 700], [5, '0,2', 200], [3, '1,5', 1500]]); return { consigne: 'Le ruban des paquets cadeaux.', html: `Le mètre de ruban coûte ${k} €. Pour ${u} m, on paie {0} €.`, trous: [num(k * q)], pourquoi: `${k} × ${u} = ${ecr(k * q)}.${q < K ? ` C’est moins que ${k} €, car ${u} &lt; 1.` : ''}` }; },
    () => { const [x, y, r, f, w] = pick([['9,9', '5,1', 50, [5, 500], '10 × 5'], ['3,7', '2,1', 8, [80, 1], '4 × 2'], ['4,35', '2,6', 12, [120, 1], '4 × 3'], ['19,8', '3,1', 60, [6, 600], '20 × 3']]); return { consigne: 'Choisis le bon ordre de grandeur.', html: `${x} × ${y} est proche de {0}`, trous: [ent(r)], etiquettes: shuffle([r, ...f]).map(String), pourquoi: `${w} = ${r}.` }; },
    () => { const [x, y, n] = pick([['2,3', '1,4', 2], ['4,35', '2,6', 3], ['0,46', '2', 2], ['1,25', '0,3', 3], ['5,7', '3', 1]]); return { consigne: 'Compte les chiffres après la virgule.', html: `Dans ${x} et ${y}, il y a en tout {0} chiffre${n > 1 ? 's' : ''} après la virgule.`, trous: [ent(n)], pourquoi: 'Le produit posé aura autant de chiffres après la virgule.', taille: 3 }; },
    () => { const [l, L, r] = pick([[3000, 2500, 7500], [1200, 500, 600], [4000, 1500, 6000], [2000, 700, 1400], [1100, 300, 330]]); return { consigne: 'L’aire du tapis de jeu.', html: `Un tapis rectangulaire mesure ${ecr(l)} m sur ${ecr(L)} m.<br>Son aire est {0} m².`, trous: [{ rep: ecr(r), check: s => num(r).check(String(s).replace(/m\s*(²|2)\s*$/i, '')) }], pourquoi: `${ecr(l)} × ${ecr(L)} = ${ecr(r)}.` }; },
    () => ({ consigne: 'Complète la propriété.', html: 'Multiplier un nombre par un nombre plus petit que {0} donne un résultat plus {1} que ce nombre.', trous: [ent(1), mot(['petit'])], etiquettes: shuffle(['1', '0', '10', 'petit', 'grand']), pourquoi: 'Par exemple 12 × 0,8 = 9,6.', taille: 6 })
  ];

  /* ================= Partie IV : la division ================= */
  const eucl = (dMin = 3, dMax = 9) => { const d = rand(dMin, dMax), q = rand(4, 10), r = rand(1, d - 1); return { d, q, r, n: d * q + r }; };
  const P4 = [
    () => { const { d, q, r, n } = eucl(); return { consigne: 'La division euclidienne.', html: `${n} = ${d} × {0} + {1} &nbsp; avec un reste plus petit que ${d}`, trous: [ent(q, { [q - 1]: 'Le reste serait trop grand.', [q + 1]: `${d} × ${q + 1} dépasse ${n}.` }), ent(r, { [r + d]: `Le reste doit être plus petit que ${d}.` })], pourquoi: `${d} × ${q} = ${d * q} et ${n} − ${d * q} = ${r}.`, taille: 3 }; },
    () => { const q = rand(3, 8), r = rand(1, 9), n = 10 * q + r; return { consigne: 'Les boîtes de billes.', html: `On range ${n} billes dans des boîtes de 10.<br>{0} boîtes pleines, et il reste {1} bille${r > 1 ? 's' : ''}.`, trous: [ent(q, { [q + 1]: 'La dernière boîte ne serait pas pleine.' }), ent(r)], pourquoi: `${n} = 10 × ${q} + ${r}.`, taille: 3 }; },
    () => { const [n, d] = pick([[23, 4], [31, 5], [44, 6], [50, 8], [13, 3]]), q = Math.floor(n / d); return { consigne: 'Il faut de la place pour tout le monde.', html: `${n} enfants montent dans un petit train. Chaque wagon a ${d} places.<br>Il faut {0} wagons.`, trous: [ent(q + 1, { [q]: `Il reste encore ${n % d} enfant${n % d > 1 ? 's' : ''} sur le quai.` })], pourquoi: `${n} = ${d} × ${q} + ${n % d} : ${q} wagons ne suffisent pas.`, taille: 3 }; },
    () => { const { d, q, r, n } = eucl(); const [x, m] = pick([[n, 'dividende'], [d, 'diviseur'], [q, 'quotient'], [r, 'reste']]); return { consigne: 'Les mots de la division.', html: `Voici la division euclidienne de ${n} par ${d} :<br>${n} = ${d} × ${q} + ${r}<br>${{ dividende: 'Le nombre qu’on partage', diviseur: 'Le nombre par lequel on divise', quotient: 'Le résultat de la division', reste: 'Ce qu’on n’a pas pu partager' }[m]}, ${x}, est le {0}.`, trous: [mot([m])], etiquettes: ['dividende', 'diviseur', 'quotient', 'reste'], pourquoi: `Dividende ${n}, diviseur ${d}, quotient ${q}, reste ${r}.`, taille: 9 }; },
    () => { const [t, n] = pick([[8400, 2], [6900, 3], [9300, 3], [8800, 4], [5500, 5], [6400, 2]]); return { consigne: 'Divise de tête.', html: `${ecr(t)} ÷ ${n} = {0}`, trous: [num(t / n)], pourquoi: `Vérification : ${n} × ${ecr(t / n)} = ${ecr(t)}.` }; },
    () => { const [t, n] = pick([[9, 2], [7, 2], [15, 2], [11, 2], [5, 2]]); return { consigne: 'Continue après la virgule.', html: `${t} ÷ ${n} = {0}`, trous: [num(t * K / n, { [Math.floor(t / n) * K]: 'Il reste encore 1 à partager : 1 = 10 dixièmes.' })], pourquoi: `Il reste 1 unité, soit 10 dixièmes : 10 ÷ 2 = 5.` }; },
    () => { const [t, n] = pick([[1, 4], [3, 4], [5, 4], [7, 4], [1, 5], [6, 5]]); return { consigne: 'Continue après la virgule.', html: `${t} ÷ ${n} = {0}`, trous: [num(t * K / n)], pourquoi: `On écrit ${t} = ${t},00 et on continue. Vérification : ${n} × ${ecr(t * K / n)} = ${t}.` }; },
    () => { const [t, n] = pick([[7500, 3], [9200, 4], [7600, 2], [8500, 5], [13500, 3], [7200, 3]]); return { consigne: 'Le cadeau commun.', html: `${n} amis partagent le prix d’un jeu à ${eur(t)}.<br>Chacun paie {0} €.`, trous: [num(t / n)], pourquoi: `${ecr(t)} ÷ ${n} = ${ecr(t / n)}. Vérification : ${n} × ${ecr(t / n)} = ${ecr(t)}.` }; },
    () => { const [n, p, m, q] = pick([[2, 5000, 4, 9000], [3, 6000, 2, 5000], [2, 3000, 4, 8000], [5, 10000, 2, 5000], [4, 6000, 2, 3600]]), a = p / n, c = q / m; return { consigne: 'Le meilleur prix.', html: `Un lot de ${n} yoyos coûte ${eur(p)}, un lot de ${m} yoyos coûte ${eur(q)}.<br>Prix d’un yoyo : {0} € dans le lot de ${n}, {1} € dans le lot de ${m}.`, trous: [num(a), num(c)], pourquoi: `${ecr(p)} ÷ ${n} = ${ecr(a)} et ${ecr(q)} ÷ ${m} = ${ecr(c)} : le lot de ${a < c ? n : m} est le plus avantageux.` }; },
    () => ({ consigne: 'Complète la règle.', html: 'Dans une division euclidienne, le {0} est toujours plus petit que le {1}.', trous: [mot(['reste'], { quotient: 'Le quotient peut être grand.' }), mot(['diviseur'], { dividende: 'On le compare au nombre par lequel on divise.' })], etiquettes: shuffle(['reste', 'quotient', 'diviseur', 'dividende']), pourquoi: 'Sinon, on pourrait encore faire une part de plus.', taille: 9 }),
    () => ({ consigne: 'Complète la méthode.', html: 'Dans une division décimale, quand on abaisse le premier chiffre après la virgule du dividende, on place la {0} au {1}.', trous: [mot(['virgule']), mot(['quotient'])], etiquettes: shuffle(['virgule', 'retenue', 'quotient', 'reste']), pourquoi: 'Par exemple 43,5 ÷ 3 = 14,5.', taille: 9 })
  ];

  C.exos = { p1: () => serie(P1, 8), p2: () => serie(P2, 8), p3: () => serie(P3, 8), p4: () => serie(P4, 8) };
  C.exosGens = { p1: P1, p2: P2, p3: P3, p4: P4 };   // pour les vérifications automatiques
  C.aideSaisie = 'Tape un nombre, avec une virgule ou un point (3,5 ou 3.5).';
})(window.MJ);
