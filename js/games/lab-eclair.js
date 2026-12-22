/* Mini-jeu « Le calcul éclair » (3e · identités remarquables, calcul mental).
   99², 52 × 48, 35² − 34² : choisis d'abord la décomposition qui fait apparaître une identité remarquable,
   puis tape le résultat calculé de tête. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, shuffle, sound, dec } = MJ.U;
  const { valeur, proche } = MJ.Aff;

  function mount(root, { art, scoreId, backHref }) {
    const { carre, produit, difference } = MJ.Idr.NB;
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lab-stage', titre: 'Le calcul éclair', bouton: '⚡ Mettre le courant',
      consigne: 'Choisis la bonne décomposition, puis calcule de tête.', unite: ['calcul réussi', 'calculs réussis'],
      regles: ['Le savant calcule 99² en trois secondes. Son secret : 99² = (100 − 1)² = 10 000 − 200 + 1.',
        'Choisis la <strong>décomposition égale au calcul</strong>, puis tape le résultat.'],
      tour(api) {
        if (!sac.length) sac = shuffle([carre, carre, carre, produit, produit, produit, difference, difference]);
        const N = sac.pop()();
        const zone = h('div', { class: 'lab-suite' });
        const savant = h('img', { class: 'lab-perso', src: art.img.savant, alt: '' });
        const solution = `${N.texte} = ${N.dec} = ${N.calcul} = ${dec(N.res)}.`;
        const suite = (ok, msg) => {
          if (ok) { savant.classList.add('lab-saute'); api.bon(msg); } else api.faux(msg);
          api.plus(ok ? 2000 : 4000, () => this.tour(api));
        };

        zone.append(h('p', { class: 'lab-q' }, 'Quelle décomposition est égale à ce calcul ?'),
          MJ.Foire.choix([{ html: N.dec, bon: true }, ...shuffle(N.faux).slice(0, 2).map(t => ({ html: t, bon: false }))], ok => {
            if (api.fini()) return;
            if (!ok) { suite(false, solution); return; }
            sound('pop');
            const champ = h('input', { class: 'q-trou lab-champ', size: 7, inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Résultat' });
            const bt = h('button', { class: 'btn', type: 'submit' }, 'Valider');
            const form = h('form', { class: 'lab-form' }, h('span', { class: 'lab-formule' }, `${N.texte} = ${N.dec} = `), champ, bt);
            form.addEventListener('submit', e => {
              e.preventDefault();
              if (champ.readOnly || api.fini()) return;
              const x = valeur(champ.value);
              if (x == null) { api.info.textContent = 'Tape un nombre.'; return; }
              champ.readOnly = true; bt.disabled = true;
              const juste = proche(x, N.res);
              champ.classList.add(juste ? 'ok' : 'ko');
              suite(juste, juste ? solution : `${proche(x, N.sansDouble) ? 'Applique l’identité en entier. ' : ''}${solution}`);
            });
            zone.innerHTML = '';
            zone.append(form);
            champ.focus({ preventScroll: true });
          }));

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Calcule de tête'), h('strong', {}, N.texte)), h('div', { class: 'lab-atelier' }, savant), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.labeclair = mount;
})(window.MJ);
