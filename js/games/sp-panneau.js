/* Mini-jeu « Les panneaux à déplier » (5e · parallélogramme, parties II et III).
   Un panneau solaire articulé ABCD reste un parallélogramme quand on le déplie. On règle l'angle en A et la longueur AD
   pour obtenir l'angle, le périmètre ou la forme demandés. Série de 8 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 640, H = 360, INK = '#1d2350';

  /* commande : { L (AB, fixe), q, ok(R) → bool, sol: { a, l }, conseil(R), why } avec R = { a: angle en A, l: longueur AD } */
  function tirer(sorte) {
    const X = MJ.Para, g = i => X.angle('ABCD', i), L = pick([5, 6, 7]), a = pick([40, 50, 60, 70, 80, 100, 110, 120]), l = pick([3, 4, 5, 6].filter(x => x !== L)), b = 180 - a;
    const E = { sorte, L, sol: { a, l } }, sup = `Deux angles consécutifs ont une somme de 180°.`;
    const A = { ok: R => R.a === a }, tout = { ok: R => R.a === a && R.l === l };
    return Object.assign(E, {
      consecutif: () => { const k = pick([1, 3]); return Object.assign(A, { q: `Règle le panneau pour que ${g(k)} = ${b}°.`, conseil: () => sup, why: `$A$ et $${'ABCD'[k]}$ sont consécutifs : ${g(0)} = 180 − ${b} = ${a}°.` }); },
      oppose: () => Object.assign(tout, { q: `Règle le panneau pour que ${g(2)} = ${a}° et $BC$ = ${l} m.`, conseil: R => (R.a !== a ? 'Les angles opposés ont la même mesure.' : '$[BC]$ et $[AD]$ sont opposés : ils ont la même longueur.'), why: `Côtés et angles opposés sont égaux : ${g(0)} = ${a}° et $AD$ = ${l} m.` }),
      perimetre: () => Object.assign(tout, { q: `Il faut un périmètre de ${2 * (L + l)} m et ${g(1)} = ${b}°.`, conseil: R => (R.l !== l ? `Le périmètre, c’est 2 × ($AB$ + $AD$). La moitié de ${2 * (L + l)} est ${L + l}.` : sup), why: `${L + l} − ${L} = ${l}, donc $AD$ = ${l} m, et ${g(0)} = 180 − ${b} = ${a}°.` }),
      somme: () => Object.assign(A, { q: `Règle le panneau pour que ${g(0)} et ${g(2)} fassent ${2 * a}° à eux deux.`, conseil: () => `Ces deux angles sont opposés, donc égaux : partage ${2 * a}° en deux.`, why: `Les angles opposés sont égaux : ${2 * a} ÷ 2 = ${a}°.` }),
      rectangle: () => ({ sol: { a: 90, l }, ok: R => R.a === 90 && R.l === l, q: `Le panneau doit être un <strong>rectangle</strong>, avec $BC$ = ${l} m.`, conseil: R => (R.a !== 90 ? 'Un rectangle a des angles droits.' : '$[BC]$ et $[AD]$ sont opposés : ils ont la même longueur.'), why: `Un parallélogramme avec un angle droit est un rectangle, et $AD$ = $BC$ = ${l} m.` }),
      losange: () => ({ sol: { a: 60, l: L }, ok: R => R.l === L && R.a !== 90, q: 'Le panneau doit être un <strong>losange</strong>, mais pas un carré.', conseil: R => (R.l !== L ? 'Un losange a 4 côtés de même longueur : regarde $AB$.' : 'C’est un losange, mais aussi un carré ! Change l’angle.'), why: `$AD$ = $AB$ = ${L} m : deux côtés consécutifs égaux, c’est un losange.` }),
      carre: () => ({ sol: { a: 90, l: L }, ok: R => R.l === L && R.a === 90, q: 'Le panneau doit être un <strong>carré</strong>.', conseil: R => (R.l !== L ? 'Les 4 côtés d’un carré ont la même longueur : regarde $AB$.' : 'Un carré a des angles droits.'), why: `Un angle droit et $AD$ = $AB$ = ${L} m : c’est un carré.` })
    }[sorte]());
  }

  function dessin(art, E, R, fini) {
    const { sur, vers } = MJ.Ciel, K = 40, t = R.a * Math.PI / 180, f = x => x.toFixed(1), xy = p => `${f(p[0])} ${f(p[1])}`;
    /* AB reste fixe, en bas ; le panneau s'ouvre au-dessus */
    const y0 = H - 66, x0 = W / 2 - E.L * K / 2 - (R.l * K * Math.cos(t)) / 2, d = [R.l * K * Math.cos(t), -R.l * K * Math.sin(t)], P = [[x0, y0], [x0 + E.L * K, y0], [x0 + E.L * K + d[0], y0 + d[1]], [x0 + d[0], y0 + d[1]]];
    const m = (i, j) => [P[0][0] + i * E.L * K + j * d[0], P[0][1] + j * d[1]];
    let cellules = '';
    for (let i = 1; i < E.L; i++) cellules += `M${xy(m(i / E.L, 0))} L${xy(m(i / E.L, 1))} `;
    for (let j = 1; j < R.l; j++) cellules += `M${xy(m(0, j / R.l))} L${xy(m(1, j / R.l))} `;
    const C = MJ.Ciel.milieu(P[0], P[2]), a = sur(P[0], [1, 0], 34), b = sur(P[0], vers(P[0], P[3]), 34), bis = [Math.cos(t / 2), -Math.sin(t / 2)];
    const petit = innerWidth < 620, fm = petit ? 35 : 23;   // sur téléphone, la figure est réduite de moitié
    const txt = (p, s, c = INK, cl = 'ob-nom', fs = petit ? 36 : 27) => `<text x="${f(p[0])}" y="${f(p[1] + fs * .34)}" text-anchor="middle" font-size="${fs}" fill="${c}" stroke="#fff" stroke-width="7" class="${cl}">${s}</text>`;
    const arc = R.a === 90 ? MJ.Med.angleDroit(P[0], P[1], P[3], '#c2255c', 20) : `<path d="M${xy(a)} A34 34 0 0 0 ${xy(b)}" fill="none" stroke="#c2255c" stroke-width="4"/>`;
    const u = vers(P[0], P[3]), g = [-u[1], u[0]].map(x => x * (u[1] < 0 ? -1 : 1)), cote = sur(MJ.Ciel.milieu(P[0], P[3]), g, petit ? 58 : 46);
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Panneau articulé ABCD : angle en A de ${R.a} degrés, AB = ${E.L} mètres, AD = ${R.l} mètres"><rect width="${W}" height="${H}" fill="${fini ? '#fff3bf' : '#dbe4ff'}"/>
      <circle cx="586" cy="50" r="30" fill="#ffd43b" stroke="#f59f00" stroke-width="4"/>${fini ? `<g class="sp-rayons" stroke="#f59f00" stroke-width="5" stroke-linecap="round">${[100, 130, 160, 190].map(x => { const q = x * Math.PI / 180; return `<path d="M${f(586 + 42 * Math.cos(q))} ${f(50 + 42 * Math.sin(q))} L${f(586 + 66 * Math.cos(q))} ${f(50 + 66 * Math.sin(q))}"/>`; }).join('')}</g>` : ''}
      <image href="${art.img.orbi}" x="8" y="${H - 104}" width="96" height="96"/>
      <polygon points="${P.map(p => p.map(f).join()).join(' ')}" fill="${fini ? '#4dabf7' : '#7f8fc9'}"/><path d="${cellules}" stroke="${fini ? '#e7f5ff' : '#aab6e2'}" stroke-width="2.5"/>${arc}
      <polygon points="${P.map(p => p.map(f).join()).join(' ')}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
      ${P.map(p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="8" fill="#ffd43b" stroke="${INK}" stroke-width="4"/>`).join('')}
      ${P.map((p, i) => txt(sur(p, vers(C, p), petit ? 33 : 27), 'ABCD'[i])).join('')}${txt([(P[0][0] + P[1][0]) / 2, y0 + (petit ? 36 : 30)], `${E.L} m`, '#2b8a3e', 'ob-mes', fm)}${txt(cote, `${R.l} m`, '#2b8a3e', 'ob-mes', fm)}${txt(sur(P[0], bis, (R.a < 60 ? 76 : 64) + (petit ? 14 : 0)), `${R.a}°`, '#c2255c', 'ob-mes', fm)}</svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sp-stage', titre: 'Les panneaux à déplier', bouton: '🔧 Prendre les commandes', titreFin: 'Tous les panneaux brillent !', unite: ['panneau déployé', 'panneaux déployés'],
      regles: ['Ce panneau solaire est articulé : quand on le déplie, il reste toujours un <strong>parallélogramme</strong> $ABCD$.'.replace('$ABCD$', T('$ABCD$')), 'Tu règles seulement l’<strong>angle en A</strong> et la <strong>longueur AD</strong>. Le reste, c’est à toi de le trouver grâce aux propriétés !'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['perimetre', 'somme', 'carre', 'losange']), ...shuffle(['consecutif', 'oppose', 'rectangle', 'consecutif'])];
        const E = tirer(sac.pop()), R = { a: pick([30, 130, 140]), l: pick([2, 8]) }, zone = h('div', { class: 'sp-zone' });
        let essais = 0, fait = false;
        api.info.innerHTML = 'Règle l’angle et la longueur, puis déploie le panneau.';
        const ligne = (nom, cle, min, max, pas, val) => {
          const out = h('output'), b = (t, s, dit) => h('button', { type: 'button', class: 'sp-pas', 'aria-label': `${dit} : ${nom}`, onclick: () => { if (fait || api.fini()) return; R[cle] = Math.min(max, Math.max(min, R[cle] + s * pas)); maj(); } }, t), m = b('−', -1, 'Diminuer'), p = b('+', 1, 'Augmenter');
          return { el: h('div', { class: 'sp-reglage' }, h('span', {}, nom), m, out, p), maj() { out.innerHTML = T(val()); m.disabled = fait || R[cle] <= min; p.disabled = fait || R[cle] >= max; } };
        };
        const lignes = [ligne('Angle en A', 'a', 30, 150, 10, () => `${R.a}°`), ligne('Longueur AD', 'l', 2, 8, 1, () => `${R.l} m`)];
        const maj = () => { zone.innerHTML = dessin(art, E, R, fait); lignes.forEach(l => l.maj()); };
        const lancer = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const ok = E.ok(R);
          if (!ok && !essais++) return api.essai(T(E.conseil(R)));
          fait = true; lancer.remove();
          if (!ok) Object.assign(R, E.sol);
          maj();
          ok ? api.bon(T(E.why)) : api.faux(T(E.why));
          api.continuer();
        } }, '☀️ Déployer le panneau');
        api.stage.replaceChildren(h('div', { class: 'sp-question', html: T(E.q) }), zone, h('div', { class: 'sp-reglages' }, lignes.map(l => l.el)), lancer);
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-panneau'] = mount;
  MJ.GAMES['sp-panneau'].tirer = tirer;   // pour les vérifications
})(window.MJ);
