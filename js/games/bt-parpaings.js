/* Mini-jeu « Les blocs empilés » (5e · chapitre 14, parties I et II) : un empilement de blocs identiques dessiné en perspective cavalière.
   Combien de blocs en tout (y compris ceux qu'on ne voit pas) ? ou : combien en manque-t-il pour finir le pavé droit ?
   La correction sépare les étages. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h } = MJ.U;
  const NIV = [[4, 7, 4, 1, 3], [5, 9, 3, 2, 3], [6, 11, 3, 2, 3], [7, 12, 3, 3, 3], [8, 14, 4, 2, 3], [8, 16, 3, 3, 3], [10, 18, 4, 3, 3], [12, 20, 4, 3, 4]];
  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'bt-stage', serie: 8, titre: 'Les blocs empilés', bouton: '🧱 Compter les blocs', titreFin: 'Livraison vérifiée !', unite: ['livraison bien comptée', 'livraisons bien comptées'],
      regles: ['Le camion a livré des blocs, tous identiques. Combien y en a-t-il, <strong>même ceux qu’on ne voit pas</strong> ?', 'Aucun bloc ne flotte : sous chaque bloc, il y a un autre bloc ou le sol. Astuce : compte étage par étage.'],
      tour(api) {
        api.info.textContent = '';
        if (!api.stage.querySelector('.bt-pile')) num = 0;
        const B = MJ.Bati, manque = num % 3 === 2, z = B.tirePile(...NIV[num]);
        num++;
        const total = z.L * z.P * z.H, rep = manque ? total - z.n : z.n, px = { px: 320, py: 250 };
        const pile = h('div', { class: 'bt-pile', html: B.blocs(z.haut, px) });
        const champ = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 3, 'aria-label': 'Nombre de blocs' });
        const btn = h('button', { class: 'btn', type: 'submit' }, 'Vérifier'), form = h('form', { class: 'bt-form' }, h('label', {}, champ, ' blocs'), btn);
        const calcul = `${z.etages.join(' + ')} = ${z.n} blocs${z.etages.length > 1 ? ' (de bas en haut)' : ''}.`;
        const pave = `Le pavé complet : ${z.L} × ${z.P} × ${z.H} = ${total} blocs.`;
        let essais = 0;
        form.addEventListener('submit', e => {
          e.preventDefault();
          if (api.fini() || btn.disabled) return;
          const t = champ.value.replace(/\s/g, '');
          if (!/^\d+$/.test(t)) { api.info.textContent = 'Écris un nombre entier.'; return; }
          const ok = Number(t) === rep, expl = manque ? `${pave} Il y en a déjà ${z.n} : ${total} − ${z.n} = ${rep}.` : calcul;
          if (!ok && !essais) {
            essais++;
            pile.innerHTML = B.blocs(z.haut, { ...px, ecart: 1 });
            return api.essai(manque ? (Number(t) === z.n ? 'C’est le nombre de blocs déjà posés. Combien en manque-t-il ?' : `Compte d’abord les blocs du pavé complet : ${z.L} de large, ${z.P} de profondeur, ${z.H} de haut.`) : 'J’ai séparé les étages : compte chaque étage, sans oublier les blocs cachés.');
          }
          btn.disabled = true; champ.value = rep; champ.readOnly = true;
          pile.innerHTML = B.blocs(z.haut, { ...px, ecart: 1, nums: true });
          ok ? api.bon(expl) : api.faux(expl);
          btn.remove(); api.continuer();
        });
        api.stage.replaceChildren(
          h('div', { class: 'bt-ordre', html: manque ? `Combien de blocs faut-il <strong>ajouter</strong> pour obtenir un pavé droit complet de ${z.L} × ${z.P} × ${z.H} (largeur, profondeur, hauteur) ?` : 'Combien de blocs y a-t-il <strong>en tout</strong> ?' }),
          h('div', { class: 'bt-ligne' }, h('img', { src: art.img.benne, alt: '', class: 'bt-petit' }), pile), form);
        champ.focus({ preventScroll: true });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bt-parpaings'] = mount;
})(window.MJ);
