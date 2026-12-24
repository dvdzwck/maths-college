/* Mini-jeu « La lanterne de Lumo » (4e · relatifs, partie II : signe d'un produit de plusieurs facteurs).
   Chaque facteur négatif agit comme un interrupteur : il allume ou éteint la lanterne de la baudroie.
   L'élève annonce vite le signe du produit (ou du quotient de deux produits) ; un facteur 0 rend tout nul.
   Jeu de réflexes : 60 s, 3 vies. Au clavier : touches 1, 2 et 3. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const K = 1000, REP = [['Négatif', -1], ['Nul', 0], ['Positif', 1]];

  function epreuve(n) {
    const nb = n <= 3 ? 2 + (n > 1) : rand(3, n <= 8 ? 4 : 5), neg = rand(0, nb);
    const L = shuffle(Array.from({ length: nb }, (_, i) => (i < neg ? -1 : 1) * (rand(1, 9) * K + pick([0, 0, 0, 500]))));
    if (n > 2 && Math.random() < .12) L[rand(0, nb - 1)] = 0;
    return { L, signe: L.includes(0) ? 0 : neg % 2 ? -1 : 1 };
  }

  function mount(root, { art, scoreId, backHref }) {
    let clavier = null, n = 0;
    const touches = e => { const k = '123'.indexOf(e.key); if (clavier && !e.repeat && e.key.length === 1 && k >= 0) { e.preventDefault(); clavier(k); } };
    window.addEventListener('keydown', touches);
    const A = MJ.Abys;
    const fin = MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'aby-stage', titre: 'La lanterne de Lumo', bouton: '🔦 Éteindre les lumières', seuils: [8, 15], titreTemps: 'Lumo va dormir !', unite: ['signe trouvé', 'signes trouvés'],
      regles: ['La lanterne de Lumo est éteinte. Chaque <strong>facteur négatif</strong> appuie sur l’interrupteur.', 'Sans calculer, annonce le <strong>signe du produit</strong> : lanterne allumée, il est négatif ; lanterne éteinte, il est positif. Attention au facteur 0 !'],
      consigne: 'Quel est le signe du produit ?',
      tour(api) {
        const E = epreuve(++n);
        const facts = E.L.map(m => h('span', { class: 'aby-fact', html: A.p(m) }));
        const ligne = h('div', { class: 'aby-calcul aby-facteurs' }, facts.flatMap((f, i) => (i ? [h('span', {}, '×'), f] : [f])));
        const lumo = h('div', { class: 'aby-lumo' }, h('span', { class: 'aby-lueur' }), h('img', { src: art.img.baudroie, alt: 'Lumo la baudroie et sa lanterne' }));
        const bts = REP.map(([t], i) => h('button', { class: `aby-frappe aby-c${i}`, type: 'button', onclick: () => rep(i) }, t));
        function rep(i) {
          if (!clavier || api.fini()) return;
          clavier = null; const ok = REP[i][1] === E.signe;
          bts.forEach((b, j) => { b.disabled = true; if (REP[j][1] === E.signe) b.classList.add('aby-bon'); });
          if (ok) api.bon(''); else { bts[i].classList.add('aby-faux'); api.faux(A.pourquoiSigne(E.L)); }
          let d = 0;
          if (E.signe) E.L.forEach((m, j) => { if (m < 0) api.plus(d += ok ? 90 : 350, () => { facts[j].classList.add('aby-clic'); lumo.classList.toggle('aby-allume'); }); });
          else facts[E.L.indexOf(0)].classList.add('aby-clic');
          api.suivant(ok ? d + 420 : Math.max(2600, d + 900));
        }
        clavier = rep;
        api.stage.innerHTML = '';
        api.stage.append(ligne, lumo, h('div', { class: 'aby-boutons' }, bts));
      }
    });
    return () => { window.removeEventListener('keydown', touches); fin(); };
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['aby-lanterne'] = mount;
  mount.epreuve = epreuve;
})(window.MJ);
