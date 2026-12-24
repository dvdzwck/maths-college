/* Mini-jeu « Câlin ou grognon ? » (4e · puissances, parties I et II : signe d'une puissance).
   Un monstre porte un calcul sur son ventre : résultat positif, il veut un câlin ; résultat négatif, il grogne.
   Pièges : (−3)^2 et −3^2, exposant pair ou impair, 10^−3 qui est positif. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h } = MJ.U;
  const { H } = MJ.Puis;

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'mn-stage', titre: 'Câlin ou grognon ?', bouton: '🤗 J’ouvre l’enclos', titreTemps: 'C’est l’heure de la sieste !', seuils: [9, 16], unite: ['monstre compris', 'monstres compris'],
      consigne: 'Sans calculer, trouve le signe du nombre.',
      regles: ['Chaque monstre porte un nombre. S’il est <strong>positif</strong>, il veut un câlin. S’il est <strong>négatif</strong>, il grogne !', 'Compte les facteurs négatifs, regarde s’il y a des parenthèses, et méfie-toi des exposants négatifs.'],
      tour(api) {
        const Q = MJ.Monst.signes(); let fait = false;
        const tete = h('img', { class: 'mn-perso mn-grand', src: art.img.jaune, alt: '' });
        const bt = (pos, texte) => h('button', { class: `mn-signe ${pos ? 'mn-pos' : 'mn-neg'}`, type: 'button', onclick: e => repondre(pos, e.currentTarget) }, h('b', {}, pos ? '+' : '−'), h('span', {}, texte));
        const B = [bt(false, 'négatif'), bt(true, 'positif')];
        function repondre(pos, b) {
          if (fait || api.fini()) return;
          fait = true; B.forEach(x => { x.disabled = true; });
          tete.src = Q.pos ? art.img.bleu : art.img.bleuTriste;
          B[Q.pos ? 1 : 0].classList.add('mn-juste');
          const ok = pos === Q.pos, why = H(`${Q.e} est ${Q.pos ? 'positif' : 'négatif'} : ${Q.why}.`);
          if (ok) api.bon(why); else { b.classList.add('mn-faux'); api.faux(why); }
          api.suivant(ok ? 750 : 3200);
        }
        api.stage.replaceChildren(tete, h('div', { class: 'mn-panneau mn-pancarte' }, h('strong', { html: H(Q.e) })), h('div', { class: 'mn-signes' }, B));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mn-humeur'] = mount;
})(window.MJ);
