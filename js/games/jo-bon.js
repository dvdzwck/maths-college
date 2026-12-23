/* Mini-jeu « Le bon d'achat » (6e · chapitre 10, partie I) : choisir 2 ou 3 jouets dont les prix font exactement la valeur du bon.
   On cherche les compléments à l'unité (3,70 + 1,30 = 5). Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', serie: 8, titre: 'Le bon d’achat', bouton: '🎁 Faire les courses', titreFin: 'Tous les bons sont dépensés !', unite: ['bon bien dépensé', 'bons bien dépensés'],
      regles: ['Le magasin t’offre un <strong>bon d’achat</strong>, à dépenser au centime près : ni plus, ni moins !',
        'Regarde les chiffres après la virgule et cherche ceux qui <strong>se complètent</strong> : 3,70 + 1,30 = 5.'],
      tour(api) {
        const { eur } = MJ.Ope, { total, nb, prix, sol } = MJ.Ope.bonAchat(NIV[num++ % 8]), jouets = shuffle(art.jouets), pris = new Set();
        let essais = 0, fini = false;
        const calcul = h('p', { class: 'jo-addition', 'aria-live': 'polite' });
        const cartes = prix.map((p, i) => h('button', { class: 'jo-carte', type: 'button', 'aria-pressed': 'false', onclick: () => {
          if (fini || api.fini()) return;
          if (pris.has(i)) pris.delete(i);
          else if (pris.size >= nb) { api.info.textContent = `Pas plus de ${nb} jouets : repose d’abord un jouet.`; return; } else pris.add(i);
          sound('pop'); montrer();
        } }, h('img', { src: art.img[jouets[i]], alt: art.nomJouet[jouets[i]] }), h('span', { class: 'jo-prix' }, eur(p))));
        const btn = h('button', { class: 'btn', onclick: payer }, 'Payer avec le bon');
        function montrer() {
          cartes.forEach((c, i) => c.setAttribute('aria-pressed', pris.has(i)));
          calcul.textContent = Array.from({ length: nb }, (_, k) => ([...pris][k] == null ? '…' : eur(prix[[...pris][k]]))).join(' + ');
        }
        const egalite = l => `${l.map(eur).join(' + ')} = ${eur(l.reduce((s, x) => s + x, 0))}`;
        function payer() {
          if (fini || api.fini()) return;
          if (pris.size < nb) { api.info.textContent = `Choisis ${nb} jouets.`; return; }
          const l = [...pris].map(i => prix[i]), s = l.reduce((a, x) => a + x, 0);
          const fin = bons => { fini = true; btn.remove(); cartes.forEach((c, i) => { c.disabled = true; c.classList.toggle('jo-ok', bons.includes(prix[i])); c.classList.toggle('jo-pale', !bons.includes(prix[i])); }); calcul.textContent = egalite(bons); api.continuer(); };
          if (s === total) { api.bon('Pile le bon compte.'); return fin(l); }
          if (++essais === 1) return api.essai(`${egalite(l)} : ${s > total ? 'c’est trop cher' : 'il reste de l’argent sur le bon'}.`);
          api.faux(`Il fallait trouver ${egalite(sol)}.`); fin(sol);
        }
        montrer();
        api.stage.dataset.rep = sol.map(x => prix.indexOf(x)).join(',');
        api.stage.replaceChildren(
          h('div', { class: 'jo-ordre jo-ticket', html: `Bon d’achat de <strong>${eur(total)}</strong><br>Choisis <strong>${nb} jouets</strong> pour dépenser exactement cette somme.` }),
          h('div', { class: 'jo-rayon' }, cartes), calcul, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-bon'] = mount;
})(window.MJ);
