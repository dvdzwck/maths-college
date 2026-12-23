/* Mini-jeu « La mosaïque des trois carrés » (4e · Pythagore, parties I et II).
   Un carré est posé sur chaque côté d'un triangle rectangle. On trouve l'aire du carré manquant, puis son côté.
   Série de 8 questions sans chrono, deux essais par étape. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* sorte : 'hyp' (grand carré cherché), 'cote' (petit carré cherché), 'racine' (aire qui n'est pas un carré parfait) */
  function tirer(sorte) {
    const { rac } = MJ.Pyth, uniq = (bon, L) => { const v = new Set([String(bon)]); return L.filter(([x]) => (typeof x !== 'number' || x > 0) && !v.has(String(x)) && v.add(String(x))).slice(0, 3).map(([x, i]) => [String(x).replace('.', ','), i]); };
    let A, B, C, k;
    if (sorte === 'racine') { [A, B] = pick([[5, 8], [10, 7], [4, 9], [6, 5], [3, 8], [10, 5], [4, 16], [9, 5]]); C = A + B; k = 2; }
    else { const [p, q, c] = MJ.Pyth.tirer([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15]]); [A, B, C] = [p * p, q * q, c * c]; k = sorte === 'hyp' ? 2 : pick([0, 1]); }
    const aires = [A, B, C], S = aires[k], L = Math.sqrt(S), ent = Number.isInteger(L), autre = k === 2 ? null : aires[1 - k];
    const E = { sorte, aires, k, a: Math.sqrt(A), b: Math.sqrt(B), S };
    E.f1 = uniq(S, k === 2
      ? [[Math.abs(A - B), 'Pour le grand carré, on ajoute les deux petits.'], [2 * S, 'Ajoute seulement les deux petites aires.'], [S + 10, 'Recompte ton addition.'], [S - 2, 'Recompte ton addition.']]
      : [[C + autre, 'On cherche un petit carré : il faut soustraire.'], [S + 10, 'Recompte ta soustraction.'], [S - 5, 'Recompte ta soustraction.'], [S + 4, 'Recompte ta soustraction.']]);
    E.c1 = k === 2 ? `${A} + ${B} = ${C}` : `${C} − ${autre} = ${S}`;
    E.bon2 = ent ? String(L) : rac(S);
    E.f2 = ent ? uniq(L, [[S / 2, 'Le côté n’est pas la moitié de l’aire.'], [L + 1, `Cherche : ? × ? = ${S}.`], [S, 'C’est l’aire : on demande le côté.'], [L - 1, `Cherche : ? × ? = ${S}.`]])
      : [[String(S), 'C’est l’aire : on demande le côté.'], [String(S / 2).replace('.', ','), 'Le côté n’est pas la moitié de l’aire.'], [rac(A * B === S ? S + 1 : A * B), 'On ajoute les aires, on ne les multiplie pas.']];
    E.why = ent ? `${E.c1}, et ${L} × ${L} = ${S} : le côté mesure ${L}.` : `${E.c1} : le côté mesure exactement ${rac(S)}.`;
    return E;
  }

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'gr-stage', titre: 'La mosaïque des trois carrés', bouton: '🧱 Poser les carreaux', titreFin: 'La mosaïque est terminée !', unite: ['mosaïque réussie', 'mosaïques réussies'],
      regles: ['Un carré de mosaïque est posé sur chaque côté d’un <strong>triangle rectangle</strong>. Le nombre écrit est son <strong>aire</strong> (en carreaux).', 'D’après Pythagore, l’aire du <strong>grand carré</strong> est la <strong>somme</strong> des deux autres. Trouve l’aire manquante, puis le côté du carré !'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['racine', 'racine', 'cote']), ...shuffle(['hyp', 'hyp', 'cote', 'cote', 'hyp'])];
        const E = tirer(sac.pop()), petit = innerWidth < 620, zone = h('div', { class: 'gr-zone gr-zone-carres' }), question = h('div', { class: 'gr-question' }, 'Étape 1 : quelle est l’aire du carré qui manque ?');
        const dessin = (txt, plein, anime) => { zone.innerHTML = MJ.Pyth.carres({ a: E.a, b: E.b, w: 520, h: 360, carreaux: true, mini: petit ? 34 : 24, txt, plein, anime }); };
        const vide = [0, 1, 2].map(i => i !== E.k);
        dessin(E.aires.map((x, i) => (i === E.k ? '?' : x)), vide);
        api.info.innerHTML = 'Grand carré = somme des deux petits carrés.';
        const suite = () => {
          dessin(E.aires, [true, true, true], true);
          question.textContent = `Étape 2 : l’aire est ${E.S}. Combien mesure le côté de ce carré ?`;
          api.info.innerHTML = `<strong>Oui !</strong> ${E.c1}.`;
          rep1.replaceWith(MJ.Explo.essais(api, shuffle([{ html: E.bon2, bon: true }, ...E.f2.map(([x, indice]) => ({ html: String(x), indice }))]), { classe: 'gr-quatre', pourquoi: E.why }).el);
        };
        const rep1 = MJ.Grece.etape(api, shuffle([{ html: String(E.S), bon: true }, ...E.f1.map(([x, indice]) => ({ html: String(x), indice }))]), suite, 'gr-quatre');
        api.stage.replaceChildren(question, zone, rep1);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['gr-mosaique'] = mount;
  MJ.GAMES['gr-mosaique'].tirer = tirer;   // pour les vérifications
})(window.MJ);
