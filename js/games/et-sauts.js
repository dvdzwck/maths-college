/* Mini-jeu « De nénuphar en nénuphar » (6e · demi-droite graduée, partie III : placer un point).
   L'élève fait sauter Rainette sur le nénuphar dont l'abscisse est demandée (entier, décimal ou fraction).
   Série de 8 questions, deux essais. Contient aussi MJ.Mare, partagé avec les autres jeux de l'étang :
   MJ.Mare.zone(art, surPosition) : zone de dessin où un toucher donne la position la plus proche dans la demi-droite. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { SYST, en, ecr, libres, phraseLire, phrasePas, cmp } = MJ.Grad;

  /* z.montrer(o) dessine l'étang ; f(position) est appelée au toucher, avec une position non arrondie */
  MJ.Mare = {
    zone(art, f, classe = '') {
      const el = h('div', { class: `et-zone ${classe}` });
      let o = null;
      el.addEventListener('pointerdown', e => {
        if (!f || !o) return;
        e.preventDefault();
        const r = el.firstElementChild.getBoundingClientRect();
        f(art.mareI(o, (e.clientX - r.left) * 640 / r.width));
      });
      return { el, montrer(x) { o = x; el.innerHTML = art.mare(x); } };
    }
  };

  const GENS = [SYST.entier, SYST.entier, SYST.dixieme, SYST.centieme, SYST.demi, SYST.quart, SYST.quartF, SYST.tiersF, SYST.cinquiemeF];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'et-stage', titre: 'De nénuphar en nénuphar', bouton: '🐸 Sauter !', unite: ['bond réussi', 'bonds réussis'], titreFin: 'Rainette a traversé l’étang !',
      regles: ['Il y a un nénuphar au-dessus de chaque graduation. <strong>Touche celui qui a la bonne abscisse</strong> : Rainette y saute.',
        'Cherche d’abord combien vaut un intervalle. Quand elle est bien placée, valide. Tu as deux essais.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const S = sac.pop()(), cible = pick(libres(S)), v = en(S, cible);
        let pos = 0, essais = 0, fini = false;
        const jouer = i => {
          i = Math.max(0, Math.min(S.n, Math.round(i)));
          if (fini || i === pos) return;
          const de = pos; pos = i; go.disabled = false; sound('pop');
          z.montrer({ ...S, perso: { i, de }, vises: [i] });
        };
        const z = MJ.Mare.zone(art, jouer, 'et-viser');
        const fleche = (t, d, l) => h('button', { class: 'et-pas', type: 'button', 'aria-label': l, onclick: () => jouer(pos + d) }, t);
        const go = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => valider() }, '✔ Valider');
        const bas = h('div', { class: 'et-bas' }, fleche('←', -1, 'Un nénuphar à gauche'), go, fleche('→', 1, 'Un nénuphar à droite'));
        function valider() {
          if (fini || api.fini()) return;
          const ok = pos === cible;
          if (!ok && !essais++) return api.essai(`${phrasePas(S)} Rainette est trop ${cmp(en(S, pos), v) < 0 ? 'à gauche' : 'à droite'}.`);
          fini = true; z.el.classList.remove('et-viser');
          z.montrer({ ...S, perso: { i: cible, de: ok ? null : pos }, vises: [cible] });
          bas.innerHTML = '';
          bas.append(h('p', { class: `et-lu ${ok ? 'et-juste' : 'et-rate'}`, html: `Rainette est en ${ecr(v, S.den)}` }));
          if (ok) api.bon(phraseLire(S, cible)); else api.faux(phraseLire(S, cible));
          api.continuer();
        }
        api.info.textContent = 'Touche un nénuphar, puis valide.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'et-panneau' }, h('small', {}, 'Rainette doit sauter à l’abscisse'), h('strong', { class: 'et-gros', html: ecr(v, S.den) })), z.el, bas);
        z.montrer({ ...S, perso: { i: 0 } });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['et-sauts'] = mount;
})(window.MJ);
