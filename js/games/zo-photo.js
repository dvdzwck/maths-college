/* Mini-jeu « La photo de groupe » (6e · chapitre 13, parties I à III) : ranger des animaux de la même espèce dans l'ordre croissant,
   alors que leurs mesures sont écrites dans des unités différentes. Série de 6 photos sans chrono, deux essais. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const NB = [3, 3, 4, 4, 4, 4];

  function mount(root, { art, scoreId, backHref }) {
    let num = 0, sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', serie: 6, titre: 'La photo de groupe', bouton: '📸 Tous en place !', titreFin: 'Les photos sont dans l’album !', unite: ['photo réussie', 'photos réussies'],
      regles: ['Pour la photo, les animaux se placent dans l’<strong>ordre croissant</strong>. Touche-les un par un, dans le bon ordre.', 'Leurs mesures ne sont pas dans la même unité : <strong>convertis</strong> avant de comparer !'],
      tour(api) {
        const U = MJ.Uni; if (!sac.length) sac = shuffle(U.PHOTOS);
        const n = NB[num++ % 6], P = U.photo(sac.pop(), n), file = []; let essais = 0, fini = false;
        const places = Array.from({ length: n }, (_, i) => h('button', { class: 'zo-place', type: 'button', onclick: () => { if (fini || !file[i]) return; file.splice(i, 1); sound('flip'); montrer(); } }));
        const cartes = P.betes.map(b => h('button', { class: 'zo-carte', type: 'button', onclick: () => { if (fini || api.fini() || file.includes(b)) return; file.push(b); sound('pop'); montrer(); } }, h('img', { src: art.img[P.img], alt: '' }), h('span', {}, b.nom), h('strong', {}, U.mes(b.m, b.u))));
        const min = P.tries[0].x, max = P.tries[n - 1].x, ech = b => 62 + 38 * (b.x - min) / (max - min || 1);
        function montrer() {
          places.forEach((p, i) => {
            const b = file[i]; p.disabled = fini || !b; p.classList.toggle('zo-pris', !!b); p.setAttribute('aria-label', b ? `Place ${i + 1} : ${b.nom}. Toucher pour libérer la place.` : `Place ${i + 1}, libre`);
            p.replaceChildren(h('i', {}, String(i + 1)), ...(b ? [h('img', { src: art.img[P.img], alt: '', style: fini ? `height:${ech(b)}%` : null }), h('span', {}, b.nom), h('strong', {}, U.mes(b.m, b.u)), ...(fini && b.u !== P.commune ? [h('small', {}, `= ${U.mes(U.conv(b.x * 1000, P.ref, P.commune), P.commune)}`)] : [])] : []));
          });
          cartes.forEach((c, i) => { c.disabled = file.includes(P.betes[i]) || fini; });
          rayon.hidden = fini; btn.disabled = file.length < n;
        }
        P.commune = { L: 'cm', M: 'g', C: 'cL' }[P.g];
        const rayon = h('div', { class: 'zo-rayon' }, cartes);
        const btn = h('button', { class: 'btn', onclick: valider }, 'Prendre la photo');
        const lire = l => l.map(b => U.mes(U.conv(b.x * 1000, P.ref, P.commune), P.commune)).join(' &lt; ');
        function valider() {
          if (fini || api.fini() || file.length < n) return;
          const rate = file.findIndex((b, i) => b !== P.tries[i]);
          const fin = () => { fini = true; file.splice(0, n, ...P.tries); btn.remove(); montrer(); api.continuer(); };
          if (rate < 0) { api.bon(lire(P.tries)); return fin(); }
          if (++essais === 1) { const [a, b] = [file[rate], P.tries[rate]]; return api.essai(`Compare ${a.nom} et ${b.nom} : écris ${U.mes(a.m, a.u)} et ${U.mes(b.m, b.u)} dans la même unité.`); }
          api.faux(`Le bon ordre : ${lire(P.tries)}.`); fin();
        }
        montrer();
        api.stage.dataset.rep = P.tries.map(b => P.betes.indexOf(b)).join(',');
        api.stage.replaceChildren(
          h('div', { class: 'zo-ordre', html: `Range les ${P.qui} <strong class="zo-large">${P.ordre}</strong>.` }), rayon,
          h('div', { class: 'zo-estrade', style: `--n:${n}` }, places), btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-photo'] = mount;
})(window.MJ);
