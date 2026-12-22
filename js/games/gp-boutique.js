/* Mini-jeu « La boutique du circuit » (5e · proportionnalité, partie III : réductions en pourcentage).
   Règle l'étiquette sur le nouveau prix avec le curseur, ou retrouve le pourcentage de réduction.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { nb } = MJ.Prop;
    const ARTICLES = [['Le casque', 'casque', [40, 60, 80, 100, 200]], ['Le chronomètre', 'chrono', [20, 40, 60]], ['Le trophée miniature', 'trophee', [20, 40, 60]], ['Le pneu', 'pneu', [80, 100, 120, 200]], ['Le drapeau', 'drapeau', [20, 40]], ['Le kart', 'kart', [200, 400, 500]]];
    const REDUC = [10, 20, 25, 30, 40, 50, 75];
    const calcul = (P, p) => { const r = P * p / 100; return `${p} % de ${P} € = ${nb(r)} €, et ${P} − ${nb(r)} = ${nb(P - r)} €.`; };

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'gp-stage gp-boutique', titre: 'La boutique du circuit', bouton: '🛍️ Ouvrir la boutique', titreFin: 'La boutique ferme !',
      consigne: 'C’est les soldes : affiche les bons prix !', unite: ['étiquette juste', 'étiquettes justes'],
      regles: ['Règle le <strong>nouveau prix</strong> avec le curseur (ou les boutons − et +), puis valide l’étiquette.',
        'Parfois, les deux prix sont affichés : retrouve alors le <strong>pourcentage</strong> de réduction.'],
      tour(api) {
        const [nom, img, prixs] = pick(ARTICLES), P = pick(prixs), p = pick(REDUC), N = P - P * p / 100;
        const inverse = api.stage.dataset.dernier !== 'inverse' && Math.random() < .4;
        api.stage.dataset.dernier = inverse ? 'inverse' : 'direct';
        const article = h('div', { class: 'gp-article' }, h('img', { src: art.img[img], alt: '' }),
          h('div', { class: 'gp-panneau' }, h('small', {}, nom),
            h('strong', { class: 'gp-gros', html: inverse ? `<s>${P} €</s> → ${nb(N)} €` : `${P} €` }),
            h('span', { class: 'gp-solde' }, inverse ? 'soldé à − ? %' : `soldé à −${p} %`)));
        const suite = (ok, why) => { if (ok) { article.classList.add('gp-vendu'); api.bon(why); api.plus(1500, () => this.tour(api)); } else { api.faux(why); api.plus(3600, () => this.tour(api)); } };
        api.stage.innerHTML = '';

        if (inverse) {
          const faux = shuffle([...new Set([...REDUC, 100 - p, P - N])].filter(x => x !== p && x > 0 && x < 100)).slice(0, 3);
          api.stage.append(article, MJ.Foire.choix([{ html: `− ${p} %`, bon: true }, ...faux.map(x => ({ html: `− ${nb(x)} %`, bon: false }))], ok => {
            if (!api.fini()) suite(ok, `La réduction est de ${nb(P - N)} € sur ${P} € : ${nb(P - N)} ÷ ${P} = ${nb(p / 100)} = ${p} %.`);
          }));
          return;
        }
        /* 20 crans sur le curseur : tous les prix soldés tombent sur un cran */
        const pas = P / 20;
        let fait = false;
        const etiquette = h('output', { class: 'gp-etiquette' });
        const curseur = h('input', { type: 'range', min: 0, max: P, step: pas, value: P, 'aria-label': 'Nouveau prix en euros', class: 'gp-curseur' });
        const maj = () => { etiquette.textContent = `${nb(+curseur.value)} €`; };
        const cran = d => { if (!fait) { curseur.value = +curseur.value + d * pas; maj(); } };
        curseur.addEventListener('input', maj); maj();
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          fait = true; curseur.disabled = true; valider.disabled = true;
          const v = +curseur.value, ok = Math.abs(v - N) < 1e-6;
          etiquette.classList.add(ok ? 'gp-juste' : 'gp-fausse');
          suite(ok, (!ok && Math.abs(v - (P - N)) < 1e-6 ? 'Ça, c’est le montant de la réduction. ' : '') + calcul(P, p));
        } }, 'Valider l’étiquette');
        api.stage.append(article, h('div', { class: 'gp-reglage' }, h('small', {}, 'Nouveau prix'), etiquette,
          h('div', { class: 'gp-glissiere' }, h('button', { class: 'gp-verse gp-moins', type: 'button', 'aria-label': 'Baisser le prix', onclick: () => cran(-1) }, '−'), curseur, h('button', { class: 'gp-verse', type: 'button', 'aria-label': 'Augmenter le prix', onclick: () => cran(1) }, '+')),
          h('div', { class: 'gp-bornes' }, h('span', {}, '0 €'), h('span', {}, `${P} €`)), valider));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gp-boutique'] = mount;
})(window.MJ);
