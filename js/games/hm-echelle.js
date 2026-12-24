/* Mini-jeu « L'échelle de glace » (4e · cosinus, partie III : calculer un angle).
   On connaît la longueur de l'échelle et la distance entre le fanion (où poser son pied) et la paroi. On calcule le cosinus,
   on touche l'angle dans la table du guide, puis l'échelle se dresse : son pied tombe-t-il sur le fanion ? Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 330, XP = 500, Y = 282, LP = 262;

  const tirer = a => { const k = MJ.Cordee.cosDe(a), c = pick([10, 10, 20].concat(Math.round(k * 10) % 2 ? [] : [5])); return { a, k, c, d: Math.round(k * c) }; };

  /* angle : null (échelle couchée) ou l'angle choisi */
  function dessin(art, E, angle) {
    const { INK, ROUGE, VERT } = MJ.Cordee, petit = innerWidth < 620, fs = petit ? 34 : 24, f = z => z.toFixed(1), xf = XP - LP * E.k, ok = angle === E.a;
    const t = (x, y, s, c) => `<text x="${f(x)}" y="${f(y)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="6" class="ob-mes">${s}</text>`;
    let ech = `<path d="M0 -8 H${LP} M0 8 H${LP}" stroke="#f2792b" stroke-width="6" stroke-linecap="round"/>`;
    for (let x = 18; x < LP; x += 25) ech += `<path d="M${x} -8 V8" stroke="#f2792b" stroke-width="5"/>`;
    const pose = angle == null
      ? `<g transform="translate(22 ${Y - 12})">${ech}</g>${t(22 + LP / 2, Y - 30, `${E.c} m`, ROUGE)}`
      : (() => { const r = angle * Math.PI / 180, x = XP - LP * Math.cos(r); return `<g transform="translate(${f(x)} ${Y - 4})"><g transform="rotate(${-angle})"><g class="hm-dresse" style="--r:${angle}deg">${ech}</g></g></g><path d="M${f(x + 44)} ${Y} A44 44 0 0 0 ${f(x + 44 * Math.cos(r))} ${f(Y - 44 * Math.sin(r))}" fill="none" stroke="${ROUGE}" stroke-width="4"/>${t((v => (Math.abs(v - xf + 12) < (petit ? 52 : 40) ? xf - (petit ? 66 : 54) : v))(x - (petit ? 40 : 30)), Y - 18, `${angle}°`, ROUGE)}`; })();
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Une échelle de ${E.c} mètres et un fanion à ${E.d} mètres de la paroi"><rect width="${W}" height="${H}" fill="#d5ecfb"/>${art.pic(-60, 220, Y, 60, 110, '#b9cfe8', 3)}<path d="M0 ${Y} H${W} V${H} H0 Z" fill="#fff"/><path d="M0 ${Y} H${W}" stroke="${INK}" stroke-width="4"/>
      <path d="M${XP} ${Y} V14 L${XP + 50} 6 H${W + 6} V${Y} Z" fill="#a9d3ef" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${XP + 40} 50 l30 44 l-16 40 l26 60" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/><image href="${art.img.trekkeur}" x="${XP + 72}" y="${Y - 118}" width="54" height="116"/>
      <path d="M${f(xf)} ${Y + 14} H${XP}" stroke="${VERT}" stroke-width="4"/><path d="M${f(xf)} ${Y + 7} v14 M${XP} ${Y + 7} v14" stroke="${VERT}" stroke-width="4"/>${t((xf + XP) / 2, Y + (petit ? 42 : 40), `${E.d} m`, VERT)}
      ${pose}<path d="M${f(xf)} ${Y} v-40" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M${f(xf)} ${Y - 40} l-26 9 l26 9 Z" fill="${angle != null && ok ? '#2b8a3e' : ROUGE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'hm-stage', titre: 'L’échelle de glace', bouton: '🪜 Dresser l’échelle', titreFin: 'La paroi est franchie !', unite: ['échelle bien posée', 'échelles bien posées'],
      regles: ['Le pied de l’échelle doit être posé sur le <strong>fanion</strong>. Quel angle fera-t-elle avec le sol ?', 'Calcule le cosinus (distance ÷ longueur de l’échelle), puis touche l’<strong>angle</strong> dans la table du guide : c’est comme la touche arccos.'],
      tour(api) {
        const X = MJ.Cordee, { fmt } = MJ.Trigo;
        if (!sac.length) sac = shuffle([37, 46, 53, 60, 66, 66, 73, 53]);
        const E = tirer(sac.pop()), zone = h('div', { class: 'hm-zone', html: dessin(art, E, null) });
        const reponses = X.TAB.map(([a, k]) => ({ html: `<span>${a}°</span><small>${fmt(k)}</small>`, bon: a === E.a, indice: `cos(angle) = ${E.d} ÷ ${E.c} = ${fmt(E.k)}. Cherche ${fmt(E.k)} dans la table.` }));
        const stable = E.a >= 65 && E.a <= 75 ? ' Entre 65° et 75°, l’échelle est bien stable.' : '';
        const Z = MJ.Explo.essais(api, reponses, { classe: 'hm-angles', rate: i => { zone.innerHTML = dessin(art, E, X.TAB[i][0]); }, pourquoi: `cos(angle) = ${E.d} ÷ ${E.c} = ${fmt(E.k)}, donc l’angle mesure ${E.a === 60 ? '' : 'environ '}${E.a}°.${stable}`, fin: () => { zone.innerHTML = dessin(art, E, E.a); } });
        api.info.innerHTML = 'cos(angle) = côté adjacent ÷ hypoténuse.';
        api.stage.replaceChildren(h('div', { class: 'hm-question' }, `L’échelle mesure ${E.c} m et le fanion est à ${E.d} m de la paroi. Quel angle avec le sol ?`), zone, h('p', { class: 'hm-etape' }, 'Table du guide : angle, puis cosinus'), Z.el);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-echelle'] = mount;
  MJ.GAMES['hm-echelle'].tirer = tirer;   // pour les vérifications
})(window.MJ);
