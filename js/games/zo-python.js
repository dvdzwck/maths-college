/* Mini-jeu « Le python à conversions » (6e · chapitre 13, parties I à III) : le tableau de conversion est dessiné sur le dos d'un serpent.
   Comme dans la méthode de la leçon : 1) on pose le chiffre des unités dans la colonne de l'unité de départ ;
   2) on place la virgule juste après la colonne de l'unité d'arrivée, et les zéros se posent tout seuls.
   Série de 8 questions sans chrono, deux essais par question. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [['L', 1], ['M', 1], ['C', 1], ['L', 1], ['L', 2], ['M', 2], ['C', 2], ['L', 2]];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', serie: 8, titre: 'Le python à conversions', bouton: '🐍 Réveiller le python', titreFin: 'Le python a tout converti !', unite: ['conversion réussie', 'conversions réussies'],
      regles: ['Le python porte un <strong>tableau de conversion</strong> sur le dos.', 'D’abord, touche la colonne où va le <strong>chiffre des unités</strong> du nombre. Ensuite, touche la colonne de l’unité d’<strong>arrivée</strong> : la virgule se place juste après.'],
      tour(api) {
        const U = MJ.Uni, { ecr } = MJ.Dec;
        const [g, niv] = NIV[num++ % 8]; let t;
        do t = U.tirer(g, niv); while (t.de === 't' || t.vers === 't');   // la tonne n'est pas dans le tableau
        const { m, de, vers, r } = t, us = U.GRANDEURS[g].u, id = U.RANG[de].i, iv = U.RANG[vers].i, chiffre = Math.floor(m / 1000) % 10;
        let etape = 1, essais = 0, fini = false;
        const cases = us.map(() => h('span', { class: 'zo-case' }));
        const cols = us.map((u, i) => h('button', { class: 'zo-anneau', type: 'button', 'aria-label': `Colonne ${U.NOM[u]}`, onclick: () => toucher(i) }, h('span', { class: 'zo-tete-col' }, u), cases[i]));
        const consigne = h('p', { class: 'zo-aide', 'aria-live': 'polite' }), egal = h('p', { class: 'zo-egal' });
        function ecrire(c, v) { cases.forEach((x, i) => { x.replaceChildren(c[i], ...(i === v && U.virguleApres(c, v) ? [h('b', {}, ',')] : [])); }); }
        function montrer() {
          api.stage.dataset.rep = etape === 1 ? id : iv;
          if (etape === 1) { consigne.innerHTML = `1. Dans quelle colonne va le <strong>${chiffre}</strong>, le chiffre des unités de ${ecr(m)} ?`; egal.innerHTML = `${U.mes(m, de)} = ? ${vers}`; }
          else if (etape === 2) { ecrire(U.colonnes(m, de, de), id); consigne.innerHTML = `2. On veut des <strong>${vers}</strong> : après quelle colonne va la virgule ?`; }
          else { ecrire(U.colonnes(m, de, vers), iv); cols[iv].classList.add('zo-arrivee'); consigne.textContent = 'On lit le résultat jusqu’à la colonne ' + vers + '.'; egal.innerHTML = `${U.mes(m, de)} = <strong>${U.mes(r, vers)}</strong>`; }
        }
        const fin = () => { fini = true; etape = 3; cols.forEach(c => { c.disabled = true; }); montrer(); api.continuer(); };
        function toucher(i) {
          if (fini || api.fini()) return;
          const bon = etape === 1 ? id : iv;
          if (i === bon) {
            if (etape === 1) { sound('pop'); etape = 2; if (id === iv) return fin(); return montrer(); }
            api.bon(U.pourquoi(m, de, vers)); return fin();
          }
          if (++essais === 1) return api.essai(etape === 1 ? `La mesure est en ${de} : son chiffre des unités va dans la colonne ${de}.` : `Là, tu lirais la mesure en ${us[i]}. On la veut en ${vers}.`);
          api.faux(U.pourquoi(m, de, vers)); fin();
        }
        montrer();
        api.stage.replaceChildren(
          h('div', { class: 'zo-ordre', html: `Convertis <strong>${U.mes(m, de)}</strong> en <strong>${vers}</strong>` }), consigne,
          h('div', { class: 'zo-python' }, h('span', { class: 'zo-tete', html: '<svg viewBox="0 0 70 90" aria-hidden="true"><path d="M70 12 Q30 4 12 28 Q0 46 12 62 Q30 86 70 78 Z" fill="#5fb760" stroke="#22382c" stroke-width="4"/><path d="M8 52 H-4 M-4 52 l-8 -6 M-4 52 l-8 6" stroke="#d8293a" stroke-width="4" fill="none"/><circle cx="34" cy="32" r="9" fill="#fff" stroke="#22382c" stroke-width="3"/><circle cx="31" cy="33" r="4" fill="#22382c"/><path d="M12 56 Q28 64 42 58" fill="none" stroke="#22382c" stroke-width="3.5" stroke-linecap="round"/></svg>' }), cols, h('span', { class: 'zo-queue', html: '<svg viewBox="0 0 70 90" aria-hidden="true"><path d="M0 12 Q50 16 66 58 Q36 72 0 78 Z" fill="#5fb760" stroke="#22382c" stroke-width="4"/></svg>' })), egal);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-python'] = mount;
})(window.MJ);
