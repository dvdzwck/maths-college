/* Décors du « Secret de la pyramide » (1600 × 900) : photos et dessins CC0 d’OpenGameArt et d’Openclipart (img/pyramide, img/egypte,
   crédits dans js/art/pyramide.js), assemblés et éclairés en SVG. Les objets (OB) sont répartis dans les salles (D) ; E.plan dessine la coupe de la pyramide, qui se découvre au fil de l’exploration. */
(function (MJ) {
  const E = MJ.Escape;
  const IMG = E.IMG = {
    mur: '../../img/pyramide/mur.jpg', dalles: '../../img/pyramide/dalles.jpg', fresque: '../../img/pyramide/fresque.jpg', dunes: '../../img/pyramide/dunes.jpg', sarcophage: '../../img/pyramide/sarcophage.png', ankh: '../../img/pyramide/ankh.png',
    scarabee: '../../img/pyramide/scarabee.png', or: '../../img/pyramide/scarabee-or.png', aile: '../../img/pyramide/aile.png', anubis: '../../img/pyramide/anubis.png', papyrus: '../../img/pyramide/papyrus.png', rouleau: '../../img/pyramide/rouleau.png',
    oeil: '../../img/pyramide/oeil.png', chapiteau: '../../img/pyramide/chapiteau.png', signes: '../../img/pyramide/hieroglyphes.png',
    zelie: '../../img/egypte/aventuriere.png', scribe: '../../img/egypte/scribe.png', palmier: '../../img/egypte/palmier.png', masque: '../../img/egypte/masque.png'
  };
  // images gardées en mémoire : elles s’affichent sans clignoter quand la salle est redessinée
  E.reserve = Object.values(IMG).map(u => { const i = new Image(); i.src = u; return i; });
  const C = E.COUL = { nuit: '#1a1008', trait: '#2a180b', ombre: '#4a2f18', pierre: '#c79a5f', clair: '#ecd2a0', creme: '#fdf0cf', or: '#f2b84b', bleu: '#4fc4c0', lapis: '#24509a', rouge: '#d9563f', vert: '#8fd694', brun: '#7a4e28' };
  const T = (x, y, t, s = 26, c = '#fff', plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const R = (x, y, w, h, r, f, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${plus}/>`;
  const ci = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const P = (d, f, plus = '') => `<path d="${d}" fill="${f}" ${plus}/>`;
  const L = (d, c, w, plus = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${plus}/>`;
  const im = E.im = (n, x, y, w, h = w, plus = '') => `<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${h}" ${plus}/>`;
  const photo = E.photo = (n, x, y, w, h, plus = '') => im(n, x, y, w, h, 'preserveAspectRatio="xMidYMid slice" ' + plus);
  const Z = (z, nom, [x, y, w, h], g) => `<g data-z="${z}" role="button" tabindex="0" aria-label="${nom}">${g}<rect class="cible" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/></g>`;
  const signes = (x, y, w, h, ligne = 0, plus = '') => `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${ligne === 1 ? 2 : 34} ${1 + ligne * 33} ${Math.min(226, 30 * w / h).toFixed(0)} 30" preserveAspectRatio="xMidYMid slice" ${plus}><image href="${IMG.signes}" width="263" height="131"/></svg>`;
  const deco = g => `<g pointer-events="none">${g}</g>`;
  const serie = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  const defs = `<defs>
    <linearGradient id="gCol" x1="0" x2="1"><stop offset="0" stop-color="#5d3c1e"/><stop offset=".3" stop-color="#e0b67a"/><stop offset=".55" stop-color="#c79a5f"/><stop offset="1" stop-color="#4a2d15"/></linearGradient>
    <linearGradient id="gPierre" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2bb80"/><stop offset="1" stop-color="#a87a45"/></linearGradient>
    <linearGradient id="gOr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe39a"/><stop offset=".5" stop-color="#e9ae3c"/><stop offset="1" stop-color="#a8701c"/></linearGradient>
    <linearGradient id="gBois" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a38"/><stop offset="1" stop-color="#6b4220"/></linearGradient>
    <linearGradient id="gSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a0f06" stop-opacity=".6"/><stop offset="1" stop-color="#1a0f06" stop-opacity="0"/></linearGradient>
    <linearGradient id="gHaut" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#120a04" stop-opacity=".85"/><stop offset=".45" stop-color="#120a04" stop-opacity="0"/><stop offset=".85" stop-color="#120a04" stop-opacity="0"/><stop offset="1" stop-color="#120a04" stop-opacity=".55"/></linearGradient>
    <linearGradient id="gCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0c1746"/><stop offset="1" stop-color="#2b4a9c"/></linearGradient>
    <linearGradient id="gEau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58d3d0"/><stop offset="1" stop-color="#17628a"/></linearGradient>
    <radialGradient id="gFeu"><stop offset="0" stop-color="#ffd98a" stop-opacity=".62"/><stop offset=".5" stop-color="#ffa643" stop-opacity=".2"/><stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/></radialGradient>
    <radialGradient id="gFaisceau"><stop offset="0" stop-color="#000"/><stop offset=".5" stop-color="#000" stop-opacity=".9"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <radialGradient id="gSoleil"><stop offset="0" stop-color="#fff6d8"/><stop offset=".3" stop-color="#ffdf8a"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
    <pattern id="pDalles" width="260" height="110" patternUnits="userSpaceOnUse"><image href="${IMG.dalles}" width="260" height="110" preserveAspectRatio="none"/></pattern>
    <pattern id="pEtoiles" width="60" height="44" patternUnits="userSpaceOnUse"><rect width="60" height="44" fill="#1c3f86"/><path d="M15 5l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1zM45 25l3 6 6 1-4 4 1 7-6-3-6 3 1-7-4-4 6-1z" fill="#f2c55c"/></pattern>
    <pattern id="pFrise" width="80" height="34" patternUnits="userSpaceOnUse"><rect width="80" height="34" fill="#e8c687"/><path d="M0 0h16v34H0z" fill="#24509a"/><path d="M20 0h16v34H20z" fill="#d9563f"/><path d="M40 0h16v34H40z" fill="#2c9a93"/><path d="M60 0h16v34H60z" fill="#f2b84b"/><path d="M0 4h80M0 30h80" stroke="#2a180b" stroke-width="4"/></pattern>
  </defs>`;

  const flamme = E.flamme = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><circle r="190" fill="url(#gFeu)" class="halo"/><g class="flamme"><path d="M0 8c-26 0-30-26-16-46 6 10 10 8 10-6 0-16 8-26 16-34-2 18 22 34 18 60-2 16-12 26-28 26z" fill="#ff8a2e"/><path d="M1 6c-15 0-17-15-8-26 6 6 8 0 10-12 8 10 14 18 11 28-2 7-6 10-13 10z" fill="#ffe08a"/></g></g>`;
  const torche = (x, y, on) => P(`M${x - 13} ${y}h26l-7 84h-12z`, 'url(#gBois)', `stroke="${C.trait}" stroke-width="4"`) + R(x - 19, y - 8, 38, 16, 5, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`) + R(x - 22, y + 46, 44, 12, 5, '#54331a') + (on ? flamme(x, y - 10) : ci(x, y - 12, 7, '#4a2f18') + L(`M${x} ${y - 20}q-10-16 0-30t0-26`, '#cbb48d', 4, 'opacity=".35"'));
  const colonne = (x, w = 74, y = 122, b = 716) => R(x, y + 70, w, b - y - 70, 0, 'url(#gCol)') + serie(3, i => signes(x + 8, y + 150 + i * 150, w - 16, 32, i % 3, 'opacity=".55"') + R(x, y + 118 + i * 150, w, 12, 0, [C.lapis, C.rouge, '#2c9a93'][i], 'opacity=".75"')) + P(`M${x - 24} ${y}h${w + 48}q-2 48-24 74h-${w}q-22-26-24-74z`, 'url(#gCol)') + im('chapiteau', x - 27, y - 4, w + 54, 84, 'preserveAspectRatio="none" opacity=".75"') + R(x - 14, b - 24, w + 28, 26, 4, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="4"`);

  /* La salle vide : mur de pierre, plafond étoilé des tombeaux, frise, sol dallé, torches */
  const salle = (teinte, ok = true, cols = [0, 1526]) => R(0, 0, 1600, 900, 0, '#2a180b') + photo('mur', 0, 40, 1600, 680) + R(0, 40, 1600, 680, 0, teinte, `opacity="${ok ? .14 : .2}" style="mix-blend-mode:multiply"`)
    + R(0, 0, 1600, 62, 0, 'url(#pEtoiles)') + R(0, 62, 1600, 34, 0, 'url(#pFrise)') + R(0, 96, 1600, 14, 0, '#000', 'opacity=".28"') + R(0, 676, 1600, 34, 0, 'url(#pFrise)', 'opacity=".8"')
    + R(0, 710, 1600, 190, 0, 'url(#pDalles)') + serie(17, i => L(`M${800 + (i - 8) * 110} 712L${800 + (i - 8) * 235} 900`, C.trait, 3, 'opacity=".35"')) + R(0, 710, 1600, 190, 0, 'url(#gSol)') + L('M0 710H1600', C.trait, 8)
    + P('M0 900V868q120-34 260-12t260 14 280-8 300 10 300-12 200 8v32z', '#d9ab66', 'opacity=".75" class="sable-monte"') + R(0, 0, 1600, 900, 0, 'url(#gHaut)') + R(0, 0, 1600, 900, 0, '#120a04', `opacity="${ok ? .05 : .3}"`) + cols.map(x => colonne(x)).join('');
  /* Porte de temple : montants inclinés, linteau au scarabée ailé, dalle gravée ou couloir éclairé */
  const porte = (z, x, nom, accent, ouverte, w = 160) => { const m = x + w / 2; return Z(z, 'Porte : ' + nom, [x - 14, 206, w + 28, 500],
    P(`M${x - 6} 250H${x + w + 6}L${x + w + 16} 706H${x - 16}Z`, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + P(`M${x + 18} 272H${x + w - 18}L${x + w - 12} 706H${x + 12}Z`, '#170d05')
    + (ouverte ? P(`M${x + 18} 272H${x + w - 18}L${x + w - 12} 706H${x + 12}Z`, accent, 'opacity=".3"') + P(`M${x + 12} 706L${m - 24} 540H${m + 24}L${x + w - 12} 706Z`, C.clair, 'opacity=".45"') + L(`M${m - 24} 540V350H${m + 24}V540M${x + 18} 272L${m - 24} 350M${x + w - 18} 272L${m + 24} 350`, C.clair, 4, 'opacity=".45"') + ci(m, 440, 90, 'url(#gFeu)') + ci(m, 398, 9, '#ffe08a', 'class="scintille"')
      : `<g class="dalle">${P(`M${x + 19} 274H${x + w - 19}L${x + w - 13} 704H${x + 13}Z`, 'url(#gPierre)')}${L(`M${x + 34} 296H${x + w - 34}L${x + w - 28} 684H${x + 28}Z`, C.ombre, 4, 'opacity=".6"')}${im('oeil', m - 38, 400, 76, 64, 'opacity=".55"')}${[330, 520, 600].map(y => signes(x + 40, y, w - 80, 36, 2, 'opacity=".5"')).join('')}</g>`)
    + R(x - 18, 206, w + 36, 48, 6, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + R(x - 12, 212, w + 24, 36, 4, ouverte ? accent : '#8a6236') + T(m, 240, nom, 25, ouverte ? '#1c1006' : '#fdf0cf')); };
  const zelie = (x, y, w = 130) => Z('zelie', 'Zélie, l’archéologue', [x, y, w, w * 1.6], `<ellipse cx="${x + w / 2}" cy="${y + w * 1.58}" rx="${w * .45}" ry="11" fill="#000" opacity=".35"/>` + im('zelie', x, y, w, w * 1.61));
  const jarre = E.jarre = (x, y, k, c = '#c7683a', plus = '') => `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="0" cy="98" rx="46" ry="8" fill="#000" opacity=".3"/><path d="M-20-6h40l-4 16q42 20 36 56-6 30-32 32h-40q-26-2-32-32-6-36 36-56z" fill="${c}" stroke="${C.trait}" stroke-width="5" stroke-linejoin="round"/><path d="M-47 44q47 18 94 0M-50 58q50 18 100 0" stroke="${C.creme}" stroke-width="4" fill="none" opacity=".75"/><path d="M-30 24q-12 14-12 34" stroke="#fff" stroke-width="6" opacity=".25" fill="none" stroke-linecap="round"/><path d="M-24-12h48v10h-48z" fill="${c}" stroke="${C.trait}" stroke-width="5"/>${plus}</g>`;
  const table = (x, y, w, h = 110) => R(x, y, w, 20, 5, 'url(#gBois)', `stroke="${C.trait}" stroke-width="4"`) + [x + 14, x + w - 32].map(a => P(`M${a} ${y + 20}h18l4 ${h}h-26z`, 'url(#gBois)', `stroke="${C.trait}" stroke-width="4"`)).join('');
  const cadre = (corps, aria) => `<svg viewBox="0 0 1600 900" role="group" aria-label="${aria}">${defs}<g class="decor-tout">${corps}</g></svg>`;

  /* Les quatre symboles de la frise : ils donnent l’ordre du coffre */
  E.symbole = (n, x, y, r) => n === 'Soleil' ? ci(x, y, r * .62, '#f2b84b', `stroke="${C.trait}" stroke-width="3"`) + serie(8, i => L(`M${x} ${y - r * .76}V${y - r}`, '#f2b84b', r * .16, `transform="rotate(${i * 45} ${x} ${y})"`)) : n === 'Lune' ? P(`M${x + r * .35} ${y - r * .85}A${r * .92} ${r * .92} 0 1 0 ${x + r * .35} ${y + r * .85}A${r * .75} ${r * .75} 0 1 1 ${x + r * .35} ${y - r * .85}Z`, '#cfe0f5', `stroke="${C.trait}" stroke-width="3"`) : P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', '#4fc4c0', `transform="translate(${x} ${y}) scale(${r})" stroke="${C.trait}" stroke-width="${3 / r}"`);

  const F = E.fait;
/* ---------- Les objets du décor, chacun avec son épreuve ---------- */
  const OB = {};
  const br = (x, y, t, i) => `<g class="brique">${R(x, y, 118, 62, 6, t ? 'url(#gOr)' : 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`)}${signes(x + 18, y + 14, 82, 34, 0, 'opacity=".55"')}</g>`;
  OB.ciel = () => { const a = F('ciel'), O = [800, 280], et = [[620, 210], [700, 300], [560, 330], [760, 190]]; return Z('ciel', 'La carte du ciel', [480, 124, 640, 330], R(480, 124, 640, 330, 16, 'url(#gOr)', `stroke="${C.trait}" stroke-width="6"`) + R(502, 146, 596, 286, 8, 'url(#gCiel)') + serie(60, i => ci(510 + (i * 137) % 580, 154 + (i * 71) % 270, 1.6 + i % 3 * .7, '#fff', 'opacity=".75"')) + ci(...O, 15, C.or, 'class="scintille"')
      + `<g class="etoiles">${et.map(p => P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', '#ffe08a', `transform="translate(${p}) scale(17)"`)).join('')}${a ? et.map(([x, y]) => L(`M${x} ${y}L${1600 - x} ${560 - y}`, '#bfe6ff', 2.5, 'class="fil" pathLength="1" opacity=".6"') + P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', C.bleu, `transform="translate(${1600 - x} ${560 - y}) scale(17)"`)).join('') : ''}</g>`); };
  OB.sceaux = () => { const ok = F('sceaux'); return Z('sceaux', 'Le coffret aux six sceaux', [860, 480, 300, 230], table(860, 660, 300, 60) + R(880, 520, 260, 140, 10, 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`) + `<g class="couvercle">${P(ok ? 'M880 520L900 452H1120L1140 520Z' : 'M876 520h268v-22q-134-40-268 0z', 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`)}</g>` + serie(6, i => ci(912 + i * 40, 590, 15, ok ? C.vert : C.rouge, `stroke="${C.trait}" stroke-width="4"`)) + R(880, 624, 260, 12, 0, 'url(#gOr)') + (ok ? ci(1010, 505, 70, 'url(#gFeu)') : '')); };
  OB.papyrus = () => { const a = F('papyrus'); return Z('papyrus', 'Le papyrus déchiré', [100, 140, 340, 420], im('papyrus', 100, 140, 340, 420, 'preserveAspectRatio="none"') + serie(4, i => signes(148, 206 + i * 78, a ? 230 : 106, 42, i % 3, 'opacity=".7"') + (a ? '' : L(`M290 ${228 + i * 78}h70`, C.rouge, 5, 'stroke-dasharray="4 14"'))) + (a ? im('oeil', 220, 488, 90, 46) : L('M276 176l-14 60 20 70-22 80 18 90-10 60', '#7a5a2c', 5))); };
  OB.briques = () => { const b = F('briques'); return Z('briques', 'La pyramide de briques', [590, 440, 390, 270], P('M570 700h440l16 24h-472z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + [0, 1, 2].map(i => br(606 + i * 122, 638, false)).join('') + (b ? [0, 1].map(i => br(667 + i * 122, 572, true)).join('') + br(728, 506, true) + ci(787, 480, 22, C.or, 'class="scintille"') : [[660, 570], [796, 575], [734, 505]].map(([x, y]) => R(x, y, 118, 62, 6, 'none', `stroke="${C.creme}" stroke-width="4" stroke-dasharray="12 10" opacity=".7"`)).join(''))); };
  OB.balance = () => { const ok = F('balance'), p = ok ? 0 : 13; return Z('balance', 'La balance de Maât', [1060, 330, 340, 380], P('M1130 700h200l12 24h-224z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + R(1221, 380, 18, 322, 6, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`) + `<g class="fleau" style="transform-box:view-box;transform-origin:1230px 392px;transform:rotate(${p}deg)">${R(1096, 384, 268, 16, 8, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`)}</g>` + [[-1, 1106], [1, 1354]].map(([d, x]) => { const y = 392 + d * p * 2.2; return `<g class="plateau">${L(`M${x} ${y}l-46 150M${x} ${y}l46 150`, C.trait, 4)}${P(`M${x - 58} ${y + 150}h116q-14 34-58 34t-58-34z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`)}${d < 0 ? R(x - 24, y + 108, 48, 42, 6, '#8a6236', `stroke="${C.trait}" stroke-width="4"`) : P(`M${x - 8} ${y + 148}c-30-40-20-84 12-104 14 34 16 76-4 104z`, '#fdf0cf', `stroke="${C.trait}" stroke-width="3"`)}</g>`; }).join('') + im('ankh', 1205, 306, 50, 84)); };
  OB.nil = () => { const a = F('nil'), h = a ? 225 : 66; return Z('nil', 'Le nilomètre', [110, 130, 330, 580], R(110, 130, 330, 580, 14, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + R(150, 166, 250, 520, 6, '#1d1208') + `<g class="eau">${R(150, 686 - h * 1.9, 250, h * 1.9, 0, 'url(#gEau)')}${L(`M150 ${686 - h * 1.9}q31-14 62 0t62 0 62 0 64 0`, '#d6fbf8', 6)}</g>` + R(246, 166, 58, 520, 0, '#ecd2a0', `stroke="${C.trait}" stroke-width="4"`) + serie(13, i => L(`M246 ${686 - i * 42}h${i % 4 ? 26 : 58}`, C.trait, i % 4 ? 4 : 7)) + serie(4, i => T(330, 694 - i * 168 + (i === 3 ? 22 : 0), i, 34, '#fdf0cf'))); };
  OB.jarres = () => { const b = F('jarres'); return Z('jarres', 'Les quatre jarres', [540, 440, 500, 270], table(540, 632, 500, 76) + serie(4, i => `<g class="pot">${jarre(610 + i * 120, 526, 1.08, ['#c7683a', '#2c8f8a', '#d9a13c', '#8a4a9a'][i], b ? '<path d="M-24-12q24-26 48 0z" fill="#e9ae3c" stroke="#2a180b" stroke-width="5"/>' : '')}</g>`)); };
  OB.coffre = () => { const ok = F('coffre'); return Z('coffre', 'Le coffre de la reine', [1120, 470, 270, 240], (ok ? ci(1256, 520, 190, 'url(#gFeu)') : '') + `<g class="couvercle">${P(ok ? 'M1134 560L1150 476H1362L1378 560Z' : 'M1130 566q0-76 126-76t126 76z', 'url(#gOr)', `stroke="${C.trait}" stroke-width="6"`)}</g>` + (ok ? serie(9, i => ci(1160 + i * 24, 560 - i % 3 * 9, 16, ['#ffe08a', '#e9ae3c', C.bleu][i % 3], `stroke="${C.trait}" stroke-width="3"`)) : '') + R(1130, 562, 252, 142, 8, 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`) + R(1130, 562, 252, 22, 0, 'url(#gOr)') + R(1130, 640, 252, 14, 0, 'url(#gOr)') + ['Soleil', 'Lune', 'Étoile'].map((n, i) => E.symbole(n, 1184 + i * 72, 612, 20)).join('') + im('scarabee', 1236, 652, 42, 46)); };
  OB.corde = () => { const a = F('corde'); return Z('corde', 'Les tendeurs de corde', [100, 200, 340, 510], photo('fresque', 110, 210, 320, 150) + R(110, 210, 320, 150, 4, 'none', `stroke="${C.trait}" stroke-width="7"`) + table(110, 560, 320, 134) + (a ? L('M160 540H380V430H160Z', '#e9c27a', 12) + serie(6, i => ci(160 + i * 44, 540, 9, C.brun) + ci(160 + i * 44, 430, 9, C.brun)) + [[160, 540], [380, 540], [160, 430], [380, 430]].map(([x, y]) => L(`M${x} ${y - 26}v40`, C.trait, 9)).join('') : L('M150 536q50-70 100-10t100-14 60 30M170 548q90-30 210-6', '#e9c27a', 12) + serie(6, i => ci(176 + i * 38, 520 + (i * 37) % 26, 9, C.brun)))); };
  OB.parcelles = () => { const b = F('parcelles'); return Z('parcelles', 'Le plan des champs', [560, 230, 470, 330], R(560, 230, 470, 330, 10, '#efd9ab', `stroke="${C.trait}" stroke-width="7"`) + P('M572 242H1018V300q-110 30-220 4T572 304Z', '#3fa6b5') + L('M600 268q30-12 60 0t60 0M820 266q30-12 60 0t60 0', '#d6fbf8', 5) + [['M610 520L650 400H790L750 520Z', '#8fbf5a'], ['M800 520V390L900 520Z', '#d9a94a']].map(([d, c]) => P(d, b ? c : '#d8c08c', `class="champ" stroke="${C.trait}" stroke-width="5"`)).join('') + ci(960, 440, 50, b ? '#4fb6c4' : '#d8c08c', `class="champ" stroke="${C.trait}" stroke-width="5"`) + (b ? serie(6, i => L(`M${636 + i * 22} 506l26-86`, '#5f8f35', 4)) : '')); };
  OB.bornes = () => { const ok = F('bornes'); return Z('bornes', 'La borne aux trois anneaux', [1130, 300, 240, 410], P('M1170 330L1250 270 1330 330 1350 706H1150Z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + serie(3, i => `<g class="anneau">${R(1150 - i * 0, 400 + i * 80, 200, 56, 12, ok ? 'url(#gOr)' : '#8a6236', `stroke="${C.trait}" stroke-width="5"`)}${signes(1166, 410 + i * 80, 168, 36, i % 3, 'opacity=".8"')}</g>`) + P('M1250 292l26 34h-52z', C.or) + (ok ? ci(1250, 350, 80, 'url(#gFeu)') : '')); };
  OB.mosaique = () => { const ok = F('mosaique'), M = E.donnees('mosaique'); return Z('mosaique', 'La mosaïque brisée', [196, 724, 320, 150], P('M226 734H486L516 870H196Z', '#5d3c1e', `stroke="${C.trait}" stroke-width="6"`) + serie(48, i => { const c = i % 8, l = i >> 3, g = c < 4 ? c : 7 - c, plein = (c < 4 || ok) && M.motif.includes(l * 4 + g), y0 = 742 + l * 20, y1 = y0 + 18, a = y => 356 - (128 + (y - 742) * .21), pas = y => (356 - a(y)) / 4, X = (k, y) => (a(y) + k * pas(y)).toFixed(1); return P(`M${X(c, y0)} ${y0}L${X(c + 1, y0)} ${y0}L${X(c + 1, y1)} ${y1}L${X(c, y1)} ${y1}Z`, plein ? ['#2fb0ab', C.or, '#d9563f'][(l + g) % 3] : '#d8b98a', 'stroke="#5d3c1e" stroke-width="3"' + (c > 3 ? ' class="tess"' : '')); })); };

  const D = E.DECORS = {};
  /* ---------- Passages : la salle voisine s’appelle « ? » tant qu’on n’y est pas allé ---------- */
  const NOMS = E.NOMS = { puits: 'Le puits', canal: 'Le canal', scribe: 'Le scribe', crypte: 'La crypte', grenier: 'Le grenier', champs: 'Les champs', maat: 'La balance', alcove: 'Le trésor', pieges: 'Les pièges', miroirs: 'Les miroirs', reine: 'La reine' };
  const pas = (vers, x, w, ouverte, accent = C.or) => porte('v-' + vers, x, E.vu(vers) ? NOMS[vers].replace(/^L[ea]s? /, '').replace(/^./, c => c.toUpperCase()) : '?', accent, ouverte, w);
  const marches = (x, w) => deco(serie(5, i => R(x + 14 + i * 4, 682 - i * 26, w - 28 - i * 8, 26, 2, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="3" opacity="${1 - i * .14}"`)));
  const corde = (x, y1, y2) => L(`M${x} ${y1}V${y2}`, '#e9c27a', 12) + serie(Math.floor((y2 - y1) / 70), i => ci(x, y1 + 40 + i * 70, 11, C.brun));
  const trouSol = (x, y, w, h) => `<ellipse cx="${x + w / 2}" cy="${y + h / 2}" rx="${w / 2}" ry="${h / 2}" fill="#0b0502" stroke="${C.trait}" stroke-width="7"/>`;
  const gravats = (x, y, n = 7) => serie(n, i => P(`M${x + i * 34 - i % 2 * 12} ${y - i % 3 * 14}l22-16 26 8 6 24-24 14-28-8z`, ['#a87a45', '#c79a5f', '#8a6236'][i % 3], `stroke="${C.trait}" stroke-width="4"`));

  /* 1. Au fond du puits */
  D.puits = () => { const trou = F('dalle');
    return cadre(salle('#ffc98a', true, [0, 1526, 420, 1106]) + deco(P('M600 0H1000L940 128H660Z', '#0b0502') + P('M690 0H910L1080 720H520Z', '#ffe9b0', 'opacity=".2"') + ci(800, 20, 90, 'url(#gSoleil)', 'opacity=".5"') + torche(330, 300, true) + torche(1270, 300, true))
      + pas('canal', 120, 160, true, '#4fc4c0') + pas('scribe', 1320, 160, true)
      + Z('haut', 'Le trou par où tu es tombé', [600, 60, 400, 180], L('M640 128l-14 40M960 128l12 34', C.trait, 5))
      + Z('gravure', 'Une gravure', [580, 330, 440, 210], photo('fresque', 590, 340, 420, 190) + R(590, 340, 420, 190, 4, 'none', `stroke="${C.trait}" stroke-width="7"`))
      + Z('v-crypte', trou ? 'Un trou dans le sol' : 'Une dalle fissurée', [640, 742, 320, 110], trou ? trouSol(640, 742, 320, 110) + L('M760 846V772M830 846V772M760 796h70M760 822h70', '#a06a38', 10) + P('M930 850l150-26 40 22-150 34z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) : P('M676 752H924L960 846H640Z', '#d8b07a', `stroke="${C.trait}" stroke-width="7"`) + L('M720 752l30 30-24 24 50 40M750 782l70-8 40 30M820 774l20-22', C.trait, 5))
      + deco(gravats(250, 820) + gravats(1080, 800, 4)) + zelie(460, 640, 134), 'Le fond du puits'); };

  /* 2. Le canal souterrain */
  D.canal = () => { const a = F('nil'), y = a ? 752 : 806;
    return cadre(salle('#7fc6d6') + deco(torche(980, 270, true)) + OB.nil() + pas('grenier', 640, 150, a, '#ff9c6b') + marches(640, 150) + pas('puits', 1310, 150, true)
      + Z('barque', 'La barque', [500, 716, 520, 160], P('M480 728H1010L1060 886H440Z', '#1d1208', `stroke="${C.trait}" stroke-width="7"`) + P(`M${a ? 470 : 456} ${a ? 752 : 822}H${a ? 1019 : 1040}L1056 882H444Z`, 'url(#gEau)') + L(`M520 ${y + 34}q30-10 60 0t60 0M860 ${y + 40}q30-10 60 0t60 0`, '#d6fbf8', 5)
        + `<g class="barque">${P(`M590 ${y - 20}q20 60 60 62h200q44-4 64-62-40 26-70 26H664q-40-2-74-26z`, 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`)}${E.a('levier') || a ? '' : L(`M690 ${y + 4}l130-34q18-2 18 12`, C.or, 11)}</g>`)
      + deco(im('rouleau', 1160, 640, 80, 66) + jarre(1070, 600, .9)) + zelie(1140, 680, 128), 'Le canal souterrain'); };

  /* 3. L’atelier du scribe */
  D.scribe = () => { const b = F('briques');
    return cadre(salle('#ffd98a') + deco(torche(1040, 260, true)) + OB.papyrus() + OB.briques() + pas('puits', 462, 104, true) + pas('maat', 1180, 170, b, '#8fd694') + (b ? marches(1180, 170) : '')
      + deco(im('scribe', 330, 690, 170, 190) + jarre(1440, 720, 1)) + zelie(1040, 690, 124), 'L’atelier du scribe'); };

  /* 4. La crypte, sous le puits */
  D.crypte = () => cadre(salle('#8b7fc6', true) + R(0, 0, 1600, 900, 0, '#0a0618', 'opacity=".25"') + deco(torche(620, 270, true) + torche(1330, 270, true))
      + Z('v-puits', 'L’échelle vers le puits', [160, 100, 200, 610], P('M150 96H370L350 170H170Z', '#ffe9b0', 'opacity=".55"') + P('M170 170H350L420 710H100Z', '#ffe9b0', 'opacity=".12"') + L('M210 110V706M310 110V706' + serie(9, i => `M210 ${160 + i * 62}H310`), '#a06a38', 13))
      + OB.sceaux() + Z('anubis', 'La statue d’Anubis', [430, 330, 170, 380], im('anubis', 430, 340, 170, 370, 'preserveAspectRatio="none"'))
      + deco(im('sarcophage', 690, 250, 150, 456) + im('sarcophage', 1360, 260, 150, 446) + im('scarabee', 1000, 790, 50, 68, 'transform="rotate(60 1025 824)"')) + zelie(720, 690, 128), 'La crypte secrète');

  /* 5. Le grenier aux offrandes */
  D.grenier = () => { const o = F('levier2');
    return cadre(salle('#ffb08a') + deco(torche(500, 250, true) + torche(1084, 250, true)) + OB.jarres() + OB.coffre() + Z('masque', 'Le masque d’or', [1180, 236, 150, 190], R(1196, 396, 118, 26, 4, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="4"`) + im('masque', 1190, 232, 130, 170))
      + pas('canal', 96, 124, F('nil'), '#4fc4c0') + pas('pieges', 280, 164, o, '#d9563f') + (o ? marches(280, 164) : deco(`<g class="poutre">${L('M270 620L454 440', '#54331a', 44)}${L('M270 620L454 440', '#a06a38', 32)}</g>`)) + pas('champs', 1412, 98, true, '#8fd694')
      + deco(photo('fresque', 560, 286, 460, 112, 'opacity=".8"') + R(560, 286, 460, 112, 4, 'none', `stroke="${C.trait}" stroke-width="6"`) + jarre(520, 770, .8, '#b8582f')) + zelie(740, 680, 128), 'Le grenier aux offrandes'); };

  /* 6. La salle des champs */
  D.champs = () => cadre(salle('#b9d98a') + OB.corde() + OB.parcelles() + OB.bornes() + pas('grenier', 460, 78, true, '#ff9c6b') + pas('maat', 1402, 104, true)
      + deco(table(640, 640, 320, 66) + im('rouleau', 680, 566, 90, 78) + im('rouleau', 800, 574, 80, 70) + jarre(1080, 730, .8, '#d08a4a')) + zelie(840, 684, 126), 'La salle des champs');

  /* 7. La salle de la balance, sous une cheminée */
  D.maat = () => { const c = F('grappin'), s = F('sarco');
    return cadre(salle('#8fd6a8') + deco(torche(450, 270, true)) + pas('scribe', 90, 130, F('briques')) + pas('champs', 270, 130, true, '#8fd694')
      + Z('v-miroirs', 'Une cheminée dans le plafond', [530, 40, 240, c ? 700 : 260], P('M540 40H760L735 190H565Z', '#0b0502', `stroke="${C.trait}" stroke-width="7"`) + L('M650 120v36q0 26-24 24', C.or, 11) + (c ? corde(640, 160, 730) : ''))
      + Z('v-alcove', s ? 'Le passage secret' : 'Un sarcophage debout', [820, 220, 210, 490], (s ? P('M836 250H1006V706H836Z', '#0b0502', `stroke="${C.trait}" stroke-width="6"`) + ci(921, 470, 150, 'url(#gFeu)') : L('M812 690q-26-90-6-180M1036 660q18-80 2-150', '#fdf0cf', 4, 'opacity=".5" class="scintille"')) + `<g class="sarco" transform="translate(${s ? 132 : 0} 0)" ${s ? 'opacity=".0"' : ''}>${im('sarcophage', 836, 222, 170, 486, 'preserveAspectRatio="none"')}</g>`)
      + OB.balance() + zelie(690, 690, 124), 'La salle de la balance'); };

  /* 8. L’alcôve au trésor (facultative) */
  D.alcove = () => cadre(salle('#ffd070', true, [0, 1526]) + `<g class="braseros">${[470, 1130].map(x => P(`M${x - 46} 640h92l-24 48h-44z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + P(`M${x - 9} 688h18l12 66h-42z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + flamme(x, 640, 1.25)).join('')}</g>`
      + pas('maat', 1300, 150, true) + Z('collier', 'Le trésor derrière la grille', [600, 250, 400, 450], R(600, 250, 400, 450, 10, '#140b04', `stroke="${C.trait}" stroke-width="7"`) + ci(800, 520, 200, 'url(#gFeu)') + im('or', 690, 330, 220, 197) + serie(16, i => ci(640 + i * 21, 672 - i % 4 * 13, 17, ['#ffe08a', '#e9ae3c', C.bleu][i % 3], `stroke="${C.trait}" stroke-width="3"`)) + (F('mosaique') ? '' : L(serie(7, i => `M${640 + i * 54} 254V696`) + 'M604 400H996M604 560H996', '#6b4220', 13)))
      + OB.mosaique() + deco(jarre(1190, 740, .9, '#b8582f')) + zelie(850, 700, 124), 'L’alcôve au trésor');

  /* 9. Le couloir aux pièges */
  D.pieges = () => { const ok = F('dalles');
    return cadre(salle('#ff8f7a', true, [0, 1526]) + deco(torche(400, 270, true) + torche(1200, 270, true)) + pas('grenier', 100, 150, true, '#ff9c6b') + pas('reine', 1340, 160, ok, '#ffe08a') + marches(1340, 160)
      + Z('dalles', 'Les dalles piégées', [470, 330, 660, 540], im('anubis', 480, 340, 140, 370, 'preserveAspectRatio="none"') + im('anubis', 980, 340, 140, 370, 'preserveAspectRatio="none"') + R(660, 300, 280, 150, 8, '#efd9ab', `stroke="${C.trait}" stroke-width="6"`) + im('oeil', 740, 316, 120, 76) + signes(690, 398, 220, 38, 1, 'opacity=".7"')
        + P('M560 700H1040L1130 884H470Z', '#0b0502', `stroke="${C.trait}" stroke-width="7"`) + serie(12, i => { const l = i >> 2 >> 0, r = Math.floor(i / 3), c = i % 3, y = 712 + r * 42, k = 440 + r * 42, x = 800 - k / 2 + c * k / 3; return `<g class="dalle-p">${P(`M${x + 8} ${y}h${k / 3 - 16}l8 34h${-(k / 3)}z`, ok ? 'url(#gOr)' : 'url(#gPierre)', `stroke="${C.trait}" stroke-width="4"`)}</g>`; }))
      + zelie(330, 690, 124), 'Le couloir aux pièges'); };

  /* 10. La salle des miroirs */
  D.miroirs = () => { const f = F('brasier'), r = F('rayon');
    const miroir = (x, y, vide) => `<g transform="translate(${x} ${y})">${R(-8, vide ? 40 : 90, 16, vide ? 240 : 190, 5, 'url(#gBois)', `stroke="${C.trait}" stroke-width="4"`)}${P('M-60 280h120l12 24h-144z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`)}${vide ? L('M-52 0A52 76 0 0 0 52 0', C.or, 12) : `<ellipse rx="66" ry="92" fill="url(#gOr)" stroke="${C.trait}" stroke-width="6"/><ellipse rx="50" ry="75" fill="${r ? '#fff1c4' : '#d8b26a'}"/>` + L('M-30-30Q-14-58 8-62M-34-6v14', '#fff', 7, 'opacity=".7"')}</g>`;
    return cadre(salle('#7fd6d0', f) + OB.ciel() + deco(miroir(300, 470)) + Z('support', r ? 'Le grand miroir' : 'Un support de miroir vide', [480, 440, 160, 410], miroir(560, 540, !r))
      + Z('fente', 'Une fente dans le mur', [1370, 250, 110, 110], P('M1390 262h70l10 84h-90z', '#0b0502', `stroke="${C.trait}" stroke-width="6"`) + (r ? ci(1425, 304, 80, 'url(#gFeu)') : ''))
      + `<g class="braseros">${P('M824 640h92l-24 48h-44z', 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`)}</g>` + Z('brasier', 'Le grand brasier', [800, 500, 140, 270], P('M861 688h18l12 66h-42z', 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + (f ? flamme(870, 640, 1.3) : L('M836 636q34-18 68 0', '#1a0f06', 12)))
      + (r ? `<g class="rayon" pointer-events="none">${L('M800 280L300 470L560 540L1425 304', '#ffe9a8', 12, 'opacity=".45"')}${L('M800 280L300 470L560 540L1425 304', '#fff', 3)}</g>` : '')
      + Z('v-maat', 'Le trou vers la salle de la balance', [1120, 690, 260, 170], trouSol(1120, 760, 260, 96) + deco(corde(1250, 560, 800) + L('M1170 556H1330M1190 556V770M1310 556V770', '#a06a38', 14)))
      + (f ? '' : R(0, 0, 1600, 900, 0, '#0a0502', 'opacity=".62" pointer-events="none"')) + zelie(980, 680, 128), 'La salle des miroirs'); };

  /* 11. La chambre de la reine : la dernière porte, à trois serrures */
  D.reine = () => { const ouv = F('soleil'), S = [F('s-scarabee'), F('s-ankh'), F('rayon')];
    return cadre(salle('#ffd98a', true, [392, 1134]) + deco(im('sarcophage', 1290, 230, 180, 480)) + pas('pieges', 130, 160, true, '#d9563f')
      + Z('soleil', 'La porte du Soleil', [540, 118, 520, 588], P('M540 150H1060L1086 706H514Z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + serie(6, i => signes(528 - i * 3, 200 + i * 78, 56, 60, i % 3, 'opacity=".6"') + signes(1014 + i * 3, 200 + i * 78, 56, 60, i % 3, 'opacity=".6"'))
        + R(596, 236, 408, 470, 0, '#140b04') + (ouv ? R(596, 236, 408, 470, 0, 'url(#gSoleil)', 'opacity=".55"') + ci(800, 470, 220, 'url(#gSoleil)') : '')
        + `<g class="battant bg">${R(596, 236, ouv ? 52 : 204, 470, 0, 'url(#gPierre)')}</g><g class="battant bd">${R(ouv ? 952 : 800, 236, ouv ? 52 : 204, 470, 0, 'url(#gPierre)')}</g>`
        + (ouv ? '' : L('M800 236V706', C.trait, 6) + serie(4, i => L(`M${614 + i % 2 * 204} ${250 + (i >> 1) * 290}h168v${i > 1 ? 150 : 250}h-168z`, C.ombre, 4, 'opacity=".55"')) + [670, 930, 800].map((x, i) => { const y = i === 2 ? 340 : 480; return `<g class="niche">${ci(x, y, 62, 'url(#gOr)', `stroke="${C.trait}" stroke-width="6"`)}${ci(x, y, 50, S[i] ? (i ? '#fdf0cf' : '#1d5f63') : '#3a2412')}${i === 0 ? im('or', x - 40, y - 36, 80, 72, S[0] ? '' : 'opacity=".22"') : i === 1 ? im('ankh', x - 24, y - 42, 48, 84, S[1] ? '' : 'opacity=".22"') : S[2] ? ci(x, y, 90, 'url(#gSoleil)') + im('oeil', x - 40, y - 26, 80, 52) : im('oeil', x - 40, y - 26, 80, 52, 'opacity=".22"')}</g>`; }).join(''))
        + R(524, 126, 552, 88, 8, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + im('aile', 640, 134, 320, 72))
      + `<g class="braseros">${[470, 1130].map(x => P(`M${x - 46} 640h92l-24 48h-44z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + P(`M${x - 9} 688h18l12 66h-42z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + flamme(x, 640, 1.25)).join('')}</g>`
      + (S[2] && !ouv ? deco(L('M1600 170L800 340', '#ffe9a8', 14, 'opacity=".5"') + L('M1600 170L800 340', '#fff', 4)) : '') + zelie(330, 680, 128), 'La chambre de la reine'); };

  /* ---------- Le plan : la pyramide en coupe. Une salle n’apparaît que si on y est allé ou si on a vu un passage qui y mène ---------- */
  const POS = E.POS = { puits: [800, 715, 210], canal: [330, 715, 210], scribe: [1232, 715, 210], crypte: [800, 850, 170], grenier: [500, 510, 190], champs: [800, 510, 210], maat: [1096, 510, 180], alcove: [1246, 606, 116], pieges: [664, 362, 190], miroirs: [936, 362, 190], reine: [800, 222, 170] };
  const LIENS = E.LIENS = [['puits', 'canal'], ['puits', 'scribe'], ['canal', 'grenier'], ['scribe', 'maat'], ['grenier', 'champs'], ['champs', 'maat'], ['grenier', 'pieges'], ['maat', 'miroirs'], ['pieges', 'reine'], ['puits', 'crypte', 'dalle'], ['maat', 'alcove', 'sarco']];
  const RESTE = { canal: ['nil'], scribe: ['papyrus', 'briques'], crypte: ['sceaux'], grenier: ['jarres', 'coffre'], champs: ['corde', 'parcelles', 'bornes'], maat: ['balance'], alcove: ['mosaique'], pieges: ['dalles'], miroirs: ['brasier', 'ciel', 'rayon'], reine: ['soleil'] };
  E.plan = (ici, plus = '') => {
    const vus = LIENS.filter(([a, b, s]) => (!s || F(s)) && (E.vu(a) || E.vu(b))), salles = [...new Set([ici, ...vus.flatMap(l => l.slice(0, 2)), ...Object.keys(POS).filter(E.vu)])];
    return `<svg viewBox="0 0 1600 900" class="plan" role="group" aria-label="Plan de la pyramide">${defs}<g class="decor-tout">${photo('dunes', 0, 0, 1600, 900) + R(0, 0, 1600, 900, 0, '#1b1440', 'opacity=".62"') + P('M0 800H1600V900H0Z', '#5a3a26')}
      ${P('M800 40L1550 800H50Z', '#a87a45', `stroke="${C.trait}" stroke-width="8"`)}${serie(17, i => L(`M${800 - (44 + i * 44)} ${84 + i * 44}H${800 + 44 + i * 44}`, C.trait, 3, 'opacity=".28"'))}
      ${L('M800 222V70', '#170d05', 34, 'opacity=".55" stroke-dasharray="4 40"')}<g class="scintille">${ci(800, 74, 54, 'url(#gSoleil)')}</g>${T(985, 92, 'La sortie', 34, '#ffe08a', 'text-anchor="start"')}
      ${vus.map(([a, b]) => { const d = `M${POS[a][0]} ${POS[a][1]}L${POS[b][0]} ${POS[b][1]}`; return L(d, C.trait, 42) + L(d, '#e2bb80', 30); }).join('')}
      ${F('rayon') ? L(`M${POS.miroirs[0]} ${POS.miroirs[1]}L${POS.reine[0]} ${POS.reine[1]}`, '#fff1a8', 6, 'stroke-dasharray="14 12"') : ''}
      ${salles.map(n => { const [x, y, w] = POS[n], h = n === 'crypte' ? 78 : 88, vu = E.vu(n), r = (RESTE[n] || []).filter(e => !F(e)).length, moi = n === ici;
        const g = R(x - w / 2, y - h / 2, w, h, 12, vu ? (moi ? '#7a4e28' : '#4a2f18') : '#1d1208', `stroke="${moi ? '#ffe08a' : vu ? '#e2bb80' : '#8a6338'}" stroke-width="${moi ? 8 : 5}"`) + T(x, y + 10, vu ? NOMS[n] : '?', vu ? (w < 130 ? 24 : 30) : 46, vu ? '#fdf0cf' : '#e2bb80') + (vu && RESTE[n] ? (r ? ci(x + w / 2 - 6, y - h / 2 + 6, 15, '#ff9d5c', `stroke="${C.trait}" stroke-width="4"`) : ci(x + w / 2 - 6, y - h / 2 + 6, 15, C.vert, `stroke="${C.trait}" stroke-width="4"`) + L(`M${x + w / 2 - 13} ${y - h / 2 + 6}l5 6 9-11`, C.trait, 4)) : '');
        return vu && !moi ? `<g data-n="${n}" role="button" tabindex="0" aria-label="Aller : ${NOMS[n]}">${g}</g>` : g; }).join('')}${plus}</g></svg>`;
  };

  /* Accueil, bilan et sortie : la pyramide au crépuscule ou au lever du soleil */
  const pyramide = (x, y, k, j) => `<g transform="translate(${x} ${y}) scale(${k})">${P('M0-400L460 0H-460Z', j ? '#e8b465' : '#8d5b34')}${P('M0-400L460 0H130Z', '#1c0f06', 'opacity=".42"')}${serie(11, i => L(`M${-(i + 1) * 40} ${-400 + (i + 1) * 34.8}H${(i + 1) * 40}`, '#2a180b', 3, 'opacity=".35"'))}${P('M-60 0V-86L0-124 60-86V0Z', '#170d05', 'stroke="#e2bb80" stroke-width="9"')}${ci(0, -40, 60, 'url(#gFeu)')}</g>`;
  E.dehors = (jour, plus = '') => defs + photo('dunes', 0, 0, 1600, 900) + (jour ? R(0, 0, 1600, 900, 0, '#ffb45c', 'opacity=".28"') + `<g class="astre">${ci(470, 300, 330, 'url(#gSoleil)')}</g>` : R(0, 0, 1600, 900, 0, '#1b1440', 'opacity=".5"') + ci(230, 170, 52, '#fdf0cf') + ci(250, 158, 46, '#4a3a55', 'opacity=".85"') + serie(70, i => ci((i * 137) % 1600, (i * 53) % 360, 1.5 + i % 3 * .6, '#fff', 'opacity=".8"'))) + pyramide(560, 740, 1.15, jour) + P('M0 900V742q220-46 470-10t520-2 610-14V900Z', jour ? '#d99a4e' : '#5a3a26') + plus;
  E.affiche = gagne => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${E.dehors(gagne, im('palmier', 40, 480, 210, 330) + im('zelie', gagne ? 330 : 700, 620, 150, 242) + (gagne ? im('or', 560, 770, 74, 66) + im('ankh', 660, 762, 46, 78) + im('masque', 730, 756, 66, 86) : im('scarabee', 330, 800, 60, 82)))}</svg>`;
})(window.MJ);
