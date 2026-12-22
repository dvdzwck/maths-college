/* Mini-jeu « Le défilé des tailles » (3e · puissances, partie IV : comparer des écritures scientifiques).
   Quatre objets, du virus à la distance Terre-Soleil, avec leur taille en mètres : touche-les du plus petit au plus grand.
   Jeu de réflexion : 6 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { H, scient, expo } = MJ.Puis;

  /* [nom, dessin (émoji ou image de l'univers), m, e] : taille m × 10^e mètres (valeurs approchées) */
  const TAILLES = [
    ['Atome', '⚛️', 1, -10], ['Largeur de l’ADN', '🧬', 2, -9], ['Virus', '🦠', 1, -7], ['Bactérie', '🧫', 2, -6], ['Globule rouge', '🩸', 7, -6],
    ['Cheveu (épaisseur)', '💇', 8, -5], ['Feuille de papier (épaisseur)', '📄', 1, -4], ['Acarien', '🔬', 3, -4], ['Fourmi', 'fourmi', 5, -3], ['Coccinelle', 'coccinelle', 7, -3],
    ['Abeille', 'abeille', 15, -3], ['Sauterelle', 'sauterelle', 4, -2], ['Papillon', 'papillon', 6, -2], ['Arbre', '🌳', 25, 0], ['Baleine bleue', '🐋', 3, 1], ['Tour Eiffel', '🗼', 33, 1],
    ['Mont Blanc', '🏔️', 48, 2], ['Paris-Marseille', '🚄', 66, 4], ['Lune (diamètre)', '🌙', 35, 5], ['Terre (diamètre)', '🌍', 127, 5], ['Terre-Lune', '🚀', 384, 6], ['Terre-Soleil', '☀️', 15, 10]
  ].map(([nom, img, m, e]) => ({ nom, img, m, e, x: expo(m, e), v: m * 10 ** e, t: scient(m, e) }));

  /* Quatre objets ; une fois sur deux au moins, deux d'entre eux ont le même exposant */
  function tirage(jumeaux) {
    const L = [];
    if (jumeaux) {
      const a = pick(TAILLES.filter(t => TAILLES.some(u => u !== t && u.x === t.x)));
      L.push(a, pick(TAILLES.filter(u => u !== a && u.x === a.x)));
    }
    for (const t of shuffle(TAILLES)) { if (L.length >= 4) break; if (!L.some(u => u.x === t.x)) L.push(t); }
    return shuffle(L);
  }

  function mount(root, { art, scoreId, backHref }) {
    let tours = [];
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'fm-stage', titre: 'Le défilé des tailles', bouton: '🥁 Lancer le défilé',
      consigne: 'Range les tailles de la plus petite à la plus grande.', unite: ['défilé réussi', 'défilés réussis'],
      regles: ['Du microscope aux étoiles, chaque taille est donnée en mètres. Touche les cartes <strong>de la plus petite à la plus grande</strong>.',
        'Compare d’abord les puissances de 10, puis les nombres devant quand elles sont égales. Touche une carte du défilé pour la retirer.'],
      tour(api) {
        if (!tours.length) tours = shuffle([true, true, true, true, false, false]);
        const L = tirage(tours.pop()), ordre = [...L].sort((a, b) => a.v - b.v);
        let fait = false; const file = [];
        const piste = h('div', { class: 'fm-piste', 'aria-label': 'Défilé' }), tas = h('div', { class: 'fm-tas' });
        const cartes = new Map(L.map(o => [o, h('button', { class: 'fm-taille', type: 'button', onclick: () => basculer(o) }, art.img[o.img] ? h('img', { class: 'fm-emoji', src: art.img[o.img], alt: '' }) : h('span', { class: 'fm-emoji', 'aria-hidden': 'true' }, o.img), h('span', { class: 'fm-nom' }, o.nom), h('strong', { html: `${H(o.t)} m` }))]));
        const ranger = () => {
          piste.innerHTML = ''; tas.innerHTML = '';
          for (let i = 0; i < 4; i++) piste.append(h('div', { class: 'fm-place' }, file[i] ? cartes.get(file[i]) : h('span', {}, String(i + 1))), i < 3 ? h('b', { class: 'fm-inf' }, '<') : '');
          L.filter(o => !file.includes(o)).forEach(o => tas.append(cartes.get(o)));
          valider.disabled = fait || file.length < 4;
        };
        const basculer = o => { if (fait || api.fini()) return; const i = file.indexOf(o); if (i >= 0) file.splice(i, 1); else file.push(o); sound('pop'); ranger(); };
        const valider = h('button', { class: 'btn', type: 'button' }, '✔ Valider le défilé');
        valider.addEventListener('click', () => {
          if (fait || api.fini() || file.length < 4) return;
          fait = true;
          const justes = file.map((o, i) => o === ordre[i]), ok = justes.every(Boolean);
          file.splice(0, 4, ...ordre); ranger();
          [...piste.querySelectorAll('.fm-place')].forEach((p, i) => p.classList.add(justes[i] ? 'fm-ok' : 'fm-ko'));
          const j = ordre.findIndex((o, i) => i && o.x === ordre[i - 1].x);
          const msg = j > 0 ? `Même puissance de 10 pour « ${ordre[j - 1].nom} » et « ${ordre[j].nom} » : on compare alors les nombres devant.` : 'Les puissances de 10 suffisent pour ranger ces tailles.';
          if (ok) api.bon(msg); else api.faux(`Voici le bon ordre. ${msg}`);
          api.plus(ok ? 2600 : 5000, () => this.tour(api));
        });
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'fm-q' }, 'Du plus petit au plus grand'), piste, tas, h('div', { class: 'row fm-centre' }, valider));
        ranger();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fm-defile'] = mount;
  MJ.GAMES['fm-defile'].TAILLES = TAILLES;   // pour les vérifications
  MJ.GAMES['fm-defile'].tirage = tirage;
})(window.MJ);
