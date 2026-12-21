/* Exercices (type A) du chapitre 8 de 3e « Se repérer dans l'espace ».
   Un exercice par grande partie du cours. Chaque question :
   { consigne, html (avec des trous {0}, {1}…), trous: [{ check, rep }], etiquettes?: [...], pourquoi }
   Toutes les écritures correctes sont acceptées : (4 ; 1,5 ; 2) = 4;1.5;2 = (4 3/2 2) ; 45° N = 45 N = 45 nord = 45°n ;
   30° O = 30 ouest = 30 W ; −30° pour 30° S ; majuscules, accents et articles dans les mots. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;
  const { nb, v, c3, latTxt, lonTxt, geo, num, trou3, trouAngle, Pave, Planis, legendePave, legendeCarte } = MJ.Esp;
  const C = MJ.CONTENT['3e/ch08'];

  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|en|a|au|aux) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const val = sansArticle(s);
      if (ok.some(m => sansArticle(m) === val)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === val);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });
  const tirer = (gens, n) => {
    const out = []; let pool = [];
    while (out.length < n) { if (!pool.length) pool = shuffle(gens); out.push(pool.pop()()); }
    return out;
  };
  const AIDE3 = 'Tape trois nombres séparés par des points-virgules : (4 ; 1,5 ; 2).';
  const AIDE_GEO = 'Tape un angle et sa direction : 45° N, 30 O (ou 30 W), 0°.';

  /* Pavé avec ses sommets, ses graduations et, dessous, ses longueurs et l'unité */
  const pave = (L, P, H, extra = () => '') => {
    const R = Pave({ L, P, H, u: L + P > 9 ? 32 : 40, marge: 28, classe: 'q-pave' });
    return R.svg(R.aretes() + R.graduations() + R.noms() + extra(R)) + legendePave(L, P, H);
  };
  const SOMMETS = (L, P, H) => ({ A: [0, 0, 0], B: [L, 0, 0], C: [L, P, 0], D: [0, P, 0], E: [0, 0, H], F: [L, 0, H], G: [L, P, H], H: [0, P, H] });

  /* ================= Partie I : se repérer dans un pavé droit ================= */
  const P1 = [
    () => {
      const L = rand(3, 6), P = rand(2, 4), H = rand(2, 4);
      const n = pick(['B', 'C', 'D', 'E', 'F', 'G', 'H']), p = SOMMETS(L, P, H)[n];
      return { consigne: 'Lis les coordonnées du sommet.', html: `${pave(L, P, H)}Coordonnées du sommet ${n} : ${n} {0}`, trous: [trou3(p)], pourquoi: `Depuis A, on avance de ${p[0]}, on s’enfonce de ${p[1]} et on monte de ${p[2]} : ${n}${c3(p)}.`, aide: AIDE3, taille: 12 };
    },
    () => {
      const L = rand(3, 6), P = rand(2, 4), H = rand(2, 4);
      const S = SOMMETS(L, P, H), n = pick(['B', 'C', 'D', 'E', 'F', 'G', 'H']);
      return { consigne: 'Retrouve le sommet.', html: `${pave(L, P, H)}Le sommet de coordonnées ${c3(S[n])} est le sommet {0}.`, trous: [mot([n])], etiquettes: ['B', 'C', 'D', 'E', 'F', 'G', 'H'], pourquoi: `${c3(S[n])} : abscisse ${S[n][0]}, ordonnée ${S[n][1]}, altitude ${S[n][2]}. C’est le sommet ${n}.` };
    },
    () => {
      const p = [rand(1, 4), rand(1, 3), rand(1, 3) - (Math.random() < .3 ? .5 : 0)];
      return { consigne: 'Lis les coordonnées du point M.', html: `${pave(5, 4, 3, R => R.chemin(...p) + R.pas(...p) + R.point(...p, { nom: 'M' }))}Coordonnées du point M : M {0}`, trous: [trou3(p)], pourquoi: `On suit le chemin depuis A : ${nb(p[0])} en longueur (rouge), ${nb(p[1])} en profondeur (bleu), ${nb(p[2])} en hauteur (vert). M${c3(p)}.`, aide: AIDE3, taille: 12 };
    },
    () => {
      const [i, nom] = pick([[0, 'abscisse'], [1, 'ordonnée'], [2, 'altitude']]);
      const autres = ['abscisse', 'ordonnée', 'altitude'];
      return { consigne: 'Complète le vocabulaire.', html: `Dans M(${v('x')} ; ${v('y')} ; ${v('z')}), le nombre ${v('xyz'[i])} est l’{0} de M.`, trous: [mot(i === 2 ? ['altitude', 'cote'] : [nom], Object.fromEntries(autres.filter(a => a !== nom).map(a => [a, 'Regarde la place du nombre : abscisse, puis ordonnée, puis altitude.'])))], etiquettes: shuffle(autres.concat(['longueur'])), pourquoi: 'Le premier nombre est l’abscisse (longueur), le deuxième l’ordonnée (profondeur), le troisième l’altitude ou cote (hauteur).' };
    },
    () => {
      const p = shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
      return { consigne: 'Lis les coordonnées.', html: `Le point N${c3(p)} a pour abscisse {0}, pour ordonnée {1} et pour altitude {2}.`, trous: [num(p[0]), num(p[1]), num(p[2])], pourquoi: 'Les coordonnées s’écrivent toujours dans l’ordre (abscisse ; ordonnée ; altitude).' };
    },
    () => {
      const L = pick([4, 6, 8]), P = pick([2, 3, 4]), H = pick([2, 4, 5]);
      const p = [L / 2, P / 2, H / 2];
      return { consigne: 'Donne les coordonnées du centre.', html: `${pave(L, P, H, R => R.point(...p, { nom: 'O' }))}Le centre O du pavé a pour coordonnées {0}`, trous: [trou3(p, { [[L, P, H].map(nb).join('|')]: 'Ce sont les coordonnées du sommet opposé à l’origine. Le centre est au milieu : on prend la moitié.' })], pourquoi: `Chaque coordonnée du centre est la moitié de la dimension : O${c3(p)}.`, aide: AIDE3, taille: 12 };
    },
    () => {
      const L = rand(3, 6), P = rand(2, 4), H = rand(2, 4);
      const S = SOMMETS(L, P, H);
      const [a, b] = pick([['F', 'G'], ['A', 'B'], ['E', 'H'], ['B', 'F'], ['C', 'G'], ['H', 'G'], ['D', 'C']]);
      const m = S[a].map((x, i) => (x + S[b][i]) / 2);
      return { consigne: 'Donne les coordonnées du milieu.', html: `${pave(L, P, H)}Le milieu de [${a}${b}] a pour coordonnées {0}`, trous: [trou3(m)], pourquoi: `${a}${c3(S[a])} et ${b}${c3(S[b])} : le milieu est à mi-chemin, ${c3(m)}.`, aide: AIDE3, taille: 12 };
    },
    () => {
      const L = rand(3, 5), P = rand(2, 4), H = rand(2, 5);
      return { consigne: 'Complète la propriété.', html: `${pave(L, P, H)}Les points de la face du dessous ABCD ont une altitude égale à {0} et ceux de la face du dessus EFGH une altitude égale à {1}.`, trous: [num(0), num(H)], pourquoi: `La face du dessous est au niveau de l’origine (altitude 0) ; la face du dessus est à la hauteur du pavé (altitude ${H}).` };
    },
    () => ({
      consigne: 'Complète.', html: 'Dans le plan, il faut {0} coordonnées pour repérer un point ; dans l’espace, il en faut {1}.',
      trous: [num(2), num(3)], etiquettes: ['1', '2', '3', '4'], pourquoi: 'Dans le plan : abscisse et ordonnée. Dans l’espace, on ajoute l’altitude.'
    }),
    () => {
      const a = pick([2, 3, 4, 5, 6]);
      const [n, p] = pick([['C', [a, a, 0]], ['F', [a, 0, a]], ['H', [0, a, a]], ['G', [a, a, a]]]);
      return { consigne: 'Un cube.', html: `${pave(a, a, a)}ABCDEFGH est un cube d’arête ${a} cm. Coordonnées du sommet ${n} : ${n} {0}`, trous: [trou3(p)], pourquoi: `Dans un cube, longueur, profondeur et hauteur valent ${a} : ${n}${c3(p)}.`, aide: AIDE3, taille: 12 };
    },
    () => {
      const p = shuffle([1, 2, 3, 4, 5]).slice(0, 3);
      const q = [p[1], p[0], p[2]];
      return { consigne: 'Réponds par oui ou non.', html: `Les points M${c3(p)} et N${c3(q)} sont-ils confondus ? {0}`, trous: [mot(['non', 'faux'])], etiquettes: ['oui', 'non'], pourquoi: 'L’ordre des coordonnées compte : M et N n’ont pas la même abscisse, ce sont deux points différents.' };
    }
  ];

  /* ================= Partie II : se repérer sur une sphère ================= */
  const carte = (lat, lon) => {
    const R = Planis({ w: 360, h: 180 });
    return R.svg(R.carte({ pas: 15, pasEt: 30, taille: 9 }) + R.point(lat, lon, { r: 6 }), 'q-carte') + legendeCarte(15);
  };
  const P2 = [
    () => {
      const lat = pick([-1, 1]) * rand(1, 5) * 15, lon = pick([-1, 1]) * rand(1, 11) * 15;
      return { consigne: 'Lis les coordonnées du point orange (lignes tous les 15°).', html: `${carte(lat, lon)}Latitude : {0} ; longitude : {1}`, trous: [trouAngle(lat, 'lat'), trouAngle(lon, 'lon')], pourquoi: `Le point est à ${Math.abs(lat)}° au ${lat > 0 ? 'nord' : 'sud'} de l’équateur (en rouge) et à ${Math.abs(lon)}° à l’${lon > 0 ? 'est' : 'ouest'} du méridien de Greenwich (en vert) : ${geo(lat, lon)}.`, aide: AIDE_GEO, taille: 7 };
    },
    () => {
      const V = pick(C.villes.filter(c => c.lat !== 0));
      return { consigne: 'Donne la latitude et la longitude.', html: `${V.nom} a pour coordonnées géographiques ${geo(V.lat, V.lon)}.<br>Latitude : {0} ; longitude : {1}`, trous: [trouAngle(V.lat, 'lat'), trouAngle(V.lon, 'lon')], pourquoi: 'On écrit toujours la latitude (Nord ou Sud) en premier, puis la longitude (Est ou Ouest).', aide: AIDE_GEO, taille: 7 };
    },
    () => pick([
      { consigne: 'Complète la définition.', html: 'Les {0} sont des demi-cercles qui joignent les deux pôles.', trous: [mot(['méridiens', 'meridien', 'méridien'], { 'parallèles': 'Les parallèles sont des cercles parallèles à l’équateur.' })], etiquettes: ['méridiens', 'parallèles', 'équateurs'], pourquoi: 'Les méridiens vont d’un pôle à l’autre ; les parallèles font le tour de la Terre parallèlement à l’équateur.' },
      { consigne: 'Complète la définition.', html: 'Les {0} sont des cercles parallèles à l’équateur.', trous: [mot(['parallèles', 'parallele', 'parallèle'], { 'méridiens': 'Les méridiens joignent les deux pôles.' })], etiquettes: ['méridiens', 'parallèles', 'grands cercles'], pourquoi: 'Les parallèles font le tour de la Terre parallèlement à l’équateur.' },
      { consigne: 'Complète.', html: 'Le méridien de référence (longitude 0°) passe par la ville de {0}.', trous: [mot(['Greenwich', 'Londres'])], etiquettes: ['Greenwich', 'Paris', 'Quito'], pourquoi: 'Le méridien de référence passe par l’observatoire de Greenwich, à Londres.' },
      { consigne: 'Complète.', html: 'L’{0} partage la Terre en deux hémisphères, Nord et Sud.', trous: [mot(['équateur', 'equateur'])], etiquettes: ['équateur', 'méridien', 'axe des pôles'], pourquoi: 'L’équateur est le grand cercle perpendiculaire à l’axe des pôles.' }
    ]),
    () => ({
      consigne: 'Complète.', html: 'La latitude va de 0° à {0}° Nord ou Sud ; la longitude va de 0° à {1}° Est ou Ouest.',
      trous: [num(90), num(180)], etiquettes: ['45', '90', '180', '360'], pourquoi: 'Du pôle Nord au pôle Sud : 90° + 90°. Autour de la Terre : 180° vers l’est et 180° vers l’ouest.'
    }),
    () => {
      const V = pick(C.villes.filter(c => c.lat !== 0));
      return { consigne: 'Dans quel hémisphère ?', html: `${V.nom} (${geo(V.lat, V.lon)}) est dans l’hémisphère {0} et dans l’hémisphère {1}.`, trous: [mot([V.lat > 0 ? 'Nord' : 'Sud']), mot([V.lon > 0 ? 'Est' : 'Ouest'])], etiquettes: ['Nord', 'Sud', 'Est', 'Ouest'], pourquoi: `La latitude ${latTxt(V.lat)} donne l’hémisphère ${V.lat > 0 ? 'Nord' : 'Sud'}, la longitude ${lonTxt(V.lon)} l’hémisphère ${V.lon > 0 ? 'Est' : 'Ouest'}.` };
    },
    () => {
      const [a, b, c] = shuffle(C.villes.filter(x => x.lat !== 0)).slice(0, 3);
      const bon = [a, b, c].sort((x, y) => Math.abs(x.lat) - Math.abs(y.lat))[0];
      if (Math.abs(a.lat) === Math.abs(b.lat) || Math.abs(a.lat) === Math.abs(c.lat) || Math.abs(b.lat) === Math.abs(c.lat)) return P2[5]();
      return { consigne: 'Compare les latitudes.', html: `${a.nom} (${geo(a.lat, a.lon)}), ${b.nom} (${geo(b.lat, b.lon)}), ${c.nom} (${geo(c.lat, c.lon)}).<br>La ville la plus proche de l’équateur est {0}.`, trous: [mot([bon.nom])], etiquettes: [a.nom, b.nom, c.nom], pourquoi: `C’est la ville dont la latitude est la plus petite, sans regarder Nord ou Sud : ${bon.nom} (${latTxt(bon.lat)}).`, taille: 14 };
    },
    () => ({
      consigne: 'Complète.', html: 'Le chemin le plus court entre deux points de la sphère suit un arc de {0}.',
      trous: [mot(['grand cercle'], { 'parallèle': 'Non : un parallèle n’est pas le plus court chemin (sauf l’équateur).', 'méridien': 'Un méridien est un demi grand cercle, mais en général le plus court chemin n’en suit pas un.' })], etiquettes: ['grand cercle', 'parallèle', 'méridien'], pourquoi: 'Un grand cercle a le même centre et le même rayon que la sphère : c’est la route des avions.', taille: 12
    }),
    () => ({
      consigne: 'Calcule la longueur de l’équateur.', html: 'Le rayon de la Terre est environ 6 370 km. Longueur de l’équateur, arrondie au millier de km : {0} km.',
      trous: [Object.assign(num(40000, { 20000: 'Ça, c’est π × 6 370 : il manque le facteur 2 du périmètre 2πR.' }, 500), { rep: '40 000' })], pourquoi: '2π × 6 370 ≈ 40 024 km, soit environ 40 000 km.'
    }),
    () => {
      const lat = pick([10, 20, 30, 40, -10, -20, -30]), d = pick([20, 30, 40, 50, 60]);
      const sud = lat > 0, lat2 = sud ? lat - d : lat + d;
      return { consigne: 'Calcule la nouvelle latitude.', html: `${carte(lat, -30)}Le voilier (point orange) est à la latitude ${latTxt(lat)}. Il navigue de ${d}° vers le ${sud ? 'sud' : 'nord'}, sur son méridien.<br>Nouvelle latitude : {0}`, trous: [trouAngle(lat2, 'lat', { signe: 'Attention : a-t-il franchi l’équateur ?' })], pourquoi: `${sud ? `${lat} − ${d}` : `${lat} + ${d}`} = ${lat2}${lat2 === 0 ? ' : il est sur l’équateur' : ` : ${latTxt(lat2)}${lat2 * lat < 0 ? ', il a franchi l’équateur' : ''}`}.`, aide: AIDE_GEO, taille: 7 };
    },
    () => {
      const vit = pick([20, 25, 40, 50]);
      const h = 40000 / vit, j = Math.round(h / 24);
      return { consigne: 'Le tour du monde.', html: `Un navigateur fait le tour du monde en suivant l’équateur (40 000 km) à ${vit} km/h.<br>Durée : {0} heures, soit environ {1} jours (au jour près).`, trous: [num(h), num(j)], pourquoi: `40 000 ÷ ${vit} = ${nb(h)} h, et ${nb(h)} ÷ 24 ≈ ${nb(Math.round(h / 24 * 10) / 10)}, soit environ ${j} jours.` };
    },
    () => ({
      consigne: 'Le rayon d’un parallèle.', html: 'Le parallèle 60° N a pour rayon 6 370 × cos 60° = {0} km. Sa longueur est environ {1} km, la moitié de l’équateur.',
      trous: [num(3185), Object.assign(num(20000, {}, 300), { rep: '20 000' })], pourquoi: 'cos 60° = 0,5, donc le rayon est 6 370 × 0,5 = 3 185 km et la longueur 2π × 3 185 ≈ 20 000 km.'
    })
  ];

  C.exos = { p1: () => tirer(P1, 8), p2: () => tirer(P2, 8) };
  C.aideSaisie = 'Tape ta réponse : des coordonnées (4 ; 3 ; 2), un angle (45° N, 30° O), un nombre ou un mot.';
})(window.MJ);
