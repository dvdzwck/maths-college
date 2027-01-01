/* La vague de crue, en direct : à chaque palier, l’eau entre avec un débit annoncé ; il faut ouvrir les vannes dont la somme des débits est égale.
   10, 20, 40 et 80 m³/s : chaque total de 10 à 150 s’obtient d’une seule façon. Trop d’eau ou pas assez : le lac bouge, mais la partie continue toujours.
   E.vague(n, fin) ouvre le pupitre de la vague n (1 à 3) ; fin() est appelée quand tous les paliers sont tenus. */
(function (MJ) {
  const E = MJ.Escape, U = MJ.U, { h } = U, { R, P, L, T, ci, im, serie } = E;
  const VANNES = [['Vanne de crête', 10], ['Vidange', 20], ['Turbines', 40], ['Évacuateur', 80]];
  const NB = { 1: 2, 2: 3, 3: 4 }, TENIR = 2.4, HAUT = 78, BAS = 372; // le lac se dessine entre ces deux hauteurs
  const nb = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  const paliers = n => { const r = E.hasard(E.etat().mission * 31 + n * 977);
    if (n === 1) return [[10, 0], [30, 0], [20, 0]];
    if (n === 2) { const t = r.melange([30, 50, 60]); return [[t[0], 0], [t[1], 1], [t[2], 0], [70, 1]]; }
    const t = r.melange([90, 100, 110, 120, 130]); return [[t[0], 0], [t[1], 1], [t[2], 0], [t[3], 1], [150, 0]]; };

  const dessin = (n, V) => `<svg viewBox="0 0 960 430" preserveAspectRatio="xMidYMid slice" class="fig coupe" role="img" aria-label="Coupe du barrage : le lac à gauche, les vannes, la vallée à droite">${E.defs}
    ${R(0, 0, 960, 430, 0, 'url(#g-ciel)')}${im('monts', 0, -120, 960, 640, 'opacity=".5"')}${P('M0 250L90 150 190 220 300 130 430 240V430H0Z', 'url(#g-mont)')}${P('M600 250L720 190 820 240 960 170V430H600Z', 'url(#g-mont)')}
    <g class="flash">${E.eclair(300, 10, .6, '')}${E.eclair(760, 0, .5, '')}</g>
    <g class="pluie" opacity=".8">${R(-60, -180, 1080, 700, 0, 'url(#m-pluie)')}</g>
    <path class="eau" fill="url(#g-lac)"/><path class="peau" fill="none" stroke="#dff2fb" stroke-width="5"/>
    <g class="deferle" opacity="0">${P('M0 60Q50 -40 130 -34Q176 -28 160 6Q136 -14 112 4Q92 24 120 60Z', '#3d86a8', 'stroke="#e6f6ff" stroke-width="5"')}</g>
    ${L('M0 78H476', '#ff6b57', 3, 'stroke-dasharray="14 9"')}${T(92, 68, 'niveau maximum', 19, '#ffb3a6')}${L('M0 346H430', '#ffc247', 3, 'stroke-dasharray="14 9"')}${T(92, 368, 'niveau minimum', 19, '#ffdf9a')}
    ${P('M470 58H540V92L640 400H420Q470 250 470 58Z', 'url(#m-beton)', 'stroke="#0b1118" stroke-width="5"')}${P('M462 44H552V62H462Z', '#73848f', 'stroke="#0b1118" stroke-width="4"')}
    ${P('M0 400H960V430H0Z', '#16242e')}${P('M600 400Q780 386 960 396V430H600Z', '#2f6f8f')}
    ${[[118, 70], [300, 34], [352, 44], [84, 96]].map(([y, e], i) => i >= V.length ? '' : `<g class="sortie" data-v="${i}" opacity="0">${L(`M456 ${y}H${550 + (y - 90) * .32}`, '#9fd6ee', 9 + i * 3)}<g class="jet">${P(`M${548 + (y - 90) * .32} ${y - 6 - i * 2}q${60 + e} 6 ${80 + e * 1.3} ${396 - y}h-${40 + i * 12}q-10 ${-(396 - y) * .7} -${40 + e} ${-(396 - y) * .84}z`, 'url(#g-jet)')}</g></g>${ci(506 + (y - 90) * .1, y, 11, '#26333e', 'stroke="#0b1118" stroke-width="3"')}`).join('')}
    ${R(850, 352, 44, 40, 3, '#d8a95a', 'stroke="#0b1118" stroke-width="3"')}${P('M842 354l30 -26 30 26z', '#8a3b2a', 'stroke="#0b1118" stroke-width="3"')}${im('castor', 482, -16, 52, 62)}
    <g class="debord" opacity="0">${P('M462 44q60 -26 96 20q70 120 110 340h-60q-30 -200 -76 -300z', 'url(#g-jet)')}</g></svg>`;

  E.vague = function (n, fin) {
    const V = VANNES.slice(0, NB[n]), Q = paliers(n), ouv = V.map(() => false); let i = -1, niv = 50, tenu = 0, attente = 0, avant = 0, fini = false, t0 = 0, ecart = 0;
    const svg = h('div', { class: 'figure', html: dessin(n, V) }), entre = h('b', {}), etat = h('p', { class: 'etat', role: 'status' }), pas = h('div', { class: 'paliers' }, ...Q.map(() => h('i', {}))), rond = h('i', { class: 'tenu' });
    const sort = h('b', {}), somme = () => V.reduce((s, v, j) => s + (ouv[j] ? v[1] : 0), 0);
    const B = V.map(([nom, d], j) => h('button', { class: 'vanne', type: 'button', 'aria-pressed': 'false', onclick: () => { if (fini) return; ouv[j] = !ouv[j]; B[j].setAttribute('aria-pressed', String(ouv[j])); E.bruitage(ouv[j] ? 'vanne' : 'ferme'); svg.querySelector(`[data-v="${j}"]`).setAttribute('opacity', ouv[j] ? 1 : 0); peindre(); } }, h('span', {}, nom), h('b', {}, d + ' m³/s'), h('em', {}, '')));
    const go = h('button', { class: 'btn', type: 'button', onclick: () => { go.remove(); E.enVague = n; E.bruitage('sirene'); E.ambiance(); suivant(); avant = performance.now(); requestAnimationFrame(battre); B[0].focus({ preventScroll: true }); } }, 'Je suis au pupitre !');
    const q = s => svg.querySelector(s), calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const peindre = () => { B.forEach((b, j) => { b.lastChild.textContent = ouv[j] ? 'ouverte' : 'fermée'; }); sort.textContent = n === 1 ? somme() + ' m³/s' : 'à toi de calculer'; };
    const suivant = () => { i++; if (i >= Q.length) return gagne(); [...pas.children].forEach((e, j) => { e.className = j < i ? 'ok' : j === i ? 'ici' : ''; }); const [d, litres] = Q[i]; entre.textContent = litres ? nb(d * 1000) + ' L/s' : d + ' m³/s'; attente = 1.1; tenu = 0;
      if (i) E.bruitage('palier'); const g = q('.deferle'); if (!calme) g.animate([{ transform: `translate(-190px,${hauteur() - 50}px)`, opacity: 1 }, { transform: `translate(310px,${hauteur() - 54}px)`, opacity: 1, offset: .9 }, { transform: `translate(330px,${hauteur() - 20}px)`, opacity: 0 }], { duration: 1300, easing: 'ease-in' }); };
    const hauteur = () => BAS - 26 + (HAUT - BAS + 26) * niv / 100;
    const gagne = () => { fini = true; [...pas.children].forEach(e => { e.className = 'ok'; }); E.bruitage('gagnee'); etat.className = 'etat bien'; etat.textContent = ['', 'Première vague absorbée ! Le barrage n’a pas bougé.', 'Deuxième vague absorbée ! Bravo, mais la plus haute arrive.', 'La grande vague est passée !'][n]; const b = h('button', { class: 'btn', type: 'button', onclick: () => { E.fermer(); E.enVague = 0; fin(); } }, 'Continuer'); corps.append(b); b.focus(); };
    const incident = haut => { E.perdre(20); E.bruitage('deborde'); niv = haut ? 62 : 38; attente = 1.4; const d = q('.debord'); if (haut && !calme) d.animate([{ opacity: 1 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 1600 }); etat.className = 'etat non'; etat.textContent = haut ? 'L’eau passe par-dessus la crête ! Il faut ouvrir davantage.' : 'Le lac est trop bas, les turbines aspirent de l’air ! Ferme des vannes.'; };
    const battre = t => {
      if (!corps.isConnected) { if (!fini) { E.enVague = 0; E.ambiance(); E.dire('La vague est toujours là ! Reviens vite au pupitre.'); } return; }
      const dt = Math.min(.05, Math.max(0, (t - avant) / 1000)); avant = t; t0 += dt; const d = Q[Math.min(i, Q.length - 1)][0] - somme();
      if (fini) ecart = 0; else if (attente > 0) attente -= dt; else if (d === 0) { tenu += dt; niv += (50 - niv) * dt * .8; etat.className = 'etat bien'; etat.textContent = 'Équilibre ! Tiens bon…'; if (tenu >= TENIR) suivant(); }
      else { tenu = 0; niv += Math.sign(d) * Math.min(50, 18 + Math.abs(d) * .5) * .085 * dt * 2; etat.className = 'etat'; etat.textContent = d > 0 ? 'Il entre plus d’eau qu’il n’en sort : le lac monte.' : 'Il sort plus d’eau qu’il n’en entre : le lac descend.'; if (niv >= 100) incident(true); else if (niv <= 0) incident(false); }
      ecart += ((d === 0 ? 3 : 9) - ecart) * dt * 2; rond.style.width = Math.min(100, tenu / TENIR * 100) + '%';
      const y = hauteur(), pts = Array.from({ length: 25 }, (_, k) => { const x = k * 20; return `${x} ${(y + Math.sin(x / 46 + t0 * 3) * ecart + Math.sin(x / 19 - t0 * 4.4) * ecart * .35).toFixed(1)}`; }).join('L');
      q('.eau').setAttribute('d', `M${pts}V400H0Z`); q('.peau').setAttribute('d', `M${pts}`); q('.flash').style.opacity = !calme && !fini && (t0 % 5.3 < .09 || (t0 % 5.3 > .18 && t0 % 5.3 < .26)) ? 1 : 0;
      svg.classList.toggle('danger', niv > 82 || niv < 18); requestAnimationFrame(battre);
    };
    const corps = h('div', { class: 'corps vague' }, h('p', { class: 'consigne' }, n === 1 ? 'Pour que le lac ne déborde pas, il doit sortir autant d’eau qu’il en entre. Ouvre les bonnes vannes, puis tiens l’équilibre.' : n === 2 ? 'Les turbines sont prêtes. Additionne les débits de tête. Attention : 1 m³ = 1 000 L.' : 'La grande vague ! Les quatre vannes sont à toi. Commence par la plus grosse qui convient, puis complète.'),
      svg, h('div', { class: 'debits' }, h('div', { class: 'entre' }, h('span', {}, 'Il entre'), entre), h('div', { class: 'tenir' }, h('span', {}, 'Équilibre'), h('div', { class: 'barre-tenu' }, rond), pas), h('div', { class: 'sort' }, h('span', {}, 'Il sort'), sort)), etat, h('div', { class: 'vannes' }, ...B), go);
    entre.textContent = '…'; peindre(); E.fenetre(['', 'La première vague', 'La deuxième vague', 'La grande vague'][n], 'Pupitre des vannes, en direct', corps, 'e-vague');
    const y = hauteur(); q('.eau').setAttribute('d', `M0 ${y}H480V400H0Z`); q('.peau').setAttribute('d', `M0 ${y}H480`); q('.flash').style.opacity = 0; go.focus({ preventScroll: true });
    E.vagueTest = () => ({ cible: i < 0 || fini ? null : Q[i][0], ouv, B, fini, V }); // lu par les essais automatiques
  };
})(window.MJ);
