/* Mini-jeu « La télémétrie » (5e · proportionnalité, partie V : graphiques).
   Deux grandeurs proportionnelles : place sur le quadrillage le point demandé. S'il est bien placé, il est aligné avec l'origine
   et la droite se trace. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, sound } = MJ.U;
  const NS = 'http://www.w3.org/2000/svg';

  function mount(root, { scoreId, backHref }) {
    const { nb } = MJ.Prop, { graphe } = MJ.GP;
    /* r : pente en carreaux ; px, py : valeur d'un carreau */
    const THEMES = [
      { lx: 'tours', ly: 'litres', px: 1, py: [1, 2, 5], x: v => `${v} tour${v > 1 ? 's' : ''}`, y: v => `${v} L` },
      { lx: 'minutes', ly: 'kilomètres', px: 1, py: [1, 2, 3], x: v => `${v} min`, y: v => `${v} km` },
      { lx: 'litres', ly: 'prix (€)', px: 5, py: [5, 9, 10], x: v => `${v} L`, y: v => `${v} €` },
      { lx: 'pneus', ly: 'masse (kg)', px: 1, py: [5, 10], x: v => `${v} pneu${v > 1 ? 's' : ''}`, y: v => `${v} kg` }
    ];
    const PENTES = [[1, [1, 2, 3, 4, 5, 6, 7, 8]], [2, [1, 2, 3, 4]], [.5, [2, 4, 6, 8]], [1.5, [2, 4]], [3, [1, 2]]];

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'gp-stage gp-telemetrie', titre: 'La télémétrie', bouton: '📈 Lancer l’écran', titreFin: 'Écran éteint !',
      consigne: 'Touche le quadrillage pour placer le point.', unite: ['point bien placé', 'points bien placés'],
      regles: ['Les deux grandeurs sont <strong>proportionnelles</strong>. Calcule la valeur demandée, puis touche le quadrillage à l’endroit du point.',
        'Si tu as raison, ton point est <strong>aligné avec l’origine</strong> du repère et la droite se trace.'],
      tour(api) {
        const T = pick(THEMES), py = pick(T.py), [r, xs] = pick(PENTES);
        const a = pick(xs), b = pick(xs.filter(x => x !== a)), inverse = Math.random() < .35;
        const o = { nx: 8, ny: 8, px: T.px, py, lx: T.lx, ly: T.ly };
        const X = i => T.x(i * T.px), Y = i => T.y(nb(i * r * py));
        const montre = Math.random() < .5;   // le premier point est déjà placé, ou seulement donné par la phrase
        const zone = h('div', { class: 'gp-ecran', html: graphe({ ...o, points: montre ? [[a, a * r]] : [], couleur: '#1d5fbf' }) });
        const svg = zone.querySelector('svg'), calque = svg.querySelector('.gp-calque');
        const cree = (tag, attrs) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); calque.append(n); return n; };
        const point = (x, y, cl) => { const [cx, cy] = graphe.pos(o, x, y); return cree('circle', { cx, cy, r: 9, class: cl }); };
        const k = r * py / T.px, why = `${X(a)} → ${Y(a)}, donc ${X(b)} → ${Y(b)} (coefficient ${nb(k)}).`;
        let fait = false, choisi = null, marque = null;
        const valider = h('button', { class: 'btn', type: 'button', disabled: true, onclick: () => {
          if (fait || !choisi || api.fini()) return;
          fait = true; valider.disabled = true;
          const ok = choisi[0] === b && choisi[1] === b * r;
          marque.setAttribute('class', ok ? 'gp-p-juste' : 'gp-p-faux');
          const fin = r >= 1 ? [8 / r, 8] : [8, 8 * r], [x1, y1] = graphe.pos(o, 0, 0), [x2, y2] = graphe.pos(o, ...fin);
          cree('path', { d: `M${x1} ${y1} L${x2} ${y2}`, class: 'gp-droite' });
          if (!ok) point(b, b * r, 'gp-p-juste');
          if (ok) { api.bon(why); api.plus(1700, () => this.tour(api)); } else { api.faux(why); api.plus(3800, () => this.tour(api)); }
        } }, 'Valider le point');
        svg.addEventListener('pointerdown', e => {
          if (fait || api.fini()) return;
          const m = svg.getScreenCTM().inverse(), P = new DOMPoint(e.clientX, e.clientY).matrixTransform(m), [x, y] = graphe.inverse(o, P.x, P.y);
          if (x < 0 || y < 0 || x > o.nx || y > o.ny) return;
          if (marque) marque.remove();
          choisi = [x, y]; marque = point(x, y, 'gp-p-moi'); valider.disabled = false; sound('pop');
        });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'gp-panneau' }, h('small', {}, `${X(a)} → ${Y(a)}${montre ? ' (point bleu)' : ''}`),
          h('strong', {}, inverse ? `Place le point qui correspond à ${Y(b)}` : `Place le point pour ${X(b)}`)), zone, valider);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gp-telemetrie'] = mount;
})(window.MJ);
