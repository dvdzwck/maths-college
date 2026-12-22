/* Mini-jeu « Le parchemin du roi » (5e · angles, partie II : calculer un angle avec des droites parallèles).
   Le parchemin contient une démonstration à compléter : d'abord la raison (alternes-internes, correspondants, opposés, supplémentaires), puis la mesure.
   Certaines questions demandent deux étapes : un angle vert sert de relais. Jeu de réflexion : 8 questions, sans limite de temps. */
(function (MJ) {
  const { h, pick, rand } = MJ.U;

  function mount(root, { scoreId, backHref, art }) {
    const { secante, mesure, partenaire, relation, REL, PARA, pose, mesT, BLEU, VERT } = MJ.Angl;
    const RAISONS = ['alt', 'cor', 'opp', 'sup'];
    const degres = x => `${x}°`;
    const mesures = x => [x, 180 - x, Math.abs(90 - x), x + 10].filter((y, i, L) => y > 0 && L.indexOf(y) === i).map(y => ({ html: degres(y), bon: y === x }));
    let tourNo = 0;

    return MJ.Foire.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'cf-stage', titre: 'Le parchemin du roi', bouton: '📜 Dérouler le parchemin', titreFin: 'Message transmis au roi !',
      consigne: 'Complète le parchemin : d’abord la raison, puis la mesure.', unite: ['parchemin juste', 'parchemins justes'],
      regles: [`Les remparts ${PARA} sont <strong>parallèles</strong>. Trouve la mesure de l’angle « ? » et explique pourquoi au roi.`, 'Parfois, il faut passer par un angle relais, en vert.'],
      tour: function tour(api) {
        const t = mesT(), double = tourNo++ % 3 === 2;
        let n, m, relais = null, r;
        if (double) { // n → relais (égal), puis relais → m (supplémentaire)
          r = pick(['alt', 'cor']); n = r === 'alt' ? pick([1, 2, 7, 8]) : rand(1, 8); relais = partenaire(n, r);
          m = pick([1, 2, 3, 4, 5, 6, 7, 8].filter(k => relation(k, relais) === 'sup' && k !== n && relation(k, n) === 'autre'));
        } else { r = pick(['alt', 'alt', 'cor', 'cor', 'opp', 'sup']); n = r === 'alt' ? pick([1, 2, 7, 8]) : rand(1, 8); m = r === 'sup' ? pick([1, 2, 3, 4, 5, 6, 7, 8].filter(k => k !== n && relation(k, n) === 'sup')) : partenaire(n, r); }
        const x = mesure(n, t), y = mesure(m, t);
        const marques = { [n]: { txt: degres(x) }, [m]: { txt: '?', c: BLEU } };
        if (relais) marques[relais] = { c: VERT };
        const fig = h('div', { class: 'cf-plan', html: secante({ t, rot: pose(), marques, classe: 'cf-fig-grande' }) });
        const page = h('div', { class: 'cf-parchemin' }, h('img', { class: 'cf-sceau', src: art.img.couronne, alt: '' }), h('p', { html: `On sait que ${PARA} et que l’angle rouge mesure ${x}°.` }));
        const zone = h('div', { class: 'cf-zone' });
        const why = double ? `Angles ${REL[r]} : l’angle vert mesure ${x}°. L’angle « ? » en est le supplémentaire : 180 − ${x} = ${y}°.`
          : r === 'sup' ? `Ils forment un angle plat : 180 − ${x} = ${y}°.` : `Angles ${REL[r]} : même mesure, ${x}°.`;
        const rater = () => { api.faux(why); api.plus(3600, () => tour(api)); };
        const ligne = html => { page.append(h('p', { html })); };

        function etape1() {
          ligne(relais ? 'L’angle rouge et l’angle <strong style="color:#2b8a3e">vert</strong> sont…' : 'L’angle rouge et l’angle « ? » sont…');
          zone.innerHTML = '';
          zone.append(MJ.Foire.choix(RAISONS.map(k => ({ html: REL[k], bon: k === r })), bon => {
            if (api.fini()) return;
            page.lastChild.innerHTML = page.lastChild.innerHTML.replace('…', ` <strong>${REL[r]}</strong>,`);
            bon ? etape2() : rater();
          }, 'cf-raisons'));
        }
        function etape2() {
          ligne(relais ? `donc l’angle vert mesure ${x}°, et l’angle « ? », son supplémentaire, mesure…` : 'donc l’angle « ? » mesure…');
          setTimeout(() => {
            if (api.fini()) return;
            zone.innerHTML = '';
            zone.append(MJ.Foire.choix(mesures(y), bon => {
              if (api.fini()) return;
              page.lastChild.innerHTML = page.lastChild.innerHTML.replace('…', ` <strong>${y}°</strong>.`);
              if (bon) { page.classList.add('cf-scelle'); api.bon(why); api.plus(1900, () => tour(api)); } else rater();
            }));
          }, 450);
        }
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'cf-lettre' }, fig, page), zone);
        etape1();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES.messager = mount;
})(window.MJ);
