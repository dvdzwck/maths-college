/* Mini-jeu « Le tapis du salon » (4e · probabilités, partie II : probabilité et aires).
   Un fantôme maladroit traverse le plafond et tombe au hasard sur une des 100 dalles du parquet (10 × 10). On déroule un tapis
   pour que la probabilité de tomber dessus soit celle demandée : plusieurs tapis conviennent (3 × 8 ou 4 × 6 pour 0,24).
   Puis 20 fantômes tombent pour de vrai. Jeu de réflexion : 8 salons, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound, frac } = MJ.U;
  const AIRES = [10, 12, 15, 16, 18, 20, 24, 28, 30, 32, 35, 36, 40, 42, 45, 48, 50, 54, 60, 70, 80], FRACTIONS = [[1, 4, 25], [1, 5, 20], [1, 10, 10], [2, 5, 40], [1, 2, 50], [3, 10, 30], [3, 5, 60]];
  const RECT = a => { const L = []; for (let l = 1; l <= 10; l++) if (a % l === 0 && a / l <= 10) L.push([l, a / l]); return L; };

  function tirer(type) {
    const { nb } = MJ.Proba, { pc } = MJ.Manoir;
    if (type === 'fraction') { const [k, n, a] = pick(FRACTIONS); return { aire: a, but: `P(sur le tapis) = ${frac(k, n)}`, why: `${frac(k, n)} = ${frac(a, 100)}` }; }
    const a = pick(AIRES);
    if (type === 'contraire') return { aire: a, but: `P(à côté du tapis) = ${pick([nb(1 - a / 100), pc(100 - a, 100)])}`, why: `P(sur le tapis) = 1 − ${nb(1 - a / 100)} = ${nb(a / 100)} = ${frac(a, 100)}` };
    return { aire: a, but: `P(sur le tapis) = ${type === 'pourcent' ? pc(a, 100) : nb(a / 100)}`, why: `${type === 'pourcent' ? pc(a, 100) : nb(a / 100)} = ${frac(a, 100)}` };
  }

  function mount(root, { scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mah-stage', titre: 'Le tapis du salon', bouton: '🧶 Dérouler le tapis', unite: ['tapis réussi', 'tapis réussis'], titreFin: 'Les fantômes atterrissent en douceur\u00a0!',
      consigne: 'Touche une dalle : le tapis se déroule du coin jusqu’à elle.',
      regles: ['Des fantômes traversent le plafond et tombent <strong>au hasard</strong> sur une des <strong>100 dalles</strong> du parquet.', 'Déroule un tapis rectangulaire pour obtenir exactement la probabilité demandée. Plusieurs tapis peuvent convenir !'],
      tour(api) {
        const { parquet, echo } = MJ.Manoir, { nb } = MJ.Proba;
        if (!sac.length) sac = [...shuffle(['fraction', 'contraire', 'pourcent', 'decimal', 'contraire', 'fraction']), 'pourcent', 'decimal'];
        const E = tirer(sac.pop()); let l = 2, H = 2, essais = 0, fait = false;
        const zone = h('div', { class: 'mah-sol' }), taille = h('p', { class: 'mah-taille', 'aria-live': 'polite' }), sortie = h('p', { class: 'mah-sortie', 'aria-live': 'polite' });
        const dessiner = chutes => { zone.innerHTML = parquet(l, H, { chutes }); taille.innerHTML = `Tapis : <b>${l} × ${H}</b> dalles`; };
        const regler = (a, b) => { if (fait || api.fini()) return; a = Math.max(1, Math.min(10, a)); b = Math.max(1, Math.min(10, b)); if (a === l && b === H) return; l = a; H = b; dessiner(); };
        const viser = e => { const r = zone.firstChild.getBoundingClientRect(), c = x => Math.floor((x * 308 - 4) / 30) + 1; regler(c((e.clientX - r.left) / r.width), c((e.clientY - r.top) / r.height)); };
        let tient = false;
        zone.addEventListener('pointerdown', e => { if (fait) return; tient = true; e.preventDefault(); zone.setPointerCapture(e.pointerId); viser(e); sound('flip'); });
        zone.addEventListener('pointermove', e => { if (tient) viser(e); });
        ['pointerup', 'pointercancel'].forEach(t => zone.addEventListener(t, () => { tient = false; }));
        const pas = (nom, f) => h('div', { class: 'mah-ligne' }, h('button', { type: 'button', class: 'fo-rep mah-pas', 'aria-label': `${nom} : moins 1`, onclick: () => f(-1) }, '−'), h('span', {}, nom), h('button', { type: 'button', class: 'fo-rep mah-pas', 'aria-label': `${nom} : plus 1`, onclick: () => f(1) }, '+'));
        const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fait || api.fini()) return;
          const a = l * H, ok = a === E.aire;
          if (!ok && !essais++) return api.essai(`Ton tapis couvre ${l} × ${H} = ${a} dalle${a > 1 ? 's' : ''} sur 100 : P(sur le tapis) = ${nb(a / 100)}.`);
          fait = true;
          if (!ok) [l, H] = pick(RECT(E.aire));
          const autres = RECT(E.aire).filter(([x, y]) => x <= y && !(Math.min(l, H) === x)).map(([x, y]) => `${x} × ${y}`);
          (ok ? api.bon : api.faux)(`${E.why}, donc ${E.aire} dalles, par exemple ${l} × ${H}${autres.length ? ` (ou ${autres.join(', ')})` : ''}.`);
          reglage.remove();
          const chutes = []; let sur = 0;
          for (let k = 1; k <= 20; k++) api.plus(70 * k, () => {
            const p = [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10)]; chutes.push(p); if (p[0] < l && p[1] < H) sur++;
            dessiner(chutes); sortie.innerHTML = `Chutes sur le tapis : <b>${sur}</b> sur ${k}${k === 20 ? `. Fréquence : <b>${nb(sur / 20)}</b>, probabilité : <b>${nb(E.aire / 100)}</b>. 20 chutes, c’est peu : elles peuvent être assez différentes.` : ''}`;
          });
          dessiner(chutes); api.continuer();
        } }, 'Laisser tomber les fantômes');
        const reglage = h('div', { class: 'mah-reglage' }, pas('largeur', d => regler(l + d, H)), pas('hauteur', d => regler(l, H + d)), valider);
        dessiner();
        api.stage.replaceChildren(h('p', { class: 'mah-question', html: E.but }), h('div', { class: 'mah-duo' }, zone, h('div', { class: 'mah-cote' }, taille, reglage, sortie, echo(api))));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-tapis'] = mount;
  Object.assign(mount, { tirer, RECT });   // pour les vérifications
})(window.MJ);
