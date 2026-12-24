/* Mini-jeu « Le tapis du marchand » (4e · équations, partie II : résolution complète).
   Chaque bande du tapis porte une ligne de la résolution. L'élève les tisse dans l'ordre, de l'équation à la solution.
   Une bande porte une erreur classique : elle ne sert pas. Jeu de réflexion : 6 tapis, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const TYPES = ['un', 'deux', 'deux', 'par', 'deux', 'par'];

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'sah-stage', titre: 'Le tapis du marchand', bouton: '🧶 Tisser', unite: ['tapis réussi', 'tapis réussis'], titreFin: 'Tous les tapis sont vendus !',
      consigne: 'Touche la bande qui vient juste après.',
      regles: ['Un tapis raconte la <strong>résolution d’une équation</strong>, ligne après ligne, jusqu’à la solution.', 'Touche les bandes <strong>dans l’ordre</strong>. Attention : une bande contient une erreur, elle ne sert pas !'],
      tour(api) {
        const P = MJ.Cara.lignes(TYPES[n++ % 6]);
        let k = 1, rates = 0;
        const tapis = h('ol', { class: 'sah-tapis', 'aria-live': 'polite' }), zone = h('div', { class: 'sah-bandes' });
        const tisser = i => tapis.append(h('li', { class: `sah-b${i % 5}` }, h('strong', {}, P.L[i]), P.fait[i] ? h('small', {}, P.fait[i]) : null));
        const finir = ok => {
          zone.remove(); tapis.classList.add('sah-fini');
          const msg = `La solution est ${MJ.Aff.nb(P.s)}.`;
          ok ? api.bon(msg) : api.faux(`${rates > 1 ? 'Lis le tapis terminé. ' : ''}${msg}`); api.continuer();
        };
        const bandes = shuffle([...P.L.slice(1).map((t, i) => ({ t, i: i + 1 })), { t: P.piege.t, i: -1 }]).map(B => {
          const b = h('button', { type: 'button', class: 'sah-bande' }, B.t);
          b.addEventListener('click', () => {
            if (api.fini() || b.disabled) return;
            if (B.i === k) { b.remove(); tisser(k++); sound('pop'); if (k === P.L.length) return finir(true); api.info.innerHTML = '<strong>Bien tissé !</strong> Et la bande suivante ?'; return; }
            b.classList.remove('sah-secoue'); void b.offsetWidth; b.classList.add('sah-secoue');
            if (B.i < 0) { b.disabled = true; b.classList.add('sah-barre'); }
            if (!rates++) return api.essai(B.i < 0 ? `Cette bande contient une erreur. ${P.piege.msg}` : `Il manque une étape avant celle-ci. Maintenant, ${P.fait[k]}.`);
            while (k < P.L.length) tisser(k++);
            finir(false);
          });
          return b;
        });
        zone.append(...bandes);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sah-duo' }, tapis, zone), MJ.Cara.echo(api));
        tisser(0);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-tapis'] = mount;
  Object.assign(mount, { TYPES });
})(window.MJ);
