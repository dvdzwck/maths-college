/* Mini-jeu « Les deux dragons » (6e · chapitre 3, partie IV) : Violette crache une flamme toutes les a minutes, Braise toutes les b minutes.
   Ils viennent de cracher ensemble. À quelle minute cracheront-ils de nouveau ensemble ? On touche la minute sur le tableau :
   c'est un multiple commun. Après un premier essai raté, les flammes de Violette s'affichent. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { ppcm } = MJ.Arith;
  const MAX = 40;
  const NIV = [[[2, 3], [2, 5], [5, 10], [3, 6]], [[3, 4], [3, 5], [4, 8], [4, 5]], [[4, 6], [6, 9], [4, 10], [6, 8], [8, 12], [5, 6]]];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', serie: 8, titre: 'Les deux dragons', bouton: '🔥 Allumer les flammes', titreFin: 'Quel feu d’artifice !', unite: ['duo réussi', 'duos réussis'],
      regles: ['Violette et Braise crachent chacun une flamme à intervalles réguliers. Ils viennent de cracher <strong>ensemble</strong>.',
        'Touche la minute où ils cracheront de nouveau ensemble : c’est un <strong>multiple commun</strong> !'],
      tour(api) {
        const [a, b] = shuffle(pick(NIV[[0, 0, 1, 1, 2, 2, 1, 2][num % 8]])), m = ppcm(a, b), deux = [3, 6].includes(num % 8) && 2 * m <= MAX, but = deux ? 2 * m : m;
        num++;
        let essais = 0, fait = false;
        const fl = c => `<i class="dg-fl ${c}">${art.flamme}</i>`;
        const minutes = h('div', { class: 'dg-minutes', role: 'group', 'aria-label': 'Les minutes de 1 à 40' }, Array.from({ length: MAX }, (_, i) => {
          const b = h('button', { type: 'button', class: 'dg-minute', 'aria-label': `Minute ${i + 1}` }, h('b', {}, String(i + 1)), h('span'));
          b.addEventListener('click', () => toucher(i + 1, b));
          return b;
        }));
        const marquer = (k, c) => { for (let i = k; i <= MAX; i += k) minutes.children[i - 1].lastChild.insertAdjacentHTML('beforeend', fl(c)); };
        function toucher(x, bt) {
          if (fait || api.fini() || bt.disabled) return;
          const why = `${m} est le premier multiple commun à ${a} et ${b}${deux ? `, le suivant est ${2 * m}` : ''}.`;
          const fin = () => {
            fait = true; [...minutes.children].forEach((c, i) => { c.disabled = true; c.classList.toggle('dg-ensemble', (i + 1) % m === 0); });
            if (!essais) marquer(a, 'dg-v'); marquer(b, 'dg-r'); minutes.children[but - 1].classList.add('dg-but');
            duo.classList.add('dg-feu'); api.continuer();
          };
          if (x === but) { api.bon(why); return fin(); }
          bt.classList.add('dg-ko'); bt.disabled = true;
          const msg = x % a ? `${x} n’est pas un multiple de ${a} : Violette ne crache pas.` : x % b ? `${x} n’est pas un multiple de ${b} : Braise ne crache pas.` : deux && x === m ? `À ${x} minutes, c’est la première fois. On cherche la deuxième.` : 'Ils crachent ensemble, mais ce n’est pas la bonne fois : il y en a une avant.';
          if (!essais) { api.essai(`${msg} Les flammes de Violette s’affichent.`); marquer(a, 'dg-v'); essais++; return; }
          api.faux(`${msg} ${why}`); fin();
        }
        const carte = (img, nom, k, c) => h('div', { class: `dg-dragon ${c}` }, h('img', { src: art.img[img], alt: '' }), h('span', { class: 'dg-souffle', html: art.flamme }), h('p', { html: `${nom} : toutes les <strong>${k} min</strong>` }));
        const duo = h('div', { class: 'dg-duo' }, carte('violette', 'Violette', a, 'dg-v'), carte('braise', 'Braise', b, 'dg-r'));
        api.stage.dataset.rep = but;
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `À quelle minute cracheront-ils <strong>ensemble</strong> pour la <strong>${deux ? 'deuxième' : 'première'} fois</strong> ?` }), duo, minutes);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-tours'] = mount;
})(window.MJ);
