/* Mini-jeu « Les grands décors » (4e · Thalès, partie I : problèmes).
   Arbre, tyrolienne, ombre sur l'écran, étang, toit, échelle : on choisit la bonne égalité de quotients, puis on calcule la longueur.
   Série de 8 problèmes sans chrono, deux essais à chaque étape. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;

  /* Chaque problème : { n, L: { SM, SB, MN, BC }, x : longueur cherchée, u : unité, texte, svg } */
  const SCENES = {
    arbre() { const m = pick([3, 4, 5]), d = pick([2, 3]), a = pick([1, 1.5, 2]); return { mots: 'AMNBC', L: { SM: d, SB: d * m, MN: a, BC: a * m }, x: 'BC', u: 'm', texte: `Un bâton de ${MJ.Omb.fmt(a)} m a une ombre de ${d} m. L’ombre de l’arbre mesure ${d * m} m. Quelle est la hauteur de l’arbre ?`, sol: { petit: 'baton', grand: 'arbre' } }; },
    tyro() { const [d, D, H] = pick([[8, 24, 18], [10, 30, 15], [5, 20, 12], [10, 40, 20], [6, 18, 12]]); return { mots: 'SMNPH', L: { SM: d, SB: D, MN: H * d / D, BC: H }, x: 'MN', u: 'm', texte: `Une tyrolienne part d’une tour de ${H} m et arrive au sol à ${D} m. Un poteau la soutient à ${d} m de l’arrivée. Quelle est la hauteur du poteau ?`, sol: { petit: 'poteau', grand: 'tour' } }; },
    ecran() { const [d, D, a] = pick([[2, 6, 3], [2, 8, 2], [3, 9, 4], [4, 8, 5], [3, 12, 2]]); return { mots: 'LPTEF', L: { SM: d, SB: D, MN: a, BC: a * D / d }, x: 'BC', u: 'dm', texte: `Une marionnette de ${a} dm est à ${d} dm de la lampe. L’écran est à ${D} dm de la lampe. Quelle est la hauteur de l’ombre ?`, sol: { petit: 'marionnette', grand: 'ecran' } }; },
    lac() { const [a, b, c] = pick([[10, 30, 12], [20, 40, 15], [10, 40, 11], [20, 60, 15], [10, 50, 8]]); return { mots: 'AMNBC', L: { SM: a, SB: b, MN: c, BC: c * b / a }, x: 'BC', u: 'm', texte: `Pour connaître la longueur de l’étang sans se mouiller, on trace une ligne de ${c} m parallèle à l’étang. Quelle est sa longueur ?`, fig: { decor: 'lac', sens: 'haut' } }; },
    toit() { const [a, b, c] = pick([[2, 6, 9], [2, 4, 10], [2, 8, 12], [3, 6, 8], [3, 9, 12]]); return { mots: 'SABCD', L: { SM: a, SB: b, MN: c * a / b, BC: c }, x: 'MN', u: 'm', texte: `Le toit du théâtre a une base de ${c} m. On ajoute une poutre parallèle à cette base, à ${a} m du sommet le long du toit. Quelle est sa longueur ?`, fig: { decor: 'toit', sens: 'haut' } }; },
    echelle() { const [a, b, c] = pick([[50, 200, 30], [60, 180, 40], [100, 200, 45], [80, 240, 30]]); return { mots: 'SABCD', L: { SM: a, SB: b, MN: c, BC: c * b / a }, x: 'BC', u: 'cm', texte: `La barre de l’échelle double mesure ${c} cm et elle est parallèle au sol. Quel est l’écart entre les deux pieds ?`, fig: { decor: 'echelle', sens: 'haut' } }; }
  };
  const NOMS = Object.keys(SCENES);

  function mount(root, { art, scoreId, backHref }) {
    const O = MJ.Omb, { fmt, quot, nom } = O;
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'om-stage', titre: 'Les grands décors', bouton: '🌳 Premier décor', titreFin: 'Tous les décors sont montés !', unite: ['problème réussi', 'problèmes réussis'],
      regles: ['Un arbre, une tyrolienne, un étang… On ne peut pas tout mesurer, mais <strong>Thalès</strong> sait calculer !', 'Choisis d’abord la bonne <strong>égalité de quotients</strong>, puis calcule la longueur cherchée.'],
      tour(api) {
        if (!sac.length) sac = shuffle([...NOMS, ...shuffle(NOMS).slice(0, 2)]);
        const E = SCENES[sac.pop()](), n = O.noms(E.mots), L = E.L, k = L.SM / L.SB, zone = h('div', { class: 'om-zone' }), bas = h('div', { class: 'om-bas' });
        let rates = 0;
        const sil = pick(art.ombres);
        const dessin = fin => { const c = Object.fromEntries(['SM', 'SB', 'MN', 'BC'].map(z => [z, z === E.x && !fin ? '?' : `${fmt(L[z])} ${E.u}`])); zone.innerHTML = E.sol ? O.sol(Object.assign({ n, L, cotes: c, sil }, E.sol)) : O.fig(Object.assign({ n, k, droit: true, para: true, cotes: c }, E.fig)); };
        const G = `${quot(n, 'SM', 'SB')} = ${quot(n, 'MN', 'BC')}`, props = shuffle([
          { html: G, bon: true },
          { html: `${quot(n, 'SM', 'SB')} = ${quot(n, 'BC', 'MN')}`, indice: 'Garde le même sens : petit triangle en haut dans les deux quotients.' },
          { html: `${quot(n, 'SM', 'MB')} = ${quot(n, 'MN', 'BC')}`, indice: `${nom(n, 'MB')} n’est pas un côté du grand triangle : il faut le côté entier.` }
        ]);
        const calcul = () => {
          let manques = 0;   // deux essais pour le calcul, quels que soient ceux de la première étape
          const a = [E.x === 'MN' ? 'BC' : 'MN', E.x === 'MN' ? 'SM' : 'SB', E.x === 'MN' ? 'SB' : 'SM'].map(z => fmt(L[z]));
          const ch = MJ.Cirq.champ(E.u, (txt, i) => {
            if (api.fini()) return;
            const r = O.long(L[E.x]).check(txt), why = `${O.calcul(n, L, E.x, ['SM', 'SB'])} ${E.u}.`;
            if (!r.ok && !manques++) { i.classList.add('ko'); return api.essai(r.msg || `Calcule ${a[0]} × ${a[1]} ÷ ${a[2]}.`); }
            i.classList.remove('ko'); if (!r.ok) i.value = fmt(L[E.x]); i.classList.add('ok');
            ch.fermer(); dessin(true);
            r.ok ? api.bon(why) : api.faux(why);
            api.continuer();
          });
          bas.replaceChildren(h('div', { class: 'om-question om-egalite', html: G }), h('div', { class: 'om-calcul' }, h('span', { html: `${nom(n, E.x)} =` }), ch.el));
          ch.input.focus({ preventScroll: true });
        };
        const bts = props.map(P => h('button', { class: 'fo-rep', type: 'button', html: P.html, onclick: () => {
          if (api.fini() || bts.some(b => b.classList.contains('fo-bon'))) return;
          const b = bts[props.indexOf(P)];
          if (P.bon) { b.classList.add('fo-bon'); MJ.U.sound('pop'); api.info.innerHTML = '<strong>Oui !</strong> Maintenant, calcule.'; return calcul(); }
          b.classList.add('fo-mauvais'); b.disabled = true;
          if (!rates++) return api.essai(P.indice);
          MJ.U.sound('bad'); api.info.innerHTML = `<strong>Pas tout à fait…</strong> ${P.indice}`;
        } }));
        api.info.innerHTML = 'Quelle égalité donne le théorème de Thalès ?';
        dessin();
        bas.append(h('div', { class: 'fo-choix om-trois' }, bts));
        api.stage.replaceChildren(h('div', { class: 'om-question om-avec' }, h('img', { src: art.img.projecteur, alt: '' }), h('span', {}, E.texte)), zone, bas);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['om-spectacle'] = mount;
  Object.assign(MJ.GAMES['om-spectacle'], { SCENES });   // pour les vérifications
})(window.MJ);
