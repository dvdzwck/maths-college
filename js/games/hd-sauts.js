/* Mini-jeu « Les sauts dans le temps » (6e · heures et durées, partie III : calculer une durée sur une frise).
   Tempo saute de l'horaire de début à l'heure ronde, puis d'heure en heure, puis jusqu'à l'horaire de fin ; on ajoute ensuite les trois sauts.
   Jeu de réflexion : 6 voyages ; une erreur est permise par voyage. */
(function (MJ) {
  const { h, shuffle, sound } = MJ.U;
  const { frise, trajet, heure, duree, S } = MJ.Tps;

  /* Les quatre étapes d'un voyage : { q, bon, faux } */
  function etapes(T) {
    const min = n => `${n}${S}min`, hh = n => `${n}${S}h`;
    return [
      { q: `De ${heure(T.a)} à ${heure(T.r1)} ?`, bon: min(T.m1), faux: [min(60 - T.m1), min(T.m1 + 10), min(T.m1 + 5)], aide: `Combien de minutes manque-t-il à ${heure(T.a)} pour arriver à l’heure ronde ?` },
      { q: `De ${heure(T.r1)} à ${heure(T.r2)} ?`, bon: hh(T.h), faux: [hh(T.h + 1), hh(T.h > 1 ? T.h - 1 : T.h + 2)], aide: 'Compte les heures entières, sans compter l’heure de départ.' },
      { q: `De ${heure(T.r2)} à ${heure(T.b)} ?`, bon: min(T.m2), faux: [min(60 - T.m2), min(T.m2 + 10), min(T.m2 + 5)], aide: 'On part d’une heure ronde : lis les minutes.' },
      { q: `Durée totale : ${T.m1}${S}min + ${T.h}${S}h + ${T.m2}${S}min ?`, bon: duree(T.d), faux: [duree(T.d + 60), duree(T.d + 10), duree(Math.max(5, T.d - 60))], aide: `Ajoute les minutes : ${T.m1} + ${T.m2}, puis les heures.` }
    ].map(e => ({ ...e, faux: [...new Set(e.faux)].filter(x => x !== e.bon) }));
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'hd-stage', titre: 'Les sauts dans le temps', bouton: '🐇 Sauter !', unite: ['voyage réussi', 'voyages réussis'], titreFin: 'Tempo est arrivé !',
      regles: ['Combien de temps dure le voyage ? Fais sauter Tempo sur la frise : d’abord jusqu’à <strong>l’heure ronde</strong>, puis les heures entières, puis les minutes. Enfin, additionne les sauts.', 'Une erreur est permise par voyage, pas deux.'],
      tour(api) {
        const T = trajet({ h: 1 + (n % 4), fin: n % 3 === 2 }); n++;
        const E = etapes(T), L = [T.a, T.r1, T.r2, T.b], sauts = E.slice(0, 3).map(e => '+ ' + e.bon), total = `${T.m1}${S}min + ${T.h}${S}h + ${T.m2}${S}min = ${duree(T.d)}.`;
        let i = 0, rates = 0, fini = false;
        const zone = h('div', { class: 'hd-piste' }), question = h('p', { class: 'hd-question', 'aria-live': 'polite' }), rep = h('div', { class: 'fo-choix hd-choix' });
        const dessine = k => { zone.innerHTML = frise(L, sauts.map((s, j) => (j < k ? s : null)), { lapin: Math.min(k, 3) }); };
        const finir = ok => { fini = true; dessine(3); rep.remove(); question.innerHTML = `Le voyage dure <strong>${duree(T.d)}</strong>.`; ok ? api.bon(total) : api.faux(total); api.continuer(); };
        function poser() {
          question.textContent = E[i].q; rep.innerHTML = '';
          shuffle([E[i].bon, ...E[i].faux]).forEach(x => {
            const b = h('button', { class: 'fo-rep', type: 'button' }, x);
            b.addEventListener('click', () => {
              if (fini || api.fini() || b.disabled) return;
              if (x === E[i].bon) { sound('pop'); i++; dessine(i); if (i === E.length) finir(true); else poser(); return; }
              b.disabled = true; b.classList.add('fo-mauvais');
              if (rates++) return finir(false);
              api.essai(E[i].aide);
            });
            rep.append(b);
          });
        }
        api.info.textContent = 'Fais avancer Tempo, saut après saut.';
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Combien de temps dure le voyage ?'), h('strong', {}, `de ${heure(T.a)} à ${heure(T.b)}`)), zone, question, rep);
        dessine(0); poser();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hd-sauts'] = mount;
  MJ.GAMES['hd-sauts'].etapes = etapes;   // pour les vérifications
})(window.MJ);
