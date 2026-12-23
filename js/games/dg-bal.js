/* Mini-jeu « Les carrosses du bal » (6e · chapitre 3, partie I) : n invités, des carrosses de b places.
   Même division euclidienne, trois questions : combien de carrosses pour TOUT le monde ? combien partent PLEINS ? combien d'invités restent ?
   L'élève règle le nombre avec + et −, puis les invités montent. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, ordre = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'dg-stage', serie: 8, titre: 'Les carrosses du bal', bouton: '🎃 En route pour le bal !', titreFin: 'Le bal peut commencer !', unite: ['voyage réussi', 'voyages réussis'],
      regles: ['Les invités de la princesse vont au bal en <strong>carrosses-citrouilles</strong>.',
        'Lis bien la question : faut-il emmener <strong>tout le monde</strong>, compter les carrosses <strong>pleins</strong>, ou ceux qui <strong>restent</strong> à pied ?'],
      tour(api) {
        if (num % 8 === 0) ordre = shuffle(['tous', 'tous', 'tous', 'pleins', 'pleins', 'pleins', 'reste', 'reste']);
        const genre = ordre[num++ % 8], { d: b, q, r, n } = MJ.Mult.division(4, 8, 3, 7);
        const bonne = { tous: q + 1, pleins: q, reste: r }[genre], egal = `${n} = ${b} × ${q} + ${r}`;
        const pre = h('div', { class: 'dg-carrosses' }), dehors = h('div', { class: 'dg-dehors' });
        const unite = genre === 'reste' ? 'invités à pied' : 'carrosses';
        /* k carrosses ; rempli : les invités sont montés (seulement les carrosses pleins si pleins = true) */
        function dessiner(k, rempli, pleins) {
          let mis = 0;
          pre.innerHTML = Array.from({ length: k }, (_, i) => {
            const m = !rempli ? 0 : pleins && n - mis < b ? 0 : Math.min(b, n - mis), de = mis; mis += m;
            return `<div class="dg-carrosse${rempli ? ' dg-monte' : ''}" style="animation-delay:${i * 70}ms">${art.carrosse(b, m, de)}</div>`;
          }).join('');
          dehors.innerHTML = !rempli ? '' : n - mis ? `<span>${n - mis} à pied :</span>${Array.from({ length: Math.min(n - mis, 24) }, (_, i) => art.invite(mis + i)).join('')}${n - mis > 24 ? '…' : ''}` : '<span>Plus personne à pied !</span>';
        }
        const cpt = MJ.Mult.compteur({ max: genre === 'reste' ? 12 : 10, nom: unite, change: v => { if (genre !== 'reste') dessiner(v, false); } });
        const btn = h('button', { class: 'btn', onclick: partir }, 'En voiture !');
        let essais = 0;
        function partir() {
          if (api.fini() || btn.disabled) return;
          const x = cpt.val();
          if (!x && bonne) { api.info.textContent = 'Règle le nombre avec les boutons + et −.'; return; }
          const fin = () => { btn.disabled = true; btn.remove(); cpt.mettre(bonne); cpt.figer(); dessiner(genre === 'tous' ? q + 1 : q, true, genre !== 'tous'); api.continuer(); };
          if (x === bonne) {
            api.bon(`${egal}. ${{ tous: `${q} carrosses pleins, et un de plus pour les ${r} derniers.`, pleins: `Le quotient donne les carrosses pleins : ${q}.`, reste: `Le reste donne les invités à pied : ${r}.` }[genre]}`.replace('les 1 derniers', 'le dernier invité'));
            return fin();
          }
          if (++essais === 1) {
            if (genre === 'reste') return api.essai(x >= b ? `Avec ${x} invités, on peut encore remplir un carrosse de ${b}.` : `Cherche ${b} × … le plus près possible de ${n}, sans dépasser.`);
            dessiner(x, true, genre === 'pleins');
            return api.essai(x > bonne ? (genre === 'tous' ? 'Il y a un carrosse vide en trop.' : `${b} × ${x} = ${b * x} : il n’y a pas assez d’invités pour remplir ${x} carrosses.`)
              : `${b} × ${x} = ${b * x} : ${genre === 'tous' ? 'il reste des invités à pied.' : 'on peut encore remplir un carrosse.'}`);
          }
          api.faux(`${egal}. ${{ tous: `Il faut ${q + 1} carrosses : ${q} ne suffisent pas.`, pleins: `${q} carrosses sont pleins.`, reste: `Il reste ${r} invité${r > 1 ? 's' : ''} à pied.` }[genre]}`);
          fin();
        }
        api.stage.dataset.rep = bonne;
        api.stage.replaceChildren(
          h('div', { class: 'dg-ordre', html: `<strong>${n} invités</strong>, des carrosses de <strong>${b} places</strong>.<br>${{ tous: 'Combien de carrosses faut-il pour emmener <strong>tout le monde</strong> ?', pleins: 'Combien de carrosses partent <strong>pleins</strong> ?', reste: 'Les carrosses partent seulement s’ils sont pleins. Combien d’invités <strong>restent à pied</strong> ?' }[genre]}` }),
          h('div', { class: 'dg-ligne' }, h('img', { src: art.img.princesse, alt: '', class: 'dg-perso' }), h('div', { class: 'dg-reglage' }, cpt.el, h('span', { class: 'dg-unite' }, unite)), btn), pre, dehors);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['dg-bal'] = mount;
})(window.MJ);
