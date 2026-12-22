/* Mini-jeu « Le pont-levis » (5e · angles, partie I : complémentaires et supplémentaires).
   Le pont et la muraille se partagent un angle droit, ou le levier du treuil partage un angle plat.
   L'élève tape la mesure de l'angle « ? » : si elle est juste, le pont (ou le levier) s'abaisse. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const { dessin, BLEU, ROUGE, INK, lireN } = MJ.Angl;
    const P = [0, 0];
    const planche = (sens, angle) => `<g class="cf-tablier" style="transform:rotate(${sens * angle}deg)" data-sens="${sens}"><rect x="${sens > 0 ? -150 : 0}" y="-7" width="150" height="14" rx="5" fill="#b9783f" stroke="${INK}" stroke-width="3"/>${[30, 60, 90, 120].map(x => `<path d="M${-sens * x} -6 v12" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;

    /* a : angle entre le pont et le sol */
    function scenePont(a, cache) {
      const F = dessin(20), t = [`${a}°`, `${90 - a}°`]; t[cache] = '?';
      F.brut(`${art.rempart(0, -178, 130, 198, 4)}<rect x="-190" y="3" width="190" height="30" fill="#5aa9d6" stroke="${INK}" stroke-width="3"/><path d="M-190 14 q12 -7 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" fill="none" stroke="#d3ecfa" stroke-width="3"/>`, -190, -180, 130, 34);
      F.secteur(P, 90, 180, { droit: true, r: 20, c: '#7a6f86' }).secteur(P, 180 - a, 180, { txt: t[0], c: cache === 0 ? BLEU : ROUGE, r: 52 }).secteur(P, 90, 180 - a, { txt: t[1], c: cache === 1 ? BLEU : ROUGE, r: 60 });
      F.ligne(P, 180, 0, 170, { w: 2, c: '#2b223088' }).brut(planche(1, a));
      return F.svg({ classe: 'cf-pl-fig', aria: 'Un pont-levis relevé entre le sol et la muraille, à angle droit' });
    }
    function sceneLevier(a, cache) {
      const F = dessin(20), t = [`${a}°`, `${180 - a}°`]; t[cache] = '?';
      F.brut(`<rect x="-175" y="4" width="350" height="26" fill="#a9a5b8" stroke="${INK}" stroke-width="3"/>`, -175, -160, 175, 30);
      F.secteur(P, 0, a, { txt: t[0], c: cache === 0 ? BLEU : ROUGE, r: 48 }).secteur(P, a, 180, { txt: t[1], c: cache === 1 ? BLEU : ROUGE, r: 58 });
      F.ligne(P, 0, 172, 172, { w: 3 }).brut(planche(-1, a));
      return F.svg({ classe: 'cf-pl-fig', aria: 'Le levier du treuil au-dessus du sol plat' }).replace(/<\/svg>$/, `<circle r="10" fill="#f2b632" stroke="${INK}" stroke-width="3"/></svg>`);
    }

    return MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'cf-stage', titre: 'Le pont-levis', bouton: '🏰 Abaisser le pont !', titreTemps: 'Les portes ferment !',
      consigne: 'Tape la mesure de l’angle « ? » pour abaisser le pont.', seuils: [5, 9], unite: ['manœuvre réussie', 'manœuvres réussies'],
      regles: ['Le pont et la muraille se partagent un <strong>angle droit</strong> : 90°. Le levier du treuil partage un <strong>angle plat</strong> : 180°.', 'Tape la mesure de l’angle « ? » et valide avec Entrée.'],
      tour: function tour(api) {
        const pont = Math.random() < .5, cache = pick([0, 1]);
        const a = pont ? pick([30, 32, 35, 38, 40, 45, 48, 50, 52, 55, 60]) : pick([40, 50, 55, 60, 65, 70, 80, 100, 110, 115, 120, 125, 130, 140]);
        const total = pont ? 90 : 180, donne = cache === 0 ? total - a : a, bon = total - donne;
        const scene = h('div', { class: 'cf-scene', html: (pont ? scenePont : sceneLevier)(a, cache) });
        const champ = h('input', { class: 'q-trou cf-champ', size: 5, inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Mesure de l’angle en degrés' });
        const ok = h('button', { class: 'btn', type: 'button' }, 'Valider');
        let fait = false;
        const valider = () => {
          if (fait || api.fini()) return;
          const r = lireN(champ.value);
          if (r == null) { champ.focus(); return; }
          fait = true; champ.readOnly = true; ok.disabled = true;
          const why = pont ? `Angles complémentaires : 90 − ${donne} = ${bon}°.` : `Angles supplémentaires : 180 − ${donne} = ${bon}°.`;
          if (r === bon) { champ.classList.add('ok'); scene.classList.add('cf-baisse'); api.bon(why); api.plus(1100, () => tour(api)); }
          else { champ.classList.add('ko'); api.faux(why); api.plus(2400, () => tour(api)); }
        };
        ok.addEventListener('click', valider);
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } });
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'cf-ordre' }, pont ? 'Le pont et la muraille : angle droit' : 'Le levier du treuil : angle plat'), scene, h('div', { class: 'cf-saisie' }, h('span', {}, '? ='), champ, h('span', {}, '°'), ok));
        champ.focus({ preventScroll: true });
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.pontlevis = mount;
})(window.MJ);
