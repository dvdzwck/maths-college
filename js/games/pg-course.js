/* Mini-jeu « La course des escargots » (6e · chapitre 15, partie V) : chaque escargot a parcouru une fraction du tour du potager.
   Lequel est devant ? Même dénominateur, comparaison à 1, puis dénominateurs multiples, avec des égalités.
   Les escargots avancent seulement après la réponse. Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, frac } = MJ.U;
  const NOMS = ['Turbo', 'Lola'], ECH = 74;   // un tour = 74 % de la largeur de la piste

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pg-stage', titre: 'La course des escargots', bouton: '🏁 Partez !', seuils: [6, 11], unite: ['duel gagné', 'duels gagnés'], titreTemps: 'Fin de la course !',
      regles: ['Turbo et Lola font la course autour du potager. Chacun a parcouru une <strong>fraction du tour</strong>.',
        'Touche celui qui est <strong>devant</strong>, ou « À égalité ». Même dénominateur ? Compare les numérateurs. Sinon, transforme une fraction !'],
      tour(api) {
        if (!api.stage.querySelector('.pg-couloirs')) num = 0;
        const Q = MJ.Pota.duel(num < 3 ? 0 : num < 5 ? 1 : num % 4 === 3 ? 0 : 2); num++;
        const s = Math.sign(MJ.Pota.compare(...Q)), bon = s > 0 ? 0 : s < 0 ? 1 : 2;
        let fait = false;
        const betes = Q.map((_, i) => h('img', { src: art.img[i ? 'lola' : 'escargot'], alt: '', class: 'pg-coureur' }));
        const couloirs = h('div', { class: 'pg-couloirs' }, Q.map(([n, d], i) => h('button', { type: 'button', class: 'pg-couloir', 'aria-label': `${NOMS[i]} : ${n}/${d} du tour`, onclick: () => repondre(i) },
          h('span', { class: 'pg-dossard', html: `<small>${NOMS[i]}</small>${frac(n, d)}` }), h('span', { class: 'pg-voie' }, h('i', { style: `left:${ECH}%` }), betes[i]))));
        const egal = h('button', { type: 'button', class: 'btn ghost pg-egal', onclick: () => repondre(2) }, '= À égalité');
        function repondre(i) {
          if (fait || api.fini()) return;
          fait = true; egal.disabled = true;
          const why = `${MJ.Pota.pourquoiCompare(...Q)}.`;
          betes.forEach((b, j) => { b.style.left = Q[j][0] / Q[j][1] * ECH + '%'; });
          [...couloirs.children].forEach((c, j) => { c.disabled = true; c.classList.toggle('pg-devant', bon === 2 || bon === j); });
          if (i === bon) { api.bon(why); api.suivant(1400); } else { api.faux(why); api.suivant(3200); }
        }
        api.stage._sol = () => repondre(bon);   // pour les vérifications automatiques
        api.stage.replaceChildren(h('div', { class: 'pg-ordre', html: 'Qui est <strong>devant</strong> ?' }), couloirs, egal,
          h('p', { class: 'pg-aide' }, 'Le drapeau marque 1 tour complet.'));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pg-course'] = mount;
})(window.MJ);
