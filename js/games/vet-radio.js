/* Mini-jeu « La radio de Biscuit » (5e · nombres décimaux, partie IV : se repérer dans le plan).
   Biscuit a avalé des objets ! Sur l'écran de la radio, un repère : on lit les coordonnées d'un objet, on place le viseur à des
   coordonnées données (parfois décimales), ou on cherche le point « même abscisse que…, même ordonnée que… ».
   Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { plan, lirePlan, cpl, co } = MJ.Vet;
  const OBJETS = [['🔑', 'la clé'], ['🧦', 'la chaussette'], ['🔔', 'le grelot'], ['💍', 'la bague'], ['🎾', 'la balle'], ['🥄', 'la cuillère'], ['🎲', 'le dé']];
  const REP = { xmax: 8, ymax: 5, demi: true, classe: 'vet-ecran' };

  /* Point aux coordonnées différentes (sinon l'ordre ne se verrait pas), avec une demi-unité si demi */
  function point(demi) {
    let x, y; do { x = rand(1, 7); y = rand(1, 4); if (demi) { if (Math.random() < .5) x += .5; else y += .5; if (Math.random() < .4 && x % 1) y = Math.floor(y) + .5; } } while (x === y);
    return { x, y };
  }
  const MODES = [['lire', false], ['lire', true], ['lire', true], ['placer', false], ['placer', true], ['placer', true], ['croise', false], ['croise', true]];

  function mount(root, { art, scoreId, backHref }) {
    let modes = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'vet-stage', titre: 'La radio de Biscuit', bouton: '🩻 Allumer la radio', unite: ['objet repéré', 'objets repérés'], titreFin: 'Biscuit n’a plus rien dans le ventre !',
      regles: ['Biscuit a encore avalé n’importe quoi ! Repère les objets sur l’écran de la radio : <strong>lis les coordonnées</strong> d’un objet, ou <strong>place le viseur</strong> au bon endroit.',
        `L’abscisse d’abord, l’ordonnée ensuite. Les lignes fines sont les demis : ${cpl(4.5, 2)} est entre 4 et 5. Tu as deux essais.`],
      tour(api) {
        if (!modes.length) modes = shuffle(MODES);
        const [mode, demi] = modes.pop(), P = point(demi), [obj, a, b] = shuffle(OBJETS);
        const fond = `<image class="vet-os" href="${art.img.chiot}" x="${36 + 46 * 2}" y="30" width="184" height="222" opacity=".28"/>`;
        let essais = 0, fini = false, vis = null, pts = [];
        if (mode === 'croise') {
          let u, v; do { u = rand(1, 7); } while (Math.abs(u - P.x) < 1); do { v = rand(0, 4); } while (Math.abs(v - P.y) < 1);
          pts = [{ x: P.x, y: v, texte: a[0] }, { x: u, y: P.y, texte: b[0] }];
        } else if (mode === 'lire') pts = [{ ...P, texte: obj[0] }];
        const zone = h('div', { class: `vet-radio${mode === 'lire' ? '' : ' vet-viser'}` });
        const dessine = fin => { zone.innerHTML = plan({ ...REP, fond, points: fin && mode !== 'lire' ? [...pts, { ...P, texte: obj[0] }] : pts, viseur: fin ? null : vis, pointilles: fin ? P : null }); };
        const sol = `${cpl(P.x, P.y)}`, detail = mode === 'croise' ? `Abscisse de ${a[1]} : ${co(P.x)}. Ordonnée de ${b[1]} : ${co(P.y)}. Donc ${sol}.` : `Abscisse ${co(P.x)} sur l’axe horizontal, ordonnée ${co(P.y)} sur l’axe vertical : ${sol}.`;
        api.info.textContent = mode === 'lire' ? 'Tape l’abscisse, puis l’ordonnée.' : 'Touche l’écran pour placer le viseur, puis valide.';
        if (mode !== 'lire') zone.addEventListener('pointerdown', e => { if (fini) return; const p = lirePlan(zone.firstElementChild, REP, e, .5); if (p) { e.preventDefault(); vis = p; sound('pop'); dessine(); } });
        const champs = ['Abscisse', 'Ordonnée'].map(l => h('input', { class: 'q-trou', size: 3, inputmode: 'decimal', autocomplete: 'off', 'aria-label': l }));
        champs.forEach((c, i) => c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (i === 0 && !champs[1].value) champs[1].focus(); else valider(); } }));
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        function valider() {
          if (fini || api.fini()) return;
          let p = vis;
          if (mode === 'lire') {
            const v = champs.map(c => MJ.Dec.valeur(c.value));
            if (v.some(x => x == null)) { api.info.textContent = 'Écris un nombre dans chaque case.'; return; }
            p = { x: v[0] / 1000, y: v[1] / 1000 };
          } else if (!vis) { api.info.textContent = 'Place d’abord le viseur sur l’écran.'; return; }
          const ok = p.x === P.x && p.y === P.y;
          if (!ok && !essais++) {
            return api.essai(p.x === P.y && p.y === P.x ? 'Tu as inversé : l’abscisse, sur l’axe horizontal, s’écrit en premier.' : p.x === P.x ? 'L’abscisse est juste, mais pas l’ordonnée.' : p.y === P.y ? 'L’ordonnée est juste, mais pas l’abscisse.' : mode === 'croise' ? 'Pars de chaque objet et suis les lignes du quadrillage.' : 'Regarde bien les nombres écrits sur chaque axe.');
          }
          fini = true; go.remove(); dessine(true);
          champs[0].value = co(P.x); champs[1].value = co(P.y); champs.forEach(c => { c.readOnly = true; c.classList.add(ok ? 'ok' : 'corrige'); });
          if (ok) api.bon(detail); else api.faux(detail);
          api.continuer();
        }
        const quoi = mode === 'lire' ? [`Où est ${obj[1]} ?`, `${obj[0]} ( ? ; ? )`] : mode === 'placer' ? ['Place le viseur en', cpl(P.x, P.y)] : ['L’objet caché a', `la même abscisse que ${a[0]}<br>la même ordonnée que ${b[0]}`];
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, quoi[0]), h('strong', { html: quoi[1] })), zone,
          h('div', { class: 'vet-pm' }, ...(mode === 'lire' ? [h('span', { class: 'vet-q' }, '( ', champs[0], ' ; ', champs[1], ' )')] : []), go));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vet-radio'] = mount;
  MJ.GAMES['vet-radio'].point = point;   // pour les vérifications
})(window.MJ);
