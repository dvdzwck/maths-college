/* Mini-jeu « Le portrait-robot » (5e · chapitre 12) : huit suspects portent un numéro. Trois témoins donnent chacun un indice
   (« Son numéro est divisible par 3 »…). On barre les suspects que l'indice innocente, puis on passe au témoin suivant,
   jusqu'à ce qu'il ne reste que le coupable. Série de 6 affaires sans chrono. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dt-stage', serie: 6, titre: 'Le portrait-robot', bouton: '🕵️ Convoquer les suspects', titreFin: 'Affaires résolues !', unite: ['coupable démasqué sans erreur', 'coupables démasqués sans erreur'],
      regles: ['Huit suspects, huit numéros, un seul coupable. Trois témoins donnent chacun <strong>un indice</strong> sur le numéro du coupable.',
        'À chaque indice, touche <strong>tous les suspects qui ne correspondent pas</strong> pour les barrer, puis valide.'],
      tour(api) {
        num++;
        const { nums, indices, etapes, coupable } = MJ.Enq.affaire(num % 3 === 0), expl = MJ.Enq.expliqueIndice;
        let e = 0, essais = 0, perdu = false;
        const barres = new Set();
        const temoins = h('ol', { class: 'dt-temoins' });
        const grille = h('div', { class: 'dt-suspects' });
        const valider = h('button', { class: 'btn', onclick: verifier }, 'Valider cet indice');
        shuffle([0, 1, 2, 3, 4, 5, 6, 7]).forEach((v, i) => {
          const n = nums[i];
          const c = h('button', { class: 'dt-suspect', type: 'button', 'aria-pressed': 'false', 'aria-label': `Suspect numéro ${n}` },
            h('span', { html: `<svg viewBox="0 0 100 100" aria-hidden="true">${art.visage(v)}</svg>` }), h('b', {}, String(n)));
          c._n = n;
          c.addEventListener('click', () => {
            if (c.disabled || api.fini() || e >= 3) return;
            const mis = !barres.has(n);
            mis ? barres.add(n) : barres.delete(n);
            c.setAttribute('aria-pressed', mis); c.classList.remove('dt-doute');
          });
          grille.append(c);
        });
        const carte = n => [...grille.children].find(c => c._n === n);
        function temoin() {
          temoins.append(h('li', { html: `« Son numéro <strong>${indices[e].t}</strong>. »` }));
          [...temoins.children].forEach((li, i) => li.classList.toggle('dt-actif', i === e));
        }
        function verifier() {
          if (api.fini() || e >= 3) return;
          const ind = indices[e], avant = etapes[e], garder = etapes[e + 1];
          const oubli = avant.find(n => !garder.includes(n) && !barres.has(n)), trop = garder.find(n => barres.has(n));
          if (oubli != null || trop != null) {
            essais++;
            const x = trop != null ? trop : oubli;
            carte(x).classList.add('dt-doute');
            const msg = `${expl(ind, x)} ${trop != null ? `Le numéro ${x} reste suspect.` : `Le numéro ${x} doit être barré.`}`;
            if (essais === 1) { api.essai(msg); return; }
            perdu = true;
            avant.forEach(n => { const b = !garder.includes(n); b ? barres.add(n) : barres.delete(n); carte(n).setAttribute('aria-pressed', b); });
            api.info.innerHTML = `<strong>Indice corrigé.</strong> ${msg}`;
          } else if (e < 2) { MJ.U.sound('good'); api.info.innerHTML = `<strong>Bien vu !</strong> Il reste ${garder.length} suspects. Écoute le témoin suivant.`; }
          grille.querySelectorAll('.dt-doute').forEach(c => c.classList.remove('dt-doute'));
          avant.filter(n => !garder.includes(n)).forEach(n => { carte(n).disabled = true; });
          e++;
          if (e < 3) return temoin();
          valider.remove();
          carte(coupable).classList.add('dt-coupable');
          const fin = `Le coupable porte le numéro ${coupable}.`;
          perdu ? api.faux(`${fin} Relis bien chaque indice pour la prochaine affaire.`) : api.bon(fin);
          api.continuer();
        }
        api.stage.replaceChildren(
          h('div', { class: 'dt-enquete' }, h('img', { src: art.img[num % 2 ? 'detective' : 'badge'], alt: '', class: 'dt-perso' }), temoins), grille, valider);
        temoin();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dt-portrait'] = mount;
})(window.MJ);
