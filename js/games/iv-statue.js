/* Mini-jeu « Les statues géantes » (4e · Pyramides, cônes et volumes, partie IV).
   Une statue est agrandie ou réduite dans le rapport k : on glisse la nouvelle hauteur, la nouvelle aire peinte et le nouveau volume de pierre à leur place.
   Série de 6 sans chrono. Une erreur s'explique, on recommence. */
(function (MJ) {
  const { h, shuffle, glisser } = MJ.U;
  /* [p, q, hauteur (cm), aire (cm²), volume (cm³)] : k = p/q */
  const CAS = [[2, 1, 3, 5, 4], [2, 1, 5, 10, 3], [2, 1, 10, 6, 5], [3, 1, 2, 4, 2], [3, 1, 4, 2, 1], [10, 1, 3, 7, 2], [10, 1, 8, 5, 4], [1, 2, 12, 20, 16], [1, 2, 10, 24, 32], [1, 3, 12, 18, 81], [1, 10, 50, 300, 4000], [4, 1, 5, 2, 1], [5, 1, 3, 2, 1]];
  const NOMS = ['longueur', 'aire', 'volume'], U = ['cm', 'cm²', 'cm³'];
  function tirer(c) {
    const [p, q, ...x] = c, k = p / q, r = y => Math.round(y * 1e6) / 1e6, bon = x.map((y, i) => r(y * k ** (i + 1))), vus = new Set(bon), faux = [];
    [r(x[2] * k), r(x[1] * k), r(x[2] * k * k), r(x[0] * k * k), r(x[1] * k ** 3)].forEach(y => { if (faux.length < 2 && Number.isInteger(y) && y > 0 && !vus.has(y)) { vus.add(y); faux.push(y); } });
    return { p, q, k, x, bon, eti: shuffle([...bon, ...faux]) };
  }
  function mount(root, { art, scoreId, backHref }) {
    const { m } = MJ.Vol, { fmt, v } = MJ.Aire, { frac } = MJ.U;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'iv-stage', titre: 'Les statues géantes', bouton: '🗿 Réveiller les statues', titreFin: 'Les statues dansent !', unite: ['statue réussie', 'statues réussies'],
      regles: ['La magie de l’île multiplie toutes les <strong>longueurs</strong> d’une statue par k. Et sa surface à peindre ? Et son volume de pierre ?', 'Glisse les bons nombres à leur place. Il y a des intrus !'],
      tour(api) {
        if (!sac.length) { const S = shuffle(CAS); sac = [...S.filter(c => c[1] > 1).slice(0, 2), ...S.filter(c => c[1] === 1).slice(0, 4)]; sac = shuffle(sac); }
        const E = tirer(sac.pop()), kH = E.q > 1 ? frac(E.p, E.q) : E.p, gd = 190, z = Math.max(.34, Math.min(1, 1 / Math.max(E.k, 1 / E.k))), t1 = E.k > 1 ? gd * z : gd, t2 = E.k > 1 ? gd : gd * z;
        let reste = 3, choisie = null;
        const cases = [0, 1, 2].map(i => h('button', { class: 'iv-case', type: 'button', 'data-i': i, 'aria-label': `Case : ${NOMS[i]}` }, '?'));
        const etis = E.eti.map(x => h('button', { class: 'etiquette', type: 'button', 'data-x': x }, fmt(x)));
        const facteur = i => (E.q > 1 ? `÷ ${fmt(E.q ** (i + 1))}` : `× ${fmt(E.p ** (i + 1))}`);
        const MSG = ['Les longueurs sont multipliées par k, une seule fois.', 'Une aire est multipliée par k², c’est-à-dire k × k.', 'Un volume est multiplié par k³, c’est-à-dire k × k × k.'];
        function poser(c, e) {
          if (api.fini() || c.classList.contains('iv-mise') || e.disabled) return;
          const i = +c.dataset.i, x = +e.dataset.x; if (choisie) choisie.classList.remove('iv-choisie'); choisie = null;
          if (x !== E.bon[i]) { c.classList.remove('iv-non'); void c.offsetWidth; c.classList.add('iv-non'); return api.essai(MSG[i]); }
          c.textContent = fmt(x); c.classList.add('iv-mise'); e.disabled = true; e.classList.add('iv-partie'); reste--; MJ.U.sound('pop');
          if (!reste) { etis.forEach(b => { b.disabled = true; }); eti.remove(); api.bon(`Hauteur ${facteur(0)}, aire ${facteur(1)}, volume ${facteur(2)}.`); api.continuer(); } else api.info.innerHTML = `Oui ! ${NOMS[i][0].toUpperCase() + NOMS[i].slice(1)} ${facteur(i)}.`;
        }
        etis.forEach(e => glisser(e, { cibles: () => cases.filter(c => !c.classList.contains('iv-mise')), poser: c => poser(c, e), toucher: () => { if (e.disabled) return; if (choisie) choisie.classList.remove('iv-choisie'); choisie = e; e.classList.add('iv-choisie'); api.info.innerHTML = 'Touche maintenant la case où poser ce nombre.'; } }));
        cases.forEach(c => c.addEventListener('click', () => (choisie ? poser(c, choisie) : c.classList.contains('iv-mise') || (api.info.innerHTML = 'Touche d’abord un nombre, puis cette case.'))));
        const L = ['Hauteur', 'Aire à peindre', 'Volume de pierre'], fiche = val => h('div', { class: 'iv-fiche' }, L.map((n, i) => h('p', {}, h('span', {}, n), h('span', { class: 'iv-mesure' }, ...val(i)))));
        const eti = h('div', { class: 'iv-chips' }, etis), stat = (t, f, nom) => h('div', { class: 'iv-socle' }, h('div', { class: 'iv-debout' }, h('img', { src: art.img.totem, alt: '', style: `height:${Math.round(t)}px` })), h('strong', {}, nom), f);
        api.info.innerHTML = 'Glisse un nombre dans chaque case, ou touche le nombre puis la case.';
        api.stage.replaceChildren(h('div', { class: 'iv-question', html: `Toutes les longueurs sont multipliées par <strong>${v('k')} = ${kH}</strong>.` }),
          h('div', { class: 'iv-statues' }, stat(t1, fiche(i => [m(E.x[i], U[i])]), 'Avant'), h('span', { class: 'iv-fois', html: `× ${kH}<br>→` }), stat(t2, fiche(i => [cases[i], ` ${U[i]}`]), 'Après')), eti);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-statue'] = mount;
  Object.assign(MJ.GAMES['iv-statue'], { CAS, tirer });   // pour les vérifications
})(window.MJ);
