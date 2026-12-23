/* Mini-jeu « Les bouches d'incendie » (6e · médiatrice, partie II : propriété réciproque).
   On connaît les distances de cinq bouches aux casernes A et B : lesquelles sont sur la médiatrice de [AB] ?
   Série de 6 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, dec } = MJ.U;

  /* Chaque bouche : { nom, ok, txt (notations entre $), dist: [à A, à B] (pour le dessin), why } */
  function tirer() {
    const noms = shuffle([...'CDEFGHKLMNPRST']).slice(0, 5), nbOk = pick([2, 2, 3]);
    const vrai = [
      n => { const x = rand(3, 12); return { txt: `$${n}A$ = ${x} m<br>$${n}B$ = ${x} m` }; },
      n => { const x = rand(3, 9); return { txt: `$${n}A$ = ${x},5 m<br>$${n}B$ = ${x},50 m`, why: `${x},5 = ${x},50` }; },
      n => ({ txt: `$${n}$ est le milieu de $[AB]$`, why: `$${n}A$ = $${n}B$`, milieu: true }),
      n => ({ txt: `$${n}AB$ est isocèle en $${n}$`, why: `$${n}A$ = $${n}B$` })
    ], faux = [
      n => { const x = rand(4, 12); return { txt: `$${n}A$ = ${x} m<br>$${n}B$ = ${x + pick([1, 2])} m`, cote: -1 }; },
      n => { const x = rand(3, 9); return { txt: `$${n}A$ = ${x},5 m<br>$${n}B$ = ${x},05 m`, why: `${x},5 et ${x},05 sont différents`, cote: 1 }; },
      n => ({ txt: `$ABN$ est isocèle en $A$`.replace(/N/, n), why: `$AB$ = $A${n}$, mais on ne sait rien de $${n}B$ = $${n}A$`, cote: 1, iso: true }),
      n => { const x = rand(4, 9); return { txt: `$${n}A$ = ${x} m<br>$${n}B$ = ${x - 1},9 m`, cote: 1 }; }
    ];
    const v = [vrai[0], ...shuffle(vrai.slice(1))].slice(0, nbOk), f = [faux[0], ...shuffle(faux.slice(1))].slice(0, 5 - nbOk);
    return shuffle([...v.map(g => [g, true]), ...f.map(g => [g, false])]).map(([g, ok], i) => Object.assign({ nom: noms[i], ok }, g(noms[i])));
  }

  function mount(root, { art, scoreId, backHref }) {
    const { T, N } = MJ.Ciel, { fig } = MJ.Med;
    /* Schéma de la correction : les bonnes bouches sur la médiatrice, les autres à côté */
    function schema(E) {
      const W = 420, H = 250, I = [210, 150], pts = { A: [80, 150], B: [340, 150] };
      const haut = [[210, 52], [210, 212], [210, 96]], cote = { '-1': [[128, 62], [140, 214]], 1: [[290, 66], [278, 214], [316, 98]] }, pris = { '-1': 0, 1: 0 };
      let k = 0;
      E.forEach(b => { pts[b.nom] = b.ok ? (b.milieu ? I : haut[k++]) : cote[b.cote][pris[b.cote]++]; });
      return fig({ w: W, h: H, fs: 22, pts, traits: [{ t: 's', p: ['A', 'B'] }, { t: 'd', p: [I, [210, 90]], c: 'rouge', nom: 'd' }], marques: [['A', I], [I, 'B']], droits: [[I, 'B', [210, 90]]], classe: 'pom-schema', aria: 'Schéma : les bouches équidistantes sont sur la médiatrice' });
    }
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 6, classe: 'pom-stage', titre: 'Les bouches d’incendie', bouton: '🧯 Inspecter le quartier', titreFin: 'Toutes les bouches sont vérifiées !', unite: ['quartier vérifié', 'quartiers vérifiés'],
      consigne: 'Touche toutes les bouches qui sont sur la médiatrice de [AB].',
      regles: ['Si un point est à <strong>égale distance</strong> de A et de B, alors il est sur la <strong>médiatrice</strong> de [AB].', 'Lis les mesures, touche <strong>toutes</strong> les bouches qui sont sur la médiatrice, puis valide.'],
      tour(api) {
        const E = tirer();
        let essais = 0, fait = false;
        const cartes = E.map(b => { const el = h('button', { class: 'pom-bouche', type: 'button', 'aria-pressed': 'false', html: `<img src="${art.img.bouche}" alt=""><b>${N(b.nom)}</b><span>${T(b.txt)}</span>`, onclick: () => { if (!fait) { el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true'); el.classList.remove('pom-non'); } } }); return el; });
        const choisie = i => cartes[i].getAttribute('aria-pressed') === 'true';
        const rangee = h('div', { class: 'pom-bouches' }, cartes);
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          if (!E.some((b, i) => choisie(i))) { api.info.textContent = 'Touche d’abord les bouches qui sont sur la médiatrice.'; return; }
          const trop = E.filter((b, i) => choisie(i) && !b.ok), manque = E.filter((b, i) => !choisie(i) && b.ok), ok = !trop.length && !manque.length;
          if (!ok && !essais++) {
            E.forEach((b, i) => { if (choisie(i) && !b.ok) { cartes[i].classList.add('pom-non'); cartes[i].setAttribute('aria-pressed', 'false'); } });
            return api.essai(T(trop.length ? `$${trop[0].nom}$ n’est pas à égale distance de $A$ et de $B$.` : 'Il en manque !'));
          }
          fait = true; bt.remove();
          E.forEach((b, i) => { cartes[i].disabled = true; cartes[i].classList.remove('pom-non'); cartes[i].classList.add(b.ok ? 'pom-oui' : 'pom-gris'); });
          rangee.after(h('div', { class: 'pom-zone pom-etroit', html: schema(E) }));
          const bons = E.filter(b => b.ok).map(b => `$${b.nom}$`), ex = E.find(b => b.why && (b.ok ? manque.includes(b) : trop.includes(b)));
          const why = T(`${bons.slice(0, -1).join(', ')} et ${bons[bons.length - 1]} sont à égale distance de $A$ et de $B$.${ex ? ` Pour $${ex.nom}$ : ${ex.why}.` : ''}`);
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        } }, 'Valider');
        api.stage.replaceChildren(h('div', { class: 'pom-question', html: T('Quelles bouches sont sur la médiatrice de $[AB]$ ?') }), rangee, bt);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['pom-bouches'] = mount;
  MJ.GAMES['pom-bouches'].tirer = tirer;   // pour les vérifications
})(window.MJ);
