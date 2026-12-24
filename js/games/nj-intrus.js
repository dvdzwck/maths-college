/* Mini-jeu « L'intrus masqué » (4e · calcul littéral, partie I : expressions égales).
   Quatre ninjas portent une expression : trois sont égales, la quatrième est un piège classique. On démasque l'intrus.
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'nj-stage', titre: 'L’intrus masqué', bouton: '🥷 Hajime !', titreTemps: 'Le gong a sonné !', seuils: [5, 10], unite: ['intrus démasqué', 'intrus démasqués'],
      consigne: 'Trois expressions sont égales. Touche le ninja qui porte l’intruse.',
      regles: ['Quatre ninjas portent chacun une expression. <strong>Trois sont égales</strong> pour tous les nombres x, la quatrième est l’<strong>intruse</strong> : démasque-la !', 'Développe ou réduis de tête, ou teste avec x = 1 ou x = 2.'],
      tour(api) {
        const Q = MJ.Dojo.clones(); let fait = false;
        const bts = Q.L.map((c, i) => {
          const b = h('button', { class: 'nj-clone', type: 'button' }, h('img', { src: i % 2 ? art.img.ninja : art.img.eleve, alt: '' }), h('span', { class: 'nj-pancarte' }, c.t));
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            bts.forEach((x, k) => { x.disabled = true; x.classList.add(Q.L[k].intrus ? 'nj-demasque' : 'nj-egal'); });
            if (!c.intrus) b.classList.add('nj-rate');
            const why = `${Q.why} L’intruse est ${Q.intrus}, les autres valent ${Q.r}.`;
            c.intrus ? api.bon(why) : api.faux(why);
            api.suivant(c.intrus ? 1300 : 3600);
          });
          return b;
        });
        api.stage.replaceChildren(h('div', { class: 'nj-clones' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['nj-intrus'] = mount;
})(window.MJ);
