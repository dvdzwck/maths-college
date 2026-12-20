/* Mini-jeu « Le saut en longueur » (6e · nombres décimaux, partie III : droite graduée).
   L'entraîneur annonce la marque à atteindre (4,7 m, puis au centième : 4,36 m). Le bac à sable est gradué :
   touche la graduation où l'athlète doit atterrir. D'abord au dixième, puis au centième (zoom). Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { ecr, droite } = MJ.Dec;
    return MJ.Stade.jeu(root, {
      serie: 8,   // jeu de réflexion : 8 questions sans chrono
      scoreId, backHref, classe: 'st-saut', titre: 'Le saut en longueur', bouton: '🏃 À vos marques !',
      consigne: 'Touche la graduation où l’athlète doit atterrir.', seuils: [5, 10], unite: ['saut réussi', 'sauts réussis'],
      regles: ['L’entraîneur annonce la marque à atteindre. Touche la bonne graduation dans le bac à sable.',
        'Commence par compter la valeur d’un petit intervalle : 0,1 ou 0,01 ?'],
      tour(api) {
        const zoom = api.justes >= 4 && Math.random() < .6;
        const o = zoom
          ? (() => { const deb = 100 * rand(30, 79); return { debut: deb, pas: 10, n: 10, labels: [0, 10] }; })()
          : (() => { const e = rand(2, 6); return { debut: e * 1000, pas: 100, n: 20, labels: [0, 10, 20] }; })();
        let cible; do { cible = rand(1, o.n - 1); } while (o.labels.includes(cible));
        const val = o.debut + cible * o.pas;
        const panneau = h('div', { class: 'st-panneau' }, h('small', {}, zoom ? 'Zoom au centième' : 'Marque à atteindre'), h('strong', {}, `${ecr(val)} m`));
        const bac = h('div', { class: 'st-bac', html: droite({ ...o, cliquable: true, largeur: 720 }) });
        api.stage.innerHTML = '';
        api.stage.append(panneau, bac);
        let joue = false;
        bac.querySelectorAll('.dc-cible').forEach(r => r.addEventListener('pointerdown', e => {
          e.preventDefault();
          if (joue || api.fini()) return;
          joue = true;
          const i = +r.dataset.i, x = o.debut + i * o.pas;
          const pts = i === cible ? [{ i, nom: '✔', couleur: '#1b8a4c' }] : [{ i, nom: '✘', couleur: '#c23a2b' }, { i: cible, nom: '✔', couleur: '#1b8a4c' }];
          bac.innerHTML = droite({ ...o, largeur: 720, points: pts });
          bac.classList.add(i === cible ? 'st-ok' : 'st-ko');
          const pas = ecr(o.pas);
          if (i === cible) api.bon(`Un petit intervalle vaut ${pas} : ${ecr(val)} m.`);
          else api.faux(`Tu as atterri à ${ecr(x)} m. Un petit intervalle vaut ${pas} : ${ecr(val)} m est en vert.`);
          api.plus(i === cible ? 900 : 1800, () => this.tour(api));
        }));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.saut = mount;
})(window.MJ);
