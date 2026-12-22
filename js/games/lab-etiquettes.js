/* Mini-jeu « Le contrôle des étiquettes » (3e · identités remarquables, toutes les parties).
   Un flacon arrive avec une égalité sur son étiquette : juste ou fausse ?
   Les étiquettes fausses reprennent les erreurs classiques (double produit oublié, mauvais signe, 3x² au lieu de 9x²…).
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;
  const { poly } = MJ.Dist;
  const { facteurs, developpe } = MJ.Idr;

  /* [membre de gauche, membre de droite juste, membres de droite faux] */
  const CARTES = [
    () => { const b = rand(2, 9); return [facteurs(1, 1, b), developpe(1, 1, b), [poly(1, 0, b * b), poly(1, b, b * b), poly(1, 2 * b, 2 * b === b * b ? b : 2 * b)]]; },
    () => { const b = rand(2, 9); return [facteurs(-1, 1, b), developpe(-1, 1, b), [poly(1, 0, -b * b), poly(1, -2 * b, -b * b), poly(1, 2 * b, b * b)]]; },
    () => { const b = rand(2, 9); return [facteurs(0, 1, b), developpe(0, 1, b), [poly(1, 0, b * b), poly(1, -2 * b, b * b)]]; },
    () => { const a = rand(2, 5); return [`(${a}x)²`, `${a * a}x²`, [`${a}x²`, `${a * a}x`]]; },
    () => { const b = rand(2, 9); return [`x² − ${b * b}`, facteurs(0, 1, b), [facteurs(-1, 1, b), `(x + ${b * b})(x − ${b * b})`]]; },
    () => { const a = rand(2, 4), b = pick([1, 5, 7]); return [`${a * a}x² − ${b * b}`, facteurs(0, a, b), [facteurs(0, a * a, b), facteurs(-1, a, b)]]; },
    () => { const b = rand(2, 9); return [`x² + ${b * b}`, `${b * b} + x²`, [facteurs(0, 1, b), facteurs(1, 1, b)]]; },
    () => pick([['(−x)²', 'x²', ['−x²', '−2x']], ['99²', '(100 − 1)²', ['100² − 1²', '(100 + 1)²']], ['51 × 49', '50² − 1²', ['50² + 1²', '50²']], ['21²', '400 + 40 + 1', ['400 + 1', '400 + 20 + 1']]])
  ];
  const COULEURS = ['#ff8fb8', '#a4dc3c', '#ffd23f', '#7ad0f0', '#c9a6ff'];

  function mount(root, { art, scoreId, backHref }) {
    let derniere = -1;
    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'lab-stage', titre: 'Le contrôle des étiquettes', bouton: '🏷️ Commencer le contrôle', titreTemps: 'Le laboratoire ferme !',
      consigne: 'L’égalité de l’étiquette est-elle juste ?', unite: ['étiquette contrôlée', 'étiquettes contrôlées'], seuils: [7, 13],
      regles: ['Des flacons passent au contrôle. Sur chaque étiquette, une égalité : est-elle <strong>juste pour tous les nombres</strong> ?', 'Attention aux erreurs classiques : double produit oublié, signe, carré mal calculé.'],
      tour(api) {
        let i; do { i = rand(0, CARTES.length - 1); } while (i === derniere);
        derniere = i;
        const [g, d, faux] = CARTES[i](), vrai = Math.random() < .5, droite = vrai ? d : pick(faux);
        const bocal = h('div', { class: 'lab-bocal-zone' }, h('div', { html: art.bocal(pick(COULEURS)) }), h('div', { class: 'lab-egalite' }, h('span', {}, g), h('span', {}, `= ${droite}`)));
        const boutons = [['✔ Juste', true], ['✘ Fausse', false]].map(([t, val]) => {
          const bt = h('button', { class: `fo-rep ${val ? 'lab-juste' : 'lab-fausse'}`, type: 'button' }, t);
          bt.addEventListener('click', () => {
            if (api.fini() || bt.disabled) return;
            boutons.forEach(b => { b.disabled = true; });
            const ok = val === vrai;
            bt.classList.add(ok ? 'fo-bon' : 'fo-mauvais');
            bocal.classList.add(ok ? 'lab-passe' : 'lab-secoue');
            const msg = vrai ? `${g} = ${d} : c’est juste.` : `${g} = ${d}, et pas ${droite}.`;
            if (ok) api.bon(msg); else api.faux(msg);
            api.plus(ok ? 700 : 2400, () => this.tour(api));
          });
          return bt;
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lab-atelier' }, h('img', { class: 'lab-perso lab-grand', src: art.img.chimiste2, alt: '' }), bocal), h('div', { class: 'fo-choix' }, boutons));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.labetiquettes = mount;
  MJ.GAMES.labetiquettes.CARTES = CARTES;   // pour les vérifications
})(window.MJ);
