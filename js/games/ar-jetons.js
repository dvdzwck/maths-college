/* Mini-jeu « Les jetons gagnants » (3e · instructions conditionnelles, partie I : les conditions).
   Un script en vrais blocs : « si x > 5 alors dire Gagné ! ». On touche tous les jetons de 1 à 9 pour lesquels la condition est vraie.
   Série de 8 conditions, de la plus simple à « non », « et », « ou ». Sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const JETONS = [1, 2, 3, 4, 5, 6, 7, 8, 9];
  const K = MJ.Cond, x = K.v('x');

  const SIMPLES = [() => K.sup(x, rand(3, 7)), () => K.inf(x, rand(3, 7)), () => K.sup(x, rand(3, 7))];
  const COMPOSEES = [
    () => K.non(K.sup(x, rand(3, 7))), () => K.non(K.inf(x, rand(3, 7))),
    () => { const a = rand(1, 4); return K.et(K.sup(x, a), K.inf(x, a + rand(3, 5))); },
    () => { const a = rand(2, 4); return K.ou(K.inf(x, a), K.sup(x, a + rand(2, 4))); },
    () => { const a = rand(3, 7); return K.ou(pick([K.sup, K.inf])(x, a), K.eg(x, a)); }
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Les jetons gagnants', bouton: '🪙 Insérer les jetons', titreFin: 'Jackpot !', unite: ['condition comprise', 'conditions comprises'],
      consigne: 'Touche tous les jetons gagnants, puis valide.',
      regles: ['Chaque jeton porte une valeur de <strong>x</strong>, de 1 à 9. La machine dit « Gagné ! » seulement si la condition est <strong>vraie</strong>.', 'Touche <strong>tous</strong> les jetons gagnants. Attention à la valeur limite : 5 &gt; 5 est faux.'],
      tour(api) {
        const S = MJ.Scr;
        if (!sac.length) sac = [...shuffle(SIMPLES), ...shuffle(COMPOSEES)].reverse();
        const c = sac.pop()(), gagne = n => S.evaluer(c, { x: n }), choisis = new Set();
        let essais = 0, fini = false;
        const jetons = JETONS.map(n => h('button', {
          class: 'ar-jeton-x', type: 'button', 'aria-pressed': 'false', 'aria-label': `Jeton ${n}`,
          onclick: e => {
            if (fini || api.fini()) return;
            choisis.has(n) ? choisis.delete(n) : choisis.add(n);
            e.currentTarget.classList.remove('ar-rate');
            e.currentTarget.classList.toggle('ar-pris', choisis.has(n));
            e.currentTarget.setAttribute('aria-pressed', choisis.has(n));
            MJ.U.sound('pop');
          }
        }, String(n)));
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider');
        const liste = L => (L.length > 1 ? `${L.slice(0, -1).join(', ')} et ${L[L.length - 1]}` : String(L[0]));
        function valider() {
          if (fini || api.fini()) return;
          if (!choisis.size) { api.info.textContent = 'Touche au moins un jeton avant de valider.'; return; }
          const erreurs = JETONS.filter(n => choisis.has(n) !== gagne(n));
          if (erreurs.length && !essais++) {
            const n = erreurs[0];
            jetons[n - 1].classList.add('ar-rate');
            return api.essai(`Remplace x par ${n} : la condition est ${gagne(n) ? 'vraie, ce jeton gagne' : 'fausse, ce jeton perd'}.`);
          }
          fini = true;
          jetons.forEach((b, i) => { b.disabled = true; b.classList.remove('ar-pris', 'ar-rate'); b.classList.add(gagne(i + 1) ? 'ar-gagne' : 'ar-perd'); });
          const why = `Jetons gagnants : ${liste(JETONS.filter(gagne))}.`;
          erreurs.length ? api.faux(why) : api.bon(why);
          btn.remove(); api.continuer();
        }
        api.stage.replaceChildren(
          h('div', { class: 'rj-ligne ar-machine' },
            h('div', { class: 'rj-script', html: S.script([{ op: 'drapeau' }, { op: 'si', c, corps: [{ op: 'dire', n: 'Gagné !' }] }]) }),
            h('img', { class: 'rj-perso', src: art.img.bip, alt: '' })),
          h('div', { class: 'rj-question', html: 'Pour quelles valeurs de <strong>x</strong> la machine dit-elle « Gagné ! » ?' }),
          h('div', { class: 'ar-jetons' }, jetons), btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ar-jetons'] = mount;
})(window.MJ);
