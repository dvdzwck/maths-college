/* Mini-jeu « Le camion à remplir » (6e · chapitre 20, partie II) : combien de cartons cubiques dans un camion ou une caisse ?
   C'est l'exercice « Le déménagement » de la fiche de David : on cherche combien de cartons tiennent en longueur, en largeur et en hauteur, puis on multiplie.
   Le camion se remplit couche par couche. Série de 6 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick } = MJ.U;
  /* [longueur, largeur, hauteur] et arête du carton, en cm ; textes de l'énoncé */
  const M = x => `${String(x / 100).replace('.', ',')} m`, CM = x => `${x} cm`;
  const NIVEAUX = [
    { camion: true, u: M, a: 100, l: [[300, 200, 200], [400, 200, 200], [400, 200, 300], [500, 200, 200]] },
    { u: CM, a: 10, l: [[40, 20, 30], [50, 20, 30], [30, 30, 20], [50, 40, 20]] },
    { u: CM, a: 20, l: [[60, 40, 40], [80, 40, 40], [100, 40, 60], [80, 60, 40]] },
    { camion: true, u: M, a: 50, l: [[200, 100, 100], [250, 100, 100], [200, 100, 150], [300, 100, 100]] },
    { u: CM, a: 5, l: [[20, 10, 10], [25, 10, 10], [15, 10, 20], [30, 10, 15]] },
    { camion: true, u: M, a: 50, l: [[400, 200, 250], [300, 200, 200], [250, 200, 200], [500, 200, 200]] }
  ];

  function mount(root, { art, scoreId, backHref }) {
    const { pile } = MJ.Dem, { vol } = MJ.Vol, nb = (x, msgs) => vol(x, null, msgs);
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', serie: 6, titre: 'Le camion à remplir', bouton: '🚚 Charger !', titreFin: 'Tout est chargé, en route !', unite: ['chargement réussi', 'chargements réussis'],
      regles: ['Combien de <strong>cartons cubiques</strong> peut-on ranger dans le camion, ou dans la caisse ?', 'Cherche combien de cartons tiennent en <strong>longueur</strong>, en <strong>largeur</strong> et en <strong>hauteur</strong>. Puis multiplie ! Attention aux unités : 1 m = 100 cm.'],
      tour(api) {
        const N = NIVEAUX[num++ % 6], d = pick(N.l), [a, b, c] = d.map(x => x / N.a), T = a * b * c, u = N.u, o = { px: N.camion ? 270 : 280, py: 190, cage: true, camion: N.camion, lab: { L: u(d[0]), l: u(d[1]), h: u(d[2]) }, aria: `${N.camion ? 'Camion' : 'Caisse'} de ${d.map(u).join(' sur ')}` };
        const arete = N.a === 100 ? '1 m' : CM(N.a), remplir = n => pile(a, b, c, (x, y) => (y < n ? (y % 2 ? 'fonce' : 'carton') : null), o);
        /* au départ, un seul carton dans le coin : il donne l'échelle */
        const zone = h('div', { class: 'dm-dessin', html: pile(a, b, c, (x, y, z) => (!x && !y && !z ? 'bleu' : null), o) });
        const cote = (x, n) => nb(n, { [x / 100]: N.a === 50 ? 'Dans 1 m, il y a 2 cartons de 50 cm.' : '', [x]: `Divise par l’arête du carton : ${arete}.`, [x / 10]: `Divise par l’arête du carton : ${arete}.` });
        const s = MJ.Cab.saisie(api, {
          html: '<span class="dm-nw">En longueur : {0}</span> &nbsp; <span class="dm-nw">En largeur : {1}</span> &nbsp; <span class="dm-nw">En hauteur : {2}</span><br>En tout : {3} cartons', bouton: 'Charger !',
          trous: [cote(d[0], a), cote(d[1], b), cote(d[2], c), nb(T, { [a + b + c]: 'On multiplie les trois nombres, on ne les additionne pas.', [a * b]: 'Ça, c’est une seule couche.' })],
          indice: N.a === 50 ? 'Dans 1 m, il y a 2 cartons de 50 cm.' : `Combien de fois ${arete} dans chaque longueur ?`,
          pourquoi: `${d.map((x, i) => `${u(x)} : ${[a, b, c][i]}`).join(' ; ')}. En tout ${a} × ${b} × ${c} = ${T} cartons.`,
          fin() { for (let y = 1; y <= c; y++) api.plus(300 * y, () => { zone.innerHTML = remplir(y); }); }
        });
        api.stage.dataset.rep = [a, b, c, T].join('|');
        api.stage.replaceChildren(
          h('div', { class: 'dm-ordre', html: `${N.camion ? 'Camion' : 'Caisse'} de <strong>${d.map(u).join(' × ')}</strong>.<br>Cartons cubiques de <strong>${arete}</strong> d’arête <small>(en bleu)</small>.` }),
          h('div', { class: 'dm-ligne' }, h('img', { src: art.img.colis, alt: '', class: 'dm-perso' }), zone), h('div', { class: 'dm-bas' }, s));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-camion'] = mount;
})(window.MJ);
