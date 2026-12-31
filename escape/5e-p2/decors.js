/* Décors du « Secret de la pyramide » (1600 × 900) : photos et dessins CC0 d’OpenGameArt et d’Openclipart (img/pyramide, img/egypte,
   crédits dans js/art/pyramide.js), assemblés et éclairés en SVG. Les torches s’allument quand une salle est résolue. */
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
  const salle = (ok, teinte, cols = [0, 1526]) => R(0, 0, 1600, 900, 0, '#2a180b') + photo('mur', 0, 40, 1600, 680) + R(0, 40, 1600, 680, 0, teinte, `opacity="${ok ? .14 : .2}" style="mix-blend-mode:multiply"`)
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
  const sortie = () => porte('sortie', 1424, 'Colonnes', C.or, true, 150);

  /* Les quatre symboles de la frise : ils donnent l’ordre du coffre */
  E.symbole = (n, x, y, r) => n === 'Soleil' ? ci(x, y, r * .62, '#f2b84b', `stroke="${C.trait}" stroke-width="3"`) + serie(8, i => L(`M${x} ${y - r * .76}V${y - r}`, '#f2b84b', r * .16, `transform="rotate(${i * 45} ${x} ${y})"`)) : n === 'Lune' ? P(`M${x + r * .35} ${y - r * .85}A${r * .92} ${r * .92} 0 1 0 ${x + r * .35} ${y + r * .85}A${r * .75} ${r * .75} 0 1 1 ${x + r * .35} ${y - r * .85}Z`, '#cfe0f5', `stroke="${C.trait}" stroke-width="3"`) : P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', '#4fc4c0', `transform="translate(${x} ${y}) scale(${r})" stroke="${C.trait}" stroke-width="${3 / r}"`);
  E.amulette = (s, x, y, r, v) => { const D = { a: ['oeil', 1.25, 1], b: ['ankh', .8, 1.3], c: ['scarabee', 1, 1.3] }[s]; return ci(x, y, r, 'url(#gOr)', `stroke="${C.trait}" stroke-width="${r * .08}"`) + ci(x, y, r * .82, v ? '#fdf0cf' : '#3a2412') + (v ? (D ? im(D[0], x - r * .56 * D[1], y - r * .5 * D[2], r * 1.12 * D[1], r * D[2]) : [-50, -25, 0, 25, 50].map(a => P('M0 0C-.22-.4-.16-.8 0-1.05 .16-.8 .22-.4 0 0Z', '#4f7fd6', `transform="translate(${x} ${y + r * .52}) rotate(${a}) scale(${r})" stroke="#1c3f86" stroke-width=".05"`)).join('')) : ''); };

  const D = E.DECORS = {}, F = E.fait, FINS = E.FINS = ['sceaux', 'balance', 'coffre', 'bornes'], AMU = E.AMULETTES = ['a', 'b', 'c', 'd'];

  /* ---------- Salle des colonnes ---------- */
  D.colonnes = () => {
    const ok = F('mosaique'), tout = FINS.every(F), ouv = F('soleil');
    let s = salle(ok, '#ffc98a', [392, 1134]);
    s += porte('p-miroirs', 34, 'Miroirs', '#4fc4c0', ok) + porte('p-arpenteurs', 218, 'Arpenteurs', '#8fd694', E.a('corde'), 150) + porte('p-scribe', 1232, 'Scribe', '#f2b84b', ok, 150) + porte('p-offrandes', 1408, 'Offrandes', '#ff9c6b', F('balance'), 155);
    // grande porte du Soleil et ses quatre niches
    s += Z('soleil', 'La porte du Soleil', [540, 118, 520, 588], P('M540 150H1060L1086 706H514Z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + serie(6, i => signes(528 - i * 3, 200 + i * 78, 56, 60, i % 3, 'opacity=".6"') + signes(1014 + i * 3, 200 + i * 78, 56, 60, i % 3, 'opacity=".6"'))
      + R(596, 236, 408, 470, 0, '#140b04') + (ouv ? R(596, 236, 408, 470, 0, 'url(#gSoleil)', 'opacity=".55"') + ci(800, 470, 220, 'url(#gSoleil)') : '')
      + `<g class="battant bg">${ouv ? R(596, 236, 52, 470, 0, 'url(#gPierre)') : R(596, 236, 204, 470, 0, 'url(#gPierre)')}</g><g class="battant bd">${ouv ? R(952, 236, 52, 470, 0, 'url(#gPierre)') : R(800, 236, 204, 470, 0, 'url(#gPierre)')}</g>`
      + (ouv ? '' : L('M800 236V706', C.trait, 6) + im('or', 690, 296, 220, 197) + serie(4, i => L(`M${614 + i % 2 * 204} ${250 + (i >> 1) * 290}h168v${i > 1 ? 150 : 250}h-168z`, C.ombre, 4, 'opacity=".55"')))
      + R(524, 126, 552, 88, 8, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + im('aile', 640, 134, 320, 72)
      + (ouv ? '' : AMU.map((a, i) => `<g class="niche">${E.amulette(a, 668 + i * 88, 560, 38, E.a(a))}${T(668 + i * 88, 636, a, 34, E.a(a) ? '#1f6b57' : C.ombre, 'style="font-family:Georgia,serif;font-style:italic"')}</g>`).join('')));
    s += `<g class="braseros">${[470, 1130].map(x => P(`M${x - 46} 640h92l-24 48h-44z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + P(`M${x - 9} 688h18l12 66h-42z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="5"`) + (ok ? flamme(x, 640, 1.25) : L(`M${x - 34} 636q34-18 68 0`, '#1a0f06', 12))).join('')}</g>`;
    // mosaïque au sol et frise des symboles
    const M = E.donnees('mosaique');
    s += Z('mosaique', 'La mosaïque brisée', [196, 724, 320, 150], P('M226 734H486L516 870H196Z', '#5d3c1e', `stroke="${C.trait}" stroke-width="6"`) + serie(48, i => { const c = i % 8, l = i >> 3, g = c < 4 ? c : 7 - c, plein = (c < 4 || ok) && M.motif.includes(l * 4 + g), y0 = 742 + l * 20, y1 = y0 + 18, a = y => 356 - (128 + (y - 742) * .21), pas = y => (356 - a(y)) / 4, X = (k, y) => (a(y) + k * pas(y)).toFixed(1); return P(`M${X(c, y0)} ${y0}L${X(c + 1, y0)} ${y0}L${X(c + 1, y1)} ${y1}L${X(c, y1)} ${y1}Z`, plein ? ['#2fb0ab', C.or, '#d9563f'][(l + g) % 3] : '#d8b98a', 'stroke="#5d3c1e" stroke-width="3"' + (c > 3 ? ' class="tess"' : '')); }));
    s += Z('frise', 'La petite frise', [1120, 300, 102, 176], R(1124, 304, 94, 168, 6, '#efd9ab', `stroke="${C.trait}" stroke-width="5"`) + E.donnees('coffre').ordre.map((o, i) => E.symbole(o, 1171, 336 + i * 52, 20)).join(''));
    s += deco(jarre(560, 756, .8, '#b8582f') + jarre(618, 782, .6, '#d08a4a'));
    s += Z('sarcophage', 'Un sarcophage', [1300, 716, 270, 160], `<g transform="translate(1566 742) rotate(90)">${im('sarcophage', 0, 0, 124, 268, 'preserveAspectRatio="none"')}</g>` );
    s += zelie(780, 668, 132);
    if (!ok) {
      const pos = [[508, 470], [1010, 830], [1290, 180]];
      const vues = pos.map((p, i) => [p, i]).filter(([, i]) => !E.a('t' + i));
      s += vues.map(([[x, y], i]) => Z('t' + i, 'Quelque chose brille ici', [x - 36, y - 32, 72, 64], `<g class="brille">${R(x - 20, y - 20, 40, 40, 6, C.bleu, `stroke="#fff" stroke-width="4"`)}${L(`M${x - 10} ${y - 10}h14`, '#fff', 5)}</g>`)).join('');
      s += `<mask id="nuitM"><rect width="1600" height="900" fill="#fff"/><circle id="faisceau" cx="800" cy="520" r="270" fill="url(#gFaisceau)"/></mask><rect width="1600" height="900" fill="#0a0502" opacity=".95" mask="url(#nuitM)" pointer-events="none"/>`;
      s += vues.map(([[x, y]]) => `<g class="brille" pointer-events="none">${ci(x - 6, y - 6, 3.5, '#c9fffc')}</g>`).join('');
    }
    return cadre(s, 'La salle des colonnes');
  };

  /* ---------- Salle des miroirs (symétries) ---------- */
  D.miroirs = () => {
    const a = F('ciel'), ok = F('sceaux');
    let s = salle(ok, '#7fd6d0') + deco(torche(120, 250, ok) + torche(1370, 250, ok));
    const et = [[620, 210], [700, 300], [560, 330], [760, 190]], O = [800, 280];
    s += Z('ciel', 'La carte du ciel', [480, 124, 640, 330], R(480, 124, 640, 330, 16, 'url(#gOr)', `stroke="${C.trait}" stroke-width="6"`) + R(502, 146, 596, 286, 8, 'url(#gCiel)') + serie(60, i => ci(510 + (i * 137) % 580, 154 + (i * 71) % 270, 1.6 + i % 3 * .7, '#fff', 'opacity=".75"')) + ci(...O, 15, C.or, 'class="scintille"')
      + `<g class="etoiles">${et.map(p => P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', '#ffe08a', `transform="translate(${p}) scale(17)"`)).join('')}${a ? et.map(([x, y]) => L(`M${x} ${y}L${1600 - x} ${560 - y}`, '#bfe6ff', 2.5, 'class="fil" pathLength="1" opacity=".6"') + P('M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z', C.bleu, `transform="translate(${1600 - x} ${560 - y}) scale(17)"`)).join('') : ''}</g>`);
    // miroirs de bronze
    const miroir = (x, y, k) => `<g transform="translate(${x} ${y})">${R(-8, 90, 16, 190, 5, 'url(#gBois)', `stroke="${C.trait}" stroke-width="4"`)}${P('M-60 280h120l12 24h-144z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`)}<ellipse rx="66" ry="92" fill="url(#gOr)" stroke="${C.trait}" stroke-width="6"/><ellipse rx="50" ry="75" fill="${a ? '#fff1c4' : '#d8b26a'}"/>${L('M-30-30Q-14-58 8-62M-34-6v14', '#fff', 7, 'opacity=".7"')}</g>`;
    s += deco(miroir(300, 470) + miroir(560, 540) + (a ? `<g class="rayon">${L('M800 280L300 470L560 540L1010 590', '#ffe9a8', 10, 'opacity=".45"')}${L('M800 280L300 470L560 540L1010 590', '#fff', 3)}</g>` : ''));
    s += Z('sceaux', 'Le coffret aux six sceaux', [860, 480, 300, 230], table(860, 660, 300, 60) + R(880, 520, 260, 140, 10, 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`) + `<g class="couvercle">${P(ok ? 'M880 520L900 452H1120L1140 520Z' : 'M876 520h268v-22q-134-40-268 0z', 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`)}</g>` + serie(6, i => ci(912 + i * 40, 590, 15, ok ? C.vert : C.rouge, `stroke="${C.trait}" stroke-width="4"`)) + R(880, 624, 260, 12, 0, 'url(#gOr)') + (ok ? ci(1010, 505, 70, 'url(#gFeu)') : ''));
    s += Z('statue', 'Le sarcophage de la reine', [1190, 224, 170, 490], P('M1176 706h198l14 22h-226z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + im('sarcophage', 1186, 220, 178, 490));
    s += deco(im('scarabee', 1060, 770, 54, 74, 'transform="rotate(70 1087 807)"') + jarre(120, 700, 1.1)) + zelie(690, 660, 132) + sortie();
    return cadre(s, 'La salle des miroirs');
  };

  /* ---------- Salle du scribe (calcul littéral) ---------- */
  D.scribe = () => {
    const a = F('papyrus'), b = F('briques'), ok = F('balance');
    let s = salle(ok, '#ffd98a') + deco(torche(520, 240, ok) + torche(1050, 240, ok));
    s += Z('papyrus', 'Le papyrus déchiré', [100, 140, 340, 420], im('papyrus', 100, 140, 340, 420, 'preserveAspectRatio="none"') + serie(4, i => signes(148, 206 + i * 78, a ? 230 : 106, 42, i % 3, 'opacity=".7"') + (a ? '' : L(`M290 ${228 + i * 78}h70`, C.rouge, 5, 'stroke-dasharray="4 14"'))) + (a ? im('oeil', 220, 488, 90, 46) : L('M276 176l-14 60 20 70-22 80 18 90-10 60', '#7a5a2c', 5)));
    // pyramide de briques
    const br = (x, y, t, i) => `<g class="brique">${R(x, y, 118, 62, 6, t ? 'url(#gOr)' : 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`)}${signes(x + 18, y + 14, 82, 34, 0, 'opacity=".55"')}</g>`;
    s += Z('briques', 'La pyramide de briques', [590, 440, 390, 270], P('M570 700h440l16 24h-472z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + [0, 1, 2].map(i => br(606 + i * 122, 638, false)).join('') + (b ? [0, 1].map(i => br(667 + i * 122, 572, true)).join('') + br(728, 506, true) + ci(787, 480, 22, C.or, 'class="scintille"') : [[660, 570], [796, 575], [734, 505]].map(([x, y]) => R(x, y, 118, 62, 6, 'none', `stroke="${C.creme}" stroke-width="4" stroke-dasharray="12 10" opacity=".7"`)).join('')));
    // balance
    const p = ok ? 0 : 13;
    s += Z('balance', 'La balance de Maât', [1060, 330, 340, 380], P('M1130 700h200l12 24h-224z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="5"`) + R(1221, 380, 18, 322, 6, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`) + `<g class="fleau" style="transform-box:view-box;transform-origin:1230px 392px;transform:rotate(${p}deg)">${R(1096, 384, 268, 16, 8, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`)}</g>` + [[-1, 1106], [1, 1354]].map(([d, x]) => { const y = 392 + d * p * 2.2; return `<g class="plateau">${L(`M${x} ${y}l-46 150M${x} ${y}l46 150`, C.trait, 4)}${P(`M${x - 58} ${y + 150}h116q-14 34-58 34t-58-34z`, 'url(#gOr)', `stroke="${C.trait}" stroke-width="4"`)}${d < 0 ? R(x - 24, y + 108, 48, 42, 6, '#8a6236', `stroke="${C.trait}" stroke-width="4"`) : P(`M${x - 8} ${y + 148}c-30-40-20-84 12-104 14 34 16 76-4 104z`, '#fdf0cf', `stroke="${C.trait}" stroke-width="3"`)}</g>`; }).join('') + im('ankh', 1205, 306, 50, 84));
    s += deco(R(100, 660, 380, 14, 4, 'url(#gBois)') + serie(6, i => ci(130 + i * 44, 640, 20, '#ecd2a0', `stroke="${C.trait}" stroke-width="4"`) + ci(130 + i * 44, 640, 8, '#c79a5f')) + serie(3, i => ci(152 + i * 44, 604, 20, '#fdf0cf', `stroke="${C.trait}" stroke-width="4"`) + ci(152 + i * 44, 604, 8, '#c79a5f')) + im('scribe', 330, 690, 170, 190)) + zelie(960, 690, 124) + sortie();
    return cadre(s, 'La salle du scribe');
  };

  /* ---------- Salle des offrandes (fractions) ---------- */
  D.offrandes = () => {
    const a = F('nil'), b = F('jarres'), ok = F('coffre');
    let s = salle(ok, '#ffb08a') + deco(torche(520, 250, ok) + torche(1068, 250, ok));
    // nilomètre : un puits gradué
    const h = a ? 225 : 66;
    s += Z('nil', 'Le nilomètre', [110, 130, 330, 580], R(110, 130, 330, 580, 14, 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + R(150, 166, 250, 520, 6, '#1d1208') + `<g class="eau">${R(150, 686 - h * 1.9, 250, h * 1.9, 0, 'url(#gEau)')}${L(`M150 ${686 - h * 1.9}q31-14 62 0t62 0 62 0 64 0`, '#d6fbf8', 6)}</g>` + R(246, 166, 58, 520, 0, '#ecd2a0', `stroke="${C.trait}" stroke-width="4"`) + serie(13, i => L(`M246 ${686 - i * 42}h${i % 4 ? 26 : 58}`, C.trait, i % 4 ? 4 : 7)) + serie(4, i => T(330, 694 - i * 168 + (i === 3 ? 22 : 0), i, 34, '#fdf0cf')));
    // jarres d’offrandes
    s += Z('jarres', 'Les quatre jarres', [540, 440, 500, 270], table(540, 632, 500, 76) + serie(4, i => `<g class="pot">${jarre(610 + i * 120, 526, 1.08, ['#c7683a', '#2c8f8a', '#d9a13c', '#8a4a9a'][i], b ? '<path d="M-24-12q24-26 48 0z" fill="#e9ae3c" stroke="#2a180b" stroke-width="5"/>' : '')}</g>`));
    s += deco(photo('fresque', 560, 286, 460, 112, `opacity=".8"`) + R(560, 286, 460, 112, 4, 'none', `stroke="${C.trait}" stroke-width="6"`));
    // coffre aux trois sacs
    s += Z('coffre', 'Le coffre de la reine', [1120, 470, 270, 240], (ok ? ci(1256, 520, 190, 'url(#gFeu)') : '') + `<g class="couvercle">${P(ok ? 'M1134 560L1150 476H1362L1378 560Z' : 'M1130 566q0-76 126-76t126 76z', 'url(#gOr)', `stroke="${C.trait}" stroke-width="6"`)}</g>` + (ok ? serie(9, i => ci(1160 + i * 24, 560 - i % 3 * 9, 16, ['#ffe08a', '#e9ae3c', C.bleu][i % 3], `stroke="${C.trait}" stroke-width="3"`)) : '') + R(1130, 562, 252, 142, 8, 'url(#gBois)', `stroke="${C.trait}" stroke-width="6"`) + R(1130, 562, 252, 22, 0, 'url(#gOr)') + R(1130, 640, 252, 14, 0, 'url(#gOr)') + ['Soleil', 'Lune', 'Étoile'].map((n, i) => E.symbole(n, 1184 + i * 72, 612, 20)).join('') + im('scarabee', 1236, 652, 42, 46));
    s += Z('masque', 'Le masque d’or', [1190, 236, 130, 170], im('masque', 1190, 236, 130, 170)) + deco(jarre(500, 760, .8, '#b8582f') + serie(12, i => ci(960 + i % 6 * 22, 828 - (i > 5 ? 18 : 0) + i % 2 * 4, 11, '#7a3f1d', `stroke="${C.trait}" stroke-width="3"`))) + zelie(730, 680, 128) + sortie();
    return cadre(s, 'La salle des offrandes');
  };

  /* ---------- Salle des arpenteurs (longueurs et aires) ---------- */
  D.arpenteurs = () => {
    const a = F('corde'), b = F('parcelles'), ok = F('bornes');
    let s = salle(ok, '#b9d98a') + deco(torche(500, 250, ok) + torche(1090, 250, ok));
    s += Z('corde', 'Les tendeurs de corde', [100, 200, 340, 510], photo('fresque', 110, 210, 320, 150) + R(110, 210, 320, 150, 4, 'none', `stroke="${C.trait}" stroke-width="7"`) + table(110, 560, 320, 134) + (a ? L('M160 540H380V430H160Z', '#e9c27a', 12) + serie(6, i => ci(160 + i * 44, 540, 9, C.brun) + ci(160 + i * 44, 430, 9, C.brun)) + [[160, 540], [380, 540], [160, 430], [380, 430]].map(([x, y]) => L(`M${x} ${y - 26}v40`, C.trait, 9)).join('') : L('M150 536q50-70 100-10t100-14 60 30M170 548q90-30 210-6', '#e9c27a', 12) + serie(6, i => ci(176 + i * 38, 520 + (i * 37) % 26, 9, C.brun))));
    // plan des champs au bord du Nil
    s += Z('parcelles', 'Le plan des champs', [560, 230, 470, 330], R(560, 230, 470, 330, 10, '#efd9ab', `stroke="${C.trait}" stroke-width="7"`) + P('M572 242H1018V300q-110 30-220 4T572 304Z', '#3fa6b5') + L('M600 268q30-12 60 0t60 0M820 266q30-12 60 0t60 0', '#d6fbf8', 5) + [['M610 520L650 400H790L750 520Z', '#8fbf5a'], ['M800 520V390L900 520Z', '#d9a94a']].map(([d, c]) => P(d, b ? c : '#d8c08c', `class="champ" stroke="${C.trait}" stroke-width="5"`)).join('') + ci(960, 440, 50, b ? '#4fb6c4' : '#d8c08c', `class="champ" stroke="${C.trait}" stroke-width="5"`) + (b ? serie(6, i => L(`M${636 + i * 22} 506l26-86`, '#5f8f35', 4)) : ''));
    // borne-cadenas à trois anneaux
    s += Z('bornes', 'La borne aux trois anneaux', [1130, 300, 240, 410], P('M1170 330L1250 270 1330 330 1350 706H1150Z', 'url(#gPierre)', `stroke="${C.trait}" stroke-width="6"`) + serie(3, i => `<g class="anneau">${R(1150 - i * 0, 400 + i * 80, 200, 56, 12, ok ? 'url(#gOr)' : '#8a6236', `stroke="${C.trait}" stroke-width="5"`)}${signes(1166, 410 + i * 80, 168, 36, i % 3, 'opacity=".8"')}</g>`) + P('M1250 292l26 34h-52z', C.or) + (ok ? ci(1250, 350, 80, 'url(#gFeu)') : ''));
    s += deco(table(640, 640, 320, 66) + im('rouleau', 680, 566, 90, 78) + im('rouleau', 800, 574, 80, 70) + L('M900 636l22-74 22 74', C.trait, 7) + im('anubis', 462, 600, 130, 258) + jarre(1080, 730, .8, '#d08a4a')) + zelie(840, 684, 126) + sortie();
    return cadre(s, 'La salle des arpenteurs');
  };

  /* Accueil, bilan et sortie : la pyramide au crépuscule ou au lever du soleil */
  const pyramide = (x, y, k, j) => `<g transform="translate(${x} ${y}) scale(${k})">${P('M0-400L460 0H-460Z', j ? '#e8b465' : '#8d5b34')}${P('M0-400L460 0H130Z', '#1c0f06', 'opacity=".42"')}${serie(11, i => L(`M${-(i + 1) * 40} ${-400 + (i + 1) * 34.8}H${(i + 1) * 40}`, '#2a180b', 3, 'opacity=".35"'))}${P('M-60 0V-86L0-124 60-86V0Z', '#170d05', 'stroke="#e2bb80" stroke-width="9"')}${ci(0, -40, 60, 'url(#gFeu)')}</g>`;
  E.dehors = (jour, plus = '') => defs + photo('dunes', 0, 0, 1600, 900) + (jour ? R(0, 0, 1600, 900, 0, '#ffb45c', 'opacity=".28"') + `<g class="astre">${ci(470, 300, 330, 'url(#gSoleil)')}</g>` : R(0, 0, 1600, 900, 0, '#1b1440', 'opacity=".5"') + ci(230, 170, 52, '#fdf0cf') + ci(250, 158, 46, '#4a3a55', 'opacity=".85"') + serie(70, i => ci((i * 137) % 1600, (i * 53) % 360, 1.5 + i % 3 * .6, '#fff', 'opacity=".8"'))) + pyramide(560, 740, 1.15, jour) + P('M0 900V742q220-46 470-10t520-2 610-14V900Z', jour ? '#d99a4e' : '#5a3a26') + plus;
  E.affiche = gagne => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${E.dehors(gagne, im('palmier', 40, 480, 210, 330) + im('zelie', gagne ? 330 : 700, 620, 150, 242) + (gagne ? AMU.map((a, i) => E.amulette(a, 530 + i * 84, 806, 36, true)).join('') : im('scarabee', 330, 800, 60, 82)))}</svg>`;
})(window.MJ);
