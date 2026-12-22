/* Mini-jeu « Le thermomètre à solutions » (3e · identités remarquables, partie IV : résoudre une équation).
   Une équation s'affiche : place un repère sur chaque solution le long du thermomètre gradué, ou choisis « Aucune solution ».
   Toucher le thermomètre pose un repère sur la graduation la plus proche ; ◀ et ▶ le décalent ; le toucher à nouveau l'enlève.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb, proche } = MJ.Aff;
  const { facteurs } = MJ.Idr;

  /* { q, S: solutions, pourquoi, max: borne du thermomètre, pas } */
  const deux = k => `x = ${nb(k)} ou x = ${nb(-k)}`;
  const EQ = [
    () => { const k = rand(2, 10); return { q: `x² = ${k * k}`, S: [k, -k], pourquoi: `${k}² = ${k * k} et (−${k})² = ${k * k}, donc ${deux(k)}` }; },
    () => { const k = rand(2, 10); return { q: `x² − ${k * k} = 0`, S: [k, -k], pourquoi: `${facteurs(0, 1, k)} = 0, donc ${deux(k)}` }; },
    () => { const k = rand(2, 10); return { q: `${k * k} − x² = 0`, S: [k, -k], pourquoi: `(${k} + x)(${k} − x) = 0, donc ${deux(k)}` }; },
    () => { const b = pick([1, 3, 5, 7, 9]); return { q: `4x² − ${b * b} = 0`, S: [b / 2, -b / 2], pourquoi: `${facteurs(0, 2, b)} = 0, donc ${deux(b / 2)}`, max: 5, pas: .5 }; },
    () => { const c = rand(1, 4), b = rand(1, 6); return { q: `(x − ${c})² − ${b * b} = 0`, S: [c + b, c - b], pourquoi: `(x − ${c} + ${b})(x − ${c} − ${b}) = 0, donc x = ${nb(c - b)} ou x = ${c + b}` }; },
    () => { const c = rand(1, 4), b = rand(1, 6); return { q: `(x + ${c})² − ${b * b} = 0`, S: [b - c, -b - c], pourquoi: `(x + ${c} + ${b})(x + ${c} − ${b}) = 0, donc x = ${nb(-b - c)} ou x = ${nb(b - c)}` }; },
    () => { const k = rand(1, 9); return { q: pick([`x² = −${k * k}`, `x² + ${k * k} = 0`]), S: [], pourquoi: 'un carré n’est jamais négatif, il n’y a aucune solution' }; },
    () => ({ q: pick(['x² = 0', '5x² = 0', 'x² + 3 = 3']), S: [0], pourquoi: 'seul 0 a pour carré 0, il y a une seule solution' })
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'lab-stage', titre: 'Le thermomètre à solutions', bouton: '🌡️ Sortir le thermomètre',
      consigne: 'Touche le thermomètre pour placer toutes les solutions.', unite: ['équation résolue', 'équations résolues'],
      regles: ['Une équation s’affiche. Touche le thermomètre pour placer un repère sur <strong>chaque solution</strong>, puis valide.',
        'Les flèches ◀ et ▶ décalent le dernier repère. Touche un repère pour l’enlever. S’il n’y a pas de solution, appuie sur « Aucune solution ».'],
      tour(api) {
        if (!sac.length) sac = shuffle(EQ);
        const E = sac.pop()(), max = E.max || 10, pas = E.pas || 1;
        const W = 660, X0 = 30, X = x => X0 + (x + max) * (W - 2 * X0) / (2 * max);
        let reperes = [], choisi = null, fait = false;

        const zone = h('div', { class: 'lab-thermo', role: 'group', 'aria-label': `Thermomètre gradué de ${nb(-max)} à ${max}` });
        const lu = h('p', { class: 'lab-q', 'aria-live': 'polite' });
        const dessiner = () => {
          let g = '';
          for (let i = -max / pas; i <= max / pas; i++) {
            const x = i * pas, entier = Number.isInteger(x), lbl = entier && (max <= 5 || x % 5 === 0);
            g += `<path d="M${X(x)} 72 v${lbl ? 22 : entier ? 15 : 9}" stroke="#2a2150" stroke-width="${lbl ? 4 : 2.5}"/>`;
            if (entier) g += `<text x="${X(x)}" y="${lbl ? 118 : 108}" text-anchor="middle" class="lab-grad${lbl ? ' lab-grad-fort' : ''}">${nb(x)}</text>`;
          }
          const point = (x, c) => `<g class="lab-repere${choisi === x && !fait ? ' lab-choisi' : ''}"><path d="M${X(x)} 72 L${X(x) - 11} 40 A15 15 0 1 1 ${X(x) + 11} 40 Z" fill="${c}" stroke="#2a2150" stroke-width="3.5"/></g>`;
          const dedans = x => E.S.some(s => proche(s, x));
          zone.innerHTML = `<svg viewBox="0 0 ${W} 128" aria-hidden="true"><rect x="6" y="54" width="${W - 12}" height="20" rx="10" fill="#e9ddff" stroke="#2a2150" stroke-width="4"/>
            <rect x="${X(0) - 2}" y="54" width="4" height="20" fill="#2a2150"/>${g}
            ${fait ? E.S.filter(s => !reperes.some(r => proche(r, s))).map(s => point(s, '#ffd23f')).join('') : ''}${reperes.map(r => point(r, !fait ? '#e0457b' : dedans(r) ? '#6fc42a' : '#9a9a9a')).join('')}</svg>`;
          lu.textContent = reperes.length ? `Repères placés : ${[...reperes].sort((p, q) => p - q).map(nb).join(' et ')}` : 'Aucun repère placé';
        };
        const basculer = x => {
          const i = reperes.findIndex(r => proche(r, x));
          if (i >= 0) { reperes.splice(i, 1); choisi = reperes.length ? reperes[reperes.length - 1] : null; sound('flip'); }
          else if (reperes.length >= 2) { api.info.textContent = 'Deux repères au maximum : touche un repère pour l’enlever.'; return; }
          else { reperes.push(x); choisi = x; sound('pop'); }
          dessiner();
        };
        zone.addEventListener('click', e => {
          if (fait || api.fini()) return;
          const r = zone.querySelector('svg').getBoundingClientRect(), x = (e.clientX - r.left) * W / r.width;
          basculer(Math.max(-max, Math.min(max, Math.round((x - X(0)) / (X(pas) - X(0))) * pas)));
        });
        const decaler = s => {
          if (fait) return;
          if (choisi == null) { basculer(0); return; }
          const x = choisi + s * pas;
          if (Math.abs(x) > max || reperes.some(r => proche(r, x))) return;
          reperes = reperes.map(r => (r === choisi ? x : r)); choisi = x; sound('flip'); dessiner();
        };

        const terminer = L => {
          if (fait || api.fini()) return;
          fait = true; boutons.querySelectorAll('button').forEach(b => { b.disabled = true; });
          const ok = L.length === E.S.length && L.every(r => E.S.some(s => proche(s, r)));
          dessiner();
          const manque = !ok && L.length && L.length < E.S.length && L.every(r => E.S.some(s => proche(s, r)));
          const msg = `${E.q} : ${E.pourquoi}.`;
          if (ok) api.bon(msg); else api.faux(`${manque ? 'Il manquait une solution. ' : ''}${msg}`);
          api.plus(ok ? 2300 : 4200, () => this.tour(api));
        };
        const bt = (t, fn, c = '', label = null) => h('button', { class: `btn ${c}`, type: 'button', onclick: fn, 'aria-label': label }, t);
        const boutons = h('div', { class: 'row lab-centre' },
          bt('◀', () => decaler(-1), 'ghost', 'Décaler le repère vers la gauche'), bt('▶', () => decaler(1), 'ghost', 'Décaler le repère vers la droite'),
          bt('Valider', () => { if (!reperes.length) { api.info.textContent = 'Place au moins un repère, ou choisis « Aucune solution ».'; return; } terminer(reperes); }),
          bt('🚫 Aucune solution', () => { reperes = []; terminer([]); }, 'lab-rouge'));

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'lab-atelier' }, h('img', { class: 'lab-tube', src: art.img.eprouvette, alt: '' }), h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Résous l’équation'), h('strong', {}, E.q))), zone, lu, boutons);
        dessiner();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.labthermo = mount;
})(window.MJ);
