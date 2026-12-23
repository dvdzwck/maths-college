/* Mini-jeu « Les cous de girafes » (5e · statistiques, partie II : diagramme en barres).
   Chaque girafe est une barre du diagramme : l'élève étire les cous jusqu'à la bonne hauteur, en lisant l'échelle.
   Les données sont un tableau d'effectifs, un effectif total avec un effectif manquant, ou des fréquences. Série de 6, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { fr, pc, somme } = MJ.Stat, { ANIM, animaux, tab, barres, geoB, distinctes } = MJ.Safari;
  const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi'];

  /* { labels, vals, pas (graduation), cran (pas du réglage), max, regle: indices à régler, donnees: HTML, why } */
  function epreuve(num = 0) {
    const mode = ['tab', 'tab', 'demi', 'total', 'freq', pick(['total', 'freq'])][num % 6];
    if (mode === 'freq') {
      const [N, pas] = pick([[20, 2], [40, 4], [50, 5]]), u = N / 10, A = animaux(3).map(a => ANIM[a][0]), vals = distinctes(N, 3, u);
      return { labels: A, vals, pas, cran: pas, max: 10 * pas > N ? N : Math.max(...vals) + pas, regle: [0, 1, 2], axe: 'nombre d’animaux',
        donnees: `<p class="sf-q">Suri a photographié <strong>${N} animaux</strong>.</p>${tab([['Animal', ...A], ['Fréquence', ...vals.map(v => pc(100 * v / N))]])}`,
        why: vals.map(v => `${pc(100 * v / N)} de ${N} = ${v}`).join(' ; ') + '.' };
    }
    const semaine = Math.random() < .5, labels = semaine ? JOURS : animaux(4).map(a => ANIM[a][0]), pas = mode === 'demi' ? pick([2, 10, 20]) : pick([2, 5, 10]), cran = mode === 'demi' ? pas / 2 : pas;
    let vals; do { vals = shuffle([1, 2, 3, 4, 5, 6]).slice(0, 4).map(k => k * pas); if (mode === 'demi') { vals[0] -= cran; vals[1] -= cran; vals = shuffle(vals); } } while (new Set(vals).size < 4);
    const nom = semaine ? 'Jour' : 'Animal', base = { labels, vals, pas, cran, max: 6 * pas, axe: 'nombre de photos' };
    if (mode === 'total') {
      const i = rand(0, 3), S = somme(vals);
      return { ...base, regle: [i], donnees: `<p class="sf-q">Suri a pris <strong>${S} photos</strong> en tout. Lis les autres barres, puis règle la girafe « ${labels[i]} ».</p>`,
        why: `${S} − ${vals.filter((_, j) => j !== i).join(' − ')} = ${vals[i]}.` };
    }
    return { ...base, regle: mode === 'demi' ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]).slice(0, 3), donnees: tab([[nom, ...labels], ['Photos', ...vals]]), why: `Une graduation représente ${pas} photos${mode === 'demi' ? `, donc une demi-graduation en représente ${cran}` : ''}.` };
  }

  function mount(root, { scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'sf-stage', titre: 'Les cous de girafes', bouton: '🦒 À vos cous !', unite: ['diagramme juste', 'diagrammes justes'], titreFin: 'Les girafes sont à la bonne taille !',
      consigne: 'Touche une colonne claire à la bonne hauteur, ou utilise les boutons + et −.',
      regles: ['Dans ce diagramme en barres, les barres sont des <strong>cous de girafes</strong> ! Étire chaque cou jusqu’au bon effectif.',
        'Regarde bien l’échelle : une graduation ne vaut pas toujours 1. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(num++), v = E.vals.map((x, i) => (E.regle.includes(i) ? 0 : x)), larg = 96;
        let essais = 0, fini = false;
        const zone = h('div', { class: 'sf-toile' });
        const opt = () => ({ ...E, vals: v, larg, girafes: true, regle: fini ? null : E.regle });
        const dessine = () => { zone.innerHTML = barres(opt()); boutons.querySelectorAll('output').forEach(o => { o.textContent = fr(v[o.dataset.i]); }); };
        const regler = (i, x) => { if (fini || api.fini()) return; v[i] = Math.max(0, Math.min(E.max, Math.round(x / E.cran) * E.cran)); dessine(); };
        const lire = e => {
          const svg = zone.firstElementChild, vb = svg.viewBox.baseVal, r = svg.getBoundingClientRect(), G = geoB(opt());
          const x = (e.clientX - r.left) / r.width * vb.width, y = vb.y + (e.clientY - r.top) / r.height * vb.height;
          return { i: Math.floor((x - G.x0) / G.cw), val: (G.y0 - y) / G.H * E.max };
        };
        let prise = -1;
        zone.addEventListener('pointerdown', e => { const p = lire(e); if (!E.regle.includes(p.i)) return; e.preventDefault(); prise = p.i; zone.setPointerCapture(e.pointerId); regler(prise, p.val); });
        zone.addEventListener('pointermove', e => { if (prise >= 0 && zone.hasPointerCapture(e.pointerId)) regler(prise, lire(e).val); });
        zone.addEventListener('pointerup', () => { prise = -1; });
        const boutons = h('div', { class: 'sf-reglages' }, E.regle.slice().sort().map(i => h('div', { class: 'sf-reglage' }, h('span', {}, E.labels[i]),
          h('button', { class: 'sf-pas', type: 'button', 'aria-label': `Raccourcir : ${E.labels[i]}`, onclick: () => regler(i, v[i] - E.cran) }, '−'),
          h('output', { 'data-i': i, class: 'sf-cache' }, '0'),
          h('button', { class: 'sf-pas', type: 'button', 'aria-label': `Étirer : ${E.labels[i]}`, onclick: () => regler(i, v[i] + E.cran) }, '+'))));
        const bas = h('div', { class: 'sf-zone' }, boutons, h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || api.fini()) return;
          const faux = E.regle.filter(i => Math.abs(v[i] - E.vals[i]) > 1e-9);
          if (faux.length && !essais++) return api.essai(`À revoir : ${faux.map(i => E.labels[i]).join(', ')}. Combien représente une graduation ?`);
          fini = true; bas.remove(); E.vals.forEach((x, i) => { v[i] = x; }); dessine();
          if (faux.length) api.faux(`${E.why} Voici le bon diagramme.`); else api.bon(E.why);
          api.continuer();
        } }, 'Valider'));
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'sf-atelier' }, h('div', { class: 'sf-donnees', html: E.donnees }), zone), bas);
        dessine();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sf-girafes'] = mount;
  MJ.GAMES['sf-girafes'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
