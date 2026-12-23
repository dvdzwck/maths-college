/* Mini-jeu « La chasse aux puces » (5e · nombres décimaux, partie IV : se repérer dans le plan).
   Des puces sautent sur un repère ; la véto annonce des coordonnées, il faut toucher la bonne puce.
   La puce aux coordonnées inversées est toujours là. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, rand, shuffle } = MJ.U;
  const { plan, cpl } = MJ.Vet;
  const N = 6;
  const REP = { xmax: N, ymax: N, loin: true, classe: 'vet-pelage' };

  function epreuve() {
    let x, y; do { x = rand(0, N); y = rand(0, N); } while (x === y);
    const vus = new Set(), P = [], ajoute = (a, b) => { const c = `${a};${b}`; if (a < 0 || b < 0 || a > N || b > N || vus.has(c)) return; vus.add(c); P.push({ x: a, y: b, bon: a === x && b === y }); };
    ajoute(x, y); ajoute(y, x); ajoute(x, rand(0, N)); ajoute(rand(0, N), y);
    while (P.length < 8) ajoute(rand(0, N), rand(0, N));
    const L = [cpl(x, y), cpl(x, y), `abscisse ${x}, ordonnée ${y}`, `ordonnée ${y}, abscisse ${x}`];
    if (!x) L.push(`sur l’axe des ordonnées, ordonnée ${y}`);
    if (!y) L.push(`sur l’axe des abscisses, abscisse ${x}`);
    return { x, y, P: shuffle(P), q: (!x || !y) && Math.random() < .5 ? L[L.length - 1] : pick(L) };
  }

  function mount(root, { art, scoreId, backHref }) {
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'vet-stage', titre: 'La chasse aux puces', bouton: '🔍 À la chasse !', titreTemps: 'Biscuit ne se gratte plus !',
      consigne: 'Touche la puce qui a les bonnes coordonnées.', unite: ['puce attrapée', 'puces attrapées'], seuils: [8, 15],
      regles: ['Biscuit se gratte ! La véto annonce des <strong>coordonnées</strong> : touche vite la bonne puce.', `Ne confonds pas ${cpl(2, 5)} et ${cpl(5, 2)} : l’abscisse d’abord !`],
      tour(api) {
        const E = epreuve(); let fait = false;
        const zone = h('div', { class: 'vet-chasse', html: plan({ ...REP, fond: `<image href="${art.img.chiot}" x="60" y="30" width="230" height="262" opacity=".3"/>` }) });
        const vb = zone.firstElementChild.viewBox.baseVal;
        const puces = E.P.map(p => {
          const b = h('button', { class: 'vet-puce', type: 'button', 'aria-label': 'Puce', html: art.puce, style: `left:${(36 + p.x * 46) / vb.width * 100}%;top:${(26 + (N - p.y) * 46) / vb.height * 100}%` });
          b.addEventListener('click', () => {
            if (fait || api.fini()) return;
            fait = true;
            puces[E.P.findIndex(q => q.bon)].classList.add('vet-ok');
            const why = `Abscisse ${E.x}, ordonnée ${E.y} : ${cpl(E.x, E.y)}.`;
            if (p.bon) { b.classList.add('vet-saute'); api.bon(why); }
            else { b.classList.add('vet-ko'); api.faux(p.x === E.y && p.y === E.x ? `Tu as touché ${cpl(p.x, p.y)} : les coordonnées sont inversées !` : `Tu as touché ${cpl(p.x, p.y)}. La bonne puce est en vert.`); }
            api.suivant(p.bon ? 550 : 2200);
          });
          return b;
        });
        zone.append(...puces);
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, 'Attrape la puce'), h('strong', { html: E.q })), zone);
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vet-puces'] = mount;
  MJ.GAMES['vet-puces'].epreuve = epreuve;   // pour les vérifications
})(window.MJ);
