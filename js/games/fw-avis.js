/* Mini-jeu « Avis de recherche » (3e · équations, partie I : tester une valeur).
   Le shérif affiche une équation et trois suspects (des valeurs de x) : un seul rend l'égalité vraie… ou aucun des trois !
   Touche l'affiche de la solution en testant de tête. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { nb } = MJ.Aff;
  const { T, pn } = MJ.Eq;

  /* { texte, s : solution, g, d : valeur de chaque membre } ; des équations de plus en plus variées */
  function epreuve(n) {
    const type = n < 3 ? 'simple' : pick(['simple', 'deux', 'deux', 'carre', 'produit']);
    if (type === 'simple') { const E = T.simple({ positif: true }); return { texte: E.texte, s: E.s, g: x => E.a * x + E.b, d: () => E.d }; }
    if (type === 'deux') { const E = T.deuxCotes({ positif: n < 6, max: 5 }); return { texte: E.texte, s: E.s, g: x => E.a * x + E.b, d: x => E.c * x + E.d }; }
    if (type === 'carre') { const s = rand(2, 5), k = rand(1, 3), v = s * s + k * s; return { texte: `x² + ${k === 1 ? '' : k}x = ${v}`, s, g: x => x * x + k * x, d: () => v }; }
    const k = rand(2, 5), b = rand(1, 5), s = rand(1, 6); return { texte: `${k}(x + ${b}) = ${k * (s + b)}`, s, g: x => k * (x + b), d: () => k * (s + b) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.West.jeu(root, {
      scoreId, backHref, classe: 'fw-avis', titre: 'Avis de recherche', bouton: '⭐ Ouvrir l’enquête', seuils: [5, 9],
      consigne: 'Quel suspect rend l’égalité vraie ?', unite: ['suspect démasqué', 'suspects démasqués'],
      regles: ['Le shérif recherche une <strong>solution</strong> de l’équation. Remplace x par la valeur de chaque suspect : si les deux membres sont égaux, c’est elle !',
        'Attention, parfois <strong>aucun des trois</strong> n’est solution.'],
      tour(api) {
        const E = epreuve(n++), present = Math.random() < .8;
        const autres = shuffle([E.s + 1, E.s - 1, E.s + 2, E.s - 2, -E.s, E.s + 3].filter((x, i, L) => x !== E.s && L.indexOf(x) === i && E.g(x) !== E.d(x)));
        const suspects = shuffle(present ? [E.s, ...autres.slice(0, 2)] : autres.slice(0, 3));
        const test = x => `Pour x = ${nb(x)} : ${nb(E.g(x))} ${E.g(x) === E.d(x) ? '=' : '≠'} ${nb(E.d(x))}`;
        let fait = false;
        const repondre = (x, el) => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = x == null ? !present : x === E.s;
          el.classList.add(ok ? 'fw-ok' : 'fw-ko');
          affiches.forEach(a => { if (a._x === E.s) a.classList.add('fw-ok'); });
          if (ok) { api.bon(x == null ? `Aucun des trois ne convient (x = ${nb(E.s)} convenait).` : `${test(x)}, ${nb(x)} est solution.`); api.suivant(900); }
          else { api.faux(x == null ? `${test(E.s)} : ${nb(E.s)} était solution.` : `${test(x)}. ${present ? `Il fallait choisir ${nb(E.s)}.` : `Aucun des trois ne convenait (x = ${nb(E.s)} convenait).`}`); api.suivant(2400); }
        };
        const affiches = suspects.map((x, i) => {
          const a = h('button', { class: 'fw-affiche', type: 'button', 'aria-label': `Suspect x = ${nb(x)}` }, h('small', {}, 'WANTED'),
            h('img', { src: [art.img.cowboy, art.img.vautour, art.img.cheval][i], alt: '' }), h('strong', {}, `x = ${nb(x)}`));
          a._x = x; a.addEventListener('click', () => repondre(x, a)); return a;
        });
        const aucun = h('button', { class: 'fw-aucun', type: 'button' }, '🌵 Aucun des trois');
        aucun.addEventListener('click', () => repondre(null, aucun));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fw-ligne' }, h('img', { class: 'fw-perso', src: art.img.insigne, alt: '' }), h('div', { class: 'fw-panneau' }, h('small', {}, 'On recherche une solution de'), h('strong', {}, E.texte))),
          h('div', { class: 'fw-affiches' }, affiches), aucun);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['fw-avis'] = mount;
})(window.MJ);
