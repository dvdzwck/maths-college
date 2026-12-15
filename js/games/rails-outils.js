/* Outils communs aux mini-jeux de l'univers « Chemin de fer » (6e · droites parallèles et perpendiculaires).
   MJ.Rails.S(tag, attrs) crée un élément SVG ; voie(x1, y1, x2, y2) dessine une voie (deux rails et des traverses) ;
   loco(x, y, angle) dessine une petite locomotive vue du dessus. */
(function (MJ) {
  const NS = 'http://www.w3.org/2000/svg';
  const O = '#24324a';
  const S = (tag, attrs = {}, html) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v != null) n.setAttribute(k, v);
    if (html != null) n.innerHTML = html;
    return n;
  };
  const r1 = x => Math.round(x * 10) / 10;

  /* Une voie ferrée droite entre deux points : traverses perpendiculaires, rails parallèles */
  function voie(x1, y1, x2, y2, { couleur = '#c9d3df', traverse = '#8a5a2b', ecart = 7, pas = 18 } = {}) {
    const L = Math.hypot(x2 - x1, y2 - y1) || 1, u = [(x2 - x1) / L, (y2 - y1) / L], n = [-u[1], u[0]];
    let s = '';
    for (let t = pas / 2; t < L; t += pas) {
      const cx = x1 + u[0] * t, cy = y1 + u[1] * t, k = ecart + 5;
      s += `<line x1="${r1(cx - n[0] * k)}" y1="${r1(cy - n[1] * k)}" x2="${r1(cx + n[0] * k)}" y2="${r1(cy + n[1] * k)}" stroke="${traverse}" stroke-width="6"/>`;
    }
    [-1, 1].forEach(sg => {
      const a = [x1 + n[0] * ecart * sg, y1 + n[1] * ecart * sg], b = [x2 + n[0] * ecart * sg, y2 + n[1] * ecart * sg];
      s += `<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${O}" stroke-width="4"/>`;
      s += `<line x1="${r1(a[0])}" y1="${r1(a[1])}" x2="${r1(b[0])}" y2="${r1(b[1])}" stroke="${couleur}" stroke-width="1.8"/>`;
    });
    return s;
  }

  /* Petite locomotive vue du dessus, centrée en (0, 0), tournée vers la droite */
  const LOCO = `<g><rect x="-22" y="-11" width="44" height="22" rx="6" fill="#e8590c" stroke="${O}" stroke-width="3"/>
    <rect x="-18" y="-8" width="16" height="16" rx="3" fill="#ffd43b" stroke="${O}" stroke-width="2"/>
    <circle cx="12" cy="0" r="5" fill="#2b2f3a"/><path d="M22 -6 l6 6 l-6 6" fill="#24324a"/></g>`;

  /* Coordonnées d'un événement dans le repère d'un SVG (viewBox) */
  function point(svg, e) {
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    return [q.x, q.y];
  }

  /* Écran d'accueil d'un jeu, posé par-dessus la scène */
  function accueil(stage, titre, lignes, bouton, go) {
    const { h } = MJ.U;
    const layer = h('div', { class: 'bul-start' },
      h('div', { class: 'modal-card' }, h('h2', {}, titre), ...lignes.map(l => h('p', { html: l })),
        h('button', { class: 'btn', onclick: () => { layer.remove(); go(); } }, bouton)));
    stage.append(layer);
    return layer;
  }

  MJ.Rails = { S, voie, LOCO, point, accueil, O };
})(window.MJ);
