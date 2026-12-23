/* Mini-jeu « Les coquilles cassées » (5e · probabilités, partie II : fraction, décimal, pourcentage).
   Quatre œufs sont coupés en deux : on glisse chaque haut de coquille sur le bas qui porte la même probabilité.
   Jeu de réflexion : 6 couvées sans chrono, deux essais par couvée. */
(function (MJ) {
  const { h, pick, shuffle, glisser, sound } = MJ.U;
  const O = '#2b1d4a', COULS = ['r', 'b', 'j', 'v'];
  const HAUT = 'M10 72 C12 30 44 4 70 4 C96 4 128 30 130 72 l-15 13 -15 -15 -15 16 -15 -16 -15 16 -15 -16 -15 15 z', BAS = 'M10 18 l15 13 15 -15 15 16 15 -16 15 16 15 -16 15 15 15 -13 C134 66 108 92 70 92 C32 92 6 66 10 18 Z';

  /* Quatre probabilités différentes, chacune écrite de deux façons : { h: haut, b: bas, egal } */
  function tirer(n) {
    const { VALEURS, ecritures } = MJ.Oeufs, vals = shuffle(VALEURS).slice(0, n % 2 ? 3 : 4);
    if (n % 2) vals.push(pick([[0, 1], [1, 1]]));
    return vals.map(([k, d]) => { const E = ecritures(k, d), [a, b] = shuffle(Object.keys(E)); return { v: k / d, h: E[a], b: E[b], egal: Object.values(E).join(' = ') }; });
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    const demi = (haut, c, t) => `<svg viewBox="0 0 140 96" aria-hidden="true"><path d="${haut ? HAUT : BAS}" fill="${MJ.Oeufs.COUL[c].c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/></svg><span class="${t.length < 60 && t.replace(/<[^>]*>/g, '').length > 6 ? 'ov-long' : ''}">${t}</span>`;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ov-stage', titre: 'Les coquilles cassées', bouton: '🥚 Recoller les coquilles', titreFin: 'Tous les œufs sont réparés !', unite: ['couvée réparée', 'couvées réparées'],
      consigne: 'Glisse chaque haut de coquille sur le bas qui porte la même probabilité.',
      regles: ['Une même probabilité s’écrit de plusieurs façons : <strong>fraction</strong>, <strong>nombre décimal</strong> ou <strong>pourcentage</strong>.', 'Glisse chaque haut de coquille sur le bon bas. Tu peux aussi toucher le haut, puis le bas.'],
      tour(api) {
        const E = tirer(n++), poses = new Set(); let essais = 0, fait = false, choisi = null;
        const co = shuffle(COULS);
        const bas = shuffle(E.map((e, i) => i)).map((i, k) => { const b = h('button', { class: 'ov-bas', type: 'button', 'data-i': i, html: demi(false, co[k], E[i].b) }); b.addEventListener('click', () => { if (choisi) poser(choisi, b); }); return b; });
        const couleur = i => co[bas.findIndex(b => +b.dataset.i === i)];
        const hauts = shuffle(E.map((e, i) => i)).map((i, k) => { const el = h('div', { class: 'ov-haut', tabindex: 0, role: 'button', 'data-i': i, html: demi(true, COULS[(k + 1) % 4], E[i].h) }); glisser(el, { cibles: () => bas.filter(b => !poses.has(+b.dataset.i)), poser: b => poser(el, b), toucher: () => choisir(el) }); return el; });
        const choisir = el => { if (fait || api.fini()) return; hauts.forEach(x => x.classList.toggle('ov-choisi', x === el)); choisi = el; api.info.textContent = 'Touche maintenant le bas de la coquille.'; };
        const fermer = (i, corrige) => {
          poses.add(i);
          const b = bas.find(x => +x.dataset.i === i), el = hauts.find(x => +x.dataset.i === i);
          el.classList.add('ov-parti'); el.tabIndex = -1; b.disabled = true;
          b.classList.add('ov-repare'); if (corrige) b.classList.add('ov-corrige');
          b.innerHTML = `<div class="ov-sommet">${demi(true, couleur(i), E[i].h)}</div>${demi(false, couleur(i), E[i].b)}`;
        };
        function poser(el, b) {
          const i = +el.dataset.i, j = +b.dataset.i;
          if (fait || api.fini() || poses.has(i) || poses.has(j)) return;
          choisi = null; hauts.forEach(x => x.classList.remove('ov-choisi'));
          if (i === j) {
            fermer(i); sound('pop'); api.info.innerHTML = `Oui : ${E[i].egal}.`;
            if (poses.size === E.length) { fait = true; api.bon('Les quatre œufs sont réparés.'); api.continuer(); }
          } else {
            const pourquoi = `${E[i].h} et ${E[j].b} ne sont pas la même probabilité.`;
            b.classList.add('ov-tremble'); setTimeout(() => b.classList.remove('ov-tremble'), 400);
            if (!essais++) return api.essai(pourquoi);
            fait = true;
            api.faux(`${pourquoi} On a ${E[i].egal}.`);
            E.forEach((_, x) => { if (!poses.has(x)) fermer(x, true); });
            api.continuer();
          }
        }
        api.stage.replaceChildren(h('div', { class: 'ov-hauts' }, hauts), h('div', { class: 'ov-basses' }, bas));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-coquilles'] = mount;
  Object.assign(MJ.GAMES['ov-coquilles'], { tirer });   // pour les vérifications
})(window.MJ);
