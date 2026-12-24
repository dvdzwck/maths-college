/* Mini-jeu « Le parchemin de la preuve » (4e · Pythagore, partie III).
   On rédige la démonstration ligne par ligne en glissant (ou en touchant) la bonne étiquette : plus grand côté, deux calculs séparés,
   comparaison, énoncé (réciproque ou contraposée), conclusion. Série de 6 parchemins sans chrono. */
(function (MJ) {
  const { h, shuffle, pick, glisser } = MJ.U;

  /* preuve : { N, t, ok, lignes: [[phrase avec {}, bonne étiquette, [[fausse, conseil]…]]] } */
  function tirer(ok) {
    const X = MJ.Pyth, N = X.nom(), k = X.cotes(N), t = ok ? X.tirer(X.SIMPLES) : pick(X.RATES), [a, b, c] = t, n = X.tr(N), S = X.L2, s = a * a + b * b, C = c * c, seg = z => `$[${z}]$`;
    const val = (bon, L) => { const v = new Set([bon]); return L.filter(([x]) => x > 0 && !v.has(x) && v.add(x)).slice(0, 2).map(([x, i]) => [String(x), i]); };
    const autre = pick([N[1], N[2]]);
    return { N, t, ok, lignes: [
      [`Dans le triangle $${n}$, le plus grand côté est {}.`, seg(k.h), [[seg(k.a), 'Compare les trois longueurs.'], [seg(k.b), 'Compare les trois longueurs.']]],
      [`D’une part, ${S(k.h)} = ${c}² = {}.`, String(C), val(C, [[2 * c, `${c}² = ${c} × ${c}.`], [C + c, `${c}² = ${c} × ${c}.`], [C - 1, `${c}² = ${c} × ${c}.`]])],
      [`D’autre part, ${S(k.a)} + ${S(k.b)} = ${a}² + ${b}² = {}.`, String(s), val(s, [[(a + b) ** 2, 'Calcule chaque carré, puis ajoute.'], [2 * (a + b), 'Un carré n’est pas un double.'], [s + 2, 'Recompte ton addition.']])],
      [`On constate que ${S(k.h)} {} ${S(k.a)} + ${S(k.b)}.`, ok ? '=' : '≠', [[ok ? '≠' : '=', `Compare ${C} et ${s}.`]]],
      ['D’après {} du théorème de Pythagore,', ok ? 'la réciproque' : 'la contraposée', [[ok ? 'la contraposée' : 'la réciproque', ok ? 'L’égalité est vraie : le triangle est rectangle.' : 'L’égalité est fausse : le triangle n’est pas rectangle.']]],
      [`le triangle $${n}$ {}.`, ok ? `est rectangle en $${N[0]}$` : 'n’est pas rectangle', ok ? [[`est rectangle en $${autre}$`, 'L’angle droit est en face du plus grand côté.'], ['n’est pas rectangle', 'L’égalité est vraie !']] : [[`est rectangle en $${N[0]}$`, 'L’égalité est fausse !']]]
    ] };
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T } = MJ.Ciel;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'gr-stage', titre: 'Le parchemin de la preuve', bouton: '📜 Dérouler le parchemin', titreFin: 'Toutes les preuves sont écrites !', unite: ['preuve sans faute', 'preuves sans faute'],
      regles: ['Ce triangle est-il rectangle ? Une figure ne prouve rien : il faut une <strong>démonstration</strong>.', 'Complète le parchemin <strong>ligne par ligne</strong> : glisse la bonne étiquette dans la case, ou touche-la.'],
      tour(api) {
        if (!sac.length) sac = shuffle([true, true, true, false, false, false]);
        const E = tirer(sac.pop()), lignes = h('div', { class: 'gr-lignes' }), chips = h('div', { class: 'gr-chips' });
        let i = 0, rates = 0, fait = false;
        api.info.innerHTML = 'La figure est à main levée : ne te fie pas à l’œil !';
        const etape = () => {
          const [txt, bon, faux] = E.lignes[i], [av, ap] = txt.split('{}'), box = h('span', { class: 'gr-case' }, '?');
          lignes.append(h('p', { class: 'gr-ligne' }, h('span', { html: T(av) }), box, h('span', { html: T(ap) })));
          const poser = (v, indice, el) => {
            if (fait || api.fini()) return;
            if (v !== bon) {
              el.classList.add('gr-raye'); box.classList.remove('gr-non'); void box.offsetWidth; box.classList.add('gr-non');
              if (!rates++) return api.essai(T(indice));
              MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${T(indice)}`; return;
            }
            box.innerHTML = T(bon); box.className = 'gr-case gr-plein'; MJ.U.sound('pop');
            if (++i < E.lignes.length) { if (!rates) api.info.innerHTML = '<strong>Oui !</strong> Ligne suivante.'; else api.info.innerHTML = 'C’est ça. Ligne suivante.'; return etape(); }
            fait = true; chips.remove();
            const [a, b, c] = E.t, why = E.ok ? `${c * c} = ${a * a} + ${b * b} : égalité vraie, donc triangle rectangle.` : `${c * c} ≠ ${a * a + b * b} : égalité fausse, donc triangle non rectangle.`;
            rates > 2 ? api.faux(`Trop d’étiquettes fausses, mais la preuve est finie. ${why}`) : api.bon(why);
            api.continuer();
          };
          const E2 = [[bon, ''], ...faux], sel = /^[=≠]$/.test(bon) || /réciproque|contra/.test(bon) ? E2.sort((p, q) => (p[0] < q[0] ? -1 : 1)) : shuffle(E2);
          chips.replaceChildren(...sel.map(([v, indice]) => { const el = h('span', { class: 'etiquette', role: 'button', tabindex: 0, html: T(v) }), go = () => { if (!el.classList.contains('gr-raye')) poser(v, indice, el); }; glisser(el, { cibles: () => [box], poser: go, toucher: go }); return el; }));
        };
        const petit = innerWidth < 620;
        api.stage.replaceChildren(h('div', { class: 'gr-atelier' }, h('div', { class: 'gr-zone', html: MJ.Pyth.leve(E.N, E.t, 'cm', { w: 340, h: petit ? 210 : 270, fs: 24, m: 68 }) }), h('div', { class: 'gr-parchemin' }, h('img', { class: 'gr-olivier', src: art.img.olivier, alt: '' }), lignes)), chips);
        etape();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-parchemin'] = mount;
  MJ.GAMES['gr-parchemin'].tirer = tirer;   // pour les vérifications
})(window.MJ);
