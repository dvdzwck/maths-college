/* Mini-jeu « La balance du zoo » (6e · chapitre 13, partie II) : la fiche donne la masse de l'animal en kg, hg ou dag, les poids sont en g et en kg.
   On pose les poids qui équilibrent la balance ; elle ne bouge qu'à la pesée, il faut donc convertir. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3], POIDS = [2000, 1000, 500, 200, 100, 50, 20, 10], MAX = 10, TR = '#22382c';
  const nom = g => (g >= 1000 ? `${g / 1000} kg` : `${g} g`);

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', serie: 8, titre: 'La balance du zoo', bouton: '⚖️ Sortir les poids', titreFin: 'La pesée est finie !', unite: ['animal bien pesé', 'animaux bien pesés'],
      regles: ['Pose des <strong>poids</strong> sur le plateau de droite pour avoir exactement la masse écrite sur la fiche.', 'Les poids sont en grammes et en kilogrammes : <strong>convertis</strong> d’abord la masse. Touche un poids posé pour le reprendre.'],
      tour(api) {
        const U = MJ.Uni, A = U.pesee(NIV[num++ % 8]), mis = []; let essais = 0, fini = false;
        const total = () => mis.reduce((s, x) => s + x, 0), masse = g => U.mes(g * 1000, 'g');
        const vue = h('div', { class: 'zo-bascule' }), plateau = h('div', { class: 'zo-plateau', 'aria-live': 'polite' });
        /* angle : −1 (l'animal est plus lourd), 0, 1 (les poids sont plus lourds) */
        function dessiner(etat) {
          const d = etat * 26, gy = 96 - d, dy = 96 + d, plat = (x, y) => `<path d="M${x} ${y} L${x - 74} ${y + 128} M${x} ${y} L${x + 74} ${y + 128}" stroke="${TR}" stroke-width="2.5"/><path d="M${x - 88} ${y + 128} H${x + 88} Q${x + 60} ${y + 152} ${x} ${y + 152} Q${x - 60} ${y + 152} ${x - 88} ${y + 128} Z" fill="#d8593a" stroke="${TR}" stroke-width="3.5"/>`;
          let px = 0; const rangee = mis.slice(0, 5), haut = mis.slice(5);
          const ligne = (l, y0) => { const larg = l.length * 33; px = 420 - larg / 2 + 16; return l.map(g => { const s = art.poids(g, px, y0, .7); px += 33; return s; }).join(''); };
          vue.innerHTML = `<svg viewBox="0 0 540 300" role="img" aria-label="Balance à deux plateaux : ${A.nom} à gauche, les poids à droite"><path d="M270 60 V270" stroke="${TR}" stroke-width="12"/><path d="M196 284 q74 -34 148 0 Z" fill="#2f8f5b" stroke="${TR}" stroke-width="4"/>
            ${plat(120, gy)}${plat(420, dy)}<path d="M120 ${gy} L420 ${dy}" stroke="${TR}" stroke-width="10" stroke-linecap="round"/><circle cx="270" cy="96" r="13" fill="#ffcc4d" stroke="${TR}" stroke-width="4"/>
            <image href="${art.img[A.img]}" x="62" y="${gy + 26}" width="116" height="102" preserveAspectRatio="xMidYMax meet"/>${ligne(haut, dy + 90)}${ligne(rangee, dy + 127)}</svg>`;
        }
        function montrer(etat = -.6) {
          mis.sort((a, b) => b - a);
          plateau.replaceChildren(...(mis.length ? mis.map((g, i) => h('button', { class: 'zo-poids', type: 'button', disabled: fini, 'aria-label': `Reprendre le poids de ${nom(g)}`, onclick: () => { mis.splice(i, 1); sound('flip'); montrer(); } }, nom(g))) : [h('span', { class: 'zo-vide' }, 'Aucun poids sur le plateau.')]));
          dessiner(etat);
        }
        const boite = h('div', { class: 'zo-boite' }, POIDS.map(g => h('button', { class: 'zo-poids', type: 'button', 'aria-label': `Poser un poids de ${nom(g)}`, onclick: () => {
          if (fini || api.fini()) return;
          if (mis.length >= MAX) { api.info.textContent = `Pas plus de ${MAX} poids : utilise des poids plus lourds.`; return; }
          mis.push(g); sound('pop'); montrer();
        } }, nom(g))));
        const btn = h('button', { class: 'btn', onclick: peser }, 'Peser');
        function peser() {
          if (fini || api.fini()) return;
          if (!mis.length) { api.info.textContent = 'Pose d’abord des poids sur le plateau.'; return; }
          const why = A.u === 'kg' && A.g > 1000 ? `${U.mes(A.m, 'kg')} = ${masse(A.g)}, soit ${Math.floor(A.g / 1000)} kg et ${A.g % 1000} g.` : `${U.mes(A.m, A.u)} = ${masse(A.g)}, car ${U.egalite(A.u, 'g')}.`;
          const x = total();
          const fin = () => { fini = true; btn.remove(); boite.remove(); if (total() !== A.g) { mis.length = 0; let r = A.g; POIDS.forEach(g => { while (r >= g) { mis.push(g); r -= g; } }); } montrer(0); api.continuer(); };
          if (x === A.g) { api.bon(why); return fin(); }
          if (++essais === 1) { dessiner(x > A.g ? 1 : -1); return api.essai(`Tes poids font ${masse(x)} : c’est trop ${x > A.g ? 'lourd' : 'léger'}.`); }
          api.faux(why); fin();
        }
        montrer();
        api.stage.dataset.rep = A.g;
        api.stage.replaceChildren(
          h('div', { class: 'zo-ordre', html: `Sur la fiche : ${A.nom} pèse <strong>${U.mes(A.m, A.u)}</strong>.` }), vue, plateau, boite, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-balance'] = mount;
})(window.MJ);
