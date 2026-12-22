/* Mini-jeu « Les effets spéciaux » (3e · homothéties, partie II). Jeu de réflexion : 6 monstres sans chrono.
   Un monstre est agrandi (ou réduit) dans le rapport k. L'élève glisse sur la fiche technique la nouvelle longueur,
   la nouvelle aire et le nouveau volume : × |k|, × k², × |k|³. Les intrus viennent des confusions classiques. */
(function (MJ) {
  const { h, pick, shuffle, sound, glisser } = MJ.U;

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, K } = MJ.Hom;
    /* [k, longueurs, aires, volumes] : les trois calculs se font de tête */
    const CAS = [
      [2, [3, 4, 5, 6], [2, 3, 5, 10], [1, 2, 3, 5]], [3, [2, 4, 5], [1, 2, 3, 5], [1, 2, 10]], [10, [2, 3, 7], [2, 4, 5], [1, 2, 3]],
      [.5, [6, 8, 10], [12, 20, 40], [16, 24, 80]], [-2, [3, 5, 7], [2, 4, 5], [1, 2, 4]], [.1, [20, 30, 50], [200, 300, 500], [2000, 3000, 5000]],
      [-3, [2, 3, 4], [2, 3, 10], [1, 2, 3]], [-.5, [4, 6, 10], [8, 12, 40], [8, 16, 40]], [4, [2, 3, 5], [1, 2, 3], [1, 2]], [5, [2, 3, 4], [1, 2, 4], [1, 2]]
    ];
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'ci-stage ci-fx', titre: 'Les effets spéciaux', bouton: '👾 Lancer l’effet',
      consigne: 'Glisse la bonne étiquette dans chaque case de la fiche du monstre transformé.', unite: ['monstre réussi', 'monstres réussis'], titreFin: 'Effets spéciaux terminés !',
      regles: ['Le monstre est transformé par une homothétie de rapport <strong>k</strong>. Complète sa nouvelle fiche technique.',
        'Rappel : les longueurs sont multipliées par <strong>|k|</strong>, les aires par <strong>k²</strong> et les volumes par <strong>|k|³</strong>.'],
      tour(api) {
        if (!sac.length) sac = shuffle(CAS);
        const [k, Ls, As, Vs] = sac.pop(), a = Math.abs(k), l = pick(Ls), s = pick(As), V = pick(Vs), tour = () => this.tour(api);
        const r = x => Math.round(x * 1e6) / 1e6;
        const lignes = [
          { nom: 'Hauteur', u: 'cm', x: l, bon: r(l * a), f: '|k|', m: a },
          { nom: 'Aire de la peau', u: 'cm²', x: s, bon: r(s * k * k), f: 'k²', m: r(k * k) },
          { nom: 'Volume', u: 'cm³', x: V, bon: r(V * a ** 3), f: '|k|³', m: r(a ** 3) }
        ];
        const bons = lignes.map(z => z.bon), pieges = shuffle([...new Set([r(s * a), r(V * a), r(V * k * k), r(l * k * k), r(s * a ** 3)])].filter(x => !bons.includes(x))).slice(0, 3);
        const valeurs = shuffle([...new Set([...bons, ...pieges])]);
        const img = pick([art.img.monstreViolet, art.img.monstreJaune]), petit = 46, grand = 118, [t1, t2] = a > 1 ? [petit, grand] : [grand, petit];
        let fait = false;
        const cases = lignes.map(z => h('button', { class: 'ci-case', type: 'button', 'aria-label': `${z.nom} après l’effet` }, '…'));
        cases.forEach(c => c.addEventListener('click', () => { if (!fait && c.dataset.v) { delete c.dataset.v; c.textContent = '…'; c.classList.remove('plein'); maj(); } }));
        const mettre = (c, x) => { if (fait) return; c.dataset.v = x; c.textContent = fmt(x); c.classList.add('plein'); sound('pop'); maj(); };
        const banque = h('div', { class: 'q-etiquettes ci-banque' }, valeurs.map(x => {
          const b = h('span', { class: 'etiquette', tabindex: 0, role: 'button' }, fmt(x));
          glisser(b, { cibles: () => cases, poser: c => mettre(c, x), toucher: () => { const c = cases.find(q => !q.dataset.v); if (c) mettre(c, x); } });
          return b;
        }));
        const ok = h('button', { class: 'btn', type: 'button', disabled: true, onclick: valider }, '🎬 Action !');
        function maj() { ok.disabled = fait || cases.some(c => !c.dataset.v); }
        function valider() {
          if (fait || api.fini()) return;
          fait = true; ok.disabled = true;
          const justes = cases.map((c, i) => Math.abs(Number(c.dataset.v) - lignes[i].bon) < 1e-9);
          cases.forEach((c, i) => { c.classList.add(justes[i] ? 'ok' : 'ko'); if (!justes[i]) c.innerHTML = `<s>${c.textContent}</s> ${fmt(lignes[i].bon)}`; });
          const calc = z => `${z.nom.toLowerCase()} × ${z.f} : ${fmt(z.x)} × ${fmt(z.m)} = ${fmt(z.bon)} ${z.u}`;
          if (justes.every(Boolean)) { api.bon(lignes.map(calc).join(' ; ') + '.'); api.plus(2400, tour); }
          else { api.faux(lignes.filter((z, i) => !justes[i]).map(calc).join(' ; ') + '.'); api.plus(5200, tour); }
        }
        const table = h('table', { class: 'ci-fiche' },
          h('tr', {}, h('th', {}, 'Fiche technique'), h('th', {}, h('img', { src: img, alt: 'Monstre avant', style: `height:${t1}px` }), h('small', {}, 'avant')), h('th', {}, h('img', { src: img, alt: 'Monstre après', style: `height:${t2}px${k < 0 ? ';transform:rotate(180deg)' : ''}` }), h('small', {}, 'après'))),
          ...lignes.map((z, i) => h('tr', {}, h('th', {}, z.nom), h('td', {}, `${fmt(z.x)} ${z.u}`), h('td', {}, cases[i], ' ', z.u))));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ci-tete' }, h('img', { src: art.img.lunettes, alt: '', class: 'ci-deco' }), h('div', { class: 'ci-cartel', html: `<strong>Rapport ${K} = ${fmt(k)}</strong><small>${a > 1 ? 'Agrandissement' : 'Réduction'}${k < 0 ? ', et le monstre se retrouve à l’envers' : ''}</small>` })),
          table, banque, h('div', { class: 'row ci-boutons' }, ok));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.cieffets = mount;
})(window.MJ);
