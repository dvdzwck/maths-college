/* Mini-jeu « Les fils de cire » (5e · triangles, partie I : construire au compas).
   [AB] est tracé. Une abeille est attachée en A, l'autre en B : on règle la longueur de leur fil (le rayon de chaque arc),
   puis on conclut : le triangle existe, il est aplati, ou il est impossible. Série de 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { fmt, BLEU, VERT, ROUGE, INK } = MJ.Angl;
  const K = 34, AX = 150, Y = 234, W = 540, H = 274;   // K : pixels pour 1 cm
  /* [AB, AC, BC, conclusion] */
  const CAS = {
    possible: [[5, 4, 3.5], [6, 4, 3], [7, 5, 6], [5, 6, 4], [4, 5, 6], [6, 3.5, 5], [7, 3, 5], [4, 3, 6]],
    aplati: [[7, 4, 3], [6, 2, 4], [6.5, 4, 2.5], [7, 2.5, 4.5], [5, 3.5, 1.5]],
    impossible: [[7, 3, 2], [6, 2, 3], [7, 4, 2], [5, 2, 1.5], [7, 2.5, 3]]
  };
  const LABEL = [['possible', '△ Le triangle existe'], ['aplati', '— Il est aplati'], ['impossible', '✘ Impossible']];

  function dessin(art, ab, ra, rb, C) {
    const bx = AX + ab * K, arc = (x, r, c) => `<circle cx="${x}" cy="${Y}" r="${r * K}" fill="${c}0d" stroke="${c}" stroke-width="3" stroke-dasharray="9 6"/>`;
    const t = (x, y, s, c = INK, cl = 'cf-nom') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="21" fill="${c}" class="${cl}">${s}</text>`;
    let s = `<svg class="ru-fils" viewBox="0 0 ${W} ${H}" role="img" aria-label="Le segment [AB] de ${fmt(ab)} cm, l’arc de centre A et de rayon ${fmt(ra)} cm, l’arc de centre B et de rayon ${fmt(rb)} cm">`;
    s += arc(AX, ra, BLEU) + arc(bx, rb, VERT);
    if (C) s += `<path d="M${AX} ${Y} L${C[0]} ${C[1]} L${bx} ${Y}" fill="#ffc93c66" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><circle cx="${C[0]}" cy="${C[1]}" r="6" fill="${ROUGE}"/>` + t(C[0], C[1] - 13, 'C', ROUGE);
    s += `<path d="M${AX} ${Y} H${bx}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + t((AX + bx) / 2, Y + 27, `${fmt(ab)} cm`, INK, 'cf-mes');
    s += `<image href="${art.img.abeille}" x="${AX - 22}" y="${Y - 19}" width="44" height="37"/><image href="${art.img.abeille}" x="${bx - 22}" y="${Y - 19}" width="44" height="37"/>`;
    return s + t(AX - 36, Y + 22, 'A', BLEU) + t(bx + 36, Y + 22, 'B', VERT) + '</svg>';
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    const nouveau = () => { const g = t => shuffle(CAS[t]).slice(0, t === 'possible' ? 4 : 2).map(c => [...c, t]); return shuffle([...g('possible'), ...g('aplati'), ...g('impossible')]); };
    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ru-stage', titre: 'Les fils de cire', bouton: '🐝 Tendre les fils',
      consigne: 'Règle les deux fils, puis conclus.', unite: ['construction réussie', 'constructions réussies'],
      regles: ['Le côté [AB] est tracé. Deux abeilles volent au bout d’un fil, comme un <strong>compas</strong> : l’une tourne autour de A, l’autre autour de B.', 'Règle chaque fil avec la bonne longueur. Si les arcs se coupent, le triangle existe !'],
      tour(api) {
        if (!sac.length) sac = nouveau();
        const [ab, ac, bc, type] = sac.pop();
        let ra = 1, rb = 1, fait = false;
        const plan = h('div', { class: 'ru-plan ru-plan-large' });
        const maj = C => { plan.innerHTML = dessin(art, ab, ra, rb, C); };
        const reglage = (nom, c, set) => {
          const out = h('output', { style: `color:${c}` }, '1 cm');
          const inp = h('input', { type: 'range', min: 1, max: 8, step: .5, value: 1, style: `accent-color:${c}`, 'aria-label': `Longueur du fil attaché en ${nom}, en cm` });
          inp.addEventListener('input', () => { if (fait) return; set(+inp.value); out.textContent = `${fmt(+inp.value)} cm`; maj(); });
          const moins = h('button', { type: 'button', class: 'ru-pas', 'aria-label': `Raccourcir le fil ${nom}` }, '−'), plus = h('button', { type: 'button', class: 'ru-pas', 'aria-label': `Allonger le fil ${nom}` }, '+');
          [[moins, -.5], [plus, .5]].forEach(([b, d]) => b.addEventListener('click', () => { inp.value = +inp.value + d; inp.dispatchEvent(new Event('input')); }));
          return h('div', { class: 'ru-reglage' }, h('span', { style: `color:${c}` }, `Fil attaché en ${nom} :`), moins, inp, plus, out);
        };
        const mesures = shuffle([['AB', 'BA', ab], ['AC', 'CA', ac], ['BC', 'CB', bc]]).map(([p, q, l]) => `${pick([p, q])} = ${fmt(l)} cm`);
        const boutons = LABEL.map(([id, nom]) => {
          const bt = h('button', { class: 'fo-rep', type: 'button', 'data-id': id }, nom);
          bt.addEventListener('click', () => {
            if (fait || api.fini()) return;
            if (ra === 1 && rb === 1) { api.info.textContent = 'Règle d’abord les deux fils.'; return; }
            fait = true;
            boutons.forEach(b => { b.disabled = true; if (b.dataset.id === type) b.classList.add('fo-bon'); });
            const fils = ra === ac && rb === bc, ok = fils && id === type;
            if (id !== type) bt.classList.add('fo-mauvais');
            const inverse = ra === bc && rb === ac;
            ra = ac; rb = bc;
            const x = (ab * ab + ac * ac - bc * bc) / (2 * ab), y = Math.sqrt(Math.max(0, ac * ac - x * x));
            maj(type === 'impossible' ? null : [AX + x * K, Y - y * K]);
            const L = [ab, ac, bc].sort((p, q) => p - q), S = L[0] + L[1];
            const why = `${fmt(L[0])} + ${fmt(L[1])} = ${fmt(S)} : ${type === 'possible' ? `plus que ${fmt(L[2])}, les arcs se coupent en C.` : type === 'aplati' ? 'exactement le plus grand côté, C est sur [AB].' : `moins que ${fmt(L[2])}, les arcs ne se coupent pas.`}`;
            if (ok) api.bon(why);
            else api.faux((fils ? '' : inverse ? 'Les deux fils étaient échangés : depuis A, c’est AC ; depuis B, c’est BC. ' : `Les fils devaient mesurer AC = ${fmt(ac)} cm (en A) et BC = ${fmt(bc)} cm (en B). `) + why);
            api.plus(ok ? 2400 : 5200, () => this.tour(api));
          });
          return bt;
        });
        maj();
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'ru-ordre' }, 'Construis ABC : ', h('strong', {}, mesures.join(' ; '))), plan,
          h('div', { class: 'ru-reglages' }, reglage('A', BLEU, x => { ra = x; }), reglage('B', VERT, x => { rb = x; })), h('div', { class: 'fo-choix ru-verdict' }, boutons));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ru-fils'] = mount;
  MJ.GAMES['ru-fils'].CAS = CAS;   // pour les vérifications
})(window.MJ);
