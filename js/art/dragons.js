/* Univers « Le Royaume des dragons partageurs » (6e · chapitre 3 Notion de multiple et de diviseur).
   Un livre de contes : un château, une forêt de champignons, un haricot magique, des citrouilles-carrosses et des dragons gentils
   qui partagent leur trésor… à condition que ça tombe juste. Braise, le dragon rouge, est la mascotte ; Violette et Émeraude sont ses amies.
   Palette : ciel pêche, collines vertes, rouge dragon, or, prune pour les contours.
   (Univers volontairement différent du château fort de 5e et de l'académie de magie : pas de chevaliers, pas de potions.) */
(function (MJ) {
  const O = '#3a2440';
  const ART = {};
  const IMG = 'img/dragons/';
  ART.img = Object.fromEntries(['braise', 'emeraude', 'violette', 'chaperon', 'princesse', 'forgeron', 'champignon', 'grenouille', 'coffre'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.coffre;
  ART.img.guide = ART.img.princesse;
  ART.mascot = ART.img.braise;
  ART.mascotAlt = 'Braise, le petit dragon rouge, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (n, x, y, w, h, cl = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''}/>`;
  const trait = (e = 4) => `stroke="${O}" stroke-width="${e}" stroke-linejoin="round" stroke-linecap="round"`;

  /* Une tour de château : x (milieu), y (bas), largeur, hauteur */
  const tour = (x, y, w, hh, c = '#f3dfe6', toit = '#c8412b') => `<rect x="${x - w / 2}" y="${y - hh}" width="${w}" height="${hh}" fill="${c}" ${trait()}/>
    <path d="M${x - w / 2 - 9} ${y - hh} L${x} ${y - hh - w * 1.35} L${x + w / 2 + 9} ${y - hh} Z" fill="${toit}" ${trait()}/>
    <path d="M${x} ${y - hh - w * 1.35} v-24 l20 8 l-20 8" fill="#f6c453" ${trait(3)}/>
    <path d="M${x - 7} ${y - hh + 44} v-14 a7 8 0 0 1 14 0 v14 Z" fill="${O}"/>`;
  const chateau = (x, y) => `${tour(x - 86, y, 46, 112)}${tour(x + 86, y, 46, 112)}<rect x="${x - 70}" y="${y - 78}" width="140" height="78" fill="#f8e9ee" ${trait()}/>${tour(x, y - 60, 60, 92, '#f8e9ee', '#2f7d5b')}
    <path d="M${x - 20} ${y} v-34 a20 22 0 0 1 40 0 v34 Z" fill="#8a5a3a" ${trait()}/>`;

  /* Une feuille du haricot magique, avec son nombre. cote : -1 à gauche, 1 à droite */
  const feuille = (x, y, cote, t, c = '#8fd06a') => `<g class="dg-feuille"><path d="M${x} ${y} q${cote * 22} -30 ${cote * 74} -20 q${cote * 8} 34 ${-cote * 26} 38 q${-cote * 34} 2 ${-cote * 48} -18 Z" fill="${c}" ${trait(3)}/>${t === '' ? '' : txt(x + cote * 46, y + 6, t, 22)}</g>`;
  /* Le haricot magique : une paire de feuilles par produit. paires : [[k, n / k ou '?', couleur?]…], du bas vers le haut */
  ART.haricot = (n, paires, fini = false) => {
    const pas = 48, H = 104 + Math.max(4, paires.length) * pas, bas = H - 40;
    const ht = fini ? 58 : bas - 26 - paires.length * pas;
    let s = `<path d="M110 ${bas} ${Array.from({ length: Math.ceil((bas - ht) / 24) }, (_, i) => `q${i % 2 ? -12 : 12} -12 0 -24`).join(' ')}" fill="none" stroke="${O}" stroke-width="15" stroke-linecap="round"/>
      <path d="M110 ${bas} ${Array.from({ length: Math.ceil((bas - ht) / 24) }, (_, i) => `q${i % 2 ? -12 : 12} -12 0 -24`).join(' ')}" fill="none" stroke="#4d9a4a" stroke-width="9" stroke-linecap="round"/>`;
    paires.forEach(([a, b, c], i) => { const y = bas - 22 - i * pas; s += feuille(108, y, -1, a, c) + feuille(112, y - 5, 1, b, c); });
    if (fini) s += `<g fill="#fff" ${trait(3)}><path d="M58 58 q-26 -2 -20 -20 q4 -14 22 -10 q8 -20 32 -14 q18 -16 38 0 q24 -4 28 14 q22 2 18 18 q-4 14 -24 12 Z"/></g>${txt(110, 48, n, 26)}`;
    return `<svg class="dg-haricot" viewBox="0 0 220 ${H}" role="img" aria-label="Haricot magique avec les paires ${paires.map(p => `${p[0]} × ${p[1]}`).join(', ') || 'à trouver'}">${s}
      <path d="M46 ${H - 4} q0 -34 64 -34 q64 0 64 34 Z" fill="#9a6440" ${trait()}/>${fini ? '' : txt(110, H - 10, n, 24, '#fff')}</svg>`;
  };
  /* n haricots plantés en k rangées : les rangées sont complètes, ou il reste des haricots */
  ART.potager = (n, k) => {
    const c = Math.floor(n / k), reste = n % k, t = 15;
    const g = (x, y, f) => `<ellipse cx="${x}" cy="${y}" rx="5.4" ry="4" fill="${f}" stroke="${O}" stroke-width="1.6"/>`;
    let s = `<rect x="2" y="2" width="${c * t + 8}" height="${k * t + 8}" rx="7" fill="#a8744c" stroke="${O}" stroke-width="2.5"/>`;
    for (let i = 0; i < k; i++) for (let j = 0; j < c; j++) s += g(13.5 + j * t, 13.5 + i * t, '#c5ec9c');
    for (let i = 0; i < reste; i++) s += g(c * t + 24, 13.5 + i * t, '#ff8a70');
    const L = c * t + (reste ? 36 : 12);
    return `<svg class="dg-potager" viewBox="0 0 ${L} ${k * t + 12}" style="width:${Math.min(330, L * 1.25)}px" role="img" aria-label="${k} rangées de ${c}${reste ? `, il reste ${reste}` : ''}">${s}</svg>`;
  };

  /* Un carrosse-citrouille à b places dont m occupées */
  const PEAUX = ['#f7cfa6', '#a86f4a', '#fbe0c3', '#d49a6a', '#7c4d33'], HAB = ['#7b4bb0', '#2f7d5b', '#c8412b', '#2d6fa8', '#d9891a'];
  const invite = (x, y, i, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${PEAUX[i % 5]}" stroke="${O}" stroke-width="2"/><path d="M${x - r * .75} ${y - r * .45} l${r * .1} ${-r * 1.1} l${r * .4} ${r * .5} l${r * .28} ${-r * .8} l${r * .28} ${r * .8} l${r * .4} ${-r * .5} l${r * .1} ${r * 1.1} Z" fill="${HAB[i % 5]}" stroke="${O}" stroke-width="1.2"/><circle cx="${x - r * .34}" cy="${y + r * .2}" r="1.1" fill="${O}"/><circle cx="${x + r * .34}" cy="${y + r * .2}" r="1.1" fill="${O}"/>`;
  ART.carrosse = (b, m = 0, de = 0) => {
    const cols = Math.ceil(b / 2);
    let s = `<path d="M60 16 q-2 -10 8 -13" fill="none" stroke="#4d9a4a" stroke-width="6" stroke-linecap="round"/><ellipse cx="60" cy="46" rx="55" ry="33" fill="#f39332" ${trait(3)}/><path d="M34 17 q-14 28 0 58 M86 17 q14 28 0 58" fill="none" stroke="#c96a1b" stroke-width="3"/>`;
    for (let i = 0; i < b; i++) {
      const l = i < cols ? 0 : 1, nb = l ? b - cols : cols, x = 60 + ((l ? i - cols : i) - (nb - 1) / 2) * 21, y = 35 + l * 23;
      s += `<circle cx="${x}" cy="${y}" r="9.6" fill="${i < m ? '#fff3d6' : '#7a3f16'}" stroke="${O}" stroke-width="2"/>${i < m ? invite(x, y + 1, de + i, 6.8) : ''}`;
    }
    return `<svg viewBox="0 0 120 100" role="img" aria-label="Carrosse de ${b} places, ${m} occupée${m > 1 ? 's' : ''}">${s}${[30, 90].map(x => `<circle cx="${x}" cy="84" r="12" fill="#f6c453" ${trait(3)}/><path d="M${x - 8} 84 h16 M${x} 76 v16" stroke="${O}" stroke-width="2"/>`).join('')}</svg>`;
  };
  ART.invite = i => `<svg viewBox="0 0 24 26" aria-hidden="true">${invite(12, 15, i, 9)}</svg>`;

  /* Galette, petit pot de beurre et panier garni */
  ART.galette = (x, y, r = 9) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9b04c" stroke="${O}" stroke-width="2"/><path d="M${x - r * .55} ${y - r * .3} L${x + r * .5} ${y + r * .5} M${x - r * .5} ${y + r * .4} L${x + r * .5} ${y - r * .45}" stroke="#a86a1c" stroke-width="1.8"/>`;
  ART.pot = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 -5 h16 l-2 14 h-12 Z" fill="#6aa7d8" stroke="${O}" stroke-width="2" stroke-linejoin="round"/><path d="M-9 -5 q2 -7 9 -6 q8 -1 9 6 Z" fill="#fff0a8" stroke="${O}" stroke-width="2" stroke-linejoin="round"/></g>`;
  ART.panier = (g, p) => `<svg viewBox="0 0 110 104" role="img" aria-label="Panier avec ${g} galette${g > 1 ? 's' : ''} et ${p} pot${p > 1 ? 's' : ''} de beurre"><path d="M16 46 Q18 5 55 5 Q92 5 94 46" fill="none" stroke="${O}" stroke-width="10"/><path d="M16 46 Q18 5 55 5 Q92 5 94 46" fill="none" stroke="#c98a45" stroke-width="5"/>
    <path d="M6 42 H104 L94 98 H16 Z" fill="#d99c55" ${trait(3)}/><path d="M10 60 H100 M13 78 H97" stroke="#a9692a" stroke-width="3"/><rect x="14" y="50" width="82" height="42" rx="8" fill="#fffaf0" stroke="${O}" stroke-width="2.5"/>
    ${ART.galette(29, 71, 8)}${txt(44, 79, g, 21)}${ART.pot(68, 71, .85)}${txt(84, 79, p, 21)}</svg>`;

  ART.flamme = `<svg viewBox="0 0 30 36" aria-hidden="true"><path d="M15 2 Q28 16 25 25 Q22 34 15 34 Q7 34 5 25 Q4 18 10 13 Q11 19 14 19 Q18 13 15 2Z" fill="var(--fl, #ff7a2f)" stroke="${O}" stroke-width="2"/><path d="M15 21 q6 6 0 11 q-6 -4 0 -11Z" fill="#ffe27a"/></svg>`;

  const champi = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-8 0 q3 -14 0 -24 h16 q-3 10 0 24 Z" fill="#fff3e0" ${trait(3)}/><path d="M-26 -22 q2 -28 26 -28 q24 0 26 28 Z" fill="#c8412b" ${trait(3)}/><g fill="#fff"><circle cx="-10" cy="-33" r="4"/><circle cx="8" cy="-39" r="4.5"/><circle cx="14" cy="-27" r="3"/></g></g>`;
  const sapin = (x, y, k = 1, c = '#3f8a5c') => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-7" y="-14" width="14" height="16" fill="#8a5a3a" ${trait(3)}/><path d="M0 -104 L24 -66 H12 L32 -38 H18 L40 -10 H-40 L-18 -38 H-32 L-12 -66 H-24 Z" fill="${c}" ${trait(3)}/></g>`;

  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un royaume de conte de fées : un château aux toits pointus, un haricot magique qui monte dans les nuages, une maison-champignon, et deux dragons, une verte et une violette, autour d’un coffre plein de pièces d’or">
    <defs><linearGradient id="dgCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc7e8"/><stop offset=".55" stop-color="#ffd9c0"/><stop offset="1" stop-color="#fff0c9"/></linearGradient></defs>
    <rect width="1200" height="420" fill="url(#dgCiel)"/>
    <circle cx="590" cy="86" r="38" fill="#ffe58a" stroke="#f6c453" stroke-width="5"/>
    <g fill="#fff" class="dg-nuage" opacity=".92"><path d="M650 82 q-30 0 -24 -20 q6 -16 26 -10 q10 -22 38 -14 q24 -14 42 6 q26 -4 26 18 q-2 20 -26 20 Z"/><path d="M1080 60 q-22 0 -18 -15 q4 -12 20 -8 q8 -16 28 -10 q18 -8 30 6 q20 -2 18 12 q-2 15 -20 15 Z"/></g>
    <path d="M0 330 Q240 210 520 290 T1200 250 V420 H0 Z" fill="#a6d38a" ${trait()}/>
    ${chateau(760, 280)}
    <path d="M0 372 Q300 300 640 346 T1200 330 V420 H0 Z" fill="#7fb96a" ${trait()}/>
    ${sapin(560, 338, .8)}${sapin(606, 350, 1)}${sapin(80, 362, .9)}${sapin(480, 356, .6, '#5aa36c')}${sapin(905, 336, .7, '#5aa36c')}
    <!-- le haricot magique -->
    <g class="dg-tige"><path d="M955 345 q26 -28 0 -58 q-26 -30 0 -60 q24 -30 0 -60 q-24 -28 0 -58 q18 -24 4 -64 q-6 -22 6 -50" fill="none" stroke="${O}" stroke-width="17" stroke-linecap="round"/><path d="M955 345 q26 -28 0 -58 q-26 -30 0 -60 q24 -30 0 -60 q-24 -28 0 -58 q18 -24 4 -64 q-6 -22 6 -50" fill="none" stroke="#4d9a4a" stroke-width="10" stroke-linecap="round"/>
    ${feuille(950, 280, -1, '')}${feuille(962, 238, 1, '')}${feuille(950, 172, -1, '')}${feuille(962, 122, 1, '')}</g>
    ${im('champignon', 190, 252, 150, 140)}${champi(368, 388, .8)}${champi(412, 400, .55)}
    ${im('emeraude', 540, 262, 230, 152, 'dg-respire')}
    ${im('coffre', 742, 312, 100, 98)}
    ${im('violette', 838, 236, 112, 172, 'dg-respire dg-r2')}
  </svg>`;

  /* Icône du chapitre : un œuf de dragon partagé en parts égales */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="18" fill="#2f7d5b" ${trait()}/><path d="M50 14 Q80 40 78 60 Q74 86 50 86 Q26 86 22 60 Q20 40 50 14Z" fill="#fff3d6" ${trait()}/><path d="M24 50 l9 -8 l9 9 l8 -9 l8 9 l9 -9 l9 8" fill="none" stroke="#c8412b" stroke-width="5" stroke-linejoin="round"/>${txt(50, 78, '6×7', 23, '#c8412b')}</svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 26 Q30 12 8 20 V82 Q30 74 50 88 Q70 74 92 82 V20 Q70 12 50 26 Z" fill="#c8412b" ${trait()}/><path d="M50 30 Q32 18 16 24 V74 Q34 70 50 80 Q66 70 84 74 V24 Q68 18 50 30 Z" fill="#fff8e6" ${trait(3)}/><path d="M50 30 V80" stroke="${O}" stroke-width="2.5"/><circle cx="50" cy="52" r="19" fill="#f6c453" ${trait(3)}/>${txt(50, 61, num, 24, '#a32f1c')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cfe8bd')}${[[24, '10'], [76, '5']].map(([x, t]) => `<path d="M${x} 24 q15 14 14 26 q-2 14 -14 14 q-12 0 -14 -14 q-1 -12 14 -26Z" fill="#fff3d6" ${trait(3)}/>${txt(x, 54, t, 14, '#c8412b')}`).join('')}<path d="M8 62 h32 q-2 24 -16 24 q-14 0 -16 -24Z M60 62 h32 q-2 24 -16 24 q-14 0 -16 -24Z" fill="#c98a45" ${trait(3)}/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#8ccfc0')}<circle cx="32" cy="30" r="17" fill="#effcf7" ${trait(3)}/>${txt(32, 36, '42', 16)}<circle cx="72" cy="26" r="12" fill="#effcf7" ${trait(3)}/>${txt(72, 31, '7', 14)}${im('grenouille', 26, 48, 48, 45)}</svg>`,
    'dg-bal': () => `<svg viewBox="0 0 100 100">${fond('#c9b8e8')}<svg x="8" y="14" width="84" height="74" viewBox="0 0 120 100">${ART.carrosse(6, 4).replace(/<\/?svg[^>]*>/g, '')}</svg></svg>`,
    'dg-sentier': () => `<svg viewBox="0 0 100 100">${fond('#7fc3e0')}${[[24, 70, '7', 1], [50, 52, '14', 1], [50, 80, '15', 0], [77, 34, '21', 1], [24, 36, '9', 0]].map(([x, y, t, ok]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="11" fill="${ok ? '#f6c453' : '#cfc7d2'}" ${trait(3)}/>${txt(x, y + 5, t, 14)}`).join('')}</svg>`,
    'dg-haricots': () => `<svg viewBox="0 0 100 100">${fond('#ffe3c4')}<path d="M50 90 q12 -14 0 -26 q-12 -14 0 -28 q8 -10 0 -24" fill="none" stroke="#4d9a4a" stroke-width="7" stroke-linecap="round"/><g transform="translate(5 32) scale(.42)">${feuille(104, 86, -1, '2')}${feuille(112, 80, 1, '15')}${feuille(104, 14, -1, '5')}${feuille(112, 8, 1, '6')}</g></svg>`,
    'dg-forge': () => `<svg viewBox="0 0 100 100">${fond('#f3c9a0')}${im('forgeron', 22, 10, 56, 56)}${[['3', 14], ['4', 40], ['5', 66]].map(([t, x]) => `<rect x="${x}" y="64" width="22" height="26" rx="4" fill="#fff8e6" ${trait(3)}/>${txt(x + 11, 84, t, 18, '#c8412b')}`).join('')}</svg>`,
    'dg-tours': () => `<svg viewBox="0 0 100 100">${fond('#ffd9c0')}${im('violette', 6, 12, 36, 52)}${im('braise', 46, 24, 50, 36)}${['4', '8', '12'].map((t, i) => `<circle cx="${24 + i * 26}" cy="78" r="11" fill="${i === 2 ? '#f6c453' : '#fff'}" ${trait(3)}/>${txt(24 + i * 26, 83, t, 13)}`).join('')}</svg>`,
    'dg-paniers': () => `<svg viewBox="0 0 100 100">${fond('#cfe8bd')}<svg x="12" y="12" width="76" height="76" viewBox="0 0 110 104">${ART.panier(3, 4).replace(/<\/?svg[^>]*>/g, '')}</svg></svg>`
  };

  /* Nid (pour le jeu de tri) */
  ART.chest = label => `<div class="dg-nid" aria-hidden="true"><svg viewBox="0 0 200 110"><ellipse cx="100" cy="38" rx="88" ry="24" fill="#7a4d2a" ${trait(5)}/><path d="M12 40 Q20 104 100 104 Q180 104 188 40 Q150 66 100 64 Q50 66 12 40Z" fill="#c98a45" ${trait(5)}/><g stroke="#8f5a25" stroke-width="4" stroke-linecap="round"><path d="M28 66 l30 14 M44 90 l34 -6 M160 88 l-30 -6 M174 64 l-28 16"/></g></svg><span class="dg-nid-nom">${label}</span></div>`;

  /* Décor des bulles : le marais enchanté */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <rect width="800" height="500" fill="#a9dccb"/><circle cx="680" cy="90" r="40" fill="#ffe58a"/>
    <g opacity=".75">${sapin(70, 380, 2, '#6fb089')}${sapin(210, 370, 1.5, '#7cbb94')}${sapin(600, 370, 1.6, '#7cbb94')}${sapin(745, 384, 2.1, '#6fb089')}</g>
    <path d="M0 400 Q200 360 400 392 T800 384 V500 H0 Z" fill="#4f9d8a"/><path d="M0 446 Q220 420 440 444 T800 438 V500 H0 Z" fill="#3b8474"/>
    <g fill="#8fd06a" stroke="${O}" stroke-width="3"><ellipse cx="150" cy="452" rx="50" ry="12"/><ellipse cx="640" cy="462" rx="58" ry="13"/></g>${im('grenouille', 112, 376, 78, 74)}${champi(720, 420, 1)}</svg>`;

  /* Le dragon vu de dessus, qui crache le feu (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true"><g class="barrel"><path d="M-22 -16 L-46 -30 L-38 -12 Z M-22 16 L-46 30 L-38 12 Z" fill="#f6c453" ${trait(3)}/>
    <path d="M-30 0 Q-32 -24 -6 -25 Q12 -24 22 -15 Q42 -18 46 0 Q42 18 22 15 Q12 24 -6 25 Q-32 24 -30 0Z" fill="#d9472f" ${trait(4)}/><path d="M-26 0 l10 -6 l2 6 l10 -6 l2 6 l10 -5 v10 l-10 -5 l-2 6 l-10 -6 l-2 6Z" fill="#f39332"/>
    <g fill="#fff" ${trait(2.5)}><circle cx="4" cy="-17" r="7"/><circle cx="4" cy="17" r="7"/></g><g fill="${O}"><circle cx="7" cy="-17" r="3"/><circle cx="7" cy="17" r="3"/><circle cx="38" cy="-6" r="2.6"/><circle cx="38" cy="6" r="2.6"/></g></g></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('braise.png', 'Cute Dragon - Colour Remix', 'j4p4n', '335393', 'Mascotte : Braise ; les deux dragons'),
    cr('emeraude.png', 'Cartoon dragon', 'liftarn', '319576', 'Scène du chapitre, le potager du dragon'),
    cr('violette.png', 'Purple Cartoon Dragon', 'GDJ', '279294', 'Scène du chapitre, les deux dragons'),
    cr('chaperon.png', 'Little Red Riding Hood (fond retiré)', 'tzunghaor', '163771', 'Les paniers du Chaperon rouge'),
    cr('princesse.png', 'princess', 'tzunghaor', '124225', 'Carte du carnet de cours, les carrosses du bal'),
    cr('forgeron.png', 'Blacksmith', 'Juhele', '253633', 'La forge des nombres'),
    cr('champignon.png', 'Mushroom house', 'lemmling', '17760', 'Scène du chapitre'),
    cr('grenouille.png', 'frog prince', 'tzunghaor', '110407', 'Le sentier des multiples, les bulles du marais'),
    cr('coffre.png', 'Treasure Chest', 'dear_theophilus', '122029', 'Scène du chapitre, carnet de cours')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.dragons = ART;
})(window.MJ);
