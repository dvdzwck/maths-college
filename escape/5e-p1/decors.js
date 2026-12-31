/* Décors de la Mission Astro-6 : dessins originaux en SVG (1600 × 900), sauf le robot, les astronautes et la météorite
   (Openclipart, CC0, déjà crédités sur le site). Les lumières s’allument quand un système est réparé. */
(function (MJ) {
  const E = MJ.Escape, I = '../../img/';
  const IMG = E.IMG = { vega: I + 'robots/robot-bleu.png', fille: I + 'espace/astronaute-fille.png', garcon: I + 'espace/astronaute-garcon.png', rocher: I + 'mars/rocher.png' };
  const C = { nuit: '#0b1424', trait: '#0a1a2b', m1: '#2b4a63', m2: '#1d3549', p1: '#3a607c', p2: '#24425a', clair: '#a9cbe0', creme: '#ffe9bd', rouge: '#ff6a55', vert: '#6fe3b4', jaune: '#ffc94d', bleu: '#6cc5ff' };
  const T = (x, y, t, s = 26, c = '#fff', plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const R = (x, y, w, h, r, f, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${plus}/>`;
  const ci = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const im = (n, x, y, w, plus = '') => `<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${w}" ${plus}/>`;
  /* zone cliquable : z, nom lu par les lecteurs d’écran, rectangle sensible [x, y, l, h], dessin */
  const Z = (z, nom, [x, y, w, hh], g) => `<g data-z="${z}" role="button" tabindex="0" aria-label="${nom}">${g}<rect class="cible" x="${x}" y="${y}" width="${w}" height="${hh}" rx="14"/></g>`;
  const voyant = (x, y, ok, r = 9) => ci(x, y, r * 2, ok ? C.vert : C.rouge, 'opacity=".25"') + ci(x, y, r, ok ? C.vert : C.rouge, ok ? '' : 'class="clignote"');
  const defs = `<defs>
    <linearGradient id="gMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#203a50"/><stop offset=".6" stop-color="${C.p1}"/><stop offset="1" stop-color="${C.p2}"/></linearGradient>
    <linearGradient id="gSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16293b"/><stop offset="1" stop-color="#2c4a61"/></linearGradient>
    <linearGradient id="gCiel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a0f2b"/><stop offset=".55" stop-color="#2a2360"/><stop offset="1" stop-color="#7a3a6d"/></linearGradient>
    <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0c6"/><stop offset=".5" stop-color="#5f839c"/><stop offset="1" stop-color="#3d5f78"/></linearGradient>
    <linearGradient id="gEcran" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3440"/><stop offset="1" stop-color="#07202b"/></linearGradient>
    <radialGradient id="gLueur"><stop offset="0" stop-color="#fff4d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
    <radialGradient id="gCoeur"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd36b"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <radialGradient id="gFaisceau"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#000" stop-opacity=".92"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>`;
  const etoiles = (x, y, w, hh, n, g = 7) => { let d = ''; for (let i = 0; i < n; i++) { g = (g * 73 + 41) % 1009; const a = x + g / 1009 * w; g = (g * 73 + 41) % 1009; d += `M${a.toFixed(0)} ${(y + g / 1009 * hh).toFixed(0)}h.01`; } return `<path d="${d}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`; };

  /* La pièce vide : mur en plaques, plafond à néons, sol en perspective */
  const piece = (ok, teinte) => {
    let s = R(0, 0, 1600, 720, 0, 'url(#gMur)') + R(0, 0, 1600, 720, 0, teinte, 'opacity=".16"');
    for (let i = 0; i <= 8; i++) s += `<path d="M${i * 200} 80V700" stroke="${C.trait}" stroke-width="5" opacity=".45"/><path d="M${i * 200 + 5} 80V700" stroke="#fff" stroke-width="2" opacity=".08"/>`;
    s += `<path d="M0 540H1600" stroke="${C.trait}" stroke-width="5" opacity=".35"/>`;
    for (let i = 0; i < 8; i++) for (const y of [100, 520, 560, 680]) s += ci(i * 200 + 18, y, 4, C.trait, 'opacity=".5"') + ci(i * 200 + 184, y, 4, C.trait, 'opacity=".5"');
    s += `<path d="M0 0H1600V62L1540 88H60L0 62Z" fill="#14283a"/>`;
    for (const x of [130, 520, 910, 1300]) s += R(x, 40, 170, 18, 9, ok ? '#fff3cf' : '#4a2b33') + (ok ? `<ellipse cx="${x + 85}" cy="70" rx="230" ry="210" fill="url(#gLueur)"/>` : '');
    s += `<path d="M0 700H1600V900H0Z" fill="url(#gSol)"/><path d="M0 700H1600" stroke="${C.trait}" stroke-width="10"/>`;
    for (let i = -8; i <= 8; i++) s += `<path d="M${800 + i * 110} 705L${800 + i * 235} 900" stroke="${C.trait}" stroke-width="3" opacity=".5"/>`;
    s += `<path d="M0 752H1600M0 822H1600" stroke="${C.trait}" stroke-width="3" opacity=".5"/>`;
    return s;
  };
  const porte = (z, x, nom, accent, ouverte, w = 160) => Z(z, 'Porte : ' + nom, [x - 14, 176, w + 28, 528],
    R(x - 14, 232, w + 28, 472, 26, '#12263a') + R(x, 246, w, 456, 16, ouverte ? '#0f1e2e' : 'url(#gMetal)')
    + (ouverte ? R(x, 246, w, 456, 16, accent, 'opacity=".32"') + `<path d="M${x} 640H${x + w}V702H${x}Z" fill="${accent}" opacity=".3"/>` + R(x, 246, 24, 456, 10, 'url(#gMetal)') + R(x + w - 24, 246, 24, 456, 10, 'url(#gMetal)')
      : `<path d="M${x + w / 2} 246V702" stroke="${C.trait}" stroke-width="6"/><path d="M${x + 18} 420l${w / 2 - 28} 40v36l-${w / 2 - 28}-40zM${x + w - 18} 420l-${w / 2 - 28} 40v36l${w / 2 - 28}-40z" fill="${C.trait}" opacity=".35"/>` + R(x + 22, 290, w - 44, 70, 12, '#0f2435') + voyant(x + w / 2, 325, false))
    + R(x - 8, 180, w + 16, 46, 12, '#0f2031') + R(x - 8, 180, 10, 46, 4, accent) + T(x + w / 2 + 3, 212, nom, nom.length > 11 ? 21 : 25, ouverte ? '#fff' : '#a9bccb'));
  const ecran = (x, y, w, hh, corps, r = 16) => R(x - 12, y - 12, w + 24, hh + 24, r + 8, '#10202f') + R(x, y, w, hh, r, 'url(#gEcran)') + corps + `<path d="M${x + 14} ${y + 10}h${w * .3}l-${hh * .35} ${hh * .45}h-${Math.max(0, w * .3 - hh * .35)}z" fill="#fff" opacity=".05"/>`;
  const vega = (x, y, w = 190) => Z('vega', 'Véga, le robot de bord', [x, y, w, w], `<ellipse cx="${x + w / 2}" cy="${y + w - 4}" rx="${w * .34}" ry="12" fill="#000" opacity=".3"/>` + `<g class="flotte">${im('vega', x, y, w)}</g>`);
  const boutons = (x, y, n, cols = [C.jaune, C.bleu, C.vert, C.rouge]) => Array.from({ length: n }, (_, i) => R(x + i * 26, y, 18, 12, 4, cols[i % cols.length], 'opacity=".9"')).join('');
  const alerte = ok => ok ? '' : `<rect class="alerte" width="1600" height="900" fill="#ff3d2e"/>`;
  const cadre = (corps, aria) => `<svg viewBox="0 0 1600 900" role="group" aria-label="${aria}">${defs}${corps}</svg>`;
  const rochers = n => [[520, 170, 60], [1010, 160, 84], [900, 330, 48], [640, 360, 74], [1080, 330, 56], [760, 150, 40]].slice(0, n).map(([x, y, w], i) => `<g class="derive" style="animation-delay:-${i * 3}s">${im('rocher', x, y, w)}</g>`).join('');

  const D = E.DECORS = {};

  /* ---------- Passerelle ---------- */
  D.passerelle = () => {
    const ok = E.fait('fusibles'), tout = ['radar', 'digicode', 'bouclier', 'bouteilles'].every(E.fait);
    let s = piece(ok, '#5a4fd0');
    s += R(408, 96, 784, 392, 60, '#12263a') + `<clipPath id="vitre"><rect x="430" y="116" width="740" height="352" rx="44"/></clipPath><g clip-path="url(#vitre)">` + R(430, 116, 740, 352, 0, 'url(#gCiel)')
      + `<ellipse cx="940" cy="400" rx="330" ry="90" fill="#c4528a" opacity=".22"/><ellipse cx="620" cy="190" rx="260" ry="70" fill="#4e7be0" opacity=".2"/>` + etoiles(430, 116, 740, 352, 90)
      + ci(545, 400, 92, '#e79a5b') + `<path d="M456 380q90 34 178 6M462 430q80 26 166 2" stroke="#c9743f" stroke-width="13" fill="none" opacity=".7"/><path d="M410 440Q545 330 700 356" stroke="#ffd9a3" stroke-width="7" fill="none" opacity=".7"/>` + `<g class="menace">${rochers(6)}</g></g>`
      + `<path d="M676 116V468M924 116V468" stroke="#12263a" stroke-width="14"/>`;
    s += porte('p-radar', 40, 'Poste radar', '#45d6c0', ok) + porte('p-coque', 226, 'Atelier', '#ffc94d', E.a('badge')) + porte('p-machines', 1214, 'Machines', '#ff9a4d', ok) + porte('p-survie', 1400, 'Survie', '#8fe07a', E.fait('digicode'));
    // boîte à fusibles
    s += Z('boite', 'Boîte à fusibles', [420, 502, 130, 176], R(424, 506, 122, 168, 14, 'url(#gMetal)') + R(438, 522, 94, 112, 8, '#0f2435') + Array.from({ length: 5 }, (_, i) => R(447 + i * 16, 538, 10, 80, 4, ok ? C.vert : '#31506a')).join('') + voyant(485, 654, ok, 7));
    // plan des câbles
    const cables = E.donnees('digicode').ordre, col = { Rouge: '#ff6a55', Bleu: '#6cc5ff', Vert: '#6fe3b4' };
    s += Z('cables', 'Plan des câbles', [1056, 502, 130, 176], R(1060, 506, 122, 168, 6, '#f3ead2') + T(1121, 534, 'Câbles', 20, '#24425a') + cables.map((c, i) => `<path d="M1076 ${566 + i * 36}h40q8 0 12-8t12-8h30" stroke="${col[c]}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join(''));
    // console du commandant
    s += `<path d="M560 560H1040L1100 770H500Z" fill="#3f647f"/><path d="M560 560H1040L1050 596H550Z" fill="#6b93ad"/><path d="M500 770H1100V800H500Z" fill="#152a3d"/>`;
    s += Z('console', 'Console du commandant', [640, 590, 320, 150], ecran(652, 602, 296, 126, tout ? T(800, 658, 'Saut prêt', 36, C.vert) + T(800, 696, 'Entrez le code', 22, '#bfe8dc') : ok ? T(800, 655, `${['radar', 'digicode', 'bouclier', 'bouteilles'].filter(E.fait).length} / 4`, 44, C.jaune) + T(800, 696, 'systèmes réparés', 22, '#bcd3e0') : T(800, 676, 'Hors tension', 28, '#5f7d8f')));
    s += boutons(560, 650, 3) + boutons(552, 690, 3, [C.bleu, C.rouge]) + boutons(970, 650, 3) + boutons(975, 690, 3, [C.vert, C.jaune]);
    // sièges, plante, tasse
    const siege = x => `<path d="M${x} 900V760q0-62 60-62h30q60 0 60 62V900Z" fill="#1c3247"/><path d="M${x + 16} 900V768q0-52 50-52h18q50 0 50 52V900Z" fill="#c8553d"/><path d="M${x + 28} 790h94" stroke="#8f3627" stroke-width="5"/>`;
    s += siege(330) + siege(1120);
    s += Z('plante', 'Plante', [606, 804, 90, 90], `<path d="M650 850q-46-20-40-46 34 4 40 40 2-50 34-50 10 34-28 56" fill="#5fbf6b"/><path d="M620 848h60l-8 42h-44z" fill="#e2875a"/>`);
    s += vega(870, 700, 180);
    if (!ok) {
      const pos = [[468, 470], [300, 806], [1240, 748], [1000, 540], [730, 850]], F = E.donnees('fusibles');
      s += F.ordre.map((v, i) => E.a('f' + i) ? '' : Z('f' + i, 'Un fusible brille ici', [pos[i][0] - 34, pos[i][1] - 26, 68, 52], `<g class="brille"><rect x="${pos[i][0] - 26}" y="${pos[i][1] - 11}" width="52" height="22" rx="8" fill="${C.jaune}"/><path d="M${pos[i][0] - 26} ${pos[i][1]}h-9M${pos[i][0] + 26} ${pos[i][1]}h9" stroke="#fff" stroke-width="6"/><path d="M${pos[i][0] - 14} ${pos[i][1] - 4}h20" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`)).join('');
      s += `<mask id="nuitM"><rect width="1600" height="900" fill="#fff"/><circle id="faisceau" cx="800" cy="520" r="250" fill="url(#gFaisceau)"/></mask><rect width="1600" height="900" fill="#02060d" opacity=".95" mask="url(#nuitM)" pointer-events="none"/>`;
      s += F.ordre.map((v, i) => E.a('f' + i) ? '' : `<g class="brille" pointer-events="none">${ci(pos[i][0] - 8, pos[i][1] - 4, 3, '#fff3c4')}</g>`).join('');
    } else if (!tout) s += alerte(false);
    return cadre(s, 'La passerelle du vaisseau');
  };
  const sortie = z => porte(z, 1416, 'Passerelle', '#9d92ff', true, 150);

  /* ---------- Poste radar ---------- */
  D.radar = () => {
    const a = E.fait('antenne'), ok = E.fait('radar');
    let s = piece(ok, '#16c2a8');
    let onde = ''; for (let x = 0; x <= 300; x += 6) onde += `${x ? 'L' : 'M'}${100 + x} ${(300 + (a ? Math.sin(x / 18) * 46 : Math.sin(x * 1.7) * 34 * Math.cos(x / 23) + Math.sin(x * 5.1) * 18)).toFixed(1)}`;
    s += Z('antenne', 'Poste d’écoute de l’antenne', [70, 190, 370, 500],
      ecran(90, 210, 320, 180, `<path d="${onde}" stroke="${a ? C.vert : C.rouge}" stroke-width="5" fill="none"/>`) + `<path d="M70 470H430L450 560H50Z" fill="#5d86a0"/><path d="M50 560H450V700H50Z" fill="#2f4f67"/>` + ci(150, 515, 30, '#12263a') + `<path d="M150 515l16-20" stroke="${C.jaune}" stroke-width="7" stroke-linecap="round"/>` + R(210, 498, 190, 12, 6, '#12263a') + R(290, 484, 18, 40, 6, C.jaune) + boutons(110, 600, 11) + voyant(410, 640, a)
      + `<path d="M330 470q-6-70 34-70t34 70" stroke="#12263a" stroke-width="12" fill="none"/>` + R(318, 446, 24, 36, 10, C.rouge) + R(386, 446, 24, 36, 10, C.rouge));
    s += Z('radar', 'Grand écran radar', [540, 110, 520, 480],
      ci(800, 340, 236, '#10202f') + ci(800, 340, 212, 'url(#gEcran)') + [60, 112, 164].map(r => ci(800, 340, r, 'none', `stroke="${ok ? C.vert : '#2c8f86'}" stroke-width="3" opacity=".7"`)).join('') + `<path d="M588 340H1012M800 128V552" stroke="#2c8f86" stroke-width="3" opacity=".7"/>`
      + (a ? `<g class="balai" style="transform-origin:800px 340px"><path d="M800 340L800 128A212 212 0 0 1 950 190Z" fill="${C.vert}" opacity=".35"/></g>` + [[720, 270], [880, 250], [860, 430], [700, 420], [930, 360]].map(([x, y]) => ci(x, y, 9, C.jaune, 'class="clignote"')).join('') : T(800, 350, 'Aucun signal', 30, '#6f9aa3')) + `<path d="M640 560H960L1010 700H590Z" fill="#3f647f"/>` + boutons(690, 610, 9) + voyant(800, 662, ok));
    s += Z('casier', 'Casier de rangement', [1110, 240, 230, 460], R(1116, 250, 218, 450, 14, 'url(#gMetal)') + [0, 1, 2].map(i => R(1134, 272 + i * 138, 182, 118, 8, '#24425a') + R(1200, 318 + i * 138, 50, 12, 6, '#a9cbe0')).join('') + (ok ? R(1134, 410, 182, 118, 8, '#0f1e2e') + R(1160, 450, 60, 40, 6, C.jaune, 'opacity=".25"') : voyant(1296, 432, false, 6)) + T(1225, 304, 'Archives', 20, '#cfe2ee'));
    s += sortie('sortie') + `<path d="M720 900v-70q0-50 80-50t80 50v70z" fill="#1c3247"/><path d="M738 900v-62q0-40 62-40t62 40v62z" fill="#2aa392"/>` + vega(1090, 706, 180);
    return cadre(s + alerte(ok), 'Le poste radar');
  };

  /* ---------- Salle des machines ---------- */
  D.machines = () => {
    const a = E.fait('allumage'), b = E.fait('tuyaux'), ok = E.fait('digicode');
    let s = piece(ok, '#ff8a3d');
    const tuyau = (d, c) => `<path d="${d}" stroke="${C.trait}" stroke-width="46" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="34" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="6" fill="none" opacity=".2" transform="translate(-7 -7)" stroke-linejoin="round"/>`;
    s += tuyau('M0 150H640', '#8a6a55') + tuyau('M1600 130H960', b ? '#4fa9c9' : '#6e5a5a') + tuyau('M1090 130V330H960', b ? '#4fa9c9' : '#6e5a5a') + tuyau('M1240 130V470H960', b ? '#6fc3b0' : '#6e5a5a') + tuyau('M1370 130V600', b ? '#e8a857' : '#6e5a5a');
    // réacteur
    s += R(620, 92, 360, 620, 60, '#12263a') + R(644, 110, 312, 590, 48, 'url(#gMetal)') + R(690, 170, 220, 270, 110, '#0b1a28') + (ok ? `<ellipse cx="800" cy="305" rx="150" ry="170" fill="url(#gCoeur)" class="coeur"/>` : a ? ci(800, 305, 60, 'url(#gCoeur)', 'opacity=".6"') : ci(800, 305, 34, '#40303a')) + R(690, 170, 220, 270, 110, 'none', 'stroke="#12263a" stroke-width="10"') + `<path d="M690 260h220M690 350h220" stroke="#12263a" stroke-width="7"/>`;
    s += Z('digicode', 'Digicode du réacteur', [680, 470, 240, 190], R(690, 480, 220, 170, 16, '#10202f') + R(708, 496, 184, 44, 8, '#07202b') + T(800, 528, ok ? 'ALLUMÉ' : '_ _ _', 28, ok ? C.vert : C.rouge) + Array.from({ length: 12 }, (_, i) => R(714 + (i % 6) * 30, 556 + Math.floor(i / 6) * 40, 22, 28, 5, '#6b93ad')).join(''));
    // séquence d’allumage
    s += Z('allumage', 'Pupitre d’allumage', [90, 230, 420, 470], ecran(116, 250, 368, 190, a ? T(300, 358, 'Séquence validée', 32, C.vert) : [0, 1, 2].map(i => R(140, 276 + i * 50, 320, 32, 8, '#12465a') + T(300, 300 + i * 50, ['? − ? ÷ ? + ?', '? × ( ? + ? ) − ?', '? + ? × ?²'][i], 24, '#8fd3e6')).join('')) + `<path d="M96 480H504L524 560H76Z" fill="#5d86a0"/><path d="M76 560H524V700H76Z" fill="#2f4f67"/>` + [0, 1, 2, 3].map(i => R(136 + i * 92, 494, 52, 52, 10, '#12263a') + R(154 + i * 92, a ? 498 : 520, 16, 26, 5, a ? C.vert : C.rouge)).join('') + boutons(120, 610, 14) + voyant(490, 650, a));
    // vannes
    s += Z('tuyaux', 'Vannes de refroidissement', [1030, 220, 340, 290], [[1090, 250], [1240, 300], [1240, 420], [1090, 330]].map(([x, y], i) => `<g ${b ? 'class="tourne" style="transform-origin:' + x + 'px ' + y + 'px"' : ''}>` + ci(x, y, 38, 'none', `stroke="${b ? C.bleu : C.rouge}" stroke-width="11"`) + `<path d="M${x - 36} ${y}h72M${x} ${y - 36}v72" stroke="${b ? C.bleu : C.rouge}" stroke-width="9"/></g>` + ci(x, y, 11, '#12263a')).join('') + (b ? '' : `<g class="vapeur"><path d="M1170 480q-20-30 6-54t-4-54" stroke="#dfe9ef" stroke-width="16" stroke-linecap="round" fill="none" opacity=".5"/></g>`));
    // les trois réservoirs
    const col = ['#ff6a55', '#6cc5ff', '#6fe3b4'];
    s += Z('cuves', 'Les trois réservoirs', [1016, 540, 330, 162], ['Rouge', 'Bleu', 'Vert'].map((n, i) => R(1024 + i * 108, 552, 96, 148, 26, '#12263a') + R(1032 + i * 108, 560, 80, 132, 20, col[i]) + R(1040 + i * 108, 606, 64, 34, 6, '#fff', 'opacity=".9"') + T(1072 + i * 108, 630, n, 20, '#12263a')).join(''));
    s += sortie('sortie') + vega(560, 716, 170);
    return cadre(s + alerte(ok), 'La salle des machines');
  };

  /* ---------- Atelier de la coque ---------- */
  D.coque = () => {
    const a = E.fait('cadre'), b = E.fait('plaques'), ok = E.fait('bouclier');
    let s = piece(ok, '#ffc94d');
    for (let i = 0; i < 40; i++) s += `<path d="M${i * 42 - 10} 700l24-24h18l-24 24z" fill="${C.jaune}" opacity=".7"/>`;
    // brèche
    const br = 'M800 140L870 196L850 236L980 330L948 382L1030 470L880 452L820 488L742 446L600 474L640 390L606 352L700 270L690 214L760 206Z';
    s += Z('breche', 'La brèche dans la coque', [590, 130, 450, 370], `<clipPath id="cB"><path d="${br}"/></clipPath><path d="${br}" fill="#0a0f2b" stroke="#12263a" stroke-width="16"/><g clip-path="url(#cB)">${R(580, 120, 470, 390, 0, 'url(#gCiel)')}${etoiles(590, 130, 450, 370, 50, 19)}${im('rocher', 850, 330, 70)}</g>`
      + (b ? `<path d="M800 130L1050 490H560Z" fill="#6b93ad"/><path d="M800 130L720 490M800 130L900 490" stroke="#24425a" stroke-width="6"/>` : '') + (a ? `<path d="M800 124L1056 494H552Z" fill="none" stroke="${C.trait}" stroke-width="34" stroke-linejoin="round"/><path d="M800 124L1056 494H552Z" fill="none" stroke="${C.jaune}" stroke-width="22" stroke-linejoin="round"/>` : `<g class="vapeur"><path d="M560 300q60 20 130 20M560 420q60-20 110-30" stroke="#dfe9ef" stroke-width="9" fill="none" stroke-linecap="round" opacity=".5"/></g>`) + (ok ? ci(806, 370, 262, C.bleu, 'opacity=".18"') + ci(806, 370, 262, 'none', `stroke="${C.bleu}" stroke-width="6" class="clignote"`) : ''));
    // râtelier de barres
    s += Z('barres', 'Râtelier de barres', [70, 220, 420, 480], R(80, 230, 400, 470, 16, '#1d3549') + R(80, 230, 400, 54, 16, '#12263a') + T(280, 267, 'Barres', 27, '#ffe2a0') + [360, 300, 220, 170, 130].map((w, i) => `<path d="M104 ${330 + i * 66}v18m0 0h14" stroke="#a9cbe0" stroke-width="6"/>` + R(112, 316 + i * 66, w * .95, 26, 8, a && i > 1 ? '#24425a' : C.jaune) + ci(126, 329 + i * 66, 6, '#12263a') + ci(98 + w * .95, 329 + i * 66, 6, '#12263a')).join(''));
    // découpeuse
    s += Z('plaques', 'Découpeuse laser', [1080, 300, 310, 400], R(1090, 520, 290, 180, 14, '#2f4f67') + `<path d="M1076 500H1394V528H1076Z" fill="#6b93ad"/>` + R(1300, 312, 40, 190, 8, 'url(#gMetal)') + R(1160, 312, 180, 40, 12, 'url(#gMetal)') + `<path d="M1176 352h32l-10 34h-12z" fill="#12263a"/><path d="M1192 386V498" stroke="${b ? C.vert : C.rouge}" stroke-width="5" class="clignote"/><path d="M1110 498l70-84 90 84z" fill="#a9cbe0"/>` + ecran(1120, 556, 150, 80, T(1195, 606, b ? 'OK' : '? °', 34, b ? C.vert : C.jaune), 10) + voyant(1330, 596, b));
    // générateur
    s += Z('bouclier', 'Générateur de bouclier', [560, 540, 480, 170], `<path d="M600 700l40-110h320l40 110z" fill="#3f647f"/>` + ecran(690, 580, 220, 84, T(800, 634, ok ? 'Bouclier actif' : 'Bouclier', 27, ok ? C.vert : '#8fb0c6'), 10) + ci(640, 640, 14, ok ? C.bleu : '#24425a') + ci(960, 640, 14, ok ? C.bleu : '#24425a'));
    s += sortie('sortie') + vega(400, 710, 175);
    return cadre(s + alerte(ok), 'L’atelier de la coque');
  };

  /* ---------- Module de survie ---------- */
  D.survie = () => {
    const a = E.fait('melange'), b = E.fait('journal'), ok = E.fait('bouteilles');
    let s = piece(ok, '#5fbf4a');
    const plante = (x, y, k, vert) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0Q${vert ? '-6 -60 0 -120' : '-20 -40 -50 -54'}" stroke="${vert ? '#3f9a55' : '#7a7a4a'}" stroke-width="9" fill="none"/>${vert ? '<path d="M0-40q-54-4-60-44 50 0 60 44M0-66q54-6 58-46-48 2-58 46M0-100q-34-14-28-52 34 14 28 52M0-100q34-14 28-52-34 14-28 52" fill="#62c46e"/>' : '<path d="M-22-28q-40 24-26 52 34-14 26-52M-44-50q-44 6-48 38 40 2 48-38" fill="#98935a"/>'}</g>`;
    // serre
    s += R(560, 104, 480, 210, 30, '#12263a') + R(576, 120, 448, 178, 20, '#173a3a') + R(576, 120, 448, 178, 20, ok ? '#d9ffd0' : '#ff9a7a', 'opacity=".12"') + [640, 720, 800, 880, 960].map((x, i) => plante(x, 280, .8 + (i % 2) * .15, ok)).join('') + R(576, 272, 448, 26, 6, '#6b4a34') + `<path d="M725 120v178M875 120v178" stroke="#12263a" stroke-width="8"/>`;
    // capsules
    const pal = ['#6cc5ff', '#6fe3b4', '#ffc94d', '#ff8f8f'];
    s += Z('melange', 'Réserve de capsules d’air', [70, 210, 420, 490], R(80, 220, 400, 480, 18, '#1d3549') + Array.from({ length: 20 }, (_, i) => ci(134 + (i % 5) * 73, 278 + Math.floor(i / 5) * 78, 28, pal[(i * 7 + 3) % 4], a ? '' : 'opacity=".55"') + ci(126 + (i % 5) * 73, 269 + Math.floor(i / 5) * 78, 8, '#fff', 'opacity=".6"')).join('') + ecran(110, 580, 340, 84, T(280, 632, a ? 'Mélange réglé' : 'Mélange inconnu', 28, a ? C.vert : C.rouge), 12));
    // écran température
    s += Z('journal', 'Écran des températures', [570, 350, 460, 350], ecran(590, 366, 420, 200, `<path d="M620 540H990M620 540V390" stroke="#3d7f8f" stroke-width="4"/><path d="M620 500L666 520L712 470L758 420L804 440L850 400L896 470L942 510L988 480" stroke="${b ? C.vert : C.jaune}" stroke-width="6" fill="none" stroke-linejoin="round"/>`) + `<path d="M570 592H1030L1050 700H550Z" fill="#3f647f"/>` + boutons(650, 630, 11) + voyant(990, 655, b));
    // bouteilles
    const niv = ok ? [.6, .6, .6, .6] : [.85, .3, .7, .45];
    s += Z('bouteilles', 'Bouteilles d’oxygène', [1080, 230, 300, 470], R(1084, 640, 292, 60, 10, '#1d3549') + niv.map((n, i) => { const x = 1096 + i * 70; return R(x + 18, 270, 22, 40, 6, '#a9cbe0') + R(x, 300, 58, 350, 26, '#12263a') + R(x + 7, 307, 44, 336, 20, '#23455c') + `<clipPath id="bt${i}"><rect x="${x + 7}" y="307" width="44" height="336" rx="20"/></clipPath><rect x="${x + 7}" y="${643 - 336 * n}" width="44" height="${336 * n}" fill="${ok ? C.vert : C.bleu}" clip-path="url(#bt${i})"/>`; }).join('') + `<path d="M1124 270V246H1334V270M1194 246V270M1264 246V270" stroke="#a9cbe0" stroke-width="10" fill="none"/>`);
    s += sortie('sortie') + im('fille', 620, 690, 190) + vega(850, 710, 175);
    return cadre(s + alerte(ok), 'Le module de survie');
  };

  /* Image d’accueil et de fin : le vaisseau dans la ceinture d’astéroïdes */
  E.vaisseau = (x, y, k = 1, feu = true) => `<g transform="translate(${x} ${y}) scale(${k})">${feu ? '<path class="feu" d="M-190-26q-90 26-150 26 60 0 150 26z" fill="#ffc94d"/><path class="feu" d="M-190-14q-50 14-90 14 40 0 90 14z" fill="#fff"/>' : ''}<path d="M-150-40L-210-110H-150L-60-46ZM-150 40L-210 110H-150L-60 46Z" fill="#c8553d"/><path d="M-200-34Q-60-80 60-62Q180-44 250 0Q180 44 60 62Q-60 80-200 34Z" fill="#dbe8f0"/><path d="M-200 0H250Q180 44 60 62Q-60 80-200 34Z" fill="#9dbbcd"/><path d="M110-46Q180-34 214-6Q160 6 104-2Z" fill="#2a5f86"/><path d="M124-38Q164-30 184-16" stroke="#bfe6ff" stroke-width="5" fill="none"/>${[-110, -50, 10].map(a => ci(a, -8, 17, '#1d3549') + ci(a, -8, 11, feu ? '#ffe39a' : '#4a3a3a')).join('')}<path d="M-200-34v68h-22v-68z" fill="#24425a"/><text x="-52" y="42" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#24425a">ASTRO-6</text></g>`;
  E.affiche = gagne => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${R(0, 0, 1600, 900, 0, 'url(#gCiel)')}<ellipse cx="1200" cy="720" rx="760" ry="190" fill="#c4528a" opacity=".22"/><ellipse cx="300" cy="200" rx="560" ry="150" fill="#4e7be0" opacity=".2"/>${etoiles(0, 0, 1600, 900, 220)}${ci(1400, 760, 300, gagne ? '#4f9fd8' : '#e79a5b')}<path d="M1120 700q270 90 560 0M1130 850q250 70 540-10" stroke="${gagne ? '#7fd08a' : '#c9743f'}" stroke-width="44" fill="none" opacity=".65"/>${gagne ? '' : `<g class="derive">${im('rocher', 120, 560, 190)}</g><g class="derive" style="animation-delay:-4s">${im('rocher', 420, 90, 110)}${im('rocher', 980, 640, 130)}</g><g class="derive" style="animation-delay:-7s">${im('rocher', 1380, 150, 160)}</g>`}<g class="flotte">${E.vaisseau(470, 330, 1.05, !!gagne)}</g>${gagne ? im('fille', 240, 600, 230) + im('garcon', 440, 610, 230) + im('vega', 650, 600, 230) : ''}</svg>`;
  E.COUL = C;
})(window.MJ);
