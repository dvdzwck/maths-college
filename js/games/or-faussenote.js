/* Mini-jeu « La fausse note » (5e · calculer avec des fractions, parties I et II). Jeu de rapidité, 60 s et 3 vies.
   Le chef lit une égalité : juste ou fausse note ? Les égalités fausses sont les erreurs classiques
   (dénominateurs additionnés, numérateurs non transformés, erreur de calcul). */
(function (MJ) {
  const { h, frac: f, pick } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { tirer, resultat, calcul, explique, erreurs, simple } = MJ.Mus;
    let suiteJuste = 0;
    return MJ.Orch.jeu(root, {
      scoreId, backHref, classe: 'or-fausse', titre: 'La fausse note', bouton: '🎵 J’écoute !',
      consigne: 'L’égalité est-elle juste, ou est-ce une fausse note ?', seuils: [6, 11], unite: ['bonne oreille', 'bonnes oreilles'],
      regles: ['Le chef lit une égalité sur sa partition. Réponds vite : <strong>juste</strong> ou <strong>fausse note</strong> ?',
        `Attention au piège : on n’additionne jamais les dénominateurs ! ${f(1, 2)} + ${f(1, 3)} ne fait pas ${f(2, 5)}.`],
      tour(api) {
        const c = tirer(pick(['meme', 'meme', 'multiple', 'multiple', 'quelconque']), pick([1, 1, -1])), [N, D] = resultat(c);
        let juste = Math.random() < .5;
        if (Math.abs(suiteJuste) >= 3) juste = suiteJuste < 0;          // jamais plus de 3 fois la même réponse de suite
        suiteJuste = juste ? Math.max(1, suiteJuste + 1) : Math.min(-1, suiteJuste - 1);
        const err = erreurs(c), e = Math.random() < .65 ? err[0] : pick(err);
        const droite = juste ? (Math.random() < .5 ? f(N, D) : simple(N, D)) : (D === c.d && D === c.e && e[1] === D ? f(...e) : simple(...e));
        const chef = h('img', { class: 'or-chef', src: art.img.chef1, alt: '' });
        const portee = h('div', { class: 'or-portee' }, chef, h('div', { class: 'or-egalite', html: `${calcul(c)} = ${droite}` }));
        const rep = MJ.Orch.choix([{ html: '🎵 Juste', bon: juste }, { html: '💥 Fausse note', bon: !juste }], ok => {
          chef.src = juste ? art.img.chef3 : art.img.chef2;
          portee.classList.add(juste ? 'or-ok' : 'or-ko');
          MJ.Orch.jouer(juste ? [[523, 0, .3], [659, .08, .3], [784, .16, .4]] : [[311, 0, .4], [330, 0, .4]], juste ? 'triangle' : 'sawtooth');
          if (ok) { api.bon(`${explique(c)}.`); api.suivant(900); } else { api.faux(`${explique(c)}.`); api.suivant(2800); }
        }, 'or-vf');
        api.stage.innerHTML = '';
        api.stage.append(portee, rep);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['or-faussenote'] = mount;
})(window.MJ);
