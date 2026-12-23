/* Mini-jeu « L'atelier sans règle » (6e · quadrilatères, partie II).
   Le plan d'un cerf-volant donne quelques mesures : on glisse les étiquettes sur les mesures qui manquent, grâce aux propriétés.
   Série de 6 plans sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, dec, glisser } = MJ.U;
  const NOMS = ['ABCD', 'EFGH', 'MNPQ', 'RSTU'];

  /* un plan : { nature, L, dit, donne (mesures écrites sur la figure), cases: [[texte, réponse, pourquoi]], leurres, svg } */
  function tirer(sorte) {
    const Z = MJ.Quad, L = pick(NOMS), [a, b, c, d] = L, O = 'O', cm = x => `${dec(x)} cm`, S = (...x) => `$${x.join('')}$`;
    let E;
    if (sorte === 'rectangle' || sorte === 'rectangle2') {
      const [l, w, g] = pick([[8, 6, 10], [4, 3, 5], [12, 5, 13], [12, 9, 15]]), haut = Math.max(52, 118 * w / l);
      const opp = 'les côtés opposés ont la même longueur', diag = 'les diagonales ont la même longueur', mil = 'les diagonales se coupent en leur milieu';
      E = {
        nature: 'rectangle', mes: { [a + b]: cm(l), [b + c]: cm(w), [a + c]: null }, dit: `$${L}$ est un rectangle de centre $O$. $${a}${c}$ = ${cm(g)}.`, f: { a: 118, b: haut, angles: true, diag: true, centre: O },
        cases: sorte === 'rectangle' ? [[S(c, d), cm(l), opp], [S(a, d), cm(w), opp], [S(b, d), cm(g), diag]] : [[S(b, d), cm(g), diag], [S(O, a), cm(g / 2), mil], [S(O, b), cm(g / 2), mil]],
        leurres: [cm(g / 2), cm(2 * g), cm(l), cm(l + w), cm(g)]
      };
    } else if (sorte === 'losange' || sorte === 'losange2') {
      const [s, D, e] = pick([[5, 8, 6], [10, 16, 12], [13, 24, 10], [15, 24, 18]]), k = 118 / D;
      E = {
        nature: 'losange', dit: `$${L}$ est un losange de centre $O$. $${a}${c}$ = ${cm(D)} et $${b}${d}$ = ${cm(e)}.`, f: { a: 118, b: Math.max(56, k * e), cotes: true, diag: true, centre: O }, mes: { [a + b]: cm(s) },
        cases: sorte === 'losange' ? [[S(c, d), cm(s), 'les 4 côtés ont la même longueur'], [S(O, a), cm(D / 2), 'les diagonales se coupent en leur milieu'], [MJ.Angl.ang(`${a}O${b}`), '90°', 'les diagonales sont perpendiculaires']]
          : [['Périmètre', cm(4 * s), `4 × ${s} = ${4 * s}`], [S(O, b), cm(e / 2), 'les diagonales se coupent en leur milieu'], [S(b, c), cm(s), 'les 4 côtés ont la même longueur']],
        leurres: sorte === 'losange' ? [cm(D), cm(2 * s), '60°', '45°'] : [cm(e), cm(2 * s), cm(D / 2)]
      };
    } else if (sorte === 'carre') {
      const [s, g] = pick([[5, 7], [10, 14]]);
      E = {
        nature: 'carre', dit: `$${L}$ est un carré de centre $O$. $${a}${c}$ ≈ ${cm(g)}.`, f: { a: 78, angles: true, cotes: true, diag: true, centre: O }, mes: { [a + b]: cm(s) },
        cases: [['Périmètre', cm(4 * s), `4 × ${s} = ${4 * s}`], [`$${b}${d}$ ≈`, cm(g), 'les diagonales ont la même longueur'], [MJ.Angl.ang(`${a}O${b}`), '90°', 'les diagonales sont perpendiculaires']],
        leurres: [cm(2 * s), cm(2 * g), '45°', cm(s)]
      };
    } else {
      const ang = pick([60, 70, 80]), s = pick([6, 7, 8, 9]), t = Math.tan(ang / 2 * Math.PI / 180);
      E = {
        nature: 'losange', dit: `$${L}$ est un losange. Son périmètre est ${cm(4 * s)}.`, f: { a: Math.min(118, 84 / t), b: Math.min(118, 84 / t) * t, cotes: true, angle: { [a]: `${ang}°` } }, mes: {},
        cases: [[S(a, b), cm(s), `${4 * s} ÷ 4 = ${s}`], [`Angle en $${c}$`, `${ang}°`, 'les angles opposés ont la même mesure'], [S(c, d), cm(s), 'les 4 côtés ont la même longueur']],
        leurres: [cm(2 * s), cm(4 * s), '90°', `${ang / 2}°`]
      };
    }
    Object.keys(E.mes).forEach(k => { if (!E.mes[k]) delete E.mes[k]; });
    const bons = [...new Set(E.cases.map(x => x[1]))];
    E.etiq = shuffle([...bons, ...shuffle([...new Set(E.leurres)].filter(x => !bons.includes(x))).slice(0, 5 - bons.length)]);
    E.svg = Z.fig(Object.assign({ type: E.nature, noms: L, w: 400, h: 250, fs: 23, mes: E.mes }, E.f));
    return Object.assign(E, { sorte, L });
  }

  function mount(root, { scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'kt-stage', titre: 'L’atelier sans règle', bouton: '🏷️ Ouvrir l’atelier', titreFin: 'Tous les plans sont complets !', unite: ['plan complété', 'plans complétés'],
      consigne: 'Sans mesurer : utilise les propriétés de la figure.',
      regles: ['On a perdu la règle ! Le plan donne quelques mesures. <strong>Glisse les étiquettes</strong> pour compléter les autres (ou touche-les).', 'Pense aux propriétés : côtés, angles et diagonales du rectangle, du losange ou du carré. Une étiquette peut servir deux fois, d’autres ne servent pas.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['rectangle', 'rectangle2', 'losange', 'losange2', 'carre', 'angle']);
        const E = tirer(sac.pop());
        let essais = 0, fait = false;
        const vals = E.cases.map(() => null);
        const cases = E.cases.map((c, i) => h('button', { type: 'button', class: 'kt-case', 'aria-label': `Case ${i + 1}, toucher pour vider`, onclick: () => { if (!fait) poser(i, null); } }, '?'));
        const valider = h('button', { class: 'btn', type: 'button', disabled: true, onclick: verifier }, 'Vérifier le plan');
        const poser = (i, t) => { if (fait) return; vals[i] = t; cases[i].textContent = t || '?'; cases[i].classList.toggle('kt-plein', !!t); cases[i].classList.remove('kt-non'); valider.disabled = vals.some(v => !v); if (t) MJ.U.sound('pop'); };
        const chips = h('div', { class: 'kt-chips' }, E.etiq.map(t => { const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0 }, t); glisser(el, { cibles: () => (fait ? [] : cases), poser: c => poser(cases.indexOf(c), t), toucher: () => { let i = vals.findIndex(v => !v); if (i < 0) i = cases.findIndex(c => c.classList.contains('kt-non')); if (i >= 0) poser(i, t); } }); return el; }));
        function verifier() {
          if (fait || api.fini()) return;
          const ok = E.cases.map((c, i) => c[1] === vals[i]), tout = ok.every(Boolean), why = [...new Set(E.cases.map(c => c[2]))].join(', ');
          cases.forEach((c, i) => { c.classList.toggle('kt-oui', ok[i]); c.classList.toggle('kt-non', !ok[i]); });
          if (!tout && !essais++) { valider.disabled = true; return api.essai(`En rouge : ${ok.map((x, i) => (x ? null : E.cases[i][2])).filter((x, i, L) => x && !/=/.test(x) && L.indexOf(x) === i).join(' ; ') || 'pense aux 4 côtés de même longueur'}.`); }
          fait = true; valider.remove(); chips.classList.add('kt-off');
          if (!tout) cases.forEach((c, i) => { if (!ok[i]) { c.textContent = E.cases[i][1]; c.classList.remove('kt-non'); c.classList.add('kt-corrige'); } });
          tout ? api.bon(`${why}.`) : api.faux(`${why}.`);
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'kt-question', html: T(E.dit) }), h('div', { class: 'kt-atelier' }, h('div', { class: 'kt-zone', html: E.svg }), h('div', { class: 'kt-lignes' }, E.cases.map((c, i) => h('div', { class: 'kt-ligne' }, h('span', { html: T(c[0]) + (/≈/.test(c[0]) ? '' : ' =') }), cases[i])))), chips, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['kt-etiquettes'] = mount;
  MJ.GAMES['kt-etiquettes'].tirer = tirer;   // pour les vérifications
})(window.MJ);
