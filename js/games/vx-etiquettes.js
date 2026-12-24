/* Mini-jeu « Les étiquettes de l'atelier » (4e · Triangles égaux, partie I) : glisser-associer.
   Le premier verre porte ses mesures ; on accroche les bonnes étiquettes sur le second, tourné ou retourné. Un angle est à calculer (somme 180°).
   Série de 6 commandes sans chrono. */
(function (MJ) {
  const { h, shuffle, glisser, rand } = MJ.U;

  function tirer() {
    const X = MJ.Verre, t = X.tirer(), k = rand(0, 2), [i, j] = shuffle(X.autres(k)), [p, q] = shuffle([0, 1, 2]), r = [0, 1, 2].find(z => z !== p && z !== q);
    const cases = [['c', p], ['c', q], ['a', i], ['a', k]], val = ([ty, n]) => (ty === 'c' ? `${t.c[n]} cm` : `${t.a[n]}°`);
    const pieges = [`${t.c[r]} cm`, `${t.a[j]}°`];
    return { t, connus: [i, j], k, cases, val, chips: [...cases.map(val), ...pieges] };
  }

  function mount(root, { scoreId, backHref }) {
    const X = MJ.Verre, { ecoute } = MJ.Ciel;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'vx-stage', titre: 'Les étiquettes de l’atelier', bouton: '🏷️ Première commande', titreFin: 'Toutes les pièces sont étiquetées !', unite: ['commande sans faute', 'commandes sans faute'],
      regles: ['Ces deux verres sont <strong>égaux</strong>, mais les étiquettes du second sont tombées !', 'Glisse chaque mesure à sa place, ou touche une étiquette puis sa case. Un angle n’est écrit nulle part : la somme des trois angles vaut <strong>180°</strong>.'],
      tour(api) {
        const E = tirer(), petit = innerWidth < 620, zone = h('div', { class: 'vx-zone' }), D = X.duo(E.t, petit ? { w: 400, h: 600, m: 68, debout: true } : { w: 720, h: 350, m: 68 }), mis = {}, fs = petit ? 24 : 21, lw = petit ? 88 : 80, lh = petit ? 42 : 36;
        let rates = 0, choisi = null, fait = false;
        const G = [0, 1].map(j => (D.P2[0][j] + D.P2[1][j] + D.P2[2][j]) / 3), borne = (x, a, b) => Math.max(a, Math.min(b, x));
        const place = ([ty, n]) => {   // à l'extérieur du triangle : au milieu du côté ou devant le sommet
          let m, v;
          if (ty === 'c') { const [a, b] = X.autres(n).map(z => D.P2[z]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; v = [-(b[1] - a[1]) / L, (b[0] - a[0]) / L]; if (v[0] * (m[0] - G[0]) + v[1] * (m[1] - G[1]) < 0) v = v.map(z => -z); }
          else { m = D.P2[n]; const L = Math.hypot(m[0] - G[0], m[1] - G[1]); v = [(m[0] - G[0]) / L, (m[1] - G[1]) / L]; }
          const d = 13 + Math.abs(v[0]) * lw / 2 + Math.abs(v[1]) * lh / 2;
          return [borne(m[0] + v[0] * d, (petit ? 0 : D.W / 2) + lw / 2 + 2, D.W - lw / 2 - 2), borne(m[1] + v[1] * d, (petit ? D.H / 2 : 0) + lh / 2 + 2, D.H - lh / 2 - 2)];
        };
        const dessin = () => {
          const Z = E.cases.map((c, n) => { const [x, y] = place(c), ok = mis[n]; return `<g class="vx-case${ok ? ' vx-mise' : ''}" data-p="${n}" role="button" tabindex="0" aria-label="Case ${c[0] === 'c' ? 'd’un côté' : 'd’un angle'}"><rect x="${(x - lw / 2).toFixed(1)}" y="${(y - lh / 2).toFixed(1)}" width="${lw}" height="${lh}" rx="9"/><text x="${x.toFixed(1)}" y="${(y + fs * .35).toFixed(1)}" text-anchor="middle" font-size="${fs}" class="ob-mes">${ok ? E.val(c) : c[0] === 'c' ? '? cm' : '? °'}</text></g>`; }).join('');
          zone.innerHTML = X.figDuo(D, { ticks: { 0: 1, 1: 2, 2: 3 }, mc: Object.fromEntries([0, 1, 2].map(i => [i, `${E.t.c[i]} cm`])), ma: Object.fromEntries(E.connus.map(i => [i, `${E.t.a[i]}°`])) }, { ticks: { 0: 1, 1: 2, 2: 3 }, ma: Object.fromEntries(E.cases.filter(c => c[0] === 'a').map(c => [c[1], ''])) }, { noms: false, fs: petit ? 22 : 20, clic: true, plus: Z, aria: 'Deux verres égaux, codés de la même façon' });
        };
        const poser = (n, el) => {
          if (fait || api.fini() || mis[n] || !el.isConnected) return;
          const c = E.cases[n], v = el.dataset.v;
          choisi = null; chips.querySelectorAll('.vx-choisie').forEach(x => x.classList.remove('vx-choisie'));
          if (v !== E.val(c)) {
            const unite = c[0] === 'c' ? 'cm' : '°', msg = !v.endsWith(unite) ? (c[0] === 'c' ? 'Un côté se mesure en cm.' : 'Un angle se mesure en degrés.') : c[0] === 'c' ? 'Compte les traits de codage sur ce côté.' : c[1] === E.k ? `Cet angle est à calculer : 180 − ${E.t.a[E.connus[0]]} − ${E.t.a[E.connus[1]]}.` : 'Regarde les codages des deux côtés de cet angle.';
            const g = zone.querySelector(`[data-p="${n}"]`); if (g) { g.classList.add('vx-ratee'); setTimeout(() => g.classList.remove('vx-ratee'), 500); }
            if (!rates++) return api.essai(msg);
            MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${msg}`; return;
          }
          mis[n] = true; el.remove(); MJ.U.sound('pop'); dessin(); api.info.innerHTML = '<strong>Oui !</strong> Continue.';
          if (Object.keys(mis).length < E.cases.length) return;
          fait = true; chips.remove(); X.superposer(zone.querySelector('svg'), D.P1, D.P2);
          const why = `Mesures homologues égales, et 180 − ${E.t.a[E.connus[0]]} − ${E.t.a[E.connus[1]]} = ${E.t.a[E.k]}.`;
          rates > 2 ? api.faux(`Trop d’étiquettes mal placées, mais la commande est prête. ${why}`) : api.bon(why);
          api.continuer();
        };
        const chips = h('div', { class: 'vx-chips' }, shuffle(E.chips).map(v => {
          const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0, 'data-v': v }, v);
          glisser(el, { cibles: () => [...zone.querySelectorAll('.vx-case:not(.vx-mise)')], poser: c => poser(+c.dataset.p, el), toucher: () => { chips.querySelectorAll('.vx-choisie').forEach(x => x.classList.remove('vx-choisie')); choisi = el; el.classList.add('vx-choisie'); api.info.innerHTML = 'Touche maintenant sa case sur le verre bleu.'; } });
          return el;
        }));
        ecoute(zone, p => { if (fait) return; if (choisi) poser(+p, choisi); else api.info.innerHTML = 'Choisis d’abord une étiquette.'; });
        api.info.innerHTML = 'Deux étiquettes ne servent à rien : méfie-toi !';
        dessin();
        api.stage.replaceChildren(h('div', { class: 'vx-question' }, 'Verres égaux : replace les étiquettes du verre bleu.'), zone, chips);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vx-etiquettes'] = mount;
  MJ.GAMES['vx-etiquettes'].tirer = tirer;   // pour les vérifications
})(window.MJ);
