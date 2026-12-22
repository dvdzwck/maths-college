/* Mini-jeu « Le maître maçon » (5e · angles, partie II : démontrer que deux droites sont parallèles).
   Une question sur deux : deux angles sont mesurés, les remparts sont-ils parallèles, pas parallèles, ou ne peut-on pas savoir ?
   L'autre : on fait tourner le rempart du haut jusqu'à ce que l'angle mesuré prouve qu'il est parallèle à l'autre.
   Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const { secante, mesure, partenaire, relation, REL, D1, D2, BLEU } = MJ.Angl;
    const deg = x => `${x}°`;
    let tourNo = 0;

    /* ----- Le contrôle : parallèles, pas parallèles, on ne peut pas savoir ----- */
    function controle(api, suite) {
      const cas = pick(['oui', 'oui', 'non', 'non', 'nsp']), t = pick([52, 58, 64, 72, 75, 81, 104, 108, 115, 122]);
      const tilt = cas === 'oui' ? 0 : pick([1, 2, 3, -1, -2, -3]);
      const n = pick([1, 2]), r = cas === 'nsp' ? 'opp' : pick(['alt', 'cor']), m = partenaire(n, r);
      const x = mesure(n, t), y = mesure(m, t, tilt);
      const why = {
        oui: `Angles ${REL[r]} égaux (${x}°) : les remparts sont parallèles.`,
        non: `Angles ${REL[r]} différents (${x}° et ${y}°) : les remparts ne sont pas parallèles.`,
        nsp: 'Des angles opposés par le sommet sont toujours égaux : ils ne prouvent rien sur les remparts.'
      }[cas];
      const plan = h('div', { class: 'cf-plan', html: secante({ t, tilt, marques: { [n]: { txt: deg(x) }, [m]: { txt: deg(y), c: BLEU } }, classe: 'cf-fig-grande' }) });
      const zone = MJ.Foire.choix([{ html: 'Parallèles', bon: cas === 'oui' }, { html: 'Pas parallèles', bon: cas === 'non' }, { html: 'On ne peut pas savoir', bon: cas === 'nsp' }], bon => {
        if (api.fini()) return;
        bon ? api.bon(why) : api.faux(why);
        api.plus(bon ? 1900 : 3600, suite);
      }, 'cf-raisons');
      return [h('div', { class: 'cf-ordre', html: `Contrôle : les remparts ${D1} et ${D2} sont-ils parallèles ?` }), chantier(plan), zone];
    }

    /* ----- Le réglage : tourner le rempart du haut ----- */
    function reglage(api, suite) {
      const t = pick([55, 60, 65, 70, 75, 110, 115, 120]), n = pick([1, 2]);
      const m = pick([5, 6, 7, 8]), egaux = ['alt', 'cor'].includes(relation(n, m)), x = mesure(n, t), but = mesure(m, t);
      const mini = -rand(9, 20), maxi = rand(9, 20);
      let tilt = pick([mini + rand(0, 4), maxi - rand(0, 4)]), fini = false;
      const plan = h('div', { class: 'cf-plan' });
      const dessiner = () => { plan.innerHTML = secante({ t, tilt, marques: { [n]: { txt: deg(x) }, [m]: { txt: deg(mesure(m, t, tilt)), c: BLEU } }, classe: 'cf-fig-grande cf-fig-fixe' }); };
      const cran = h('input', { type: 'range', min: mini, max: maxi, step: 1, class: 'cf-cran', 'aria-label': 'Tourner le rempart du haut' });
      cran.value = tilt;
      const regler = v => { if (fini) return; tilt = Math.max(mini, Math.min(maxi, v)); cran.value = tilt; dessiner(); };
      cran.addEventListener('input', () => regler(+cran.value));
      const btn = h('button', { class: 'btn', type: 'button', onclick: () => {
        if (fini || api.fini()) return;
        fini = true; cran.disabled = btn.disabled = true;
        const why = egaux ? `Angles ${REL[relation(n, m)]} : il faut deux angles égaux, ${x}° et ${but}°.`
          : `Le voisin de l’angle bleu est correspondant à l’angle rouge : il doit mesurer ${x}°, donc l’angle bleu mesure 180 − ${x} = ${but}°.`;
        const ok = tilt === 0;
        if (ok) { plan.classList.add('cf-droit'); api.bon(why); } else { tilt = 0; cran.value = 0; dessiner(); api.faux(why); }
        api.plus(ok ? 2200 : 4200, suite);
      } }, 'Sceller le rempart');
      dessiner();
      return [h('div', { class: 'cf-ordre', html: `Tourne ${D2} pour que les remparts soient parallèles` }), chantier(plan),
        h('div', { class: 'cf-reglage' }, h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Un degré de moins', onclick: () => regler(tilt - 1) }, '◀'), cran, h('button', { class: 'btn ghost small', type: 'button', 'aria-label': 'Un degré de plus', onclick: () => regler(tilt + 1) }, '▶')),
        h('div', { class: 'cf-centre' }, btn)];
    }
    const chantier = plan => h('div', { class: 'cf-chantier' }, h('img', { src: art.img.garde, alt: '' }), plan);

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'cf-stage', titre: 'Le maître maçon', bouton: '🧱 Au chantier !', titreFin: 'La forteresse est finie !',
      consigne: 'Compare les angles : ne te fie pas à l’œil !', unite: ['rempart réussi', 'remparts réussis'],
      regles: ['Deux droites sont <strong>parallèles</strong> si deux angles <strong>alternes-internes</strong> ou <strong>correspondants</strong> sont égaux.', 'Tantôt tu contrôles les remparts, tantôt tu fais tourner celui du haut pour le rendre parallèle.'],
      tour: function tour(api) {
        const elements = (tourNo++ % 2 ? reglage : controle)(api, () => tour(api));
        api.stage.innerHTML = '';
        api.stage.append(...elements);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.macon = mount;
})(window.MJ);
