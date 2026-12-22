/* CE1 · chapitre 7 « Comparer, ranger et placer les nombres » : carnet de cours et applications directes.
   Reprend le cours « [cours]Comparer, ranger et placer les nombres.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { U, D, C, materiel, droite, fmt, enU, enD, enC } = J, L = J.lireHtml, MILLE = '1&nbsp;000';
  const SIGNES = ['&lt;', '=', '&gt;'], bonSigne = (a, b) => (a < b ? 0 : a > b ? 2 : 1);
  const croissant = l => [...l].sort((a, b) => a - b);

  /* Le conseil suit la méthode du cours : nombre de chiffres, puis centaines, dizaines, unités */
  J.comparer = (a, b) => {
    if (a === b) return 'Les deux nombres sont égaux.';
    if (String(a).length !== String(b).length) return 'Compte les chiffres : le plus grand nombre en a plus.';
    const [x, y] = [J.dec(a), J.dec(b)];
    return x[0] !== y[0] ? 'Compare les centaines.' : x[1] !== y[1] ? 'Les centaines sont égales. Compare les dizaines.' : 'Les centaines et les dizaines sont égales. Compare les unités.';
  };
  J.signe = (a, b) => `${fmt(a)} ${SIGNES[bonSigne(a, b)]} ${fmt(b)}`;

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Comparer avec les signes &lt;, &gt; et =', court: 'Comparer', blocs: [
      { t: 'ex', titre: 'La course des rennes', html: `${L}<p>Le renne rouge a parcouru 327 mètres. Le renne vert a parcouru 352 mètres. Lequel est allé le plus loin ?</p><p>${materiel(3, 2, 7)}</p><p>${materiel(3, 5, 2)}</p><p>Il y a autant de ${C('centaines')}. Je compare les ${D('dizaines')} : ${D(2)} est plus petit que ${D(5)}.</p><p><strong>327 &lt; 352</strong>. Le renne vert est allé le plus loin.</p>` },
      { t: 'ret', titre: 'Les signes', html: `${L}<p class="nl-signe" data-dire="">327 <b>&lt;</b> 352</p><p>327 est <strong>plus petit</strong> que 352.</p><p class="nl-signe" data-dire="">352 <b>&gt;</b> 327</p><p>352 est <strong>plus grand</strong> que 327.</p><p>Le signe s’ouvre toujours du côté du <strong>plus grand</strong> nombre.</p>` },
      { t: 'meth', titre: 'Comparer deux nombres', html: `${L}<p>Je compte les chiffres : 98 &lt; 104, car 104 a plus de chiffres.</p><p>S’il y a autant de chiffres, je compare les ${C('centaines')}.</p><p>Si les centaines sont égales, je compare les ${D('dizaines')}.</p><p>Si les dizaines sont égales, je compare les ${U('unités')}.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Ranger et encadrer', court: 'Ranger, encadrer', blocs: [
      { t: 'ret', titre: 'Ranger', html: `${L}<p>L’ordre <strong>croissant</strong>, c’est du plus petit au plus grand.</p><p class="nl-signe" data-dire="">229 &lt; 234 &lt; 239</p><p>L’ordre <strong>décroissant</strong>, c’est du plus grand au plus petit.</p><p class="nl-signe" data-dire="">239 &gt; 234 &gt; 229</p>` },
      { t: 'meth', titre: '', html: `${L}<p>Je cherche le plus petit nombre, je le barre, puis je recommence.</p>` },
      { t: 'ex', titre: 'Encadrer un nombre', html: `${L}<p>Malo compte 247 lumières. Entre quelles dizaines ce nombre se trouve-t-il ?</p><p class="jg-defile">${droite({ de: 240, pas: 1, ecrits: [0, 10], points: { 7: '247' } })}</p><p><span data-dire="">240 &lt; 247 &lt; 250. </span>247 est compris entre 240 et 250.</p>` },
      { t: 'ret', titre: '', html: `${L}<p><strong>Encadrer</strong> un nombre, c’est trouver un nombre plus petit et un nombre plus grand.</p><p>Entre deux ${D('dizaines')} : 247 est compris entre 240 et 250.</p><p>Entre deux ${C('centaines')} : 247 est compris entre 200 et 300.</p>` }] },
    { id: 'p3', num: 'III', titre: 'La demi-droite graduée', court: 'La demi-droite graduée', blocs: [
      { t: 'ex', titre: 'Le chemin du traîneau', html: `${L}<p>Sur quel nombre est le drapeau A ?</p><p class="jg-defile">${droite({ de: 0, pas: 100, ecrits: [0, 1, 2, 10], points: { 6: 'A' } })}</p><p>D’une graduation à la suivante, on avance de 100. Du 0 jusqu’à A, il y a 6 bonds de 100.</p><p>Le drapeau A est sur le nombre <strong>600</strong>.</p>` },
      { t: 'meth', titre: 'Lire une demi-droite graduée', html: `${L}<p>Je regarde deux nombres écrits.</p><p>Je cherche <strong>de combien on avance</strong> à chaque graduation : de 1, de 10 ou de 100.</p><p>Je compte les bonds jusqu’au point.</p>` },
      { t: 'ex', titre: 'Trois demi-droites différentes', html: `${L}<div class="jg-defile" data-dire="">De 1 en 1${droite({ de: 240, pas: 1, ecrits: [0, 1, 2], points: { 5: '245' } })}De 10 en 10${droite({ de: 400, pas: 10, ecrits: [0, 1, 2], points: { 5: '450' } })}</div><p>Le point est toujours à 5 graduations du départ, mais ce n’est pas le même nombre !</p>` }] }
  ];

  const signe = (a, b, ga = fmt(a), gb = fmt(b), indice = J.comparer(a, b)) => ({ consigne: 'Choisis le bon signe.', html: `<span data-dire="">${ga} <i class="nl-trou"></i> ${gb}</span>`, choix: SIGNES, bon: bonSigne(a, b), indice, pourquoi: `${J.signe(a, b)}.` });
  const exos = {
    p1() {
      const c = rand(2, 9), [x, y] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), n = 100 * c + 10 * x + y, m = 100 * c + 10 * y + x, p = rand(75, 99), q = rand(101, 130), e = 100 * rand(1, 9) + 10 * rand(1, 9), [u, v] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), k = 100 * rand(1, 8) + 10 * rand(1, 9), z = 100 * rand(3, 8) + rand(1, 9), w = z - z % 100 - 100 + 90;
      return [
        signe(n, m), signe(p, q), signe(k + u, k + v),
        signe(e, e, e, `${e - e % 100} + ${e % 100}`, 'Calcule d’abord l’addition.'),
        signe(999, 1000),
        signe(z, w, `${enC(Math.floor(z / 100))} et ${enU(z % 10)}`, `${enC(Math.floor(w / 100))} et ${enD(9)}`, 'Écris d’abord chaque nombre en chiffres.')
      ];
    },
    p2() {
      const c = rand(1, 9), [x, y, z] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), l = shuffle([100 * c + 10 * x + y, 100 * c + 10 * y + x, 100 * c + 10 * x + z, 100 * c + 10 * z + y]), m = shuffle([100 * x + 10 * y, 100 * x + y, 100 * y + 10 * x, 10 * x + y]);
      const r = shuffle([100 * x + 10 * y + z, 100 * y + 10 * x + z, 100 * z + 10 * y + x]), d = rand(12, 97), a = 10 * d + rand(1, 9), k = rand(2, 9), b = 100 * k + rand(11, 89), e = 100 * rand(1, 9) + 10 * rand(1, 6), dans = e + rand(3, 17), op = shuffle([dans, e + 23, e - 4]);
      const [r1, r2, r3] = croissant(r);
      return [
        { consigne: 'Touche le plus petit nombre.', html: '', choix: l.map(String), bon: l.indexOf(Math.min(...l)), indice: 'Les centaines sont égales. Compare les dizaines.', pourquoi: `Le plus petit nombre est ${Math.min(...l)}.` },
        { consigne: 'Touche le plus grand nombre.', html: '', choix: m.map(String), bon: m.indexOf(Math.max(...m)), indice: 'Compare d’abord les centaines.', pourquoi: `Le plus grand nombre est ${Math.max(...m)}.` },
        { consigne: 'Range dans l’ordre croissant.', html: `<span data-dire="">${r.join(' ; ')}<br>{0} &lt; {1} &lt; {2}</span>`, rep: [r1, r2, r3], indice: 'Commence par le plus petit.', pourquoi: `Du plus petit au plus grand : ${r1}, ${r2}, ${r3}.` },
        { consigne: 'Encadre entre deux dizaines.', html: `<span data-dire="">{0} &lt; ${a} &lt; {1}</span>`, rep: [10 * d, 10 * d + 10], max: 4, indice: 'Ces deux nombres se terminent par 0.', pourquoi: `${a} est compris entre ${10 * d} et ${10 * d + 10}.` },
        { consigne: 'Encadre entre deux centaines.', html: `<span data-dire="">{0} &lt; ${b} &lt; {1}</span>`, rep: [100 * k, 100 * k + 100], max: 4, indice: 'Ces deux nombres se terminent par deux zéros.', pourquoi: `${b} est compris entre ${100 * k} et ${fmt(100 * k + 100)}.` },
        { consigne: 'Qui se glisse au milieu ?', html: `Quel nombre est compris entre ${e} et ${e + 20} ?`, gauche: true, choix: op.map(String), bon: op.indexOf(dans), indice: `Il est plus grand que ${e} et plus petit que ${e + 20}.`, pourquoi: `${dans} est compris entre ${e} et ${e + 20}.` }
      ];
    },
    p3() {
      const lire = (de, pas, ecrits, i, conseil) => ({ consigne: 'Quel nombre est sous le drapeau ?', fig: droite({ de, pas, ecrits, points: { [i]: '?' } }), html: '{0}', rep: [de + i * pas], max: 4, indice: conseil, pourquoi: `On avance de ${pas} à chaque graduation. Le drapeau est sur ${fmt(de + i * pas)}.` });
      const a = 10 * rand(11, 97), b = 100 * rand(1, 8), i = rand(3, 9), j = rand(4, 9), k = rand(3, 8), pas = pick([1, 10, 100]), de = pas === 100 ? 0 : pas === 10 ? 100 * rand(1, 8) : 10 * rand(11, 97), m = rand(2, 7);
      return [
        lire(0, 100, [0, 1], k, 'On avance de 100 à chaque graduation. Compte les bonds.'),
        lire(b, 10, [0, 1, 2], j, 'On avance de 10 à chaque graduation. Compte les bonds.'),
        lire(a, 1, [0, 1, 2], i, 'On avance de 1 à chaque graduation. Compte les bonds.'),
        { consigne: 'De combien avance-t-on à chaque graduation ?', fig: droite({ de, pas, ecrits: [0, 1, 2] }), html: '', choix: ['1', '10', '100'], bon: [1, 10, 100].indexOf(pas), indice: 'Compare deux nombres qui se suivent.', pourquoi: `De ${de} à ${de + pas}, on avance de ${pas}.` },
        { consigne: 'Attention, le départ n’est pas écrit.', fig: droite({ de: b, pas: 10, ecrits: [m, m + 1], points: { [m + 2]: '?' } }), html: '{0}', rep: [b + 10 * (m + 2)], indice: 'Pars des deux nombres écrits.', pourquoi: `On avance de 10 à chaque graduation. Le drapeau est sur ${b + 10 * (m + 2)}.` },
        { consigne: 'Trouve le nombre du milieu.', fig: droite({ de: b, pas: 10, ecrits: [0, 10], points: { 5: '?' } }), html: '{0}', rep: [b + 50], indice: `Il y a 10 bonds de ${b} à ${b + 100}.`, pourquoi: `Le nombre du milieu est ${b + 50}.` }
      ];
    }
  };
  J.CONTENU('ce1/ch07', { carnet, exos });
})(window.MJ);
