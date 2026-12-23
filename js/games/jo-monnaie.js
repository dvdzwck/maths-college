/* Mini-jeu « Rendre la monnaie » (6e · chapitre 10, partie I) : un jouet, un billet, et le tiroir-caisse.
   L'élève prend des pièces et des billets dans le tiroir jusqu'à la bonne somme : une soustraction de décimaux, faite en avançant
   du prix jusqu'au billet. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3], TIROIR = [5000, 2000, 1000, 500, 200, 100, 50];
  const nom = v => (v >= 1000 ? `${v / 1000} €` : `${v / 10} c`);

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'jo-stage', serie: 8, titre: 'Rendre la monnaie', bouton: '🔔 Ouvrir la caisse', titreFin: 'La caisse est juste !', unite: ['client bien servi', 'clients bien servis'],
      regles: ['Chaque client paie avec un <strong>billet</strong>. À toi de lui rendre la monnaie : touche les pièces du tiroir pour les poser dans le plateau.',
        'Une astuce : pars du <strong>prix</strong>, complète jusqu’à l’euro suivant, puis jusqu’au billet.'],
      tour(api) {
        const { eur, cheminMonnaie } = MJ.Ope, { prix, billet, rendu } = MJ.Ope.monnaie(NIV[num++ % 8]);
        if (!sac.length) sac = shuffle(art.jouets);
        const jouet = sac.pop(), main = []; let essais = 0, fini = false;
        const plateau = h('div', { class: 'jo-plateau', 'aria-live': 'polite' }), somme = h('span', { class: 'jo-somme' });
        const total = () => main.reduce((s, v) => s + v, 0);
        function montrer() {
          main.sort((a, b) => b - a);
          plateau.replaceChildren(...(main.length ? main.map((v, i) => h('button', { class: 'jo-monnaie', type: 'button', disabled: fini, 'aria-label': `Reprendre ${nom(v)}`, html: art.piece(v), onclick: () => { main.splice(i, 1); sound('flip'); montrer(); } }))
            : [h('span', { class: 'jo-vide' }, 'Le plateau est vide.')]));
          somme.textContent = `Sur le plateau : ${eur(total())}`;
        }
        const tiroir = h('div', { class: 'jo-tiroir' }, TIROIR.map(v => h('button', { class: 'jo-monnaie', type: 'button', 'aria-label': `Prendre ${nom(v)}`, html: art.piece(v), onclick: () => {
          if (fini || api.fini()) return;
          if (main.length >= 14) { api.info.textContent = 'Le plateau est plein : touche une pièce pour la reprendre.'; return; }
          main.push(v); sound('pop'); montrer();
        } })));
        const btn = h('button', { class: 'btn', onclick: rendre }, 'Rendre la monnaie');
        function rendre() {
          if (fini || api.fini()) return;
          const x = total();
          if (!x) { api.info.textContent = 'Prends d’abord des pièces dans le tiroir.'; return; }
          const fin = () => {
            fini = true; btn.remove(); tiroir.remove();
            main.length = 0; let r = rendu; TIROIR.forEach(v => { while (r >= v) { main.push(v); r -= v; } });
            montrer(); api.continuer();
          };
          if (x === rendu) { api.bon(cheminMonnaie(prix, billet)); return fin(); }
          if (++essais === 1) return api.essai(`Le prix et ta monnaie font ${eur(prix + x)}, ${x > rendu ? 'c’est plus' : 'c’est moins'} que ${eur(billet)}.`);
          api.faux(cheminMonnaie(prix, billet)); fin();
        }
        montrer();
        api.stage.dataset.rep = rendu;
        api.stage.replaceChildren(
          h('div', { class: 'jo-ordre', html: `Prix : <strong>${eur(prix)}</strong>. Le client donne <strong>${eur(billet)}</strong>. Combien lui rends-tu ?` }),
          h('div', { class: 'jo-ligne' }, h('div', { class: 'jo-article' }, h('img', { src: art.img[jouet], alt: art.nomJouet[jouet] }), h('span', { class: 'jo-prix' }, eur(prix))), h('span', { class: 'jo-paye', html: art.piece(billet) })),
          h('div', { class: 'jo-comptoir' }, somme, plateau), tiroir, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jo-monnaie'] = mount;
})(window.MJ);
