/* Mini-jeu « L'horloge du skatepark » (6e · angles, partie II : l'horloge de la leçon, 30° par heure).
   Trois défis : la mesure de l'angle des aiguilles, sa nature, ou placer la petite aiguille pour former l'angle demandé
   (à 2 h ou à 10 h, l'angle est le même : les deux réponses sont justes). Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const NATS = ['aigu', 'droit', 'obtus', 'plat'];

  function tirer(type) {
    const { MESH, nature } = MJ.Skate, hh = type === 'nature' ? pick([1, 2, 3, 4, 5, 6, 8, 9, 10, 11]) : rand(1, 11), a = MESH(hh);
    if (type === 'placer') { const vise = pick(['mesure', 'mesure', 'nature']), n = nature(a); return { type, vise, a, n, bons: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(x => (vise === 'mesure' ? MESH(x) === a : nature(MESH(x)) === n)) }; }
    return { type, hh, a, n: nature(a) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sk-stage', titre: 'L’horloge du skatepark', bouton: '🕒 Regarder l’heure', titreFin: 'Pile à l’heure !', unite: ['défi réussi', 'défis réussis'],
      consigne: 'Entre deux heures qui se suivent, il y a 30°.',
      regles: ['Le tour du cadran fait 360°, partagé en 12 heures : <strong>30° par heure</strong>.', 'Compte les écarts entre les deux aiguilles, du côté le plus court.'],
      tour(api) {
        const S = MJ.Skate;
        if (!sac.length) sac = shuffle(['mesure', 'mesure', 'mesure', 'nature', 'nature', 'placer', 'placer', 'placer']);
        const E = tirer(sac.pop()), zone = h('div', { class: 'sk-tour' });
        const ligne = h('div', { class: 'rj-ligne sk-pendule' }, h('img', { class: 'rj-perso', src: art.img.chat, alt: '' }), zone);
        const question = h('div', { class: 'sk-question sk-phrase' });
        api.stage.replaceChildren(question, ligne);
        if (E.type !== 'placer') {
          zone.innerHTML = S.horloge(E.hh);
          question.textContent = E.type === 'mesure' ? `Il est ${E.hh} h. Combien mesure l’angle des aiguilles ?` : `Il est ${E.hh} h. Quelle est la nature de l’angle des aiguilles ?`;
          const why = `${S.ecarts(E.hh)} C’est un angle ${E.n}.`;
          const reps = E.type === 'mesure' ? [E.a, ...shuffle([30, 60, 90, 120, 150, 180].filter(x => x !== E.a)).slice(0, 3)].sort((x, y) => x - y).map(x => ({ html: `${x}°`, bon: x === E.a })) : NATS.map(x => ({ html: x, bon: x === E.n }));
          const montrer = () => { zone.innerHTML = S.horloge(E.hh, { arc: true }); };
          const R = MJ.Explo.essais(api, reps, { classe: 'rj-quatre', indice: `Compte les écarts d’une heure entre les deux aiguilles : 30° à chaque fois.${E.type === 'nature' ? ' Trois écarts font un angle droit.' : ''}`, pourquoi: why, rate: montrer, fin: montrer });
          api.stage.append(R.el);
          return;
        }
        question.innerHTML = E.vise === 'mesure' ? `La grande aiguille est sur 12. Touche une heure pour former un angle de <strong class="sk-grand">${E.a}°</strong>.` : `La grande aiguille est sur 12. Touche une heure pour former un angle <strong class="sk-grand">${E.n}</strong>.`;
        let essais = 0, fait = false;
        zone.innerHTML = S.horloge(null, { clic: true });
        const lire = e => {
          const g = e.target.closest('[data-n]');
          if (!g || fait || api.fini()) return;
          e.preventDefault();
          const x = +g.dataset.n, ok = E.bons.includes(x);
          if (!ok && !essais++) { zone.innerHTML = S.horloge(null, { clic: true, faux: x }); return api.essai(`À ${x} h, l’angle mesure ${S.MESH(x)}°${E.vise === 'nature' ? ` : il est ${S.nature(S.MESH(x))}` : ''}.`); }
          fait = true;
          const m = ok ? x : E.bons[0], autres = E.bons.filter(y => y !== m);
          zone.innerHTML = S.horloge(m, { arc: true });
          const why = `${S.ecarts(m)}${E.vise === 'nature' ? ` C’est un angle ${E.n}.` : ''}${autres.length ? ` ${autres.map(y => `${y} h`).join(', ').replace(/, ([^,]*)$/, ' ou $1')} : c’est juste aussi.` : ''}`;
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        };
        zone.addEventListener('click', lire);
        zone.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') lire(e); });
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-horloge'] = mount;
  MJ.GAMES['sk-horloge'].tirer = tirer;   // pour les vérifications
})(window.MJ);
