/* Mini-jeu « Le gardien du temple » (4e · Pyramides, cônes et volumes, partie I).
   Le gardien de pierre demande le nombre de faces, de sommets ou d'arêtes d'une pyramide. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const QUOI = ['faces', 'sommets', 'arêtes'];
  function tirer(rang) {
    const n = rang < 3 ? pick([3, 4, 5]) : rang < 7 ? pick([3, 4, 5, 6, 8]) : pick([4, 5, 6, 7, 8, 10, 12, 20]), q = pick(QUOI), envers = rang > 4 && n < 13 && Math.random() < .3;
    const x = q === 'arêtes' ? 2 * n : n + 1, bon = envers ? n : x;
    const why = q === 'faces' ? `${n} triangles et la base : ${n + 1} faces.` : q === 'sommets' ? `${n} sommets à la base et le sommet du haut : ${n + 1}.` : `${n} arêtes à la base et ${n} qui montent : ${2 * n}.`;
    const faux = [...new Set(envers ? [n + 1, n - 1, 2 * n, x, n + 2] : [n, n + 1, 2 * n, 2 * n + 1, n + 2, 3 * n])].filter(z => z !== bon && z > 2);
    return { n, q, envers, x, bon, why, rep: shuffle([bon, ...shuffle(faux).slice(0, 3)]).sort((a, b) => a - b) };
  }
  function mount(root, { art, scoreId, backHref }) {
    const { pyramide, ADJ } = MJ.Ile;
    let rang = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'iv-stage', titre: 'Le gardien du temple', bouton: '🗿 Affronter le gardien', titreTemps: 'Le gardien se rendort !', unite: ['porte ouverte', 'portes ouvertes'], seuils: [8, 15],
      consigne: 'Compte aussi ce qui est caché derrière.',
      regles: ['Le gardien de pierre te montre une pyramide. Combien a-t-elle de <strong>faces</strong>, de <strong>sommets</strong> ou d’<strong>arêtes</strong> ?', 'Réponds vite : la porte du temple ne reste pas ouverte longtemps !'],
      tour(api) {
        const T = tirer(rang++), base = T.n > 8 ? `à ${T.n} côtés` : ADJ[T.n];
        const fig = T.envers ? '' : T.n > 8 ? `<p class="iv-enigme">Base : un polygone à <strong>${T.n} côtés</strong></p>` : pyramide(T.n === 4 ? { a: 1, b: 1, sansHauteur: true, px: 120 } : { n: T.n, sansHauteur: true });
        const q = T.envers ? `Ma pyramide a <strong>${T.x} ${T.q}</strong>. Combien sa base a-t-elle de côtés&nbsp;?` : `Pyramide à base ${T.n > 8 ? '' : `<strong>${base}</strong> `}${T.n > 8 ? base : ''} : combien d${T.q === 'arêtes' ? '’' : 'e '}<strong>${T.q}</strong>&nbsp;?`;
        const choix = MJ.Explo.choix(T.rep.map(x => ({ html: String(x), bon: x === T.bon })), ok => { ok ? api.bon(T.why) : api.faux(T.why); api.suivant(ok ? 750 : 2300); }, 'iv-quatre');
        const g = h('div', { class: 'iv-temple' }, h('img', { class: 'iv-statue', src: art.img.gardien, alt: 'Le gardien de pierre' }), h('div', { class: 'iv-parole', html: `<p>${q}</p>${fig}` }));
        api.stage.replaceChildren(g, choix);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['iv-gardien'] = mount;
  MJ.GAMES['iv-gardien'].tirer = tirer;   // pour les vérifications
})(window.MJ);
