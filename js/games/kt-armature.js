/* Mini-jeu « Les baguettes croisées » (6e · quadrilatères, partie II : les diagonales).
   L'armature d'un cerf-volant, ce sont ses deux diagonales. On règle la longueur de la seconde baguette, l'endroit où elles se croisent
   et leur angle pour obtenir la toile commandée. Série de 8 commandes sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 600, H = 350, K = 32;

  /* commande : { type, L1 (baguette AC, en dm), d2 (longueur demandée pour BD, ou null) } */
  function tirer(type) {
    const L1 = pick([5, 6, 7, 8]);
    return { type, L1, d2: type === 'mesures' ? pick([4, 5, 6, 7, 8].filter(x => x !== L1)) : null };
  }
  const DIT = {
    carre: () => 'un <strong>carré</strong>', losStrict: () => 'un <strong>losange qui n’est pas un carré</strong>', rectStrict: () => 'un <strong>rectangle qui n’est pas un carré</strong>',
    losange: () => 'un <strong>losange</strong>', rectangle: () => 'un <strong>rectangle</strong>', mesures: E => `un <strong>losange</strong> avec $AC$ = ${E.L1} dm et $BD$ = ${E.d2} dm`
  };
  /* réglage R : { L2, oa, ang }. Renvoie null si la commande est respectée, sinon le conseil */
  function defaut(E, R) {
    const milieu = 2 * R.oa === E.L1, perp = R.ang === 90, egal = R.L2 === E.L1, t = E.type;
    if (!milieu) return 'Dans cette figure, les baguettes doivent se croiser en leur <strong>milieu</strong> : $OA$ = $OC$.';
    if (/^los|mesures|carre/.test(t) && !perp) return `Dans un ${t === 'carre' ? 'carré' : 'losange'}, les diagonales sont <strong>perpendiculaires</strong>.`;
    if (/^rect|carre/.test(t) && !egal) return `Dans un ${t === 'carre' ? 'carré' : 'rectangle'}, les diagonales ont la <strong>même longueur</strong>.`;
    if (t === 'mesures' && R.L2 !== E.d2) return `$BD$ doit mesurer ${E.d2} dm.`;
    if (t === 'losStrict' && egal) return 'C’est un losange, mais aussi un <strong>carré</strong> ! Change la longueur de $BD$.';
    if (t === 'rectStrict' && perp) return 'C’est un rectangle, mais aussi un <strong>carré</strong> ! Change l’angle.';
    return null;
  }
  const sommets = (E, R) => {
    const O = [W / 2, H / 2 - E.L1 * K / 2 + R.oa * K], t = (90 - R.ang) * Math.PI / 180, u = [Math.cos(t), -Math.sin(t)], r = R.L2 * K / 2;
    return { O, P: [[O[0], O[1] - R.oa * K], [O[0] + r * u[0], O[1] + r * u[1]], [O[0], O[1] + (E.L1 - R.oa) * K], [O[0] - r * u[0], O[1] - r * u[1]]] };
  };
  /* une solution, pour la correction */
  const solution = E => ({ oa: E.L1 / 2, ang: E.type.startsWith('rect') ? 60 : 90, L2: E.type === 'losStrict' ? E.L1 - 2 : E.type === 'mesures' ? E.d2 : E.type === 'losange' ? E.L1 - 1 : E.L1 });

  function mount(root, { art, scoreId, backHref }) {
    const { T, sur, vers } = MJ.Ciel, { dec } = MJ.U;
    let sac = [];

    function dessin(E, R, fini) {
      const { O, P } = sommets(E, R), C = [W / 2, H / 2], p = q => q.map(x => x.toFixed(1));
      const bag = (a, b, c) => `<line x1="${p(a)[0]}" y1="${p(a)[1]}" x2="${p(b)[0]}" y2="${p(b)[1]}" stroke="#17355c" stroke-width="13" stroke-linecap="round"/><line x1="${p(a)[0]}" y1="${p(a)[1]}" x2="${p(b)[0]}" y2="${p(b)[1]}" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`;
      const nom = (q, n, u, e = 24) => { const m = sur(q, u, e); return `<text x="${p(m)[0]}" y="${(m[1] + 9).toFixed(1)}" text-anchor="middle" font-size="27" fill="#17355c" stroke="#fff" stroke-width="6" class="ob-nom">${n}</text>`; };
      const toile = fini ? art.toile(P, { w: 5, queue: 2, taille: .8 }) : `<polygon points="${P.map(q => p(q).join()).join(' ')}" fill="#fff" fill-opacity=".62" stroke="#17355c" stroke-width="3" stroke-dasharray="8 7"/>`;
      const angle = R.ang === 90 ? MJ.Med.angleDroit(O, P[1], P[2], '#c2255c', 17) : (() => { const a = sur(O, vers(O, P[0]), 30), b = sur(O, vers(O, P[1]), 30); return `<path d="M${p(a).join(' ')} A30 30 0 0 1 ${p(b).join(' ')}" fill="none" stroke="#c2255c" stroke-width="3.5"/>`; })();
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Deux baguettes AC et BD qui se croisent en O"><rect width="${W}" height="${H}" fill="#bfe3fb"/><path d="M40 70 q12 -26 40 -20 q16 -26 44 -10 q30 -4 28 24 Z M470 286 q10 -22 34 -17 q14 -22 38 -8 q26 -4 24 20 Z" fill="#fff" opacity=".7"/><image href="${art.img.vent}" x="6" y="${H - 86}" width="118" height="74"/>
        <g${fini ? ' class="kt-envol"' : ''}>${toile}${fini ? '' : bag(P[0], P[2], '#c98a45') + bag(P[1], P[3], '#ff8a3c') + angle + `<circle cx="${p(O)[0]}" cy="${p(O)[1]}" r="7" fill="#fff" stroke="#17355c" stroke-width="3.5"/>${nom(O, 'O', vers([0, 0], [-1, .75]), 27)}`}${nom(P[0], 'A', [0, -1], 18)}${nom(P[1], 'B', vers(C, P[1]))}${fini ? '' : nom(P[2], 'C', [0, 1], 20)}${nom(P[3], 'D', vers(C, P[3]))}</g></svg>`;
    }

    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'kt-stage', titre: 'Les baguettes croisées', bouton: '🪵 Assembler les baguettes', titreFin: 'Tous les cerfs-volants volent !', unite: ['commande réussie', 'commandes réussies'],
      regles: ['L’armature d’un cerf-volant, ce sont ses deux <strong>diagonales</strong>. Règle la baguette <strong>[BD]</strong> : sa longueur, l’endroit où elle croise [AC] et l’angle.', 'Quand la toile a la forme commandée, lance-la dans le vent !'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['losStrict', 'rectStrict', 'mesures', 'rectangle']), ...shuffle(['carre', 'losange', 'rectangle', 'mesures'])];
        const E = tirer(sac.pop()), R = { L2: pick([3, 4, 5, 6, 7, 8].filter(x => x !== E.L1 && x !== E.d2)), oa: E.L1 > 7 ? 2 : pick([1.5, 2]), ang: pick([50, 60, 120, 130]) };
        const q = `Commande : ${DIT[E.type](E)}.`, zone = h('div', { class: 'kt-zone' });
        let essais = 0, fait = false;
        api.info.innerHTML = 'Règle la baguette $[BD]$, puis lance le cerf-volant.'.replace(/\$([^$]+)\$/, (_, m) => MJ.Ciel.N(m));
        const maj = () => { zone.innerHTML = dessin(E, R, fait); lignes.forEach(l => l.maj()); };
        const ligne = (nom, cle, min, max, pas, val) => {
          const out = h('output'), b = (t, s, dit) => h('button', { type: 'button', class: 'kt-pas', 'aria-label': `${dit} : ${nom}`, onclick: () => { if (fait || api.fini()) return; R[cle] = Math.min(max, Math.max(min, R[cle] + s * pas)); maj(); } }, t);
          const [m, p] = [b('−', -1, 'Diminuer'), b('+', 1, 'Augmenter')];
          return { el: h('div', { class: 'kt-reglage' }, h('span', {}, nom), m, out, p), maj() { out.innerHTML = T(val()); m.disabled = fait || R[cle] <= min; p.disabled = fait || R[cle] >= max; } };
        };
        const lignes = [
          ligne('Longueur', 'L2', 3, 8, 1, () => `$BD$ = ${R.L2} dm`),
          ligne('Croisement', 'oa', Math.max(1, E.L1 / 2 - 2), Math.min(E.L1 - 1, E.L1 / 2 + 2), .5, () => `$OA$ = ${dec(R.oa)} dm<br>$OC$ = ${dec(E.L1 - R.oa)} dm`),
          ligne('Angle', 'ang', 50, 130, 10, () => `${R.ang}°`)
        ];
        const voler = h('button', { class: 'btn', type: 'button', onclick: lancer }, '💨 Lancer dans le vent');
        function lancer() {
          if (fait || api.fini()) return;
          const pb = defaut(E, R);
          if (pb && !essais++) return api.essai(T(pb));
          fait = true; voler.remove();
          if (pb) Object.assign(R, solution(E));
          maj();
          const carre = !pb && R.L2 === E.L1 && R.ang === 90;
          const why = T(E.type === 'carre' ? 'Diagonales de même longueur, perpendiculaires et de même milieu : c’est un carré.' : E.type.startsWith('rect') ? `Diagonales de même longueur et de même milieu : c’est un rectangle.${carre ? ' C’est même un carré : un rectangle particulier !' : ''}` : `Diagonales perpendiculaires et de même milieu : c’est un losange.${carre ? ' C’est même un carré : un losange particulier !' : ''}`);
          pb ? api.faux(why) : api.bon(why);
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'kt-question', html: T(`${q}${E.type === 'mesures' ? '' : ` Baguette $[AC]$ : ${E.L1} dm.`}`) }), zone, h('div', { class: 'kt-reglages' }, lignes.map(l => l.el)), voler);
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-armature'] = mount;
  Object.assign(MJ.GAMES['kt-armature'], { tirer, defaut, sommets, solution });   // pour les vérifications
})(window.MJ);
