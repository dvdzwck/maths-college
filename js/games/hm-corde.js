/* Mini-jeu « La corde sur mesure » (4e · cosinus, partie II : calculer l'hypoténuse ou le côté adjacent).
   Une corde tendue entre le sol et un grimpeur : on choisit d'abord la bonne égalité, puis le bon calcul.
   Six cordes (hypoténuse) et deux distances au sol (côté adjacent). Série de 8 sans chrono. */
(function (MJ) {
  const { h, pick, shuffle, frac } = MJ.U;

  function tirer(hyp) {
    const X = MJ.Cordee, { fmt } = MJ.Trigo, [a, p, c] = pick(X.LONGS.filter(x => x[0] !== 46 && x[0] !== 26 && x[2] >= 5)), k = X.cosDe(a), K = fmt(k), e = X.eg(a), ar = x => { const z = Math.round(x * 100) / 100; return `${Math.abs(z - x) < 1e-9 ? '=' : '≈'} ${fmt(z)}`; };
    const E = { hyp, a, p, c, k, q: hyp ? `Le grimpeur est à la verticale d’un point situé à ${p} m du piquet. Quelle longueur de corde faut-il ?` : `La corde tendue mesure ${c} m. À quelle distance du piquet est le pied de la paroi ?` };
    const L = hyp ? [frac(p, 'corde'), frac('corde', p)] : [frac('distance', c), frac(c, 'distance')], cos = `cos(${a}°)`;
    E.egalites = shuffle([{ html: `${cos} = ${L[0]}`, bon: true }, { html: `${cos} = ${L[1]}`, indice: 'Le cosinus, c’est côté adjacent ÷ hypoténuse. Ici, l’hypoténuse est la corde.' }, { html: hyp ? `${cos} = ${p} × corde` : `${cos} = distance × ${c}`, indice: 'Le cosinus est un quotient : on divise deux longueurs.' }]);
    E.calculs = shuffle(hyp
      ? [{ html: `corde = ${p} ÷ ${K} = ${c} m`, bon: true }, { html: `corde = ${p} × ${K} ${ar(p * k)} m` }, { html: `corde = ${K} ÷ ${p} ${ar(k / p)} m` }]
      : [{ html: `distance = ${c} × ${K} = ${p} m`, bon: true }, { html: `distance = ${c} ÷ ${K} ${ar(c / k)} m` }, { html: `distance = ${K} ÷ ${c} ${ar(k / c)} m` }]);
    E.indice = hyp ? 'La corde est l’hypoténuse : elle doit être plus longue que la distance au sol.' : 'La distance au sol doit être plus courte que la corde.';
    E.why = hyp ? `corde = ${p} ÷ cos(${a}°) ${e} ${p} ÷ ${K} = ${c} m.` : `distance = ${c} × cos(${a}°) ${e} ${c} × ${K} = ${p} m.`;
    return E;
  }

  function dessin(art, E, fini) {
    const { INK, ROUGE, VERT, secteur } = MJ.Cordee, W = 640, H = 330, y = 286, petit = innerWidth < 620, fs = petit ? 34 : 25, r = E.a * Math.PI / 180, e = Math.min(330 / Math.cos(r), 226 / Math.sin(r)), xp = 470, P = [xp - e * Math.cos(r), y], G = [xp, y - e * Math.sin(r)], f = z => z.toFixed(1);
    const t = (x, z, s, c, a = 'middle') => `<text x="${f(x)}" y="${f(z)}" text-anchor="${a}" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="6" class="ob-mes">${s}</text>`;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Une corde tendue du piquet au grimpeur fait un angle de ${E.a} degrés avec le sol"><rect width="${W}" height="${H}" fill="#d5ecfb"/>${art.pic(-40, 260, y, 90, 90, '#b9cfe8', 3)}<path d="M0 ${y} H${W} V${H} H0 Z" fill="#fff"/><path d="M0 ${y} H${W}" stroke="${INK}" stroke-width="4"/>
      <path d="M${xp} ${y} V34 L${xp + 40} 22 L${W + 6} 30 V${y} Z" fill="#a9d3ef" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M${xp + 60} 60 l26 40 l-14 36 l22 50 M${xp + 120} 90 l-16 46" fill="none" stroke="#fff" stroke-width="5" opacity=".8"/>
      <path d="M${xp - 16} ${y} v-16 h16" fill="none" stroke="${INK}" stroke-width="3"/>${secteur(P, [xp, y], G, 50)}<path d="M${f(P[0])} ${y} H${xp}" stroke="${VERT}" stroke-width="6"/><path d="M${P.map(f).join(' ')} L${G.map(f).join(' ')}" stroke="${ROUGE}" stroke-width="7" stroke-linecap="round"${fini ? ' class="hm-tendue"' : ' stroke-dasharray="4 13"'}/>
      <path d="M${f(P[0])} ${y + 10} v-26" stroke="#7a5230" stroke-width="9" stroke-linecap="round"/><g transform="translate(${f(G[0] + 6)} ${f(G[1] + 26)}) scale(1.05)">${art.grimpeur()}</g>
      ${t(P[0] + 80, y - 15, `${E.a}°`, ROUGE)}${t((P[0] + xp) / 2, y + fs + 3, fini || E.hyp ? `${E.p} m` : '?', VERT)}${t((P[0] + G[0]) / 2 - 18, (P[1] + G[1]) / 2 - 12, fini || !E.hyp ? `${E.c} m` : '?', ROUGE, 'end')}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'hm-stage', titre: 'La corde sur mesure', bouton: '🪢 Dérouler la corde', titreFin: 'Toute la paroi est équipée !', unite: ['corde bien coupée', 'cordes bien coupées'],
      regles: ['Trop courte, la corde n’arrive pas au grimpeur. Trop longue, elle est lourde à porter !', 'Choisis d’abord la bonne <strong>égalité</strong>, puis le bon <strong>calcul</strong>.'],
      tour(api) {
        const X = MJ.Cordee;
        if (!sac.length) sac = shuffle([true, true, true, true, true, true, false, false]);
        const E = tirer(sac.pop()), zone = h('div', { class: 'hm-zone', html: dessin(art, E) }), etape = h('p', { class: 'hm-etape' }, '1. Quelle égalité écrire ?');
        api.info.innerHTML = 'La paroi est verticale : le triangle est rectangle.';
        const bas = MJ.Grece.etape(api, E.egalites, () => {
          etape.textContent = '2. Quel calcul faire ?';
          api.info.innerHTML = 'Bonne égalité ! Et maintenant ?';
          const Z = MJ.Explo.essais(api, E.calculs, { classe: 'hm-calculs', indice: E.indice, pourquoi: E.why, fin: () => { zone.innerHTML = dessin(art, E, true); etape.remove(); } });
          bas.replaceWith(Z.el);
        }, 'hm-egalites');
        api.stage.replaceChildren(h('div', { class: 'hm-question', html: `${E.q}<br><span class="hm-donne">${X.donne(E.a)}</span>` }), zone, etape, bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-corde'] = mount;
  MJ.GAMES['hm-corde'].tirer = tirer;   // pour les vérifications
})(window.MJ);
