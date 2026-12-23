/* Mini-jeu « Alerte au blizzard » (5e · nombres relatifs, partie III : comparer).
   Des stations polaires annoncent leur température : il faut toucher vite la plus froide (ou la moins froide).
   Deux stations au début, puis trois, puis quatre. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { ecr } = MJ.Rel;
  const NOMS = ['Station Aurore', 'Cap Glaçon', 'Baie des Phoques', 'Pic Givré', 'Port Flocon', 'Lac Gelé'];

  function epreuve(n) {
    const a = rand(2, 9), d = rand(1, 8), s = pick([1, 1, -1]);   // le plus souvent, on compare des négatifs
    const L = pick([
      [-a, -(a + rand(1, 9)), -(a + 12), a].map(x => x * 1000),
      [-a * 1000 - d * 100, -a * 1000 - (d + 1) * 100, -a * 1000, -(a + 1) * 1000],
      [-a * 1000 - d * 100, -a * 1000 - d * 10, -a * 1000 - (d + 1) * 100, -(a - 1) * 1000 - 990],
      [0, -100 * d, 100 * d, -1000 * a],
      [s * a * 1000, s * (a + 3) * 1000 + 500, -s * a * 1000, 0]
    ]), temps = shuffle(L.slice(0, n)), froid = Math.random() < .65;
    return { temps, froid, bon: froid ? Math.min(...temps) : Math.max(...temps) };
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bq-stage', titre: 'Alerte au blizzard', bouton: '❄️ Enfiler son écharpe', titreTemps: 'Le blizzard est passé !',
      consigne: 'Touche vite la bonne station.', unite: ['station trouvée', 'stations trouvées'], seuils: [10, 18],
      regles: ['Les stations polaires annoncent leur température. Touche la station où il fait <strong>le plus froid</strong>… ou <strong>le moins froid</strong> : lis bien la question !', 'Rappel : −15 &lt; −8, donc il fait plus froid à −15 °C qu’à −8 °C.'],
      tour(api) {
        api._n = (api._n || 0) + 1;
        const E = epreuve(api._n <= 4 ? 2 : api._n <= 10 ? 3 : 4), noms = shuffle(NOMS); let fait = false;
        const cartes = E.temps.map((m, i) => {
          const b = h('button', { class: 'bq-station', type: 'button' }, h('img', { src: art.img[['glacon', 'perle', 'plume', 'pingo'][i]], alt: '' }), h('span', {}, noms[i]), h('strong', {}, `${ecr(m)} °C`));
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            const ok = m === E.bon, why = `${E.temps.slice().sort((x, y) => x - y).map(x => ecr(x)).join(' &lt; ')}.`;
            cartes[E.temps.indexOf(E.bon)].classList.add('bq-ok');
            if (ok) api.bon(why); else { b.classList.add('bq-ko'); api.faux(why); }
            api.suivant(ok ? 550 : 2200);
          });
          return b;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: `fo-panneau-q ${E.froid ? '' : 'bq-chaud'}` }, h('small', {}, 'Où fait-il'), h('strong', {}, E.froid ? '❄️ le plus froid ?' : '☀️ le moins froid ?')), h('div', { class: 'bq-stations' }, cartes));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bq-froid'] = mount;
  MJ.GAMES['bq-froid'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
