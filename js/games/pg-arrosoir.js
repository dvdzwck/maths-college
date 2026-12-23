/* Mini-jeu « Le tonneau d'eau de pluie » (6e · chapitre 15, partie VI) : choisir les arrosoirs dont la somme amène l'eau exactement au repère rouge.
   Le tonneau plein est l'unité. D'abord le même dénominateur, puis des dénominateurs multiples ; dans deux questions, on puise dans le tonneau plein
   (soustraction). Toute combinaison juste est acceptée. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, frac } = MJ.U;
  const NIV = [0, 0, 1, 1, 2, 1, 2, 1];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'pg-stage', serie: 8, titre: 'Le tonneau d’eau de pluie', bouton: '💧 À l’eau !', titreFin: 'Le potager est bien arrosé !', unite: ['niveau exact', 'niveaux exacts'],
      regles: ['Le tonneau plein, c’est <strong>1</strong>. Chaque arrosoir contient une <strong>fraction du tonneau</strong>.',
        'Choisis les arrosoirs à verser pour que l’eau arrive <strong>exactement</strong> au repère rouge. Parfois, il faut au contraire puiser de l’eau !'],
      tour(api) {
        const Q = MJ.Pota.arrosage(NIV[num++ % 8]), { D, de, but, sens, cans, val } = Q, choisis = new Set();
        let essais = 0, fait = false;
        const cible = but === D ? '1' : frac(but, D), signe = sens > 0 ? '+' : '−';
        const eau = n => tonneau.style.setProperty('--eau', Math.max(0, Math.min(1, n / D)));
        const tonneau = h('div', { class: 'pg-cuve', html: art.tonneau(D, but, but === D ? `<text class="pg-svg-txt" text-anchor="middle" y="9" font-size="30" style="fill:#c0392b">1</text>` : art.frSvg(0, 0, but, D, 27, '#c0392b')) });
        eau(de);
        const calcul = h('div', { class: 'pg-calcul', 'aria-live': 'polite' });
        const somme = () => [...choisis].reduce((t, i) => t + val(cans[i]), 0);
        const ecrire = (L, fin) => (sens < 0 ? ['1', ...(L.length ? L : ['…'])] : L.length ? L : ['…']).join(` ${signe} `) + fin;
        const montrer = () => { calcul.innerHTML = ecrire([...choisis].map(i => frac(...cans[i])), ` = ${cible} ?`); };
        const etapes = L => { const orig = L.map(i => frac(...cans[i])), conv = L.map(i => frac(val(cans[i]), D)), r = de + sens * L.reduce((t, i) => t + val(cans[i]), 0);
          const memes = sens > 0 && L.every(i => cans[i][1] === D);
          if (memes && L.length === 1) return orig[0];
          return `${ecrire(orig, '')} = ${memes ? '' : `${(sens < 0 ? [frac(D, D), ...conv] : conv).join(` ${signe} `)} = `}${frac(r, D)}${r === D ? ' = 1' : ''}`; };
        const boutons = h('div', { class: 'pg-arrosoirs' }, cans.map((c, i) => {
          const b = h('button', { type: 'button', class: 'pg-arrosoir', 'aria-pressed': 'false', 'aria-label': `Arrosoir de ${c[0]}/${c[1]} de tonneau`, onclick: () => { if (fait || api.fini()) return; if (!choisis.delete(i)) choisis.add(i); b.setAttribute('aria-pressed', String(choisis.has(i))); eau(de); montrer(); } }, h('img', { src: art.img.arrosoir, alt: '' }), h('span', { html: frac(...c) }));
          return b;
        }));
        const valider = h('button', { class: 'btn', onclick: verser }, sens > 0 ? 'Verser !' : 'Puiser !');
        function verser() {
          if (fait || api.fini()) return;
          if (!choisis.size) { api.info.textContent = 'Choisis au moins un arrosoir.'; return; }
          const t = de + sens * somme(), L = [...choisis];
          eau(t);
          const fin = () => { fait = true; valider.remove(); [...boutons.children].forEach(b => { b.disabled = true; }); api.continuer(); };
          if (t === but) { api.bon(`${etapes(L)}.`); return fin(); }
          const msg = t < 0 ? 'Il n’y a pas assez d’eau dans le tonneau pour remplir tous ces arrosoirs.' : t > D ? 'Le tonneau déborde !' : `${etapes(L)} : l’eau est trop ${t > but ? 'haute' : 'basse'}.`;
          if (!essais++) return api.essai(msg);
          api.faux(`${msg} Il fallait : ${etapes(Q.sol)}.`);
          fin();
          choisis.clear(); Q.sol.forEach(i => choisis.add(i));
          [...boutons.children].forEach((b, i) => b.setAttribute('aria-pressed', String(choisis.has(i))));
          calcul.innerHTML = etapes(Q.sol); api.plus(900, () => eau(but));
        }
        api.stage._sol = () => { Q.sol.forEach(i => boutons.children[i].click()); valider.click(); };   // pour les vérifications automatiques
        montrer();
        api.stage.replaceChildren(
          h('div', { class: 'pg-ordre', html: sens > 0 ? `Le tonneau est vide. Remplis-le jusqu’à <strong>${cible}</strong>` : `Le tonneau est plein. Puise pour qu’il reste <strong>${cible}</strong>` }),
          h('div', { class: 'pg-atelier' }, tonneau, h('div', { class: 'pg-cote' }, boutons, calcul, valider)));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pg-arrosoir'] = mount;
})(window.MJ);
