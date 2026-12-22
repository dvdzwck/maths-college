/* Mini-jeu « Compose ta mesure » (5e · calculer avec des fractions ; exercice « La partition de musique » de la fiche).
   Une mesure doit durer exactement une ronde (1), ou 3/4 de ronde pour une valse. Des notes sont déjà écrites :
   il faut la compléter avec le nombre de notes demandé. Plusieurs solutions sont acceptées et la mesure réussie est jouée.
   Jeu de réflexion : 8 mesures. */
(function (MJ) {
  const { h, frac: f, pick, shuffle } = MJ.U;

  function mount(root, { scoreId, backHref }) {
    const { note, NOTES, suite } = MJ.Mus;
    const IDS = Object.keys(NOTES), GAMME = [523, 587, 659, 698, 784, 880, 988, 1047];
    const total = ids => ids.reduce((s, i) => s + NOTES[i].t, 0);
    /* Décompose une durée (en seizièmes) en notes, de la plus longue à la plus courte, en coupant parfois une note en deux */
    const decouper = t => {
      const out = []; for (const i of IDS) while (t >= NOTES[i].t) { out.push(i); t -= NOTES[i].t; }
      if (out.length < 3 && Math.random() < .5) { const k = out.findIndex(i => i === 'blanche' || i === 'noire'); if (k >= 0) { const petit = IDS[IDS.indexOf(out[k]) + 1]; out.splice(k, 1, petit, petit); } }
      return shuffle(out);
    };
    let num = 0;
    return MJ.Orch.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'or-mesure', titre: 'Compose ta mesure', bouton: '🎼 Je compose !',
      consigne: 'Touche les notes pour compléter la mesure, puis fais-la jouer.', unite: ['mesure juste', 'mesures justes'],
      regles: ['Chaque note a une durée, écrite en fraction de ronde. Des notes sont déjà sur la portée : ajoute les notes manquantes pour que la mesure dure <strong>exactement</strong> la durée demandée.',
        'Respecte le nombre de notes demandé. Il y a parfois plusieurs solutions, et tu entendras ta musique !'],
      tour(api) {
        const niveau = num++ % 8, valse = niveau === 3 || niveau === 6, but = valse ? 12 : 16;
        let sol, reste;
        do {
          const nb = niveau < 2 ? 1 : niveau < 6 ? 2 : 3;
          sol = Array.from({ length: nb }, () => pick(niveau < 4 ? ['blanche', 'noire', 'croche'] : IDS));
          reste = but - total(sol);
        } while (reste < 2 || reste % 2 && niveau < 4 || reste > 14);
        const fixes = decouper(reste), ajout = [];
        let essais = 0, fini = false;
        const portee = h('div', { class: 'or-mesure-portee' }), bt = h('button', { class: 'btn', type: 'button', onclick: verifier }, '▶ Jouer la mesure');
        const compte = h('p', { class: 'or-compte' });
        const carteNote = (id, extra = {}) => h('button', { class: 'or-carte-note', type: 'button', ...extra }, h('span', { html: note(id, 62) }), h('span', { class: 'or-duree', html: f(NOTES[id].n, NOTES[id].d) }));
        function dessiner() {
          portee.innerHTML = '';
          fixes.forEach(id => portee.append(carteNote(id, { class: 'or-carte-note or-fixe', disabled: true, 'aria-label': NOTES[id].nom })));
          ajout.forEach((id, i) => portee.append(carteNote(id, { class: 'or-carte-note or-ajout', 'aria-label': `Enlever la ${NOTES[id].nom}`, onclick: () => { if (fini) return; ajout.splice(i, 1); MJ.U.sound('flip'); dessiner(); } })));
          for (let i = ajout.length; i < sol.length; i++) portee.append(h('span', { class: 'or-trou-note' }, '?'));
          compte.textContent = ajout.length < sol.length ? `Encore ${sol.length - ajout.length} note${sol.length - ajout.length > 1 ? 's' : ''} à ajouter.` : 'Touche une note ajoutée pour l’enlever, ou fais jouer la mesure.';
          bt.disabled = ajout.length < sol.length;
        }
        const palette = h('div', { class: 'or-palette' }, IDS.map(id => h('div', { class: 'or-pal' }, carteNote(id, {
          'aria-label': `Ajouter une ${NOTES[id].nom}`,
          onclick: () => { if (fini) return; if (ajout.length >= sol.length) { compte.textContent = 'La mesure a déjà le bon nombre de notes : touche une note ajoutée pour l’enlever.'; return; } ajout.push(id); MJ.Orch.jouer([[GAMME[fixes.length + ajout.length - 1] || 523, 0, .3]]); dessiner(); }
        }), h('small', {}, NOTES[id].nom))));
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'or-lutrin' }, h('small', {}, valse ? 'Mesure de valse' : 'Mesure complète'), h('strong', { html: `Durée : ${valse ? `${f(3, 4)} de ronde` : '1 ronde'}` }), h('small', {}, `Ajoute exactement ${sol.length} note${sol.length > 1 ? 's' : ''}`)),
          portee, compte, h('p', { class: 'dom-label or-centre' }, 'Touche une note pour l’ajouter'), palette, h('div', { class: 'or-bas' }, bt));
        dessiner();

        const ecrire = ids => `${ids.map(i => f(NOTES[i].n, NOTES[i].d)).join(' + ')} = ${suite(total(ids), 16)}`;
        function jouerMesure(ids) {
          let t = 0; const notes = [];
          ids.forEach((id, i) => { const d = NOTES[id].t * .11; notes.push([GAMME[[0, 2, 4, 5, 4, 2, 1, 0][i % 8]], t, d]); const el = portee.children[i]; if (el) { el.style.animationDelay = `${t}s`; el.classList.add('or-joue'); } t += d; });
          MJ.Orch.jouer(notes); return t * 1000;
        }
        function verifier() {
          if (fini || api.fini() || ajout.length < sol.length) return;
          const ids = [...fixes, ...ajout], t = total(ids), ecart = Math.abs(but - t);
          if (t === but) {
            fini = true; bt.disabled = true;
            api.bon(`${ecrire(ids)}.`); api.suivant(Math.max(2400, jouerMesure(ids) + 700));
          } else if (++essais === 1) {
            api.essai(`Ta mesure dure ${ecrire(ids)} de ronde : ${t < but ? 'il manque' : 'il y a en trop'} ${suite(ecart, 16)}.`);
          } else {
            fini = true; bt.disabled = true;
            ajout.splice(0, ajout.length, ...sol); dessiner(); bt.disabled = true; compte.textContent = 'Voici une solution.';
            api.faux(`Une solution : ${ecrire([...fixes, ...sol])}.`); jouerMesure([...fixes, ...sol]); api.continuer();
          }
        }
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['or-mesure'] = mount;
})(window.MJ);
