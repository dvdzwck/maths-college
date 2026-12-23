/* Mini-jeu « Le jardin de galets » (5e · symétries, parties II et IV).
   Des galets sombres sont posés dans le sable : ajoute les galets clairs pour que le jardin ait O comme centre de symétrie (ou (d) comme axe).
   Série de 6 jardins, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const { VIOLET, ROUGE, INK } = MJ.Sym;
  const NX = 10, NY = 6, K = 50, M = 22;
  const image = ([i, j], type) => (type === 'centre' ? [NX - 1 - i, NY - 1 - j] : type === 'vert' ? [NX - 1 - i, j] : [i, NY - 1 - j]);
  const cle = c => c.join();

  /* n cases voisines, sans jamais prendre l'image d'une case déjà prise */
  function tirer(type, n) {
    for (;;) {
      const L = [[rand(0, NX - 1), rand(0, NY - 1)]], pris = new Set([cle(L[0]), cle(image(L[0], type))]);
      for (let e = 0; L.length < n && e < 80; e++) {
        const [i, j] = pick(L), [a, b] = pick([[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1]]), c = [i + a, j + b];
        if (c[0] < 0 || c[0] >= NX || c[1] < 0 || c[1] >= NY || pris.has(cle(c))) continue;
        L.push(c); pris.add(cle(c)); pris.add(cle(image(c, type)));
      }
      if (L.length === n) return L;
    }
  }
  function dessin(E, mis, fini) {
    const W = NX * K + 2 * M, H = NY * K + 2 * M, but = new Set(E.but.map(cle)), donnes = new Set(E.donnes.map(cle));
    let s = `<svg class="jk-sable" viewBox="0 0 ${W} ${H}" role="group" aria-label="Un jardin de sable de ${NX} cases sur ${NY}"><rect width="${W}" height="${H}" fill="#f0e2bf"/>`;
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const c = cle([i, j]), x = M + i * K, y = M + j * K, d = donnes.has(c), m = mis.has(c), b = but.has(c);
      const galet = (f, t = INK, dash = '') => `<ellipse cx="${x + K / 2}" cy="${y + K / 2}" rx="${K * .4}" ry="${K * .35}" fill="${f}" stroke="${t}" stroke-width="3.5" ${dash}/>`;
      s += `<g class="jk-case${d || fini ? '' : ' jk-libre'}" data-c="${c}"><rect x="${x}" y="${y}" width="${K}" height="${K}" fill="#f7edd2" stroke="#d3bf8c" stroke-width="1.5"/>${d ? galet('#5c6b73') : fini ? (m && b ? galet('#b2f2bb', '#2b8a3e') : m ? galet('#ffc9c9', ROUGE) + `<path d="M${x + 16} ${y + 16} l18 18 m0 -18 l-18 18" stroke="${ROUGE}" stroke-width="4"/>` : b ? galet('none', '#2b8a3e', 'stroke-dasharray="7 5"') : '') : m ? galet('#fff') : ''}</g>`;
    }
    const cx = W / 2, cy = H / 2, t = (x, y, z, c) => `<text x="${x}" y="${y}" font-size="25" text-anchor="middle" class="cf-nom jk-t" fill="${c}">${z}</text>`;
    s += '<g pointer-events="none">';   // O et (d) ne gênent pas le toucher des cases
    s += E.type === 'centre' ? `<path d="M${cx - 9} ${cy - 9} l18 18 m0 -18 l-18 18" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/>${t(cx + 18, cy - 9, 'O', ROUGE)}`
      : E.type === 'vert' ? `<path d="M${cx} 4 V${H - 4}" stroke="${VIOLET}" stroke-width="5"/>${t(cx + 20, 20, '(d)', VIOLET)}` : `<path d="M4 ${cy} H${W - 4}" stroke="${VIOLET}" stroke-width="5"/>${t(W - 20, cy - 8, '(d)', VIOLET)}`;
    return s + '</g></svg>';
  }

  function mount(root, { scoreId, backHref }) {
    let sac = [], n = 0;
    return MJ.Foire.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'jk-stage', titre: 'Le jardin de galets', bouton: '🪨 Ratisser le sable',
      consigne: 'Pose les galets qui manquent, puis valide.', unite: ['jardin réussi', 'jardins réussis'],
      regles: ['Les galets sombres sont déjà posés. Ajoute les galets clairs pour que le jardin soit <strong>symétrique</strong>.', 'Autour du <strong>point O</strong>, pense au demi-tour. Avec la <strong>droite (d)</strong>, pense au pliage. Touche une case pour poser ou retirer un galet.'],
      tour(api) {
        if (!sac.length) { sac = shuffle(['centre', 'centre', 'centre', 'vert', 'horiz']); sac.push('centre'); }
        const type = sac.pop(), donnes = tirer(type, 4 + Math.min(2, Math.floor(n++ % 6 / 2))), E = { type, donnes, but: donnes.map(c => image(c, type)) };
        const mis = new Set(), sable = h('div', { class: 'jk-plan' });
        let fait = false;
        const maj = f => { sable.innerHTML = dessin(E, mis, f); compte.textContent = `Galets posés : ${mis.size} / ${E.but.length}`; };
        const compte = h('span', { class: 'jk-compte' }), ok = h('button', { class: 'btn', type: 'button' }, 'Valider'), vider = h('button', { class: 'btn ghost', type: 'button' }, 'Tout retirer');
        sable.addEventListener('click', e => {
          const c = e.target.closest('.jk-libre');
          if (!c || fait || api.fini()) return;
          const k = c.dataset.c;
          if (mis.has(k)) mis.delete(k); else mis.add(k);
          sound('flip'); maj();
        });
        vider.addEventListener('click', () => { if (!fait) { mis.clear(); maj(); } });
        ok.addEventListener('click', () => {
          if (fait || api.fini()) return;
          if (mis.size !== E.but.length) { api.info.textContent = `Il faut poser ${E.but.length} galets, un pour chaque galet sombre. Tu en as posé ${mis.size}.`; return; }
          fait = true; ok.disabled = vider.disabled = true; maj(true);
          const juste = E.but.every(c => mis.has(cle(c)));
          const why = type === 'centre' ? 'Après un demi-tour autour de O, on retrouve le même jardin.' : 'En pliant le long de (d), les galets se superposent.';
          if (juste) api.bon(why); else api.faux(`Les places correctes sont entourées en vert. ${type === 'centre' ? 'Un galet et son symétrique sont de part et d’autre de O, à la même distance.' : 'Un galet et son symétrique sont face à face, à la même distance de (d).'}`);
          api.plus(juste ? 2400 : 5000, () => this.tour(api));
        });
        maj();
        api.info.textContent = 'Pose les galets qui manquent, puis valide.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'jk-ordre', html: type === 'centre' ? 'Le point O doit être le <strong>centre de symétrie</strong> du jardin.' : 'La droite (d) doit être un <strong>axe de symétrie</strong> du jardin.' }), sable, h('div', { class: 'jk-centre' }, compte, vider, ok));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['jk-galets'] = mount;
  Object.assign(MJ.GAMES['jk-galets'], { tirer, image });   // pour les vérifications
})(window.MJ);
