/* Décors de la Mission Astro-6 : dessins originaux en SVG (1600 × 900), sauf le robot, les astronautes et la météorite
   (Openclipart, CC0, déjà crédités sur le site). Les lumières s’allument quand un système est réparé. */
(function (MJ) {
  const E = MJ.Escape, I = '../../img/';
  const IMG = E.IMG = { vega: I + 'robots/robot-bleu.png', fille: I + 'espace/astronaute-fille.png', garcon: I + 'espace/astronaute-garcon.png', rocher: I + 'mars/rocher.png', planete: I + 'astro6/planete.png', lune: I + 'astro6/lune.png', terre: I + 'astro6/terre.png',
    espace: I + 'astro6/espace.jpg', passerelle: I + 'astro6/passerelle.jpg', radar: I + 'astro6/radar.jpg', machines: I + 'astro6/machines.jpg', coque: I + 'astro6/coque.jpg', survie: I + 'astro6/survie.jpg' };
  const C = { nuit: '#0b1424', trait: '#0a1a2b', m1: '#2b4a63', m2: '#1d3549', p1: '#3a607c', p2: '#24425a', clair: '#a9cbe0', creme: '#ffe9bd', rouge: '#ff6a55', vert: '#6fe3b4', jaune: '#ffc94d', bleu: '#6cc5ff' };
  const T = (x, y, t, s = 26, c = '#fff', plus = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const R = (x, y, w, h, r, f, plus = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${plus}/>`;
  const ci = (x, y, r, f, plus = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${plus}/>`;
  const im = (n, x, y, w, plus = '') => `<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${w}" ${plus}/>`;
  /* zone cliquable : z, nom lu par les lecteurs d’écran, rectangle sensible [x, y, l, h], dessin */
  const Z = (z, nom, [x, y, w, hh], g) => `<g data-z="${z}" role="button" tabindex="0" aria-label="${nom}">${g}<rect class="cible" x="${x}" y="${y}" width="${w}" height="${hh}" rx="14"/></g>`;
  const voyant = (x, y, ok, r = 9) => ci(x, y, r * 2, ok ? C.vert : C.rouge, 'opacity=".25"') + ci(x, y, r, ok ? C.vert : C.rouge, ok ? '' : 'class="clignote"');
  const defs = `<defs>
    <linearGradient id="gCons" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b87a4"/><stop offset=".12" stop-color="#456d89"/><stop offset="1" stop-color="#26445a"/></linearGradient>
    <linearGradient id="gCons2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b6079"/><stop offset="1" stop-color="#1b3448"/></linearGradient>
    <linearGradient id="gOmbre" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#050c16" stop-opacity=".6"/><stop offset=".14" stop-color="#050c16" stop-opacity="0"/><stop offset=".86" stop-color="#050c16" stop-opacity="0"/><stop offset="1" stop-color="#050c16" stop-opacity=".6"/></linearGradient>
    <pattern id="pGrille" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11h22M11 0v22" stroke="#0a1a2b" stroke-width="4"/></pattern>
    <pattern id="pLignes" width="6" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h6" stroke="#000" stroke-width="1.6" opacity=".22"/></pattern>
    <linearGradient id="gMur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#203a50"/><stop offset=".6" stop-color="${C.p1}"/><stop offset="1" stop-color="${C.p2}"/></linearGradient>
    <linearGradient id="gSol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#16293b"/><stop offset="1" stop-color="#2c4a61"/></linearGradient>
    <linearGradient id="gCiel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0a0f2b"/><stop offset=".55" stop-color="#2a2360"/><stop offset="1" stop-color="#7a3a6d"/></linearGradient>
    <linearGradient id="gMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb0c6"/><stop offset=".5" stop-color="#5f839c"/><stop offset="1" stop-color="#3d5f78"/></linearGradient>
    <linearGradient id="gEcran" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d3440"/><stop offset="1" stop-color="#07202b"/></linearGradient>
    <radialGradient id="gLueur"><stop offset="0" stop-color="#fff4d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
    <radialGradient id="gCoeur"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#ffd36b"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
    <radialGradient id="gFaisceau"><stop offset="0" stop-color="#000"/><stop offset=".55" stop-color="#000" stop-opacity=".92"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
  </defs>`;
  /* Photo de banque d’images qui remplit un rectangle */
  const photo = E.photo = (n, x, y, w, hh, plus = '') => `<image href="${IMG[n]}" x="${x}" y="${y}" width="${w}" height="${hh}" preserveAspectRatio="xMidYMid slice" ${plus}/>`;
  const etoiles = (x, y, w, hh, n, g = 7) => { let d = ''; for (let i = 0; i < n; i++) { g = (g * 73 + 41) % 1009; const a = x + g / 1009 * w; g = (g * 73 + 41) % 1009; d += `M${a.toFixed(0)} ${(y + g / 1009 * hh).toFixed(0)}h.01`; } return `<path d="${d}" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>`; };

  /* La pièce vide : mur en plaques, plafond à néons, sol en perspective */
  const piece = (ok, teinte, lieu) => {
    let s = R(0, 0, 1600, 720, 0, 'url(#gMur)') + R(0, 0, 1600, 720, 0, teinte, 'opacity=".16"') + photo(lieu, 0, 60, 1600, 660, `opacity="${ok ? .5 : .34}"`) + R(0, 0, 1600, 720, 0, teinte, 'opacity=".2"') + R(0, 0, 1600, 720, 0, '#0a1a2b', 'opacity=".22"');
    for (let i = 0; i <= 8; i++) s += `<path d="M${i * 200} 80V700" stroke="${C.trait}" stroke-width="5" opacity=".45"/><path d="M${i * 200 + 5} 80V700" stroke="#fff" stroke-width="2" opacity=".08"/>`;
    s += `<path d="M0 540H1600" stroke="${C.trait}" stroke-width="5" opacity=".35"/>`;
    for (let i = 0; i < 8; i++) for (const y of [100, 520, 560, 680]) s += ci(i * 200 + 18, y, 4, C.trait, 'opacity=".5"') + ci(i * 200 + 184, y, 4, C.trait, 'opacity=".5"');
    // plaques nuancées, grilles d’aération, visserie
    for (let i = 0; i < 8; i++) s += `<path d="M${i * 200 + 7} 86H${i * 200 + 193}V120L${i * 200 + 7} 200Z" fill="#fff" opacity=".045"/><path d="M${i * 200 + 7} 700V560H${i * 200 + 193}V640Z" fill="#000" opacity=".1"/>`;
    for (const x of [24, 1424]) s += R(x, 106, 152, 46, 8, '#12263a') + [0, 1, 2, 3].map(i => R(x + 12, 113 + i * 9, 128, 4, 2, '#4a708b')).join('');
    s += R(0, 660, 1600, 40, 0, '#12263a', 'opacity=".55"') + Array.from({ length: 32 }, (_, i) => R(i * 50 + 12, 676, 26, 7, 3, ok ? '#ffe9bd' : C.rouge, `opacity="${ok ? .75 : .3}"`)).join('');
    // plafond : poutres, câbles qui pendent, tuyau
    s += `<path d="M0 0H1600V62L1540 88H60L0 62Z" fill="#14283a"/><path d="M0 14H1600" stroke="#24425a" stroke-width="12"/>` + Array.from({ length: 17 }, (_, i) => `<path d="M${i * 100} 0v${i % 2 ? 62 : 84}" stroke="#0a1a2b" stroke-width="7"/>`).join('') + `<path d="M330 84q40 46 96 4M1150 84q60 58 130 2M700 86q30 28 74 0" stroke="#0a1a2b" stroke-width="7" fill="none"/><path d="M336 84q46 34 86 4" stroke="#c8553d" stroke-width="4" fill="none"/><path d="M1158 84q60 44 116 2" stroke="#ffc94d" stroke-width="4" fill="none"/>`;
    for (const x of [130, 520, 910, 1300]) s += R(x - 10, 32, 190, 34, 12, '#0a1a2b') + `<g class="neon">` + R(x, 40, 170, 18, 9, ok ? '#fff3cf' : '#4a2b33') + (ok ? `<ellipse cx="${x + 85}" cy="70" rx="230" ry="210" fill="url(#gLueur)"/><path d="M${x} 66h170l130 634h-430z" fill="#fff4d6" opacity=".035"/>` : '') + '</g>';
    // sol : dalles, grille éclairée, reflets
    s += `<path d="M0 700H1600V900H0Z" fill="url(#gSol)"/><path d="M0 700H1600" stroke="${C.trait}" stroke-width="10"/>`;
    for (let i = -8; i <= 8; i++) s += `<path d="M${800 + i * 110} 705L${800 + i * 235} 900" stroke="${C.trait}" stroke-width="3" opacity=".5"/><path d="M${803 + i * 110} 705L${804 + i * 235} 900" stroke="#fff" stroke-width="2" opacity=".07"/>`;
    s += `<path d="M0 752H1600M0 822H1600" stroke="${C.trait}" stroke-width="3" opacity=".5"/><path d="M470 756H1130L1210 818H390Z" fill="${teinte}" opacity=".3"/><path d="M470 756H1130L1210 818H390Z" fill="url(#pGrille)"/>`;
    s += [300, 800, 1300].map(x => `<ellipse cx="${x}" cy="780" rx="210" ry="46" fill="${ok ? '#fff4d6' : C.rouge}" opacity="${ok ? .1 : .06}"/>`).join('') + R(0, 0, 1600, 900, 0, 'url(#gOmbre)');
    return s;
  };
  const porte = (z, x, nom, accent, ouverte, w = 160) => Z(z, 'Porte : ' + nom, [x - 14, 176, w + 28, 528],
    R(x - 14, 232, w + 28, 472, 26, '#12263a') + R(x, 246, w, 456, 16, ouverte ? '#0f1e2e' : 'url(#gMetal)')
    + (ouverte ? R(x, 246, w, 456, 16, accent, 'opacity=".32"') + `<path d="M${x + 24} 560L${x + w / 2 - 14} 500H${x + w / 2 + 14}L${x + w - 24} 560V702H${x + 24}Z" fill="${accent}" opacity=".3"/><path d="M${x + w / 2 - 14} 500V330H${x + w / 2 + 14}V500M${x + 24} 270L${x + w / 2 - 14} 330M${x + w - 24} 270L${x + w / 2 + 14} 330" stroke="${accent}" stroke-width="4" fill="none" opacity=".6"/>` + ci(x + w / 2, 306, 7, '#fff', 'class="scintille"') + R(x, 246, 24, 456, 10, 'url(#gMetal)') + R(x + w - 24, 246, 24, 456, 10, 'url(#gMetal)')
      : `<path d="M${x + w / 2} 246V702" stroke="${C.trait}" stroke-width="6"/><path d="M${x + 18} 420l${w / 2 - 28} 40v36l-${w / 2 - 28}-40zM${x + w - 18} 420l-${w / 2 - 28} 40v36l${w / 2 - 28}-40z" fill="${C.trait}" opacity=".35"/>` + R(x + 22, 290, w - 44, 70, 12, '#0f2435') + voyant(x + w / 2, 325, false) + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${x + 4 + i * (w - 8) / 6} 690l14-26h12l-14 26z" fill="${C.jaune}" opacity=".7"/>`).join('') + [264, 684].map(y => ci(x + 10, y, 4, C.trait) + ci(x + w - 10, y, 4, C.trait)).join(''))
    + R(x - 8, 180, w + 16, 46, 12, '#0f2031') + R(x - 8, 180, 10, 46, 4, accent) + T(x + w / 2 + 3, 212, nom, nom.length > 11 ? 21 : 25, ouverte ? '#fff' : '#a9bccb'));
  const ecran = (x, y, w, hh, corps, r = 16) => R(x - 12, y - 12, w + 24, hh + 24, r + 8, '#10202f') + R(x, y, w, hh, r, 'url(#gEcran)') + corps + R(x, y, w, hh, r, 'url(#pLignes)') + R(x, y, w, hh, r, 'none', 'stroke="#5fc4cf" stroke-width="2" opacity=".35"') + ci(x - 5, y - 5, 2.6, '#6b93ad') + ci(x + w + 5, y - 5, 2.6, '#6b93ad') + `<path d="M${x + 14} ${y + 10}h${w * .3}l-${hh * .35} ${hh * .45}h-${Math.max(0, w * .3 - hh * .35)}z" fill="#fff" opacity=".05"/>`;
  const vega = (x, y, w = 190) => Z('vega', 'Véga, le robot de bord', [x, y, w, w], `<ellipse cx="${x + w / 2}" cy="${y + w - 4}" rx="${w * .34}" ry="12" fill="#000" opacity=".3"/>` + `<g class="flotte">${im('vega', x, y, w)}</g>`);
  const boutons = (x, y, n, cols = [C.jaune, C.bleu, C.vert, C.rouge]) => Array.from({ length: n }, (_, i) => R(x + i * 26 - 2, y - 2, 22, 18, 6, '#0f2031') + R(x + i * 26, y, 18, 12, 4, cols[i % cols.length], i % 3 ? 'opacity=".9"' : 'class="scintille lent" style="animation-delay:-' + i * .4 + 's"') + R(x + i * 26 + 3, y + 2, 12, 3, 1.5, '#fff', 'opacity=".5"')).join('');
  const alerte = ok => ok ? '' : `<rect class="alerte" width="1600" height="900" fill="#ff3d2e"/>`;
  const cadre = (corps, aria) => `<svg viewBox="0 0 1600 900" role="group" aria-label="${aria}">${defs}<g class="decor-tout">${corps}</g></svg>`;
  const rochers = n => [[520, 170, 60], [1010, 160, 84], [900, 330, 48], [640, 360, 74], [1080, 330, 56], [760, 150, 40]].slice(0, n).map(([x, y, w], i) => `<g class="derive" style="animation-delay:-${i * 3}s">${im('rocher', x, y, w)}</g>`).join('');

  /* Objets de décor, sans action */
  const deco = g => `<g pointer-events="none">${g}</g>`;
  const cadran = (x, y, r, a, c = C.jaune) => ci(x, y, r + 6, '#0f2031') + ci(x, y, r, '#f3ead2') + `<path d="M${x - r * .7} ${y + r * .35}A${r * .8} ${r * .8} 0 1 1 ${x + r * .7} ${y + r * .35}" stroke="${c}" stroke-width="${r * .16}" fill="none"/><path d="M${x} ${y}L${x + Math.cos(a) * r * .68} ${y + Math.sin(a) * r * .68}" stroke="#24313d" stroke-width="4" stroke-linecap="round"/>` + ci(x, y, 4, '#24313d');
  const caisse = (x, y, w, hh, c = '#8a6a4a', t = '') => `<ellipse cx="${x + w / 2}" cy="${y + hh}" rx="${w * .58}" ry="9" fill="#000" opacity=".28"/>` + R(x, y, w, hh, 7, c) + R(x, y, w, hh, 7, 'none', 'stroke="#0a1a2b" stroke-width="5" opacity=".6"') + `<path d="M${x + 6} ${y + 6}h${w - 12}" stroke="#fff" stroke-width="4" opacity=".2"/><path d="M${x} ${y + hh * .3}h${w}" stroke="#0a1a2b" stroke-width="4" opacity=".4"/>` + (t ? T(x + w / 2, y + hh * .75, t, 19, '#fff3cf') : '');
  const helice = (x, y, r, tourne) => ci(x, y, r + 8, '#0f2031') + ci(x, y, r, '#1d3549') + `<g class="helice${tourne ? ' tourne' : ''}">${ci(x, y, r - 2, 'transparent')}${[0, 90, 180, 270].map(a => `<path d="M${x} ${y}q${r * .5}-${r * .75} ${r * .15}-${r * .92}q-${r * .5} ${r * .3}-${r * .15} ${r * .92}" fill="#8fb0c6" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g>` + ci(x, y, r * .18, C.jaune) + `<path d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="#0f2031" stroke-width="3" opacity=".6"/>`;
  const hublot = (x, y, r) => ci(x, y, r + 14, '#12263a') + ci(x, y, r + 8, 'url(#gMetal)') + ci(x, y, r, 'url(#gCiel)') + etoiles(x - r * .65, y - r * .65, r * 1.3, r * 1.3, 14, x % 97) + `<path d="M${x - r * .6} ${y - r * .3}a${r * .7} ${r * .7} 0 0 1 ${r * .7}-${r * .45}" stroke="#fff" stroke-width="5" fill="none" opacity=".45" stroke-linecap="round"/>` + Array.from({ length: 8 }, (_, i) => ci(x + Math.cos(i * .785) * (r + 9), y + Math.sin(i * .785) * (r + 9), 3, '#0a1a2b')).join('');

  const D = E.DECORS = {};

  /* ---------- Passerelle ---------- */
  D.passerelle = () => {
    const ok = E.fait('fusibles'), tout = ['radar', 'digicode', 'bouclier', 'bouteilles'].every(E.fait);
    let s = piece(ok, '#5a4fd0', 'passerelle');
    s += R(408, 96, 784, 392, 60, '#12263a') + `<clipPath id="vitre"><rect x="430" y="116" width="740" height="352" rx="44"/></clipPath><g clip-path="url(#vitre)">` + R(430, 116, 740, 352, 0, 'url(#gCiel)') + photo('espace', 430, 116, 740, 352, 'opacity=".75"')
      + `` + etoiles(430, 116, 740, 352, 90)
      + im('planete', 445, 300, 200) + im('lune', 1078, 138, 64) + `<g class="menace">${rochers(6)}</g></g>`
      + `<path d="M676 116V468M924 116V468" stroke="#12263a" stroke-width="14"/>` + deco(`<path d="M470 128H640L560 456H450Z" fill="#fff" opacity=".05"/><path d="M960 128H1010L930 456H930V230Z" fill="#fff" opacity=".05"/>` + Array.from({ length: 13 }, (_, i) => ci(440 + i * 60, 106, 4, '#4a708b') + ci(440 + i * 60, 478, 4, '#4a708b')).join(''));
    s += porte('p-radar', 40, 'Poste radar', '#45d6c0', ok) + porte('p-coque', 226, 'Atelier', '#ffc94d', E.a('badge')) + porte('p-machines', 1214, 'Machines', '#ff9a4d', ok) + porte('p-survie', 1400, 'Survie', '#8fe07a', E.fait('digicode'));
    // boîte à fusibles
    s += Z('boite', 'Boîte à fusibles', [420, 502, 130, 176], R(424, 506, 122, 168, 14, 'url(#gMetal)') + R(438, 522, 94, 112, 8, '#0f2435') + Array.from({ length: 5 }, (_, i) => R(447 + i * 16, 538, 10, 80, 4, ok ? C.vert : '#31506a')).join('') + voyant(485, 654, ok, 7));
    // plan des câbles
    const cables = E.donnees('digicode').ordre, col = { Rouge: '#ff6a55', Bleu: '#6cc5ff', Vert: '#6fe3b4' };
    s += Z('cables', 'Plan des câbles', [1056, 502, 130, 176], R(1060, 506, 122, 168, 6, '#f3ead2') + T(1121, 534, 'Câbles', 20, '#24425a') + cables.map((c, i) => `<path d="M1076 ${566 + i * 36}h40q8 0 12-8t12-8h30" stroke="${col[c]}" stroke-width="10" fill="none" stroke-linecap="round"/>`).join(''));
    // console du commandant
    s += `<path d="M560 560H1040L1100 770H500Z" fill="url(#gCons)"/><path d="M560 560H1040L1050 596H550Z" fill="#6b93ad"/><path d="M500 770H1100V800H500Z" fill="#152a3d"/>`;
    s += Z('console', 'Console du commandant', [640, 590, 320, 150], ecran(652, 602, 296, 126, tout ? T(800, 658, 'Saut prêt', 36, C.vert) + T(800, 696, 'Entrez le code', 22, '#bfe8dc') : ok ? T(800, 655, `${['radar', 'digicode', 'bouclier', 'bouteilles'].filter(E.fait).length} / 4`, 44, C.jaune) + T(800, 696, 'systèmes réparés', 22, '#bcd3e0') : T(800, 676, 'Hors tension', 28, '#5f7d8f')));
    // hologramme du vaisseau : chaque zone passe au vert quand son système est réparé
    if (ok) s += deco(`<path d="M690 596L650 500H950L910 596Z" fill="${C.bleu}" opacity=".12"/><g class="holo"><path d="M690 548q70-34 130-26 60 8 96 26-36 20-96 26-60 6-130-26zM700 536l-34-26h26l44 18M700 560l-34 26h26l44-20" fill="${C.bleu}" fill-opacity=".22" stroke="#bfe6ff" stroke-width="3"/>${[['radar', 870], ['digicode', 712], ['bouclier', 770], ['bouteilles', 822]].map(([e, x]) => ci(x, 548, 8, E.fait(e) ? C.vert : C.rouge)).join('')}</g>`);
    s += boutons(560, 650, 3) + boutons(552, 690, 3, [C.bleu, C.rouge]) + boutons(970, 650, 3) + boutons(975, 690, 3, [C.vert, C.jaune]);
    // sièges, plante, tasse
    const siege = x => `<path d="M${x + 45} 706v-30h60v30" stroke="#0a1a2b" stroke-width="10" fill="#1c3247"/><path d="M${x + 6} 830h-20v70M${x + 144} 830h20v70" stroke="#0a1a2b" stroke-width="14" fill="none"/>`+`<path d="M${x} 900V760q0-62 60-62h30q60 0 60 62V900Z" fill="#1c3247"/><path d="M${x + 16} 900V768q0-52 50-52h18q50 0 50 52V900Z" fill="#c8553d"/><path d="M${x + 28} 790h94" stroke="#8f3627" stroke-width="5"/><path d="M${x + 34} 744q41-24 82 0" stroke="#fff" stroke-width="5" opacity=".25" fill="none"/><path d="M${x + 75} 794v106" stroke="#8f3627" stroke-width="4"/>${ci(x + 52, 764, 4, '#8f3627')}${ci(x + 98, 764, 4, '#8f3627')}`;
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
    let s = piece(ok, '#16c2a8', 'radar');
    s += deco(R(92, 160, 316, 12, 4, '#8a6a4a') + [0, 1, 2, 3, 4, 5].map(i => R(112 + i * 21, 112 + i % 3 * 7, 17, 48 - i % 3 * 7, 3, ['#c8553d', '#6cc5ff', '#ffc94d', '#6fe3b4', '#9d92ff', '#e2875a'][i])).join('') + `<path d="M262 160l22-44 22 44M284 116v-14" stroke="#a9cbe0" stroke-width="6" fill="none"/>` + ci(284, 100, 7, C.rouge, 'class="clignote"') + R(336, 126, 50, 34, 6, '#24425a') + ci(350, 143, 8, C.jaune) + ci(372, 143, 8, C.jaune) + hublot(1225, 158, 46)
      + R(462, 250, 66, 190, 10, '#12263a') + [0, 1, 2, 3].map(i => R(472, 262 + i * 44, 46, 32, 5, '#0d3440') + `<path d="M476 ${280 + i * 44}l8-${8 + i * 2} 9 ${12 - i} 8-9 11 6" stroke="${C.vert}" stroke-width="3" fill="none"/>`).join('') + `<path d="M495 440v90q0 40-60 40" stroke="#0a1a2b" stroke-width="8" fill="none"/>` + caisse(60, 740, 120, 84, '#5d7a52', 'SONDES') + caisse(196, 770, 84, 60, '#8a6a4a'));
    let onde = ''; for (let x = 0; x <= 300; x += 6) onde += `${x ? 'L' : 'M'}${100 + x} ${(300 + (a ? Math.sin(x / 18) * 46 : Math.sin(x * 1.7) * 34 * Math.cos(x / 23) + Math.sin(x * 5.1) * 18)).toFixed(1)}`;
    s += Z('antenne', 'Poste d’écoute de l’antenne', [70, 190, 370, 500],
      ecran(90, 210, 320, 180, `<path class="onde" pathLength="1" d="${onde}" stroke="${a ? C.vert : C.rouge}" stroke-width="5" fill="none"/>`) + `<path d="M70 470H430L450 560H50Z" fill="#5d86a0"/><path d="M50 560H450V700H50Z" fill="url(#gCons2)"/>` + ci(150, 515, 30, '#12263a') + `<path class="aiguille" d="M150 515l16-20" stroke="${C.jaune}" stroke-width="7" stroke-linecap="round"/>` + R(210, 498, 190, 12, 6, '#12263a') + R(290, 484, 18, 40, 6, C.jaune) + boutons(110, 600, 11) + voyant(410, 640, a)
      + `<path d="M330 470q-6-70 34-70t34 70" stroke="#12263a" stroke-width="12" fill="none"/>` + R(318, 446, 24, 36, 10, C.rouge) + R(386, 446, 24, 36, 10, C.rouge));
    s += Z('radar', 'Grand écran radar', [540, 110, 520, 480],
      ci(800, 340, 236, '#10202f') + ci(800, 340, 212, 'url(#gEcran)') + Array.from({ length: 36 }, (_, i) => `<path d="M800 134v${i % 3 ? 8 : 16}" stroke="#6fb8b0" stroke-width="3" transform="rotate(${i * 10} 800 340)"/>`).join('') + [60, 112, 164].map(r => ci(800, 340, r, 'none', `stroke="${ok ? C.vert : '#2c8f86'}" stroke-width="3" opacity=".7"`)).join('') + `<path d="M588 340H1012M800 128V552" stroke="#2c8f86" stroke-width="3" opacity=".7"/>`
      + (a ? `<g class="balai" style="transform-origin:800px 340px"><path d="M800 340L800 128A212 212 0 0 1 950 190Z" fill="${C.vert}" opacity=".35"/></g>` + [[720, 270], [880, 250], [860, 430], [700, 420], [930, 360]].map(([x, y]) => ci(x, y, 9, C.jaune, 'class="clignote"')).join('') : T(800, 350, 'Aucun signal', 30, '#6f9aa3')) + `<path d="M640 560H960L1010 700H590Z" fill="url(#gCons)"/>` + boutons(690, 610, 9) + voyant(800, 662, ok));
    s += Z('casier', 'Casier de rangement', [1110, 240, 230, 460], R(1116, 250, 218, 450, 14, 'url(#gMetal)') + [0, 1, 2].map(i => R(1134, 272 + i * 138, 182, 118, 8, '#24425a') + R(1200, 318 + i * 138, 50, 12, 6, '#a9cbe0')).join('') + (ok ? `<g class="tiroir">${R(1134, 410, 182, 60, 8, '#0f1e2e')}${[0, 1, 2, 3, 4].map(i => R(1146 + i * 33, 420 + i % 2 * 6, 26, 40, 3, ['#f3ead2', '#ffc94d', '#6cc5ff'][i % 3])).join('')}${R(1126, 452, 198, 96, 8, 'url(#gMetal)')}${R(1196, 494, 58, 12, 6, '#24425a')}</g>` : voyant(1296, 432, false, 6)) + T(1225, 304, 'Archives', 20, '#cfe2ee'));
    s += sortie('sortie') + `<path d="M720 900v-70q0-50 80-50t80 50v70z" fill="#1c3247"/><path d="M738 900v-62q0-40 62-40t62 40v62z" fill="#2aa392"/>` + vega(1090, 706, 180);
    return cadre(s + alerte(ok), 'Le poste radar');
  };

  /* ---------- Salle des machines ---------- */
  D.machines = () => {
    const a = E.fait('allumage'), b = E.fait('tuyaux'), ok = E.fait('digicode');
    let s = piece(ok, '#ff8a3d', 'machines');
    const tuyau = (d, c) => `<path d="${d}" stroke="${C.trait}" stroke-width="46" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="${c}" stroke-width="34" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="6" fill="none" opacity=".2" transform="translate(-7 -7)" stroke-linejoin="round"/>`;
    s += tuyau('M0 150H640', '#8a6a55') + tuyau('M1600 130H960', b ? '#4fa9c9' : '#6e5a5a') + tuyau('M1090 130V330H960', b ? '#4fa9c9' : '#6e5a5a') + tuyau('M1240 130V470H960', b ? '#6fc3b0' : '#6e5a5a') + tuyau('M1370 130V600', b ? '#e8a857' : '#6e5a5a');
    s += deco([[90, 150], [330, 150], [560, 150], [1000, 130], [1160, 130], [1300, 130], [1500, 130]].map(([x, y]) => R(x, y - 29, 20, 58, 5, '#a9845f') + ci(x + 10, y - 20, 3, '#0a1a2b') + ci(x + 10, y + 20, 3, '#0a1a2b')).join('') + [[565, 262, a ? -.6 : 2.6], [565, 360, b ? -1 : .5], [565, 458, ok ? -.8 : 2.7]].map(([x, y, g], i) => cadran(x, y, 34, g, [C.jaune, C.bleu, C.rouge][i])).join('')
      + `<path d="M530 520h70l-35 60z" fill="${C.jaune}" stroke="#0a1a2b" stroke-width="5" transform="rotate(180 565 550)"/>` + T(565, 574, '!', 34, '#0a1a2b') + caisse(210, 770, 130, 70, '#c8553d', 'OUTILS') + `<path d="M245 770v-16h60v16" stroke="#0a1a2b" stroke-width="8" fill="none"/>` + `<path d="M1180 800q60-50 120 0" stroke="#0a1a2b" stroke-width="12" fill="none"/><path d="M1170 806q70-66 140 0" stroke="#ff9a4d" stroke-width="6" fill="none"/>`);
    // réacteur
    s += R(620, 92, 360, 620, 60, '#12263a') + R(644, 110, 312, 590, 48, 'url(#gMetal)') + R(690, 170, 220, 270, 110, '#0b1a28') + (ok ? `<ellipse cx="800" cy="305" rx="150" ry="170" fill="url(#gCoeur)" class="coeur"/>` : a ? ci(800, 305, 60, 'url(#gCoeur)', 'opacity=".6"') : ci(800, 305, 34, '#40303a')) + R(690, 170, 220, 270, 110, 'none', 'stroke="#12263a" stroke-width="10"') + `<path d="M690 260h220M690 350h220" stroke="#12263a" stroke-width="7"/><path d="M716 200q-26 50-26 105t26 105" stroke="#fff" stroke-width="7" fill="none" opacity=".22"/>` + [662, 938].map(x => [140, 210, 280, 350, 420, 490, 560, 630].map(y => ci(x, y, 5, '#24425a') + ci(x - 1, y - 1, 2, '#cfe2ee')).join('')).join('') + [0, 1, 2, 3, 4].map(i => R(636, 180 + i * 50, 14, 34, 5, ok ? C.jaune : '#24425a', ok ? `class="scintille" style="animation-delay:-${i * .4}s"` : '') + R(950, 180 + i * 50, 14, 34, 5, ok ? C.jaune : '#24425a', ok ? `class="scintille" style="animation-delay:-${i * .4}s"` : '')).join('');
    s += Z('digicode', 'Digicode du réacteur', [680, 470, 240, 190], R(690, 480, 220, 170, 16, '#10202f') + R(708, 496, 184, 44, 8, '#07202b') + T(800, 528, ok ? 'ALLUMÉ' : '_ _ _', 28, ok ? C.vert : C.rouge) + Array.from({ length: 12 }, (_, i) => R(714 + (i % 6) * 30, 556 + Math.floor(i / 6) * 40, 22, 28, 5, '#6b93ad')).join(''));
    // séquence d’allumage
    s += Z('allumage', 'Pupitre d’allumage', [90, 230, 420, 470], ecran(116, 250, 368, 190, a ? T(300, 358, 'Séquence validée', 32, C.vert) : [0, 1, 2].map(i => R(140, 276 + i * 50, 320, 32, 8, '#12465a') + T(300, 300 + i * 50, ['? − ? ÷ ? + ?', '? × ( ? + ? ) − ?', '? + ? × ?²'][i], 24, '#8fd3e6')).join('')) + `<path d="M96 480H504L524 560H76Z" fill="#5d86a0"/><path d="M76 560H524V700H76Z" fill="url(#gCons2)"/>` + [0, 1, 2, 3].map(i => R(136 + i * 92, 494, 52, 52, 10, '#12263a') + R(154 + i * 92, a ? 498 : 520, 16, 26, 5, a ? C.vert : C.rouge, 'class="levier"')).join('') + boutons(120, 610, 14) + voyant(490, 650, a));
    // vannes
    s += Z('tuyaux', 'Vannes de refroidissement', [1030, 220, 340, 290], [[1090, 250], [1240, 300], [1240, 420], [1090, 330]].map(([x, y], i) => `<g class="vanne${b ? ' tourne' : ''}">` + ci(x, y, 38, 'none', `stroke="${b ? C.bleu : C.rouge}" stroke-width="11"`) + `<path d="M${x - 36} ${y}h72M${x} ${y - 36}v72" stroke="${b ? C.bleu : C.rouge}" stroke-width="9"/></g>` + ci(x, y, 11, '#12263a')).join('') + (b ? '' : `<g class="vapeur"><path d="M1170 480q-20-30 6-54t-4-54" stroke="#dfe9ef" stroke-width="16" stroke-linecap="round" fill="none" opacity=".5"/></g>`));
    // les trois réservoirs
    const col = ['#ff6a55', '#6cc5ff', '#6fe3b4'];
    s += Z('cuves', 'Les trois réservoirs', [1016, 540, 330, 162], ['Rouge', 'Bleu', 'Vert'].map((n, i) => R(1024 + i * 108, 552, 96, 148, 26, '#12263a') + R(1032 + i * 108, 560, 80, 132, 20, col[i]) + R(1040 + i * 108, 568, 14, 112, 7, '#fff', 'opacity=".28"') + R(1056 + i * 108, 540, 32, 14, 5, '#a9cbe0') + R(1040 + i * 108, 606, 64, 34, 6, '#fff', 'opacity=".9"') + T(1072 + i * 108, 630, n, 20, '#12263a')).join(''));
    s += sortie('sortie') + vega(560, 716, 170);
    return cadre(s + alerte(ok), 'La salle des machines');
  };

  /* ---------- Atelier de la coque ---------- */
  D.coque = () => {
    const a = E.fait('cadre'), b = E.fait('plaques'), ok = E.fait('bouclier');
    let s = piece(ok, '#ffc94d', 'coque');
    for (let i = 0; i < 40; i++) s += `<path d="M${i * 42 - 10} 700l24-24h18l-24 24z" fill="${C.jaune}" opacity=".7"/>`;
    const outil = (x, g) => `<g transform="translate(${x} 0)">${g}</g>`;
    s += deco(R(84, 100, 392, 106, 10, '#6b4a34') + R(84, 100, 392, 106, 10, 'none', 'stroke="#0a1a2b" stroke-width="5"') + Array.from({ length: 24 }, (_, i) => ci(104 + i % 12 * 32, 120 + Math.floor(i / 12) * 64, 3, '#3d291c')).join('')
      + outil(120, '<path d="M0 124v56" stroke="#a9cbe0" stroke-width="11" stroke-linecap="round"/><path d="M-13 112v14q13 14 26 0v-14" stroke="#a9cbe0" stroke-width="8" fill="none"/>') + outil(180, '<path d="M0 134v52" stroke="#c98d56" stroke-width="10" stroke-linecap="round"/><path d="M-22 118h40v20h-40z" fill="#8fb0c6"/>') + outil(222, '<path d="M0 186L62 120l12 12L16 192z" fill="#a9cbe0"/><path d="M58 116l24-6 6 20-14 8z" fill="#c8553d"/>') + outil(345, '<path d="M0 120q30-14 34 24t-10 40h-26q-12-50 2-64z" fill="#ffc94d"/><path d="M4 140h28v18h-28z" fill="#12263a"/>') + outil(420, '<path d="M0 116h14v40h-14z" fill="#c8553d"/><path d="M7 156v34" stroke="#a9cbe0" stroke-width="7"/>')
      + `<path d="M1236 88V214" stroke="#0a1a2b" stroke-width="7"/><path d="M1212 214h48l-8 26h-32z" fill="${C.jaune}"/><path d="M1236 240v14q26 4 22 24t-32 12" stroke="#a9cbe0" stroke-width="8" fill="none" stroke-linecap="round"/>` + R(1090, 106, 116, 80, 8, C.jaune) + T(1148, 138, 'Casque', 24, '#24313d') + T(1148, 166, 'obligatoire', 20, '#24313d') + R(1290, 106, 90, 80, 8, '#f3ead2') + `<path d="M1306 168l28-46 30 46z" fill="none" stroke="#24425a" stroke-width="5"/>`
      + caisse(70, 750, 150, 90, '#8a6a4a', 'RIVETS') + caisse(236, 786, 90, 56, '#5d7a94') + `<path d="M1090 836l40-60h180l40 60z" fill="#8fb0c6"/><path d="M1078 820l40-60h180l40 60z" fill="#a9cbe0" stroke="#0a1a2b" stroke-width="4"/><path d="M1130 800h150" stroke="#fff" stroke-width="5" opacity=".5"/>`);
    // brèche
    const br = 'M800 140L870 196L850 236L980 330L948 382L1030 470L880 452L820 488L742 446L600 474L640 390L606 352L700 270L690 214L760 206Z';
    s += Z('breche', 'La brèche dans la coque', [590, 130, 450, 370], `<clipPath id="cB"><path d="${br}"/></clipPath><path d="${br}" fill="#0a0f2b" stroke="#12263a" stroke-width="16"/><g clip-path="url(#cB)">${R(580, 120, 470, 390, 0, 'url(#gCiel)')}${photo('espace', 580, 120, 470, 390, 'opacity=".8"')}${etoiles(590, 130, 450, 370, 50, 19)}${im('rocher', 850, 330, 70)}</g>`
      + (b ? `<path class="tole" d="M800 130L720 490H560Z" fill="#7ba3bd"/><path class="tole" d="M800 130L900 490H720Z" fill="#6b93ad"/><path class="tole" d="M800 130L1050 490H900Z" fill="#5b839d"/><path d="M800 130L720 490M800 130L900 490" stroke="#24425a" stroke-width="6"/>` + [[640, 460], [690, 460], [760, 460], [860, 460], [930, 460], [990, 460], [770, 260], [805, 260], [845, 260]].map(([x, y]) => ci(x, y, 5, '#24425a')).join('') : '') + (a ?  `<path class="soude" pathLength="1" d="M800 124L1056 494H552Z" fill="none" stroke="${C.trait}" stroke-width="34" stroke-linejoin="round"/><path class="soude" pathLength="1" d="M800 124L1056 494H552Z" fill="none" stroke="${C.jaune}" stroke-width="22" stroke-linejoin="round"/>` : `<g class="vapeur"><path d="M560 300q60 20 130 20M560 420q60-20 110-30" stroke="#dfe9ef" stroke-width="9" fill="none" stroke-linecap="round" opacity=".5"/></g>`) + (ok ? ci(806, 370, 262, C.bleu, 'opacity=".18" class="dome"') + ci(806, 370, 262, 'none', `stroke="${C.bleu}" stroke-width="6" class="dome scintille"`) : ''));
    // râtelier de barres
    s += Z('barres', 'Râtelier de barres', [70, 220, 420, 480], R(80, 230, 400, 470, 16, '#1d3549') + R(80, 230, 400, 54, 16, '#12263a') + T(280, 267, 'Barres', 27, '#ffe2a0') + [360, 300, 220, 170, 130].map((w, i) => `<path d="M104 ${330 + i * 66}v18m0 0h14" stroke="#a9cbe0" stroke-width="6"/>` + R(112, 316 + i * 66, w * .95, 26, 8, a && i > 1 ? '#24425a' : C.jaune) + ci(126, 329 + i * 66, 6, '#12263a') + ci(98 + w * .95, 329 + i * 66, 6, '#12263a')).join(''));
    // découpeuse
    s += Z('plaques', 'Découpeuse laser', [1080, 300, 310, 400], R(1090, 520, 290, 180, 14, 'url(#gCons2)') + `<path d="M1076 500H1394V528H1076Z" fill="#6b93ad"/>` + R(1300, 312, 40, 190, 8, 'url(#gMetal)') + R(1160, 312, 180, 40, 12, 'url(#gMetal)') + `<path d="M1176 352h32l-10 34h-12z" fill="#12263a"/><path d="M1192 386V498" stroke="${b ? C.vert : C.rouge}" stroke-width="5" class="clignote"/><path d="M1110 498l70-84 90 84z" fill="#a9cbe0"/>` + ecran(1120, 556, 150, 80, T(1195, 606, b ? 'OK' : '? °', 34, b ? C.vert : C.jaune), 10) + voyant(1330, 596, b));
    // générateur
    s += Z('bouclier', 'Générateur de bouclier', [560, 540, 480, 170], `<path d="M600 700l40-110h320l40 110z" fill="url(#gCons)"/>` + ecran(690, 580, 220, 84, T(800, 634, ok ? 'Bouclier actif' : 'Bouclier', 27, ok ? C.vert : '#8fb0c6'), 10) + ci(640, 640, 14, ok ? C.bleu : '#24425a') + ci(960, 640, 14, ok ? C.bleu : '#24425a'));
    s += sortie('sortie') + vega(400, 710, 175);
    return cadre(s + alerte(ok), 'L’atelier de la coque');
  };

  /* ---------- Module de survie ---------- */
  D.survie = () => {
    const a = E.fait('melange'), b = E.fait('journal'), ok = E.fait('bouteilles');
    let s = piece(ok, '#5fbf4a', 'survie');
    const plante = (x, y, k, vert) => `<g transform="translate(${x} ${y}) scale(${k})"><g class="pousse"><path d="M0 0Q${vert ? '-6 -60 0 -120' : '-20 -40 -50 -54'}" stroke="${vert ? '#3f9a55' : '#7a7a4a'}" stroke-width="9" fill="none"/>${vert ? '<path d="M0-40q-54-4-60-44 50 0 60 44M0-66q54-6 58-46-48 2-58 46M0-100q-34-14-28-52 34 14 28 52M0-100q34-14 28-52-34 14-28 52" fill="#62c46e"/>' : '<path d="M-22-28q-40 24-26 52 34-14 26-52M-44-50q-44 6-48 38 40 2 48-38" fill="#98935a"/>'}</g></g>`;
    // serre
    s += R(560, 104, 480, 210, 30, '#12263a') + R(576, 120, 448, 178, 20, '#173a3a') + R(576, 120, 448, 178, 20, ok ? '#d9ffd0' : '#ff9a7a', 'opacity=".12"') + [640, 720, 800, 880, 960].map((x, i) => plante(x, 280, .8 + (i % 2) * .15, ok)).join('') + R(576, 272, 448, 26, 6, '#6b4a34') + `<path d="M725 120v178M875 120v178" stroke="#12263a" stroke-width="8"/>`;
    s += deco([[640, 720], [800, 880]].flat().map(x => `<path d="M${x - 26} 120h52l14 20h-80z" fill="#0f2031"/>` + R(x - 28, 138, 56, 7, 3, ok ? '#fff3cf' : '#5a4038') + (ok ? `<path d="M${x - 28} 145h56l40 127h-136z" fill="#fff6c9" opacity=".12"/>` : '')).join('') + (ok ? [[676, 262, C.rouge], [846, 262, C.jaune], [926, 262, C.rouge]].map(([x, y, c]) => ci(x, y, 9, c)).join('') : '')
      + helice(170, 152, 44, a) + helice(280, 152, 44, a) + helice(390, 152, 44, a)
      + R(1096, 106, 200, 92, 20, '#12263a') + R(1104, 114, 184, 76, 14, '#1f4f6b') + `<path d="M1104 150q46-12 92 0t92 0v26q0 14-14 14h-156q-14 0-14-14z" fill="${C.bleu}"/>` + T(1196, 140, 'Eau', 22) + `<path d="M1296 152h40v90" stroke="#0a1a2b" stroke-width="13" fill="none"/><path d="M1296 152h40v90" stroke="#6b93ad" stroke-width="7" fill="none"/>` + cadran(1356, 144, 26, ok ? -.8 : 2.4, C.vert)
      + caisse(96, 772, 150, 74, '#8a6a4a') + [0, 1, 2, 3].map(i => `<path d="M${118 + i * 34} 772q-12-26 0-34 12 8 0 34" fill="#62c46e"/>` + ci(118 + i * 34, 772, 14, i % 2 ? '#e2875a' : '#c8553d')).join('') + `<path d="M1190 790h70v50h-70zM1260 800l40-24" stroke="#0a1a2b" stroke-width="5" fill="#5fa9c9"/><path d="M1196 790q30-46 58 0" stroke="#0a1a2b" stroke-width="7" fill="none"/>`);
    // capsules
    const pal = ['#6cc5ff', '#6fe3b4', '#ffc94d', '#ff8f8f'];
    s += Z('melange', 'Réserve de capsules d’air', [70, 210, 420, 490], R(80, 220, 400, 480, 18, '#1d3549') + Array.from({ length: 20 }, (_, i) => ci(134 + (i % 5) * 73, 278 + Math.floor(i / 5) * 78, 28, pal[(i * 7 + 3) % 4], a ? '' : 'opacity=".55"') + ci(126 + (i % 5) * 73, 269 + Math.floor(i / 5) * 78, 8, '#fff', 'opacity=".6"')).join('') + ecran(110, 580, 340, 84, T(280, 632, a ? 'Mélange réglé' : 'Mélange inconnu', 28, a ? C.vert : C.rouge), 12));
    // écran température
    s += Z('journal', 'Écran des températures', [570, 350, 460, 350], ecran(590, 366, 420, 200, `<path d="M620 540H990M620 540V390" stroke="#3d7f8f" stroke-width="4"/><path d="M620 500L666 520L712 470L758 420L804 440L850 400L896 470L942 510L988 480" class="courbe" pathLength="1" stroke="${b ? C.vert : C.jaune}" stroke-width="6" fill="none" stroke-linejoin="round"/>`) + `<path d="M570 592H1030L1050 700H550Z" fill="url(#gCons)"/>` + boutons(650, 630, 11) + voyant(990, 655, b));
    // bouteilles
    const niv = ok ? [.6, .6, .6, .6] : [.85, .3, .7, .45];
    s += Z('bouteilles', 'Bouteilles d’oxygène', [1080, 230, 300, 470], R(1084, 640, 292, 60, 10, '#1d3549') + niv.map((n, i) => { const x = 1096 + i * 70; return R(x + 18, 270, 22, 40, 6, '#a9cbe0') + R(x, 300, 58, 350, 26, '#12263a') + R(x + 7, 307, 44, 336, 20, '#23455c') + `<clipPath id="bt${i}"><rect x="${x + 7}" y="307" width="44" height="336" rx="20"/></clipPath><rect x="${x + 7}" y="${643 - 336 * n}" width="44" height="${336 * n}" fill="${ok ? C.vert : C.bleu}" class="niveau" style="clip-path:none" rx="16"/>` + R(x + 13, 322, 9, 300, 5, '#fff', 'opacity=".22"'); }).join('') + `<path d="M1124 270V246H1334V270M1194 246V270M1264 246V270" stroke="#a9cbe0" stroke-width="10" fill="none"/>`);
    s += sortie('sortie') + im('fille', 620, 690, 190) + vega(850, 710, 175);
    return cadre(s + alerte(ok), 'Le module de survie');
  };

  /* Image d’accueil et de fin : le vaisseau dans la ceinture d’astéroïdes */
  E.vaisseau = (x, y, k = 1, feu = true) => `<g transform="translate(${x} ${y}) scale(${k})">${feu ? '<path class="feu" d="M-190-26q-90 26-150 26 60 0 150 26z" fill="#ffc94d"/><path class="feu" d="M-190-14q-50 14-90 14 40 0 90 14z" fill="#fff"/>' : ''}<path d="M-150-40L-210-110H-150L-60-46ZM-150 40L-210 110H-150L-60 46Z" fill="#c8553d"/><path d="M-200-34Q-60-80 60-62Q180-44 250 0Q180 44 60 62Q-60 80-200 34Z" fill="#dbe8f0"/><path d="M-200 0H250Q180 44 60 62Q-60 80-200 34Z" fill="#9dbbcd"/><path d="M110-46Q180-34 214-6Q160 6 104-2Z" fill="#2a5f86"/><path d="M124-38Q164-30 184-16" stroke="#bfe6ff" stroke-width="5" fill="none"/>${[-110, -50, 10].map(a => ci(a, -8, 17, '#1d3549') + ci(a, -8, 11, feu ? '#ffe39a' : '#4a3a3a')).join('')}<path d="M-200-34v68h-22v-68z" fill="#24425a"/><text x="-52" y="42" font-family="Baloo 2,sans-serif" font-weight="800" font-size="30" fill="#24425a">ASTRO-6</text></g>`;
  E.affiche = gagne => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${defs}${R(0, 0, 1600, 900, 0, 'url(#gCiel)')}${photo('espace', 0, 0, 1600, 900, 'opacity=".7"')}${etoiles(0, 0, 1600, 900, 220)}${im(gagne ? 'terre' : 'planete', 1090, 450, 620)}${gagne ? '' : `<g class="derive">${im('rocher', 120, 560, 190)}</g><g class="derive" style="animation-delay:-4s">${im('rocher', 420, 90, 110)}${im('rocher', 980, 640, 130)}</g><g class="derive" style="animation-delay:-7s">${im('rocher', 1380, 150, 160)}</g>`}<g class="flotte">${E.vaisseau(470, 330, 1.05, !!gagne)}</g>${gagne ? im('fille', 240, 600, 230) + im('garcon', 440, 610, 230) + im('vega', 650, 600, 230) : ''}</svg>`;
  E.COUL = C;
})(window.MJ);
