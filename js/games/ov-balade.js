/* Mini-jeu « La balade de 0 à 1 » (5e · probabilités, partie II : l'échelle des probabilités).
   Le sentier du parc est gradué de 0 (impossible) à 1 (certain) : on touche la graduation qui correspond à l'événement
   et Coquille s'y rend. Jeu de réflexion : 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, frac } = MJ.U;
  const O = '#2b1d4a', H = 210;
  /* Sentier plus court sur téléphone, pour que les graduations et les mots restent lisibles */
  const large = () => (window.innerWidth < 620 ? 330 : 600), X = v => 50 + v * large();

  /* { d : nombre de parts du sentier, k : bonne graduation, q, dessin?, why } */
  function tirer(type) {
    const { COUL, nid } = MJ.Oeufs, { nb, egal } = MJ.Proba;
    if (type === 'nid') {
      const [c, a] = shuffle(Object.keys(COUL)), n = pick([4, 5, 6, 8, 10]), k = rand(1, n - 1);
      return { d: n, k, q: `On prend un œuf au hasard dans ce nid.<br>A : « l’œuf est ${COUL[c].un} »`, dessin: nid({ [c]: k, [a]: n - k }), why: `${k} œuf${k > 1 ? 's' : ''} ${k > 1 ? COUL[c].des : COUL[c].un} sur ${n} : P(A) = ${egal(k, n)}.` };
    }
    if (type === 'pourcent') { const k = pick([1, 2, 3, 6, 7, 8, 9]), [a, b] = pick([['Il y a', 'de chances qu’il pleuve demain sur le parc.'], ['L’œuf géant a', 'de chances d’éclore cette nuit.'], ['Le volcan a', 'de chances de fumer aujourd’hui.']]); return { d: 10, k, q: `« ${a} ${10 * k} % ${b} »`, why: `${10 * k} % = ${nb(k / 10)} : ${k} graduation${k > 1 ? 's' : ''} sur 10.` }; }
    if (type === 'de') { const [t, L] = pick([['obtenir 6', '6'], ['obtenir moins de 3', '1 et 2'], ['obtenir un nombre pair', '2, 4 et 6'], ['obtenir plus de 2', '3, 4, 5 et 6'], ['ne pas obtenir 1', '2, 3, 4, 5 et 6']]), k = L.match(/\d/g).length; return { d: 6, k, q: `On lance un dé à 6 faces.<br>A : « ${t} »`, why: `Issue${k > 1 ? 's' : ''} favorable${k > 1 ? 's' : ''} : ${L}. P(A) = ${egal(k, 6)}.` }; }
    if (type === 'extreme') { const [t, k, w] = pick([['On lance un dé à 6 faces.<br>A : « obtenir 8 »', 0, 'Aucune face ne porte 8 : c’est impossible'], ['On lance un dé à 6 faces.<br>A : « obtenir moins de 7 »', 1, 'Toutes les faces conviennent : c’est certain'], ['On prend un œuf dans un nid d’œufs verts.<br>A : « l’œuf est vert »', 1, 'Tous les œufs sont verts : c’est certain'], ['On prend un œuf dans un nid d’œufs verts.<br>A : « l’œuf est rouge »', 0, 'Il n’y a aucun œuf rouge : c’est impossible']]), d = pick([4, 5, 6]); return { d, k: k * d, q: t, why: `${w}, P(A) = ${k}.` }; }
    if (type === 'demi') { const d = pick([4, 6, 8, 10]), q = pick(['On lance une pièce.<br>A : « obtenir face »', 'A a une chance sur deux de se réaliser.', 'On lance un dé à 6 faces.<br>A : « obtenir un nombre impair »']); return { d, k: d / 2, q, why: `Une chance sur deux : P(A) = ${frac(1, 2)}, au milieu du sentier (${frac(d / 2, d)} = ${frac(1, 2)}).` }; }
    const [k, n, d] = pick([[1, 4, 8], [3, 4, 8], [1, 5, 10], [2, 5, 10], [3, 5, 10], [4, 5, 10], [1, 3, 6], [2, 3, 6]]);
    return { d, k: k * d / n, q: `P(A) = ${frac(k, n)}`, why: `${frac(k, n)} = ${frac(k * d / n, d)} : c’est la graduation ${k * d / n} sur ${d}.` };
  }

  const sentier = (E, ou, { ko = null, ok = null } = {}) => `<svg viewBox="0 0 ${large() + 100} ${H}" role="group" aria-label="Sentier gradué de 0 à 1, partagé en ${E.d} parts égales">
    <path d="M${X(0) - 26} 140 H${X(1) + 26}" stroke="${O}" stroke-width="30" stroke-linecap="round"/><path d="M${X(0) - 26} 140 H${X(1) + 26}" stroke="#f0cd8c" stroke-width="23" stroke-linecap="round"/><path d="M${X(0)} 140 H${X(1)}" stroke="${O}" stroke-width="4"/>
    ${Array.from({ length: E.d + 1 }, (_, i) => { const bord = i === 0 || i === E.d, x = X(i / E.d); return `<g class="ov-grad${i === ok ? ' ov-vert' : i === ko ? ' ov-rouge' : ''}" data-i="${i}" tabindex="0" role="button" aria-label="Graduation ${i} sur ${E.d}"><rect x="${x - Math.min(36, large() / 2 / E.d)}" y="60" width="${Math.min(72, large() / E.d)}" height="${H - 62}" fill="transparent"/><path d="M${x} ${bord ? 118 : 124} V${bord ? 162 : 156}" stroke="${O}" stroke-width="5"/><circle cx="${x}" cy="140" r="11" fill="#fff" stroke="${O}" stroke-width="4"/></g>`; }).join('')}
    <g font-family="Baloo 2" font-weight="800" fill="${O}" text-anchor="middle"><text x="${X(0)}" y="188" font-size="26">0</text><text x="${X(1)}" y="188" font-size="26">1</text><text x="${X(0) - 30}" y="206" font-size="16" text-anchor="start">impossible</text><text x="${X(1) + 30}" y="206" font-size="16" text-anchor="end">certain</text></g>
    <image class="ov-marcheur" href="img/oeufs/trice-marche.png" x="-46" y="42" width="92" height="76" style="transform:translateX(${X(ou)}px)"/></svg>`;

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'ov-stage', titre: 'La balade de 0 à 1', bouton: '🐾 Partir en balade', titreFin: 'Belle promenade !', unite: ['étape réussie', 'étapes réussies'],
      consigne: 'Touche la graduation où Coquille doit aller.',
      regles: ['Le sentier va de <strong>0</strong> (impossible) à <strong>1</strong> (certain). Il est partagé en parts égales.', 'Lis l’événement, trouve sa <strong>probabilité</strong> et touche la bonne graduation : Coquille ira s’y promener.'],
      tour(api) {
        if (!sac.length) sac = [...shuffle(['fraction', 'demi', 'de', 'extreme']), ...shuffle(['nid', 'nid', 'pourcent', 'fraction'])];
        const E = tirer(sac.pop()), zone = h('div', { class: 'ov-zone' });
        let essais = 0, fait = false, ou = 0;
        zone.innerHTML = sentier(E, 0);
        /* Coquille marche jusqu'à la graduation i */
        const aller = (i, marques) => { const x0 = X(ou); ou = i / E.d; zone.innerHTML = sentier(E, ou, marques); const m = zone.querySelector('.ov-marcheur'); if (m.animate) m.animate([{ transform: `translateX(${x0}px)` }, { transform: `translateX(${X(ou)}px)` }], { duration: 700, easing: 'ease-in-out' }); };
        const jouer = i => {
          if (fait || api.fini()) return;
          const ok = i === E.k;
          if (!ok && !essais++) { aller(i, { ko: i }); return api.essai(`Le sentier est partagé en ${E.d} parts égales. ${i < E.k ? 'Cet événement est plus probable que cela.' : 'Cet événement est moins probable que cela.'}`); }
          fait = true; aller(E.k, { ok: E.k, ko: ok ? null : i }); zone.classList.add('ov-fini');
          ok ? api.bon(E.why) : api.faux(E.why);
          api.continuer();
        };
        const cible = e => { const g = e.target.closest('[data-i]'); return g && +g.dataset.i; };
        zone.addEventListener('click', e => { const i = cible(e); if (i != null) jouer(i); });
        zone.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const i = cible(e); if (i != null) { e.preventDefault(); jouer(i); } });
        api.stage.replaceChildren(h('div', { class: 'ov-ligne' }, E.dessin ? h('div', { class: 'ov-petit-nid', html: E.dessin }) : h('img', { class: 'ov-perso', src: 'img/oeufs/trice-dort.png', alt: '' }), h('div', { class: 'ov-question', html: E.q })), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['ov-balade'] = mount;
  Object.assign(MJ.GAMES['ov-balade'], { tirer });   // pour les vérifications
})(window.MJ);
