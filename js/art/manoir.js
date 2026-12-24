/* Univers « Le Manoir des mille portes » (4e · chapitre 14 Probabilités).
   Un manoir hanté plus drôle qu'effrayant : fantômes maladroits, portes mystères, bocaux de bonbons, horloge et parquet qui grince.
   Mascotte : Drapo le fantôme. Palette : violet nuit, lilas, orange citrouille, vert gelée, jaune bougie. */
(function (MJ) {
  const O = '#24163f', NUIT = '#3a2470', MAUVE = '#7a4fd0', LILAS = '#efe6ff', CITR = '#ff9f40', GELEE = '#8fdc6a', OR = '#ffd166', BOIS = '#8a5a2e';
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/manoir/. */
  const IMG = 'img/manoir/';
  ART.img = Object.fromEntries(['drapo', 'porcelaine', 'farceur', 'citrouillon', 'chauvesouris', 'chat', 'araignee', 'manoir', 'bougie', 'bonbon'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.bougie;       // image du carnet de cours
  ART.img.guide = ART.img.drapo;         // image à droite de la carte du carnet
  ART.mascot = ART.img.drapo;
  ART.mascotAlt = 'Drapo le fantôme, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}" ${extra}>${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;

  /* Une porte en ogive, dans un cadre 120 × 170 ; dedans : image cachée derrière le battant (class mah-battant, qui s'ouvre) */
  const porteG = (c, t = '', dedans = '') => `<path d="M8 166V62Q8 8 60 8T112 62V166Z" fill="#c9b8ea" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M20 166V64Q20 20 60 20T100 64V166Z" fill="${O}"/>
    ${dedans ? img(dedans, 28, 78, 64, 70) : ''}<g class="mah-battant"><path d="M20 166V64Q20 20 60 20T100 64V166Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M40 27V164M60 21V164M80 27V164" stroke="${O}" stroke-width="2" opacity=".45"/><path d="M22 74H98M22 140H98" stroke="${O}" stroke-width="6" opacity=".7"/><circle cx="88" cy="112" r="6" fill="${OR}" stroke="${O}" stroke-width="3"/>${t ? txt(60, 118, t, t.length > 2 ? 26 : 36, OR, `stroke="${O}" stroke-width="6" paint-order="stroke"`) : ''}</g>`;
  ART.porte = (c = MAUVE, t = '', dedans = '') => `<svg class="mah-porte" viewBox="0 0 120 170" aria-hidden="true">${porteG(c, t, dedans)}</svg>`;
  ART.COULPORTES = ['#7a4fd0', '#c2571a', '#2f7d4f'];

  /* Bulle de prix accrochée à une porte de la scène */
  const pancarte = (x, y, t, l = 74) => `<path d="M${x - 16} ${y - 14}L${x} ${y - 30}L${x + 16} ${y - 14}" fill="none" stroke="${O}" stroke-width="3"/><rect x="${x - l / 2}" y="${y - 14}" width="${l}" height="32" rx="7" fill="#fff8e6" stroke="${O}" stroke-width="3"/>${txt(x, y + 10, t, 21)}`;

  /* Grande scène de la page chapitre */
  ART.scene = () => {
    const arbre = (x, s) => `<path transform="translate(${x} 330) scale(${s} 1)" d="M0 0Q8 -70 -6 -120M2 -60Q34 -90 40 -134M-2 -84Q-34 -104 -44 -146M22 -92Q46 -96 60 -118" fill="none" stroke="#1b1033" stroke-width="10" stroke-linecap="round"/>`;
    return `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un manoir hanté sous la lune, avec des fantômes rigolos, un chat et trois portes. Sur les portes, on lit 3 chances sur 8, 1 chance sur 4 et 50 pour cent">
    <defs><linearGradient id="mah-ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1240"/><stop offset=".6" stop-color="#5a3a9e"/><stop offset="1" stop-color="#c06bb0"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#mah-ciel)"/><circle cx="640" cy="112" r="96" fill="#fff3c4" opacity=".18"/><circle cx="640" cy="112" r="74" fill="#fff3c4"/><circle cx="616" cy="94" r="12" fill="#f1dd9c"/><circle cx="664" cy="134" r="17" fill="#f1dd9c"/>
    ${[[480, 50], [540, 170], [760, 40], [840, 90], [1010, 36], [1150, 80], [1100, 150], [900, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#fff"/>`).join('')}
    ${arbre(476, 1)}${arbre(1168, -1)}
    <path d="M0 330Q240 270 560 316T1200 300V420H0Z" fill="#33205f"/>${img('manoir', 520, 92, 210, 238)}
    <path d="M0 372Q300 336 640 362T1200 350V420H0Z" fill="#24163f"/>
    ${[[756, MAUVE], [896, '#c2571a'], [1036, '#2f7d4f']].map(([x, c], i) => `<g transform="translate(${x} 212) scale(1.1)">${porteG(c, 'ABC'[i])}</g>`).join('')}
    ${pancarte(822, 204, '3 sur 8', 92)}${pancarte(962, 204, '1/4')}${pancarte(1102, 204, '50 %')}
    ${img('chauvesouris', 812, 66, 92, 66, 'mah-vole')}${img('chauvesouris', 1016, 94, 64, 46, 'mah-vole mah-v2')}
    ${img('farceur', 478, 214, 78, 81, 'mah-flotte')}${img('citrouillon', 700, 272, 62, 80, 'mah-flotte mah-f2')}${img('chat', 624, 336, 58, 70)}
  </svg>`;
  };

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="${NUIT}" stroke="${O}" stroke-width="4"/><circle cx="72" cy="28" r="13" fill="#fff3c4"/>${img('drapo', 18, 22, 62, 67)}</svg>`;

  /* Icônes des jeux */
  const part = (d1, d2, c) => { const p = d => { const a = (d - 90) * Math.PI / 180; return `${(50 + 32 * Math.cos(a)).toFixed(1)} ${(50 + 32 * Math.sin(a)).toFixed(1)}`; }; return `<path d="M50 50L${p(d1)}A32 32 0 ${d2 - d1 > 180 ? 1 : 0} 1 ${p(d2)}Z" fill="${c}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`; };
  ART.icon = {
    /* Exercice de cours : une pierre tombale rigolote avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100"><path d="M10 92Q50 80 90 92" stroke="#5d9e45" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M20 88V44Q20 12 50 12T80 44V88Z" fill="#cfc6e0" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>${txt(50, 60, num, String(num).length > 2 ? 32 : 38, MAUVE)}<path d="M34 72H66" stroke="${O}" stroke-width="4" stroke-linecap="round"/></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d9c8ff')}${[[MAUVE, 10], [CITR, 38], [GELEE, 66]].map(([c, x]) => `<rect x="${x}" y="52" width="24" height="36" rx="3" fill="${c}" stroke="${O}" stroke-width="3"/><path d="M${x + 12} 52V88" stroke="${O}" stroke-width="2"/>`).join('')}<rect x="20" y="14" width="60" height="28" rx="8" fill="#fff" stroke="${O}" stroke-width="3"/>${txt(50, 35, '38 %', 21)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond(NUIT)}${[[30, 30, 17, '1/4'], [70, 26, 16, '0,3'], [64, 64, 18, '½']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#dcffc9" stroke="${GELEE}" stroke-width="3"/>${txt(x, y + 6, t, 16)}`).join('')}${img('farceur', 10, 54, 36, 37)}</svg>`,
    'mah-portes': () => `<svg viewBox="0 0 100 100">${fond('#5a3a9e')}<g transform="translate(9 24) scale(.38)">${porteG(MAUVE, 'A')}</g><g transform="translate(47 24) scale(.38)">${porteG('#c2571a', 'B')}</g>${txt(50, 22, '?', 24, OR)}</svg>`,
    'mah-miroir': () => `<svg viewBox="0 0 100 100">${fond('#ffe3c2')}${img('drapo', 8, 34, 34, 37)}<ellipse cx="68" cy="52" rx="23" ry="34" fill="#d6f0ff" stroke="${BOIS}" stroke-width="7"/><g transform="translate(136 0) scale(-1 1)" opacity=".65">${img('drapo', 51, 34, 34, 37)}</g></svg>`,
    'mah-horloge': () => `<svg viewBox="0 0 100 100">${fond('#d9c8ff')}<circle cx="50" cy="50" r="40" fill="${BOIS}" stroke="${O}" stroke-width="3"/>${part(0, 90, GELEE)}${part(90, 360, '#fff')}<path d="M50 50L68 30" stroke="${O}" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="${OR}" stroke="${O}" stroke-width="2"/></svg>`,
    'mah-tapis': () => `<svg viewBox="0 0 100 100">${fond('#dba869')}<path d="M4 34H96M4 64H96M34 4V96M64 4V96" stroke="${O}" stroke-width="2" opacity=".5"/><rect x="10" y="10" width="54" height="54" fill="${MAUVE}" stroke="${O}" stroke-width="3"/><rect x="16" y="16" width="42" height="42" fill="none" stroke="${OR}" stroke-width="3" stroke-dasharray="6 4"/>${img('drapo', 54, 50, 36, 39)}</svg>`,
    'mah-course': () => `<svg viewBox="0 0 100 100">${fond('#cdeeb8')}<path d="M8 36H92M8 64H92" stroke="${O}" stroke-width="2" stroke-dasharray="6 4"/>${img('citrouillon', 14, 9, 20, 26)}${img('drapo', 56, 36, 26, 28)}${img('porcelaine', 28, 66, 20, 26)}${txt(82, 30, '4', 20)}${txt(24, 58, '7', 20)}${txt(68, 88, '11', 20)}</svg>`,
    'mah-tricheur': () => `<svg viewBox="0 0 100 100">${fond(CITR)}${img('chat', 34, 8, 54, 60)}<g transform="rotate(-12 32 70)"><rect x="12" y="50" width="40" height="40" rx="8" fill="#fff" stroke="${O}" stroke-width="4"/>${[[23, 60], [23, 70], [23, 80], [41, 60], [41, 70], [41, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${O}"/>`).join('')}</g></svg>`
  };

  /* Armoires du jeu de tri : une couleur et un habitant par place */
  const HOTES = [[MAUVE, 'araignee'], [CITR, 'chat'], [GELEE, 'porcelaine']];
  ART.chest = label => {
    const i = Math.max(0, MJ.CONTENT['4e/ch14'].triCategories.findIndex(c => c.label === label)), [c, n] = HOTES[i];
    return `<div class="mah-armoire" aria-hidden="true"><svg viewBox="0 0 150 150"><path d="M10 26Q75 -8 140 26V140H10Z" fill="${c}" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="22" y="36" width="106" height="92" fill="${O}"/>${img(n, 45, i ? 44 : 60, 60, i ? 80 : 50)}
      <path d="M22 36L4 46V136L22 128ZM128 36L146 46V136L128 128Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M20 140V148M130 140V148" stroke="${O}" stroke-width="8"/></svg><span class="mah-panneau">${label}</span></div>`;
  };

  /* Décor du jeu de bulles : le grand salon la nuit */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#4a3288"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${i * 80 + 40} 0V390" stroke="#573c9c" stroke-width="34"/>`).join('')}
    <g><path d="M330 300V130Q330 60 400 60T470 130V300Z" fill="#1d1240" stroke="${O}" stroke-width="8"/><circle cx="424" cy="128" r="24" fill="#fff3c4"/><path d="M400 62V300M332 190H468" stroke="${O}" stroke-width="6"/></g>
    <rect y="390" width="800" height="110" fill="${BOIS}"/><path d="M0 390H800M0 430H800M0 470H800M120 390V430M360 390V430M620 390V430M240 430V470M520 430V470M90 470V500M420 470V500M700 470V500" stroke="${O}" stroke-width="4"/>
    <rect x="70" y="180" width="130" height="150" fill="#fff3d9" stroke="${BOIS}" stroke-width="14"/>${img('citrouillon', 92, 200, 86, 110)}<rect x="600" y="180" width="130" height="150" fill="#fff3d9" stroke="${BOIS}" stroke-width="14"/>${img('porcelaine', 622, 200, 86, 112)}
    ${img('chat', 640, 376, 76, 90)}${img('bougie', 90, 372, 80, 86)}</svg>`;

  /* Lance-gelée (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="-6" y="-13" width="48" height="26" rx="8" fill="${GELEE}" stroke="${O}" stroke-width="4"/><path d="M40 -17L56 -22V22L40 17Z" fill="${CITR}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/></g>
    <circle r="25" fill="${MAUVE}" stroke="${O}" stroke-width="4"/><circle cx="-7" cy="-3" r="6" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="9" cy="-3" r="6" fill="#fff" stroke="${O}" stroke-width="2"/><circle cx="-6" cy="-2" r="2.6" fill="${O}"/><circle cx="8" cy="-2" r="2.6" fill="${O}"/><path d="M-6 10Q1 16 8 10" fill="none" stroke="${O}" stroke-width="3" stroke-linecap="round"/></svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('drapo.png', 'Cartoon ghost', 'lemmling', '17847', 'Mascotte (Drapo) : page du chapitre, carnet, le miroir des contraires, l’horloge de minuit, la course des fantômes'),
    credit('manoir.png', 'Haunted house', 'laobc', '77035', 'Scène du chapitre'),
    credit('farceur.png', 'Halloween Ghost 2', 'inky2010', '87517', 'Scène du chapitre, icône des bulles d’ectoplasme, l’horloge de minuit'),
    credit('citrouillon.png', 'Ghost Smiley', 'roland81', '69853', 'Scène du chapitre, les bulles d’ectoplasme, la course des fantômes'),
    credit('porcelaine.png', 'Porcelain Ghost', 'SunKing2', '295535', 'Les trois armoires, les bulles d’ectoplasme, la course des fantômes'),
    credit('chauvesouris.png', 'Cute Cartoon Bat', 'GDJ', '257287', 'Scène du chapitre'),
    credit('chat.png', 'Black Cat (black-and-white)', 'libberry', '214643', 'Scène du chapitre, les trois armoires, le chat tricheur'),
    credit('araignee.png', 'Spider', 'AreYouPrepared', '353907', 'Les portes mystères, les trois armoires'),
    credit('bonbon.png', 'Nimm2-type candy', 'maweki', '16405', 'Les portes mystères'),
    credit('bougie.png', 'Lighted Candle', 'algotruneman', '350705', 'Carnet de cours, les bulles d’ectoplasme')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.manoir = ART;
})(window.MJ);
