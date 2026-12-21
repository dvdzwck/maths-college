/* Mini-jeu « Le tableau de bord » (3e · fonctions, partie III : le tableau de valeurs).
   Le tableau de bord de la machine affiche un tableau de valeurs de g. Le robot demande une image ou des antécédents :
   on touche directement les bonnes cases (2e ligne pour une image, 1re ligne pour les antécédents, toutes !).
   Jeu de réflexes : 60 secondes, 3 vies. Le tableau change toutes les 4 questions. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;

  function nouveauTableau() {
    const xs = shuffle([-4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6]).slice(0, 8).sort((a, b) => a - b);
    const ys = xs.map(() => rand(-4, 9));
    /* une image qui revient deux ou trois fois */
    const i = rand(0, 3), j = rand(4, 7); ys[j] = ys[i];
    if (Math.random() < .4) ys[rand(0, 7)] = ys[i];
    return { xs, ys };
  }

  function mount(root, { art, scoreId, backHref }) {
    const { nb, v, fde, tableau } = MJ.Fn;
    let T = null, q = 0;
    return MJ.Atelier.jeu(root, {
      scoreId, backHref, classe: 'in-cadrans', titre: 'Le tableau de bord', bouton: '🎛️ Allumer le tableau de bord',
      consigne: 'Touche les bonnes cases du tableau.', seuils: [6, 11], unite: ['réponse juste', 'réponses justes'],
      regles: ['<strong>Image</strong> de a : pars de a sur la <strong>1<sup>re</sup> ligne</strong> et touche la case <strong>en dessous</strong>.',
        '<strong>Antécédents</strong> de b : cherche b sur la <strong>2<sup>e</sup> ligne</strong> et touche <strong>toutes</strong> les cases au-dessus. S’il n’y en a pas, touche « Aucun dans le tableau ».'],
      tour(api) {
        if (q % 4 === 0) T = nouveauTableau();
        q++;
        const { xs, ys } = T;
        const type = Math.random() < .5 ? 'image' : 'ant';
        let k, b, ant = [];
        if (type === 'image') k = rand(0, xs.length - 1);
        else {
          const absent = Math.random() < .15;
          if (absent) { do { b = rand(-4, 9); } while (ys.includes(b)); }
          else b = Math.random() < .6 ? ys.find((y, i) => ys.indexOf(y) !== i) : pick(ys);
          ant = xs.filter((_, i) => ys[i] === b);
        }
        const panneau = h('div', { class: 'in-panneau-q' },
          h('small', {}, type === 'image' ? 'Le robot demande une image' : 'Le robot demande des antécédents'),
          h('strong', { html: type === 'image' ? `${fde('g', xs[k])} = ?` : `Antécédents de ${nb(b)} ?` }));
        const grille = h('div', { class: 'in-ecran', html: tableau(xs, ys, { nom: 'g', cliquable: true, classe: 'in-tab-bord' }) });
        const cases = [...grille.querySelectorAll('td')];
        let fini = false;
        const trouves = new Set();
        const conclure = (bon, msg) => {
          if (fini) return; fini = true;
          grille.classList.add('in-fige');
          if (type === 'image') cases.find(c => c.dataset.k === 'y:' + k).classList.add('in-case-bon');
          else ant.forEach(x => cases.find(c => c.dataset.k === 'x:' + xs.indexOf(x)).classList.add('in-case-bon'));
          if (bon) { api.bon(msg); api.plus(900, () => this.tour(api)); } else { api.faux(msg); api.plus(2200, () => this.tour(api)); }
        };
        cases.forEach(c => c.addEventListener('click', () => {
          if (fini || api.fini()) return;
          const [ligne, i] = c.dataset.k.split(':'), idx = +i;
          if (type === 'image') {
            if (ligne === 'y' && ys[idx] === ys[k]) { c.classList.add('in-case-bon'); conclure(true, `${fde('g', xs[k])} = ${nb(ys[k])}.`); }
            else { c.classList.add('in-case-faux'); conclure(false, ligne === 'x' ? `L’image se lit sur la 2<sup>e</sup> ligne, sous ${nb(xs[k])} : ${nb(ys[k])}.` : `Sous ${nb(xs[k])}, on lit ${nb(ys[k])}.`); }
          } else {
            if (ligne === 'x' && ant.includes(xs[idx])) {
              if (trouves.has(idx)) return;
              trouves.add(idx); c.classList.add('in-case-bon'); sound('pop');
              if (trouves.size === ant.length) conclure(true, `Antécédent${ant.length > 1 ? 's' : ''} de ${nb(b)} : ${ant.map(nb).join(' et ')}.`);
            } else {
              c.classList.add('in-case-faux');
              conclure(false, ligne === 'y' ? `Les antécédents se lisent sur la 1<sup>re</sup> ligne, au-dessus des cases ${nb(b)}.` : (ant.length ? `${fde('g', xs[idx])} = ${nb(ys[idx])}, pas ${nb(b)}. Antécédents de ${nb(b)} : ${ant.map(nb).join(' et ')}.` : `${nb(b)} n’est pas sur la 2<sup>e</sup> ligne : aucun antécédent dans le tableau.`));
            }
          }
        }));
        const btnAucun = h('button', { class: 'in-rep in-aucun', type: 'button' }, 'Aucun dans le tableau');
        btnAucun.addEventListener('click', () => {
          if (fini || api.fini()) return;
          if (type === 'ant' && !ant.length) { btnAucun.classList.add('in-bon'); conclure(true, `${nb(b)} n’apparaît pas sur la 2<sup>e</sup> ligne.`); }
          else { btnAucun.classList.add('in-mauvais'); conclure(false, type === 'image' ? `Il y a toujours une image dans le tableau : ${fde('g', xs[k])} = ${nb(ys[k])}.` : `${nb(b)} est bien sur la 2<sup>e</sup> ligne.`); }
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'in-bord-tete' }, h('img', { class: 'in-robot-mini', src: art.img.robot, alt: '' }), panneau), grille, h('div', { class: 'in-choix' }, btnAucun));
        void v;
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cadrans = mount;
})(window.MJ);
