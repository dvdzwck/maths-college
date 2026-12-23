/* Mini-jeu « Le plan effacé » (5e · parallélogramme, partie II).
   Une tempête solaire a effacé des mesures du plan : on glisse les étiquettes à leur place grâce aux propriétés.
   Série de 6 plans sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, dec, glisser } = MJ.U;

  /* un plan : { dit, svg, cases: [[texte, réponse, pourquoi]], etiq } */
  function tirer(sorte) {
    const X = MJ.Para, N = pick(X.NOMS), O = X.centre(N), [a, b, c, d] = N, m = x => `${dec(x)} m`, g = x => `${x}°`, S = (...x) => `$${x.join('')}$`;
    const cote = 'les côtés opposés ont la même longueur', mil = 'les diagonales ont le même milieu', opp = 'les angles opposés ont la même mesure', sup = 'deux angles consécutifs ont une somme de 180°';
    const A = pick([50, 60, 70, 80, 110, 120]), B = 180 - A;
    let E;
    if (sorte === 'cotes') {
      const [L, l] = pick([[7, 4], [6, 4], [8, 5], [9, 6], [10, 6]]);
      E = { f: { L, l, ang: A, mes: { [a + b]: m(L), [b + c]: m(l) } }, dit: '', cases: [[S(c, d), m(L), cote], [S(a, d), m(l), cote], ['Périmètre', m(2 * (L + l)), `2 × (${L} + ${l}) = ${2 * (L + l)}`]], leurres: [m(L + l), m(2 * L), m(L * l)] };
    } else if (sorte === 'angles') {
      E = { f: { ang: A, angle: { [a]: g(A) } }, dit: '', cases: [[X.angle(N, 1), g(B), sup], [X.angle(N, 2), g(A), opp], [X.angle(N, 3), g(B), `${sup}, et ${opp}`]], leurres: ['90°', g(A / 2), '180°'] };
    } else if (sorte === 'diagonales') {
      const [L, l, p, q] = pick(X.DIAG.filter(x => x[2] % 2 === 0));
      E = { f: { L, l, ang: X.angDe(L, l, p), diag: true, centre: O }, dit: ` de centre $${O}$. ${S(a, c)} = ${m(p)} et ${S(O, b)} = ${m(q / 2)}`, cases: [[S(O, a), m(p / 2), mil], [S(O, c), m(p / 2), mil], [S(b, d), m(q), mil]], leurres: [m(p), m(2 * p), m(q / 2), m(q + 1)] };
    } else if (sorte === 'melange') {
      const [L, l, p] = pick(X.DIAG.filter(x => x[2] % 2 === 0));
      E = { f: { L, l, ang: X.angDe(L, l, p), diag: true, centre: O, mes: { [a + b]: m(L) } }, dit: ` de centre $${O}$. ${S(a, c)} = ${m(p)}`, cases: [[S(c, d), m(L), cote], [S(O, c), m(p / 2), mil], [S(O, a), m(p / 2), mil]], leurres: [m(p), m(2 * L), m(2 * p)] };
    } else if (sorte === 'coteangle') {
      const [L, l] = pick([[7, 4], [6, 4], [8, 5], [9, 6]]);
      E = { f: { L, l, ang: A, mes: { [b + c]: m(l) }, angle: { [b]: g(B) } }, dit: '', cases: [[S(a, d), m(l), cote], [X.angle(N, 3), g(B), opp], [X.angle(N, 0), g(A), sup]], leurres: [m(2 * l), '90°', m(l + 2)] };
    } else {
      const [L, l] = pick([[7, 4], [6, 4], [8, 5], [9, 6]]), P = 2 * (L + l);
      E = { f: { L, l, ang: A, mes: { [a + b]: m(L) } }, dit: `. Son périmètre est ${m(P)}`, cases: [[S(c, d), m(L), cote], [S(b, c), m(l), `${P} ÷ 2 = ${P / 2} et ${P / 2} − ${L} = ${l}`], [S(a, d), m(l), cote]], leurres: [m(P - L), m(P / 2), m(l + 1)] };
    }
    const bons = [...new Set(E.cases.map(x => x[1]))];
    E.etiq = shuffle([...bons, ...shuffle([...new Set(E.leurres)].filter(x => !bons.includes(x))).slice(0, 5 - bons.length)]);
    E.svg = X.fig(Object.assign({ noms: N, w: 400, h: 260, m: 54, fs: 23 }, E.f));
    E.dit = `$${N}$ est un parallélogramme${E.dit}.`;
    return Object.assign(E, { sorte, N });
  }

  function mount(root, { scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'sp-stage', titre: 'Le plan effacé', bouton: '📐 Restaurer les plans', titreFin: 'Tous les plans sont restaurés !', unite: ['plan complété', 'plans complétés'],
      consigne: 'Sans mesurer : utilise les propriétés du parallélogramme.',
      regles: ['Une tempête solaire a effacé des mesures sur les plans de la station. <strong>Glisse les étiquettes</strong> à leur place (ou touche-les).', 'Pense aux côtés opposés, aux angles et au milieu des diagonales. Une étiquette peut servir deux fois, d’autres ne servent pas.'],
      tour(api) {
        if (!sac.length) sac = shuffle(['cotes', 'angles', 'diagonales', 'melange', 'coteangle', 'perimetre']);
        const E = tirer(sac.pop()), vals = E.cases.map(() => null);
        let essais = 0, fait = false;
        const cases = E.cases.map((c, i) => h('button', { type: 'button', class: 'sp-case', 'aria-label': `Case ${i + 1}, toucher pour vider`, onclick: () => poser(i, null) }, '?'));
        const valider = h('button', { class: 'btn', type: 'button', disabled: true, onclick: verifier }, 'Vérifier le plan');
        const poser = (i, t) => { if (fait) return; vals[i] = t; cases[i].textContent = t || '?'; cases[i].classList.toggle('sp-plein', !!t); cases[i].classList.remove('sp-non', 'sp-oui'); valider.disabled = vals.some(v => !v); if (t) MJ.U.sound('pop'); };
        const chips = h('div', { class: 'sp-chips' }, E.etiq.map(t => { const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0 }, t); glisser(el, { cibles: () => (fait ? [] : cases), poser: c => poser(cases.indexOf(c), t), toucher: () => { let i = vals.findIndex(v => !v); if (i < 0) i = cases.findIndex(c => c.classList.contains('sp-non')); if (i >= 0) poser(i, t); } }); return el; }));
        function verifier() {
          if (fait || api.fini()) return;
          const ok = E.cases.map((c, i) => c[1] === vals[i]), tout = ok.every(Boolean), dire = L => { const s = [...new Set(L)].join(' ; '); return T(s[0].toUpperCase() + s.slice(1) + '.'); };
          cases.forEach((c, i) => { c.classList.toggle('sp-oui', ok[i]); c.classList.toggle('sp-non', !ok[i]); });
          if (!tout && !essais++) { valider.disabled = true; return api.essai(dire(E.cases.filter((c, i) => !ok[i]).map(c => (/=/.test(c[2]) ? 'le périmètre est la somme des 4 côtés' : c[2])))); }
          fait = true; valider.remove(); chips.classList.add('sp-off');
          if (!tout) cases.forEach((c, i) => { if (!ok[i]) { c.textContent = E.cases[i][1]; c.classList.replace('sp-non', 'sp-corrige'); } });
          const why = dire(E.cases.map(c => c[2]));
          tout ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        api.stage.replaceChildren(h('div', { class: 'sp-question', html: T(E.dit) }), h('div', { class: 'sp-atelier' }, h('div', { class: 'sp-zone', html: E.svg }), h('div', { class: 'sp-lignes' }, E.cases.map((c, i) => h('div', { class: 'sp-ligne' }, h('span', { html: `${T(c[0])} =` }), cases[i])))), chips, valider);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sp-plan'] = mount;
  MJ.GAMES['sp-plan'].tirer = tirer;   // pour les vérifications
})(window.MJ);
