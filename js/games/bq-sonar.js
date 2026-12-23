/* Mini-jeu « Le sonar du sous-marin » (5e · nombres relatifs, partie IV : repérage dans le plan).
   L'écran du sonar est un repère à quatre quadrants : on lit les coordonnées d'un écho, on place le viseur, on suit un trajet
   (fiche, exercice 12) ou on déchiffre un message (opposé, distance à zéro). Série de 8 questions, deux essais. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const { plan, lirePlan, cpl, co, valeur, champ } = MJ.Rel;
  const REP = { x: [-6, 6], y: [-4, 4], classe: 'bq-ecran' };
  const ECHOS = [['🐟', 'le poisson'], ['🦑', 'le calmar'], ['🐋', 'la baleine'], ['⚓', 'l’ancre'], ['💎', 'le diamant'], ['🦀', 'le crabe']];
  const MODES = ['lire', 'lire', 'lire', 'placer', 'placer', 'trajet', 'trajet', 'message'];
  const nz = (a, z) => { let v; do { v = rand(a, z); } while (!v); return v; };

  function epreuve(mode) {
    let x, y; do { x = nz(-5, 5); y = nz(-3, 3); } while (Math.abs(x) === Math.abs(y));
    if (mode !== 'message' && Math.random() < .2) { if (Math.random() < .5) x = 0; else y = 0; }   // parfois sur un axe
    const E = { mode, x, y };
    if (mode === 'trajet') { do { E.u = nz(-5, 5); E.v = nz(-3, 3); } while (E.u === x || E.v === y); }
    if (mode === 'message') E.t = pick([
      `Abscisse : l’opposé de ${co(-x)}<br>Ordonnée : l’opposé de ${co(-y)}`,
      `Abscisse ${x < 0 ? 'négative' : 'positive'}, distance à zéro ${Math.abs(x)}<br>Ordonnée ${y < 0 ? 'négative' : 'positive'}, distance à zéro ${Math.abs(y)}`
    ]);
    return E;
  }
  const depl = (dx, dy) => `${Math.abs(dx)} vers la ${dx < 0 ? 'gauche' : 'droite'}, puis ${Math.abs(dy)} vers le ${dy < 0 ? 'bas' : 'haut'}`;

  function mount(root, { art, scoreId, backHref }) {
    let modes = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'bq-stage', titre: 'Le sonar du sous-marin', bouton: '📡 Allumer le sonar', unite: ['écho repéré', 'échos repérés'], titreFin: 'Mission sous-marine accomplie !',
      regles: ['Bip… bip… Repère les échos sur l’écran : <strong>lis des coordonnées</strong>, <strong>place le viseur</strong> ou suis le <strong>trajet</strong> du sous-marin.', `L’abscisse d’abord : à gauche de O, elle est négative. L’ordonnée ensuite : au-dessous de O, elle est négative. ${cpl(-3, 2)} et ${cpl(2, -3)} sont deux points différents ! Tu as deux essais.`],
      tour(api) {
        if (!modes.length) modes = shuffle(MODES);
        const E = epreuve(modes.pop()), lire = E.mode === 'lire', [emoji, nom] = pick(ECHOS);
        let essais = 0, fini = false, vis = null;
        const zone = h('div', { class: `bq-sonar${lire ? '' : ' bq-viser'}` });
        const depart = E.mode === 'trajet' ? [{ x: E.u, y: E.v, img: art.img.sousmarin, couleur: '#ffd84a' }] : [], echo = { x: E.x, y: E.y, texte: emoji, couleur: '#ffd84a' };
        const dessine = () => { zone.innerHTML = plan({ ...REP, points: lire || fini ? [...depart, echo] : depart, viseur: fini ? null : vis, pointilles: fini ? E : null, trajet: fini && depart.length ? [[E.u, E.v], [E.x, E.v], [E.x, E.y]] : null }); };
        const sol = `<strong>${cpl(E.x, E.y)}</strong>`, why = E.mode === 'trajet' ? `De ${cpl(E.u, E.v)}, ${depl(E.x - E.u, E.y - E.v)} : on arrive en ${sol}.` : `Abscisse ${co(E.x)} sur l’axe horizontal, ordonnée ${co(E.y)} sur l’axe vertical : ${sol}.`;
        api.info.textContent = lire ? 'Tape l’abscisse, puis l’ordonnée.' : 'Touche l’écran pour placer le viseur, puis valide.';
        if (!lire) zone.addEventListener('pointerdown', e => { if (fini) return; const p = lirePlan(zone.firstElementChild, REP, e); if (p) { e.preventDefault(); vis = p; sound('pop'); dessine(); } });
        const ch = [champ('Abscisse', () => (ch[1].c.value ? valider() : ch[1].c.focus()), 3), champ('Ordonnée', () => valider(), 3)];
        const go = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, '✔ Valider');
        function valider() {
          if (fini || api.fini()) return;
          let p = vis;
          if (lire) {
            const v = ch.map(c => valeur(c.c.value));
            if (v.some(x => x == null)) { api.info.textContent = 'Écris un nombre dans chaque case.'; return; }
            p = { x: v[0] / 1000, y: v[1] / 1000 };
          } else if (!vis) { api.info.textContent = 'Place d’abord le viseur sur l’écran.'; return; }
          const ok = p.x === E.x && p.y === E.y;
          if (!ok && !essais++) return api.essai(p.x === E.y && p.y === E.x ? 'Tu as inversé : l’abscisse, sur l’axe horizontal, s’écrit en premier.'
            : Math.abs(p.x) === Math.abs(E.x) && Math.abs(p.y) === Math.abs(E.y) ? 'Les distances à zéro sont bonnes. Vérifie les signes !'
            : p.x === E.x ? 'L’abscisse est juste, mais pas l’ordonnée.' : p.y === E.y ? 'L’ordonnée est juste, mais pas l’abscisse.' : E.mode === 'trajet' ? 'Pars du sous-marin, pas de l’origine, et compte les carreaux.' : 'Pars de l’origine O et compte les carreaux.');
          fini = true; go.remove(); dessine();
          [E.x, E.y].forEach((v, i) => { ch[i].c.value = co(v); ch[i].c.readOnly = true; ch[i].c.classList.add(ok ? 'ok' : 'corrige'); });
          if (ok) api.bon(why); else api.faux(why);
          api.continuer();
        }
        const Q = { lire: [`Où est ${nom} ?`, `${emoji} ( ? ; ? )`], placer: ['Place le viseur en', cpl(E.x, E.y)], trajet: ['Le sous-marin avance de', depl(E.x - (E.u || 0), E.y - (E.v || 0))], message: ['Message codé', E.t] }[E.mode];
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: `fo-panneau-q${E.mode === 'trajet' || E.mode === 'message' ? ' bq-long' : ''}` }, h('small', {}, Q[0]), h('strong', { html: Q[1] })), zone,
          h('div', { class: 'bq-ligne' }, ...(lire ? [h('span', { class: 'bq-coord' }, '(', ch[0].el, ';', ch[1].el, ')')] : []), go));
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['bq-sonar'] = mount;
  MJ.GAMES['bq-sonar'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
