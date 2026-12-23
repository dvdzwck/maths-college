/* Mini-jeu « Le rapporteur géant » (6e · angles, partie II : mesurer).
   Un rapporteur est posé sur l'angle xOy, le 0 est à droite ou à gauche : on tape la mesure.
   Après une erreur, l'échelle à lire s'allume. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const NOMS = [['x', 'O', 'y'], ['u', 'A', 'v'], ['r', 'S', 't'], ['B', 'M', 'C'], ['E', 'F', 'G']];
  /* n : numéro de la question ; les premières tombent sur une graduation écrite, les suivantes aussi sur les 5 */
  function tirer(sens, n = 1) {
    const a = n <= 4 ? pick([20, 30, 40, 50, 60, 70, 110, 120, 130, 140, 150, 160]) : pick([25, 35, 45, 55, 65, 75, 80, 100, 105, 115, 125, 135, 145, 155]);
    return { a, sens, noms: pick(NOMS) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sk-stage', titre: 'Le rapporteur géant', bouton: '📐 Mesurer les rampes', titreFin: 'Toutes les rampes sont mesurées !', unite: ['mesure juste', 'mesures justes'],
      consigne: 'Pars du 0 qui est sur un côté de l’angle.',
      regles: ['Le centre du rapporteur est sur le <strong>sommet</strong> et un côté passe par un <strong>0</strong>. Lis la mesure sur l’autre côté.', 'Le rapporteur a deux échelles : garde celle qui <strong>part du 0</strong> ! Entre deux nombres écrits, il y a 10 petites graduations de 1°.'],
      tour(api) {
        const S = MJ.Skate, { mes } = MJ.Angl;
        if (!sac.length) { sac = shuffle(['d', 'd', 'd', 'd', 'g', 'g', 'g', 'g']); n = 0; }
        const E = tirer(sac.pop(), ++n), nom = E.noms.join(''), zone = h('div', { class: 'sk-plan' }), T = mes(E.a);
        const dessiner = arc => { zone.innerHTML = S.figRap({ a: E.a, sens: E.sens, noms: E.noms, arc }); };
        const champ = h('input', { class: 'q-trou cf-champ', size: 5, inputmode: 'decimal', autocomplete: 'off', 'aria-label': `Mesure de l’angle ${nom} en degrés` });
        const ok = h('button', { class: 'btn', type: 'button', onclick: () => valider() }, 'Valider');
        const why = `Le 0 est sur ${S.dd(E.noms[1], E.noms[0])} : on lit l’échelle ${S.NOMECH[E.sens]}, ${S.ang(nom)} = ${E.a}°.`;
        let essais = 0, fait = false;
        function valider() {
          if (fait || api.fini()) return;
          const v = MJ.Angl.lireN(champ.value);
          if (v == null) { champ.focus(); return; }
          const juste = T.check(champ.value).ok;
          if (!juste && !essais++) {
            champ.classList.add('ko'); dessiner(true); champ.select();
            return api.essai(v === 180 - E.a ? `Tu as lu l’autre échelle. Pars du 0 sur ${S.dd(E.noms[1], E.noms[0])} : c’est l’échelle ${S.NOMECH[E.sens]}.` : `Suis l’arc de couleur depuis le 0, sur l’échelle ${S.NOMECH[E.sens]}.`);
          }
          fait = true; champ.readOnly = true; ok.disabled = true; champ.classList.remove('ko'); champ.classList.add(juste ? 'ok' : 'corrige');
          if (!juste) champ.value = E.a;
          dessiner(true);
          juste ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        champ.addEventListener('input', () => champ.classList.remove('ko'));
        champ.addEventListener('keydown', e => { if (e.key === 'Enter' && !fait) { e.preventDefault(); valider(); } });
        dessiner(false);
        api.stage.replaceChildren(h('div', { class: 'sk-tag' }, h('img', { src: art.img.rideuse, alt: '' }), h('div', { class: 'sk-question', html: `Mesure l’angle ${S.ang(nom)}` })), zone,
          h('div', { class: 'cf-saisie sk-saisie' }, h('span', { html: `${S.ang(nom)} =` }), champ, h('span', {}, '°'), ok));
        if (innerWidth > 700) champ.focus({ preventScroll: true });   // sur téléphone, le clavier cacherait le rapporteur
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-rapporteur'] = mount;
  MJ.GAMES['sk-rapporteur'].tirer = tirer;   // pour les vérifications
})(window.MJ);
