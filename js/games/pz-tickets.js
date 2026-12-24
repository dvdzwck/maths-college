/* Mini-jeu « Les tickets jumeaux » (4e · fractions, partie IV : inverse ou opposé ?).
   Deux tickets de caisse portent chacun un nombre : sont-ils inverses, opposés, ou ni l'un ni l'autre ?
   Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const BASE = [[3, 5], [2, 7], [4, 3], [5, 2], [1, 6], [7, 4], [2, 1], [3, 1], [5, 1], [1, 4], [8, 1], [5, 6]];
  const DECS = [['0,5', [1, 2]], ['0,25', [1, 4]], ['0,1', [1, 10]], ['0,2', [1, 5]]];

  /* { x, y : valeurs ; tx, ty : écritures ; cat : 'inv' | 'opp' | 'rien' } */
  function tirer() {
    const P = MJ.Piz, cat = pick(['inv', 'opp', 'rien']);
    let x = pick(BASE), tx = null;
    if (Math.random() < .25) { const D = pick(DECS); x = D[1]; tx = D[0]; }
    if (Math.random() < .45) { x = P.opp(x); if (tx) tx = `−${tx}`; }
    const y = cat === 'inv' ? P.inv(x) : cat === 'opp' ? P.opp(x) : P.opp(P.inv(x));   // le piège : inverse ET signe changé
    const L = [[x, tx || P.ecr(x)], [y, P.ecr(y)]], [a, b] = shuffle(L);
    return { x: a[0], y: b[0], tx: a[1], ty: b[1], cat };
  }

  function mount(root, { art, scoreId, backHref }) {
    const P = MJ.Piz; let avant = '';
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pz-stage', titre: 'Les tickets jumeaux', bouton: '🧾 Ouvrir la caisse', titreTemps: 'La caisse ferme !', seuils: [8, 15], unite: ['paire tamponnée', 'paires tamponnées'],
      consigne: 'Inverses, opposés, ou ni l’un ni l’autre ? Tamponne la bonne réponse.',
      regles: ['Deux nombres sont <strong>inverses</strong> si leur <strong>produit vaut 1</strong>. Ils sont <strong>opposés</strong> si leur <strong>somme vaut 0</strong>.', 'Attention au piège : un nombre et son inverse ont toujours le <strong>même signe</strong>.'],
      tour(api) {
        let E; do E = tirer(); while (`${E.x}|${E.y}` === avant); avant = `${E.x}|${E.y}`;
        const why = E.cat === 'inv' ? `Le produit de ${E.tx} et ${E.ty} vaut 1 : ils sont inverses.` : E.cat === 'opp' ? `La somme de ${E.tx} et ${E.ty} vaut 0 : ils sont opposés.` : `Le produit de ${E.tx} et ${E.ty} vaut −1, et leur somme n’est pas 0 : ni l’un ni l’autre.`;
        let fait = false; const tampon = h('span', { class: 'pz-tampon' });
        const bts = [['inv', 'Inverses', 'produit = 1'], ['opp', 'Opposés', 'somme = 0'], ['rien', 'Ni l’un ni l’autre', '']].map(([id, t, s]) => {
          const b = h('button', { class: 'fo-rep', type: 'button' }, t, s ? h('small', {}, s) : null);
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true; bts.forEach(x => { x.disabled = true; });
            const ok = id === E.cat; b.classList.add(ok ? 'fo-bon' : 'fo-mauvais');
            if (!ok) bts[['inv', 'opp', 'rien'].indexOf(E.cat)].classList.add('fo-bon');
            tampon.textContent = { inv: 'INVERSES', opp: 'OPPOSÉS', rien: 'NI L’UN NI L’AUTRE' }[E.cat]; tampon.classList.add(ok ? 'pz-vu' : 'pz-faux');
            ok ? api.bon(why) : api.faux(why);
            api.suivant(ok ? 1000 : 2800);
          });
          return b;
        });
        api.stage.replaceChildren(h('div', { class: 'pz-caisse' }, h('img', { class: 'pz-perso', src: art.img.souris, alt: '' }), h('div', { class: 'pz-tickets' }, h('div', { class: 'pz-ticket', html: E.tx }), h('div', { class: 'pz-ticket', html: E.ty }), tampon)), h('div', { class: 'fo-choix pz-trois' }, bts), P.echo(api));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pz-tickets'] = mount;
  MJ.GAMES['pz-tickets'].tirer = tirer;   // pour les vérifications
})(window.MJ);
