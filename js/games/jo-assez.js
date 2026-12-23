/* Mini-jeu « Assez d'argent ? » (6e · chapitre 10, parties I et III) : la situation du caddie de la leçon.
   Des jouets passent en caisse : avec un ordre de grandeur, l'argent du client suffit-il ? Jeu de réflexes : 60 s et 3 vies. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', titre: 'Assez d’argent ?', bouton: '🛒 Au suivant !', seuils: [7, 12], unite: ['client conseillé', 'clients conseillés'], titreTemps: 'Le magasin ferme !',
      regles: ['Les clients font la queue ! Avant de passer en caisse, chacun demande s’il a <strong>assez d’argent</strong>.',
        'Pas le temps de tout calculer : remplace chaque prix par l’<strong>entier le plus proche</strong>. 2,95 €, c’est environ 3 €.'],
      tour(api) {
        if (!api.stage.querySelector('.jo-caddie')) num = 0;
        const { eur } = MJ.Ope, p = MJ.Ope.panier(num < 3 ? 1 : 2), noms = shuffle(art.jouets); num++;
        let fait = false;
        const bts = [true, false].map(v => h('button', { class: `jo-avis ${v ? 'jo-oui' : 'jo-non'}`, type: 'button', onclick: () => repondre(v) }, v ? '👍 Ça suffit' : '👎 Pas assez'));
        function repondre(v) {
          if (fait || api.fini()) return;
          fait = true; bts.forEach((b, i) => { b.disabled = true; b.classList.toggle('jo-choisi', (i === 0) === p.assez); });
          const why = `Environ ${p.detail} = ${p.gros} €, et le client a ${eur(p.bourse)}.`;
          if (v === p.assez) { api.bon(why); api.suivant(900); } else { api.faux(why); api.suivant(2600); }
        }
        api.stage.dataset.rep = p.assez ? 0 : 1;
        api.stage.replaceChildren(
          h('div', { class: 'jo-ordre', html: `« J’ai <strong>${eur(p.bourse)}</strong>. Est-ce que ça suffit ? »` }),
          h('div', { class: 'jo-caddie' }, p.articles.map((x, i) => h('div', { class: 'jo-article' }, h('img', { src: art.img[noms[i]], alt: art.nomJouet[noms[i]] }), h('span', { class: 'jo-prix' }, `${x.n > 1 ? `${x.n} × ` : ''}${eur(x.p)}`)))),
          h('div', { class: 'jo-ligne' }, bts));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-assez'] = mount;
})(window.MJ);
