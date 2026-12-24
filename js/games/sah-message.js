/* Mini-jeu « Le message dans le sable » (4e · équations, partie III : mettre un problème en équation).
   Un problème est raconté. 1) L'élève écrit l'équation avec des pierres gravées (deux pierres ne servent pas).
   2) Il la résout et tape la valeur de x. Toute équation équivalente est acceptée. Jeu de réflexion : 6 messages, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'sah-stage', titre: 'Le message dans le sable', bouton: '📜 Lire les messages', unite: ['message compris', 'messages compris'], titreFin: 'Plus aucun secret dans le désert !',
      consigne: 'Écris l’équation avec les pierres.',
      regles: ['<strong>1.</strong> Touche les pierres dans l’ordre pour écrire l’<strong>équation</strong> qui traduit le problème. Certaines ne servent pas. Touche une pierre posée pour la retirer.', '<strong>2.</strong> Résous l’équation et tape la valeur de <strong>x</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(MJ.Cara.PB);
        const P = sac.pop()(), juge = MJ.Eq.equation(P.eq, P.msgs), posees = [];
        let rates = 0, fini = false;
        const rang = h('div', { class: 'sah-rang', role: 'group', 'aria-label': 'Ton équation' }), tas = h('div', { class: 'sah-tas' }), zone = h('div', { class: 'sah-atelier' });
        const pierres = shuffle([...P.tuiles, ...P.leurres]).map(t => h('button', { type: 'button', class: 'sah-pierre' }, t));
        const ranger = () => { rang.classList.toggle('sah-vide', !posees.length); };
        pierres.forEach(b => { const t = b.textContent; b._t = t; b.addEventListener('click', () => {
          if (fini || api.fini()) return;
          sound('flip');
          const i = posees.indexOf(b);
          if (i < 0) { posees.push(b); rang.append(b); } else { posees.splice(i, 1); tas.append(b); }
          rang.classList.remove('sah-non'); ranger();
        }); });
        tas.append(...pierres); ranger();
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          if (!posees.length) { api.info.textContent = 'Pose d’abord des pierres pour écrire l’équation.'; return; }
          const r = juge.check(posees.map(b => b._t).join(' '));
          if (r.ok) { sound('good'); api.info.innerHTML = '<strong>Bonne équation !</strong> Résous-la maintenant.'; return resoudre(posees.map(b => b._t).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')')); }
          rang.classList.add('sah-non');
          const aide = r.msg || 'Relis l’énoncé : que représente chaque nombre ?';
          if (!rates++) return api.essai(aide);
          api.essai(`${aide} La bonne équation est ${P.eq}. Résous-la.`); resoudre(P.eq);
        } }, 'Valider l’équation');
        zone.append(rang, tas, go);

        function resoudre(texte) {
          fini = true;
          let essais = 0, fait = false;
          const { c, el } = MJ.Som.champ('Valeur de x', () => valider(), 5), J = MJ.Cara.sol(P.sol), bt = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
          c.addEventListener('input', () => c.classList.remove('ko'));
          function valider() {
            if (fait || api.fini()) return;
            if (!c.value.trim()) { api.info.textContent = 'Tape d’abord la valeur de x.'; return; }
            const r = J.check(c.value);
            if (!r.ok) { c.classList.add('ko'); if (!essais++) { c.select(); return api.essai(r.msg || 'Résous pas à pas, puis vérifie en remplaçant x dans l’équation.'); } c.value = J.rep; c.classList.replace('ko', 'corrige'); } else c.classList.add('ok');
            fait = true; c.readOnly = true; bt.remove();
            const why = `${P.resout} ${P.phrase}`; r.ok ? api.bon(why) : api.faux(why); api.continuer();
          }
          zone.innerHTML = '';
          zone.append(h('p', { class: 'sah-calcul' }, texte), h('div', { class: 'sah-saisie' }, h('span', {}, 'x ='), el, P.unite ? h('span', {}, P.unite) : null, bt));
          c.focus({ preventScroll: true });
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sah-parchemin' }, h('div', {}, h('strong', {}, P.nom), h('p', {}, P.texte), h('p', { class: 'sah-soit' }, `Soit x ${P.x}.`)), P.fig ? h('div', { class: 'sah-fig', html: P.fig }) : null), zone, MJ.Cara.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-message'] = mount;
})(window.MJ);
