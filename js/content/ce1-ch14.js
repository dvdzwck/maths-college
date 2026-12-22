/* CE1 · chapitre 14 « Points, segments et angles droits » : carnet de cours et applications directes.
   Reprend le cours « [cours]Points, segments et angles droits.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { seg, Geo } = J, { svg, croix, trait, droite, code, milieu, angle, carre, part, equerre, bout } = Geo, L = J.lireHtml;
  const duo = (a, b) => `<div class="nl-duo-fig cf-trois">${a.map((x, i) => `<div>${x}<p>${b[i]}</p></div>`).join('')}</div>`;
  const regle = (y, l) => `<rect x="6" y="${y}" width="${l - 12}" height="34" fill="#ffe89a" stroke="#a87a00" stroke-width="2"/>${Array.from({ length: Math.floor((l - 24) / 12) }, (_, i) => `<path d="M${14 + i * 12} ${y} v${i % 5 ? 7 : 13}" stroke="#a87a00" stroke-width="2"/>`).join('')}`;
  const S = [100, 110];
  const dessins = { aigu: angle(S, 0, 40, 90, 90), droit: angle(S, 0, 90, 80, 84), obtus: angle(S, 0, 130, 80, 84) };

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Points, droites et segments', court: 'Points et segments', blocs: [
      { t: 'ret', titre: 'Les mots et les dessins', html: `${L}${duo([svg(200, 80, croix([100, 50], 'A')), svg(200, 80, trait([0, 62], [200, 38]) + croix([50, 56], 'B') + croix([150, 44], 'C')), svg(200, 80, trait([24, 50], [176, 50]) + croix([24, 50], 'D') + croix([176, 50], 'E'))], ['Un <strong>point</strong> se dessine avec une petite croix. Son nom est une lettre majuscule.', 'Une <strong>droite</strong> se trace à la règle. Elle continue des deux côtés, sans fin.', `Un <strong>segment</strong> commence à un point et finit à un autre. On l’appelle segment ${seg('D', 'E')}.`])}` },
      { t: 'ex', titre: 'Les torches sur le mur', html: `${L}<p>Malo veut accrocher ses torches bien droit. Il pose sa règle pour vérifier.</p>${duo([svg(240, 90, regle(50, 240) + croix([30, 48], 'A') + croix([110, 48], 'B') + croix([205, 48], 'C')), svg(240, 90, regle(50, 240) + croix([30, 48], 'D') + croix([120, 36], 'E', [0, -13]) + croix([205, 48], 'F'))], ['A, B et C sont alignés.', 'D, E et F ne sont pas alignés.'])}` },
      { t: 'ret', titre: 'Des points alignés', html: `${L}<p>Des points sont <strong>alignés</strong> quand ils sont sur la <strong>même droite</strong>. Je vérifie avec ma règle.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Le milieu d’un segment', court: 'Le milieu', blocs: [
      { t: 'ex', titre: 'Le ruban du chevalier', html: `${L}<p>Zoé plie un ruban en deux : les deux bouts se touchent. Le pli marque le milieu.</p>${svg(420, 80, trait([30, 50], [390, 50]) + code([30, 50], [390, 50]) + croix([30, 50], 'A') + croix([390, 50], 'B') + croix([210, 50], 'M'))}<p>De A à M, il y a la même longueur que de M à B.</p>` },
      { t: 'ret', titre: 'Le milieu', html: `${L}<p>Le <strong>milieu</strong> d’un segment, c’est le point <strong>du segment</strong> qui le partage en <strong>deux longueurs égales</strong>.</p><p>Les petits traits rouges sont un <strong>code</strong>. Ils disent que les deux longueurs sont égales.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Angle droit, aigu ou obtus', court: 'Les angles', blocs: [
      { t: 'ex', titre: 'Le coin de la porte', html: `${L}${svg(240, 160, equerre([50, 135], 0) + angle([50, 135], 0, 90, 170, 125))}<ol><li>Je pose le coin droit de l’équerre sur le sommet.</li><li>Je place un bord le long d’un côté.</li><li>L’autre côté suit l’autre bord : l’angle est <strong>droit</strong>.</li></ol>` },
      { t: 'ret', titre: 'Trois sortes d’angles', html: `${L}${duo([svg(200, 130, part(S, 0, 40, 34, '#a9d2ff') + dessins.aigu), svg(200, 130, dessins.droit + carre(S, 0)), svg(200, 130, part(S, 0, 130, 30, '#ffc7a6') + dessins.obtus)], ['Un angle <strong>aigu</strong> est plus petit que l’angle droit.', 'Un angle <strong>droit</strong>, c’est le coin de l’équerre. On le code avec un petit carré.', 'Un angle <strong>obtus</strong> est plus grand que l’angle droit.'])}` },
      { t: 'att', titre: '', html: `${L}<p>La longueur des côtés ne compte pas. Je regarde seulement l’<strong>ouverture</strong>.</p>` }] }
  ];

  const LETTRES = 'ABCDEFGHKLMN'.split('');
  const noms = n => shuffle(LETTRES).slice(0, n).sort();
  /* Trois points, alignés ou non */
  const troisPoints = (ok, [a, b, c]) => { const g = rand(-24, 24), y = x => 90 + g * (x - 170) / 140, e = ok ? 0 : pick([-1, 1]) * rand(24, 32), x = rand(130, 210); return svg(340, 170, croix([30, y(30)], a) + croix([x, y(x) + e], b) + croix([310, y(310)], c)); };
  const lequel = (ang) => { const o = { aigu: rand(30, 62), droit: 90, obtus: rand(118, 150) }[ang], d = rand(0, 11) * 30, c = [120, 100]; return svg(240, 200, angle(c, d, o, rand(70, 88), rand(70, 88))); };
  const MOTS = ['aigu', 'droit', 'obtus'], DIT = { aigu: 'plus petit que l’angle droit : il est aigu', droit: 'égal au coin de l’équerre : il est droit', obtus: 'plus grand que l’angle droit : il est obtus' };
  const FORMES = [
    ['M30 30 H210 V140 H30 Z', 4], ['M40 30 V140 H200 Z', 1], ['M20 140 H220 L170 40 H70 Z', 0], ['M40 30 H150 L210 140 H40 Z', 2], ['M65 25 H175 V135 H65 Z', 4], ['M120 20 L210 145 H30 Z', 0]
  ];
  const exos = {
    p1() {
      const [a, b, c, d] = noms(4), [p, q, r] = noms(3), [x, y, z] = noms(3), P = [40, 110], Q = [200, 50], ok = pick([true, false]);
      const des = { segment: svg(240, 150, trait(P, Q) + croix(P, a) + croix(Q, b)), droite: svg(240, 150, droite(P, Q) + croix(P, a) + croix(Q, b)), point: svg(240, 150, croix([120, 80], a)) }, NOMS = ['un point', 'une droite', 'un segment'];
      const dire = (k, txt) => ({ consigne: 'Qu’est-ce que c’est ?', fig: des[k], html: '', choix: NOMS, bon: { point: 0, droite: 1, segment: 2 }[k], indice: 'Est-ce que le trait s’arrête aux points, ou est-ce qu’il continue ?', pourquoi: txt });
      const l = shuffle([[des.segment, 1], [des.droite, 0], [svg(240, 150, croix(P, a) + croix(Q, b)), 0]]);
      const aligne = (v, n) => ({ consigne: 'Ces points sont-ils alignés ?', fig: troisPoints(v, n), html: '', choix: ['oui', 'non'], bon: v ? 0 : 1, indice: 'Pose ta règle sur l’écran, ou imagine une droite.', pourquoi: v ? 'Oui, ils sont sur la même droite.' : 'Non, un point est à côté de la droite.' });
      const s = shuffle([[seg(c, d), 1], [seg(c, a), 0], [c + d.toLowerCase(), 0]].slice(0, 2));
      return [
        dire('segment', 'Le trait commence à un point et finit à un autre : c’est un segment.'), dire('droite', 'Le trait continue des deux côtés : c’est une droite.'),
        { consigne: `Touche le segment ${seg(a, b)}.`, html: '', choix: l.map(v => v[0]), bon: l.findIndex(v => v[1]), indice: 'Un segment s’arrête aux deux points.', pourquoi: 'Le segment commence à un point et finit à l’autre.' },
        aligne(ok, [p, q, r]),
        { consigne: 'Comment s’appelle ce segment ?', fig: svg(240, 120, trait([40, 40], [200, 80]) + croix([40, 40], c) + croix([200, 80], d)), html: '', choix: s.map(v => v[0]), bon: s.findIndex(v => v[1]), indice: 'Lis les lettres des deux extrémités.', pourquoi: `C’est le segment ${seg(c, d)}.` },
        aligne(!ok, [x, y, z])
      ];
    },
    p2() {
      const quest = (k, [a, b, m]) => { // k : 'oui', 'pres' (sur le segment, pas au milieu), 'dessus' (hors du segment)
        const A = [30, 90], B = [310, 90], x = k === 'pres' ? pick([90, 110, 230, 250]) : 170, M = [x, k === 'dessus' ? 40 : 90];
        return { consigne: `Le point ${m} est-il le milieu du segment ${seg(a, b)} ?`, fig: svg(340, 130, trait(A, B) + croix(A, a) + croix(B, b) + croix(M, m)), html: '', choix: ['oui', 'non'], bon: k === 'oui' ? 0 : 1, indice: 'Il doit être sur le segment, avec la même longueur de chaque côté.', pourquoi: { oui: 'Oui, les deux longueurs sont égales.', pres: 'Non, un côté est plus long que l’autre.', dessus: 'Non, ce point n’est pas sur le segment.' }[k] };
      };
      const l1 = 2 * rand(3, 8), l2 = rand(4, 9), l3 = 2 * rand(5, 10), ks = shuffle(['oui', 'pres', 'dessus']);
      const long = (n, m) => svg(340, 110, trait([30, 60], [310, 60]) + (m ? code([30, 60], [310, 60]) + croix([170, 60], 'M') : '') + croix([30, 60], 'A') + croix([310, 60], 'B') + `<text x="${m ? 100 : 170}" y="100" text-anchor="middle" font-family="Andika" font-size="22">${n} cm</text>`);
      return [
        quest(ks[0], noms(3)), quest(ks[1], noms(3)),
        { consigne: 'Où est le milieu ?', fig: long(l1), html: `Le segment mesure ${l1} centimètres. Le milieu est à {0} centimètres de A.`, gauche: true, rep: [l1 / 2], indice: `Prends la moitié de ${l1}.`, pourquoi: `La moitié de ${l1}, c’est ${l1 / 2}.` },
        quest(ks[2], noms(3)),
        { consigne: 'M est le milieu du segment.', fig: long(l2, true), html: `De A à M, il y a ${l2} centimètres. De A à B, il y a {0} centimètres.`, gauche: true, rep: [2 * l2], indice: 'Les deux longueurs sont égales.', pourquoi: `${l2} + ${l2} = ${2 * l2}.` },
        { consigne: 'La corde du chevalier.', html: `Une corde mesure ${l3} mètres. Le chevalier la plie en deux. Chaque morceau mesure {0} mètres.`, gauche: true, rep: [l3 / 2], indice: `Prends la moitié de ${l3}.`, pourquoi: `La moitié de ${l3}, c’est ${l3 / 2}.` }
      ];
    },
    p3() {
      const o = shuffle(MOTS), f = shuffle(FORMES).slice(0, 2);
      const sorte = k => ({ consigne: 'Angle aigu, droit ou obtus ?', fig: lequel(k), html: '', choix: MOTS, bon: MOTS.indexOf(k), indice: 'Compare avec le coin d’une feuille.', pourquoi: `Cet angle est ${DIT[k]}.` });
      const compte = ([p, n]) => ({ consigne: 'Combien y a-t-il d’angles droits ?', fig: svg(240, 165, `<path d="${p}" fill="#fff" stroke="#2b2a33" stroke-width="5" stroke-linejoin="round"/>`), html: `{0} angle${J.s(n)} droit${J.s(n)}`.replace(/angle droit|angles droits/, 'angles droits'), rep: [n], max: 1, indice: 'Regarde chaque coin, l’un après l’autre.', pourquoi: `Il y a ${n} angle${J.s(n)} droit${J.s(n)}.` });
      const l = shuffle(MOTS).map(k => [lequel(k), k === 'droit']);
      return [sorte(o[0]), sorte(o[1]), { consigne: 'Touche l’angle droit.', html: '', choix: l.map(v => v[0]), bon: l.findIndex(v => v[1]), indice: 'C’est le coin de l’équerre.', pourquoi: 'L’angle droit, c’est le coin de l’équerre.' }, sorte(o[2]), compte(f[0]), compte(f[1])];
    }
  };
  J.CONTENU('ce1/ch14', { carnet, exos });
})(window.MJ);
