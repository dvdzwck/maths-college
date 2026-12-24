/* Mini-jeu « Oasis ou mirage ? » (4e · équations, partie I : tester une valeur).
   Au loin, un point d'eau porte une valeur de x. Si elle rend l'égalité vraie, c'est une vraie oasis ; sinon, c'est un mirage.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, rand, pick } = MJ.U;

  /* E : ax + b = cx + d, avec s solution, puis v la valeur affichée */
  function partie(n) {
    const s = n < 4 ? rand(1, 5) : pick([-3, -2, -1, 1, 2, 3, 4, 5]), deux = n > 2 && Math.random() < .5;
    const c = deux ? rand(1, 2) : 0, a = c + rand(n < 3 ? 1 : 2, 4), b = rand(1, 9) * (n > 4 && Math.random() < .4 ? -1 : 1), E = { a, b, c, d: (a - c) * s + b };
    if (deux && E.d === 0) return partie(n);
    const vrai = Math.random() < .5;
    return { E, s, v: vrai ? s : s + pick([-1, 1, 1, 2]), vrai };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'sah-stage', titre: 'Oasis ou mirage ?', bouton: '🐪 Suivre la piste', seuils: [6, 11], unite: ['bonne piste', 'bonnes pistes'], titreTemps: 'La nuit tombe sur le désert !',
      consigne: 'Ce nombre est-il solution de l’équation ?',
      regles: ['Un point d’eau apparaît au loin, avec une <strong>valeur de x</strong>. Remplace x par cette valeur dans chaque membre.', 'Les deux membres sont égaux : c’est une <strong>oasis</strong>. Ils sont différents : c’est un <strong>mirage</strong> !'],
      tour(api) {
        const P = partie(n++), Q = MJ.Cara, { nb } = MJ.Aff;
        let fait = false;
        const vue = h('div', { class: 'sah-vue', html: art.oasis(nb(P.v)) });
        const repondre = (dit, bt) => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = dit === P.vrai;
          bts.forEach(b => { b.disabled = true; }); bt.classList.add(ok ? 'sah-bon' : 'sah-faux');
          vue.classList.add(P.vrai ? 'sah-reelle' : 'sah-disparait');
          const why = Q.pourquoiTest(P.E, P.v);
          if (ok) { api.bon(why); api.suivant(1100); } else { api.faux(why); api.suivant(3000); }
        };
        const bts = [[true, '🌴 Oasis', 'est solution', 'sah-c0'], [false, '〰️ Mirage', 'n’est pas solution', 'sah-c1']].map(([v, t, s, c]) => {
          const b = h('button', { type: 'button', class: `sah-gros ${c}`, onclick: () => repondre(v, b) }, h('strong', {}, t), h('small', {}, s)); return b;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'sah-calcul' }, Q.texte(P.E)), vue, h('div', { class: 'sah-boutons' }, bts), Q.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sah-mirage'] = mount;
  Object.assign(mount, { partie });
})(window.MJ);
