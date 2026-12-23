/* Mini-jeu « La pile à compléter » (6e · chapitre 20, partie II) : compter des cubes, couche par couche.
   Une caisse grillagée est à moitié remplie de cubes de 1 dm d'arête : combien de cubes dans la caisse pleine, combien y sont déjà, combien en manque-t-il ?
   Les cubes manquants tombent ensuite dans la caisse. Série de 6 sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;
  const CAISSES = [[[3, 2, 2], 2, 5], [[2, 2, 3], 2, 5], [[4, 2, 2], 3, 6], [[3, 2, 3], 4, 8], [[3, 3, 2], 4, 8], [[4, 2, 3], 5, 10], [[4, 3, 2], 5, 10], [[3, 3, 3], 6, 12], [[5, 2, 3], 6, 12]];

  function mount(root, { art, scoreId, backHref }) {
    const { pile, tireRangement, etages } = MJ.Dem, { vol } = MJ.Vol, nb = (x, msgs) => vol(x, null, msgs);
    let num = 0, choix = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dm-stage', serie: 6, titre: 'La pile à compléter', bouton: '📦 Compter les cubes', titreFin: 'Toutes les caisses sont pleines !', unite: ['caisse bien comptée', 'caisses bien comptées'],
      regles: ['Des cubes sont rangés dans une <strong>caisse</strong> (traits rouges). Elle n’est pas encore pleine.', 'Compte <strong>couche par couche</strong> : combien de cubes dans la caisse pleine ? combien y sont déjà ? combien en manque-t-il ? Rien n’est creux : il y a des cubes sous chaque cube.'],
      tour(api) {
        if (num % 6 === 0) choix = [...shuffle(CAISSES.slice(0, 3)).slice(0, 2), ...shuffle(CAISSES.slice(3, 6)).slice(0, 2), ...shuffle(CAISSES.slice(6)).slice(0, 2)];
        const [[a, b, c], mi, ma] = choix[num++ % 6], t = tireRangement(a, b, c, mi, ma), T = a * b * c, E = etages(t.haut), o = { px: 300, py: 210, cage: true, lab: { L: `${a} cubes`, l: `${b} cubes`, h: `${c} cubes` }, aria: `Caisse de ${a} cubes sur ${b} sur ${c}, en partie remplie` };
        const teinte = y => (y % 2 ? 'fonce' : 'carton'), la = (x, y, z) => y < t.haut[z][x];
        const zone = h('div', { class: 'dm-dessin', html: pile(a, b, c, (x, y, z) => (la(x, y, z) ? teinte(y) : null), o) });
        const s = MJ.Cab.saisie(api, {
          html: 'Caisse pleine : {0} cubes<br>Déjà rangés : {1} cubes<br>Il en manque : {2} cubes',
          trous: [nb(T, { [a + b + c]: 'Multiplie les trois dimensions.', [a * b]: 'Ça, c’est une seule couche.' }), nb(t.n, { [T]: 'La caisse n’est pas pleine !' }), nb(T - t.n)],
          indice: `Une couche pleine contient ${a} × ${b} = ${a * b} cubes, et il y a ${c} couches.`,
          pourquoi: `${a} × ${b} × ${c} = ${T}. Rangés, du bas vers le haut : ${E.join(' + ')} = ${t.n}. Manquants : ${T} − ${t.n} = ${T - t.n}.`,
          fin() { for (let y = 0; y < c; y++) api.plus(250 + 350 * y, () => { zone.innerHTML = pile(a, b, c, (x, k, z) => (la(x, k, z) ? teinte(k) : k <= y ? 'vert' : null), o); }); }
        });
        api.stage.dataset.rep = [T, t.n, T - t.n].join('|');
        api.stage.replaceChildren(h('div', { class: 'dm-ordre', html: 'Combien de cubes faut-il <strong>encore</strong> pour remplir la caisse ?' }), h('div', { class: 'dm-ligne' }, h('img', { src: art.img.diable, alt: '', class: 'dm-perso' }), zone), h('div', { class: 'dm-bas' }, s));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dm-pile'] = mount;
})(window.MJ);
