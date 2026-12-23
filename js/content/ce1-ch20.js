/* CE1 · chapitre 20 « Les figures planes et le cercle » : carnet de cours et applications directes.
   Reprend le cours « [cours]Les figures planes et le cercle.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const { forme, formeSeule, compas, Geo } = J, { svg, croix, trait } = Geo, L = J.lireHtml;
  const COUL = { carre: '#d5e6f7', rectangle: '#d6efdc', triangle: '#ffe0c8', trect: '#ffdcd8' };
  const carte = (t, txt) => `<div>${formeSeule(t, 0, { fond: COUL[t], code: true })}<p>${txt}</p></div>`;
  const cercle = (c, r, col = '#1969be') => `<circle cx="${c[0]}" cy="${c[1]}" r="${r}" fill="none" stroke="${col}" stroke-width="5"/>`;
  const C = [110, 125];

  const carnet = [
    { id: 'p1', num: 'I', titre: 'Carré, rectangle, triangle', court: 'Les figures', blocs: [
      { t: 'ret', titre: 'Les mots de la géométrie', html: `${L}${svg(260, 170, `<path d="M30 140H190L230 50L80 25Z" fill="#fff6cf" stroke="#2b2a33" stroke-width="4" stroke-linejoin="round"/><path d="M36 140H184" stroke="#1969be" stroke-width="7"/>${[[30, 140], [190, 140], [230, 50], [80, 25]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#c62f2f"/>`).join('')}`)}<p>Un <strong>côté</strong> est un segment du bord. Il est en bleu.</p><p>Un <strong>sommet</strong> est un coin : deux côtés s’y rejoignent. Il est en rouge.</p><p>Cette figure a 4 côtés et 4 sommets.</p>` },
      { t: 'ret', titre: 'Les figures à connaître', html: `${L}<div class="nl-duo-fig">${carte('carre', 'Le <strong>carré</strong> a 4 angles droits, et ses 4 côtés ont la même longueur.')}${carte('rectangle', 'Le <strong>rectangle</strong> a 4 angles droits. Les côtés qui sont l’un en face de l’autre ont la même longueur.')}${carte('triangle', 'Le <strong>triangle</strong> a 3 côtés et 3 sommets.')}${carte('trect', 'Le <strong>triangle rectangle</strong> a un angle droit.')}</div>` }] },
    { id: 'p2', num: 'II', titre: 'Reconnaître et tracer', court: 'Vérifier, tracer', blocs: [
      { t: 'att', titre: 'Attention, piège !', html: `${L}<div class="nl-duo-fig"><div>${formeSeule('para')}<p>Cette figure n’est pas un rectangle : ses angles ne sont pas droits.</p></div><div>${formeSeule('rectangle', -14, { code: true })}<p>Cette figure est un rectangle, même si elle est penchée.</p></div></div>` },
      { t: 'meth', titre: 'Vérifier une figure', html: `${L}<ol><li>Je compte les <strong>côtés</strong>.</li><li>Je cherche les <strong>angles droits</strong> avec mon équerre.</li><li>Je mesure les côtés avec ma <strong>règle</strong>.</li></ol>` },
      { t: 'meth', titre: 'Tracer un rectangle', html: `${L}<ol><li>Je trace un côté avec ma règle.</li><li>Avec l’équerre, je trace un angle droit à chaque bout. Je mesure la longueur des deux côtés.</li><li>Je relie les deux points.</li></ol>${svg(300, 170, `${Geo.equerre([60, 145], 0)}<path d="M60 145V45H240V145Z" fill="none" stroke="#1969be" stroke-width="5" stroke-linejoin="round"/>${J.angleDroit([240, 145], [240, 45], [60, 145], 18)}`)}` }] },
    { id: 'p3', num: 'III', titre: 'Le cercle au compas', court: 'Le cercle', blocs: [
      { t: 'ex', titre: 'La danse de Lili', html: `${L}<p>Lili vole autour d’une fleur. Elle reste toujours à la même distance de la fleur.</p>${svg(240, 230, `<circle cx="120" cy="115" r="82" fill="none" stroke="#cf4a10" stroke-width="4" stroke-dasharray="9 7"/><image href="${J.ruche('tournesol')}" x="98" y="93" width="44" height="44"/>${[20, 110, 215, 300].map(a => { const [x, y] = Geo.bout([120, 115], a, 82); return `<image href="${J.ruche('abeille')}" x="${x - 17}" y="${y - 17}" width="34" height="34"/>`; }).join('')}`)}<p>Elle dessine un <strong>cercle</strong>. La fleur est au <strong>centre</strong>.</p>` },
      { t: 'ret', titre: 'Cercle et disque', html: `${L}<div class="nl-duo-fig"><div>${svg(150, 130, cercle([75, 65], 48) + croix([75, 65], 'O', [0, 34]))}<p>Tous les points du <strong>cercle</strong> sont à la même distance du centre.</p></div><div>${svg(150, 130, forme('disque', [75, 65], 56))}<p>Le <strong>disque</strong>, c’est toute la surface à l’intérieur.</p></div></div>` },
      { t: 'meth', titre: 'Tracer un cercle', html: `${L}${svg(230, 220, cercle(C, 78) + compas(C, [188, 125]) + croix(C, 'O', [-18, 26]) + croix([188, 125], 'A', [20, 26]))}<ol><li>Je pique la <strong>pointe</strong> du compas sur le centre O.</li><li>J’écarte le compas pour poser la <strong>mine</strong> sur le point A.</li><li>Je tourne sans changer l’écartement.</li></ol>` }] }
  ];

  const NOMS = { carre: 'un carré', rectangle: 'un rectangle', triangle: 'un triangle', trect: 'un triangle rectangle' };
  const POURQUOI = { carre: 'Il a 4 angles droits et 4 côtés de même longueur : c’est un carré.', rectangle: 'Il a 4 angles droits, mais pas 4 côtés égaux : c’est un rectangle.', triangle: 'Il a 3 côtés, et aucun angle droit : c’est un triangle.', trect: 'Il a 3 côtés et un angle droit : c’est un triangle rectangle.' };
  const exos = {
    p1() {
      const COT = { trapeze: 4, triangle: 3, triangle2: 3, para: 4, penta: 5, hexa: 6, losange: 4 }, [a, b] = [pick(['penta', 'hexa']), pick(['trapeze', 'triangle2', 'para'])], o = shuffle(['carre', 'rectangle', 'triangle', 'trect']);
      const nom = (t, code = true) => ({ consigne: 'Quel est le nom le plus précis ?', fig: formeSeule(t, rand(-3, 3) * 9, { code, fond: '#fff6cf' }), html: '', choix: Object.values(NOMS), bon: Object.keys(NOMS).indexOf(t), indice: 'Compte les côtés, puis cherche les angles droits.', pourquoi: POURQUOI[t] });
      const compte = (t, m) => ({ consigne: `Combien y a-t-il de ${m} ?`, fig: formeSeule(t, rand(-2, 2) * 8, { fond: '#fff6cf' }), html: `{0} ${m}`, rep: [COT[t]], max: 1, indice: m === 'sommets' ? 'Un sommet, c’est un coin.' : 'Un côté, c’est un segment du bord.', pourquoi: `Il y a ${COT[t]} ${m}.` });
      return [compte(a, 'côtés'), nom(o[0]), compte(b, 'sommets'), nom(o[1]), nom(o[2]), nom(o[3])];
    },
    p2() {
      const rect = (t, ok) => ({ consigne: 'Est-ce un rectangle ?', fig: formeSeule(t, rand(-3, 3) * 8, { code: true, fond: '#fff6cf' }), html: '', choix: ['oui', 'non'], bon: ok ? 0 : 1, indice: 'Un rectangle a 4 angles droits. Cherche les petits carrés rouges.', pourquoi: ok ? 'Oui, il a 4 angles droits.' : 'Non, ses angles ne sont pas droits.' });
      const vf = ([t, ok, pq]) => ({ consigne: 'Vrai ou faux ?', html: t, gauche: true, choix: ['vrai', 'faux'], bon: ok ? 0 : 1, indice: 'Dessine la figure dans ta tête.', pourquoi: pq });
      const v = shuffle([['Un carré a 4 angles droits.', 1, 'C’est vrai pour tous les carrés.'], ['Un rectangle a toujours 4 côtés de la même longueur.', 0, 'Dans un rectangle, un côté peut être plus long que l’autre.'], ['Un triangle rectangle a 3 côtés.', 1, 'C’est un triangle, donc il a 3 côtés.'], ['Une figure qui a 4 côtés est toujours un carré.', 0, 'Un rectangle aussi a 4 côtés.'], ['Un triangle a 4 sommets.', 0, 'Un triangle a 3 sommets.']]).slice(0, 2);
      const o = shuffle([[pick(['rectangle', 'fin']), 1], [pick(['para', 'trapeze']), 0]]), c = rand(3, 9);
      const OUT = shuffle([['l’équerre', 1], ['le compas', 0], ['les ciseaux', 0]]);
      return [
        rect(...o[0]), vf(v[0]), { consigne: 'Quel outil choisir ?', html: 'Pour vérifier un angle droit, je prends…', gauche: true, choix: OUT.map(x => x[0]), bon: OUT.findIndex(x => x[1]), indice: 'Cet outil a un coin droit.', pourquoi: 'L’équerre a un angle droit.' }, rect(...o[1]), vf(v[1]),
        { consigne: 'Les côtés du carré.', fig: formeSeule('carre', 0, { code: true, fond: '#fff6cf' }), html: `Un côté du carré mesure ${J.lg(c, 'cm')}. Les autres côtés mesurent aussi {0} ${J.unite('cm')}.`, gauche: true, rep: [c], indice: 'Les 4 côtés du carré ont la même longueur.', pourquoi: 'Les 4 côtés du carré ont la même longueur.' }
      ];
    },
    p3() {
      const [o, a, b, c] = shuffle('ABCDEFGKLM'.split('')).slice(0, 4), K = [150, 120], pts = [[K, o], [Geo.bout(K, 20, 88), a], [Geo.bout(K, 200, 45), b], [Geo.bout(K, 130, 88), c]];
      const fig = () => svg(300, 240, cercle(K, 88, '#2b2a33') + pts.map(([p, n], i) => croix(p, n, [[0, 32], [24, 8], [0, -14], [-8, -14]][i])).join(''));
      const q = (consigne, bon, indice, pourquoi, noms = [o, a, b]) => { const l = shuffle(noms); return { consigne, fig: fig(), html: '', choix: l, bon: l.indexOf(bon), indice, pourquoi }; };
      const cd = pick([['cercle', 'Seulement la ligne : c’est un cercle.'], ['disque', 'Toute la surface est coloriée : c’est un disque.']]), ok = pick([true, false]);
      return [
        q('Quel point est le centre du cercle ?', o, 'Le centre est au milieu.', `Le centre est le point ${o}.`), q('Quel point est sur le cercle ?', a, 'Cherche un point sur la ligne.', `Le point ${a} est sur la ligne.`),
        { consigne: 'Cercle ou disque ?', fig: formeSeule(cd[0]), html: '', choix: ['un cercle', 'un disque'], bon: cd[0] === 'cercle' ? 0 : 1, indice: 'Est-ce que c’est une ligne, ou toute la surface ?', pourquoi: cd[1] },
        { consigne: 'Quel outil choisir ?', html: 'Pour tracer un cercle, je prends…', gauche: true, choix: ['l’équerre', 'le compas', 'la règle'], bon: 1, indice: 'Cet outil a une pointe et une mine.', pourquoi: 'Le compas sert à tracer des cercles.' },
        { consigne: `Le point ${ok ? c : b} est-il sur le cercle ?`, fig: fig(), html: '', choix: ['oui', 'non'], bon: ok ? 0 : 1, indice: 'Regarde si le point touche la ligne.', pourquoi: ok ? 'Oui, il est sur la ligne.' : 'Non, il est à l’intérieur.' },
        { consigne: 'Le compas.', html: 'Où faut-il piquer la pointe du compas ?', gauche: true, choix: ['sur le cercle', 'sur le centre', 'n’importe où'], bon: 1, indice: 'La pointe ne bouge pas quand on tourne.', pourquoi: 'La pointe reste sur le centre du cercle.' }
      ];
    }
  };
  J.CONTENU('ce1/ch20', { carnet, exos });
})(window.MJ);
