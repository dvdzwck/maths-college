/* Mini-jeu « Le totem aux huit pierres » (3e · probabilités, partie I : issues favorables, événement contraire).
   Le totem annonce un événement : allume TOUTES les pierres (issues) qui le réalisent, puis valide.
   S'il n'y en a aucune, l'événement est impossible. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, sound } = MJ.U;
  const { evenements, issues, liste, contraire, egal } = MJ.Proba;
  const TOTEMS = ['totemRouge', 'totemBleu', 'totemOrange', 'totemBrun'];

  /* { titre, ev, L: issues favorables } */
  function epreuve(n) {
    const e = pick(evenements(8)), tout = issues(8, e.f), non = issues(8, x => !e.f(x));
    const type = n < 2 ? 'direct' : pick(['direct', 'direct', 'contraire', 'contraire', 'extreme']);
    if (type === 'extreme') return pick([
      { titre: 'Allume les issues favorables', ev: 'obtenir un nombre supérieur à 10', L: [] }, { titre: 'Allume les issues favorables', ev: 'obtenir un multiple de 9', L: [] },
      { titre: 'Allume les issues favorables', ev: 'obtenir un nombre inférieur à 9', L: issues(8, () => true) }, { titre: 'Allume les issues favorables', ev: `obtenir le ${rand(1, 8)}`, seul: true }
    ].map(x => (x.seul ? { ...x, L: [Number(x.ev.match(/\d/)[0])] } : x)));
    if (type === 'contraire') return { titre: `Allume l’événement contraire ${contraire('A')}`, ev: `A : obtenir ${e.t}`, L: non };
    return { titre: 'Allume les issues favorables', ev: `obtenir ${e.t}`, L: tout };
  }

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'hz-totem', titre: 'Le totem aux huit pierres', bouton: '🗿 Réveiller le totem', seuils: [5, 9], unite: ['énigme résolue', 'énigmes résolues'],
      consigne: 'Allume toutes les pierres qui réalisent l’événement, puis valide.',
      regles: ['Le totem va choisir au hasard une pierre numérotée de 1 à 8. Il annonce un événement : allume <strong>toutes</strong> les issues qui le réalisent.',
        `Attention à l’événement contraire ${contraire('A')}… et aux événements impossibles !`],
      tour(api) {
        const E = epreuve(n), image = art.img[TOTEMS[n++ % 4]], choix = new Set();
        let fait = false;
        const pierres = [1, 2, 3, 4, 5, 6, 7, 8].map(k => {
          const b = h('button', { class: 'hz-pierre', type: 'button', 'aria-pressed': 'false' }, String(k));
          b.addEventListener('click', () => { if (fait) return; choix.has(k) ? choix.delete(k) : choix.add(k); b.classList.toggle('hz-pris', choix.has(k)); b.setAttribute('aria-pressed', choix.has(k)); sound('flip'); });
          return b;
        });
        const why = E.L.length === 8 ? 'Toutes les pierres conviennent : événement certain, P = 1.' : E.L.length ? `Issues favorables : ${liste(E.L)}. P = ${egal(E.L.length, 8)}.` : 'Aucune pierre ne convient : événement impossible, P = 0.';
        const juger = L => {
          if (fait || api.fini()) return;
          fait = true;
          const ok = L.length === E.L.length && L.every(k => E.L.includes(k));
          pierres.forEach((b, i) => { if (E.L.includes(i + 1)) b.classList.add('hz-ok'); else if (L.includes(i + 1)) b.classList.add('hz-ko'); });
          if (!E.L.length) rien.classList.add('hz-ok');
          if (ok) { api.bon(why); api.suivant(1000); } else { api.faux(why); api.suivant(2800); }
        };
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => { if (!choix.size) { api.info.textContent = 'Touche d’abord une pierre, ou « Événement impossible ».'; return; } juger([...choix]); } }, 'Valider');
        const rien = h('button', { class: 'hz-rien', type: 'button', onclick: () => juger([]) }, '🚫 Événement impossible');
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'hz-ligne' }, h('img', { class: 'hz-perso', src: image, alt: '' }), h('div', { class: 'hz-panneau' }, h('small', { html: E.titre }), h('strong', {}, E.ev))),
          h('div', { class: 'hz-pierres' }, pierres), h('div', { class: 'hz-boutons' }, valider, rien));
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hz-totem'] = mount;
})(window.MJ);
