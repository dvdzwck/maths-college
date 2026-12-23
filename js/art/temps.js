/* Univers « La Machine à voyager dans le temps » (6e · chapitre 5 Heures et durées).
   Un tunnel temporel violet, une machine à cadrans, des horloges qui flottent.
   Mascotte : Tempo le lapin voyageur. Avec lui : Minute la tortue et le professeur Quartz.
   Palette : indigo, laiton, turquoise, framboise. */
(function (MJ) {
  const O = '#1f1a4d'; // couleur des contours (indigo)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/temps/. */
  const IMG = 'img/temps/';
  ART.img = Object.fromEntries(['tempo', 'tortue', 'machine', 'reveil', 'matin', 'horloge', 'tour', 'sablier', 'sable', 'valise', 'bleue', 'gousset', 'lunettes', 'professeur'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.carnet = ART.img.gousset;      // image du carnet de cours
  ART.img.guide = ART.img.professeur;    // image à droite de la carte du carnet
  ART.mascot = ART.img.tempo;
  ART.mascotAlt = 'Tempo, le lapin voyageur, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const img = (n, x, y, w, hh, c = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${hh}"${c ? ` class="${c}"` : ''}/>`;
  /* Petit cadran : heure (0 à 12) et minutes */
  const cad = (x, y, r, H, m, col = '#ffc54a') => {
    const p = (a, k) => `${(x + r * k * Math.sin(a)).toFixed(1)} ${(y - r * k * Math.cos(a)).toFixed(1)}`, a = m * Math.PI / 30, b = (H + m / 60) * Math.PI / 6;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fffdf4" stroke="${O}" stroke-width="${r * .28}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="${r * .15}"/>
      ${[0, 3, 6, 9].map(i => `<path d="M${p(i * Math.PI / 6, .68)}L${p(i * Math.PI / 6, .82)}" stroke="${O}" stroke-width="${r * .08}"/>`).join('')}<path d="M${x} ${y}L${p(b, .42)}" stroke="${O}" stroke-width="${r * .15}" stroke-linecap="round"/><path d="M${x} ${y}L${p(a, .7)}" stroke="#c2255c" stroke-width="${r * .1}" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="${r * .1}" fill="${O}"/>`;
  };
  /* Tunnel temporel : des anneaux et des bras en spirale autour de (cx, cy) */
  const tunnel = (cx, cy, R, n = 6) => {
    let s = '';
    ['#3a2f86', '#5140a8', '#6d55c6', '#9075de', '#b9a2f0', '#e6d9ff', '#fffbe0'].forEach((c, i) => { s += `<ellipse cx="${cx}" cy="${cy}" rx="${R * (1 - i * .15)}" ry="${R * (1 - i * .15) * .74}" fill="${c}"/>`; });
    for (let k = 0; k < n; k++) {
      const pts = [];
      for (let i = 0; i <= 26; i++) { const a = k * 2 * Math.PI / n + i * .17, r = R * (.1 + .9 * i / 26); pts.push(`${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * .74 * Math.sin(a)).toFixed(1)}`); }
      s += `<path d="M${pts.join('L')}" fill="none" stroke="${k % 2 ? '#3fd0c9' : '#ffc54a'}" stroke-width="${R * .022}" stroke-linecap="round" opacity=".7"/>`;
    }
    return s;
  };

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Un tunnel temporel où flottent des horloges ; devant, une machine à voyager dans le temps, un sablier, une tortue, des valises et une tour d’horloge">
    <rect width="1200" height="420" fill="#2a2368"/>${tunnel(700, 180, 620, 8)}
    ${[[470, 60], [560, 300], [860, 40], [1010, 110], [1150, 50], [930, 250], [800, 60], [80, 330], [300, 290]].map(([x, y], i) => `<path d="M${x} ${y - 9}l2.6 6.4 6.4 2.6 -6.4 2.6 -2.6 6.4 -2.6 -6.4 -6.4 -2.6 6.4 -2.6z" fill="#fff" class="hd-brille" style="animation-delay:${-i * .5}s"/>`).join('')}
    <g class="hd-flotte">${cad(520, 130, 40, 7, 45)}</g><g class="hd-flotte hd-f2">${cad(884, 116, 34, 3, 20, '#3fd0c9')}</g><g class="hd-flotte hd-f3">${cad(1104, 150, 28, 10, 55, '#ff8fb0')}</g><g class="hd-flotte hd-f2">${img('reveil', 958, 40, 74, 110)}</g><g class="hd-flotte">${img('gousset', 612, 24, 54, 84)}</g>
    <!-- quai de départ -->
    <path d="M0 372Q600 318 1200 372V420H0Z" fill="#c98a1e" stroke="${O}" stroke-width="5"/><path d="M0 392Q600 338 1200 392" stroke="#ffd884" stroke-width="7" fill="none"/>${Array.from({ length: 17 }, (_, i) => { const x = 40 + i * 70; return `<circle cx="${x}" cy="${406 - 54 * (1 - ((x - 600) / 600) ** 2) * .5 - 3}" r="5" fill="${O}"/>`; }).join('')}
    ${img('tour', 440, 206, 54, 160)}${img('horloge', 494, 240, 78, 120)}
    <ellipse cx="702" cy="352" rx="118" ry="17" fill="${O}" opacity=".45"/>${img('machine', 610, 124, 186, 230)}
    ${img('sablier', 826, 226, 62, 124)}${img('valise', 902, 282, 84, 74)}${img('bleue', 570, 306, 58, 50)}${img('tortue', 986, 296, 100, 63, 'hd-marche')}
  </svg>`;

  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><defs><clipPath id="hd-ci"><rect x="6" y="6" width="88" height="88" rx="18"/></clipPath></defs><g clip-path="url(#hd-ci)"><rect width="100" height="100" fill="#2a2368"/>${tunnel(50, 44, 66, 6)}</g><rect x="6" y="6" width="88" height="88" rx="18" fill="none" stroke="${O}" stroke-width="4"/>${cad(34, 34, 19, 10, 10)}${img('tempo', 42, 38, 50, 51)}</svg>`;

  /* Icônes des jeux */
  const roue = (x, y, r, c) => `<path d="${Array.from({ length: 32 }, (_, i) => { const a = i * Math.PI / 16, k = i % 4 < 2 ? r : r * .82; return `${i ? 'L' : 'M'}${(x + k * Math.cos(a)).toFixed(1)} ${(y + k * Math.sin(a)).toFixed(1)}`; }).join('')}Z" fill="${c}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>`;
  const ecran = (x, y, w, t, taille = 17) => `<rect x="${x}" y="${y}" width="${w}" height="${taille * 1.35}" rx="4" fill="${O}"/>${txt(x + w / 2, y + taille * 1.02, t, taille, '#ffc54a')}`;
  const vortex = `<clipPath id="hd-cv"><rect x="6" y="6" width="88" height="88" rx="14"/></clipPath>${fond('#2a2368')}<g clip-path="url(#hd-cv)">${tunnel(50, 50, 64, 6)}</g>`;
  ART.icon = {
    /* Exercice de cours : une roue dentée avec le numéro de la partie */
    exo: num => `<svg viewBox="0 0 100 100">${roue(50, 50, 45, '#ffc54a')}<circle cx="50" cy="50" r="25" fill="#fffdf4" stroke="${O}" stroke-width="4"/>${txt(50, 59, num, String(num).length > 2 ? 22 : 26, '#c2255c')}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#d9f4f1')}${img('valise', 8, 46, 42, 38)}${img('bleue', 52, 49, 40, 35)}<g transform="rotate(-6 50 28)"><rect x="16" y="14" width="68" height="25" rx="5" fill="#fffdf4" stroke="${O}" stroke-width="3"/>${txt(50, 32, 'à 15 h ?', 16, '#c2255c')}</g></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${vortex}${img('sable', 34, 52, 30, 40)}${[[28, 34, 17, '1 h'], [70, 28, 18, '60'], [78, 64, 13, '¼']].map(([x, y, r, t]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e9fffb" stroke="${O}" stroke-width="3"/>${txt(x, y + 6, t, 17)}`).join('')}</svg>`,
    'hd-portails': () => `<svg viewBox="0 0 100 100">${fond('#e8defc')}${cad(50, 30, 19, 7, 45)}${[[10, '7:45'], [54, '8:45']].map(([x, t], i) => `<path d="M${x} 90V68q18 -22 36 0V90z" fill="${i ? '#6d55c6' : '#19b5a5'}" stroke="${O}" stroke-width="3"/>${txt(x + 18, 84, t, 15, '#fff')}`).join('')}</svg>`,
    'hd-horloge': () => `<svg viewBox="0 0 100 100">${fond('#ffeec4')}${cad(42, 54, 31, 4, 0)}<path d="M66 20q20 10 19 32m-8 -7l8 9l7 -10" fill="none" stroke="#c2255c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>${ecran(54, 74, 38, '16:00', 14)}</svg>`,
    'hd-piles': () => `<svg viewBox="0 0 100 100">${fond('#d9f4f1')}${[14, 40].map(x => `<rect x="${x + 6}" y="33" width="10" height="7" fill="${O}"/><rect x="${x}" y="39" width="22" height="42" rx="5" fill="#ffc54a" stroke="${O}" stroke-width="3"/>${txt(x + 11, 66, '60', 15)}`).join('')}<rect x="66" y="60" width="20" height="21" rx="5" fill="#19b5a5" stroke="${O}" stroke-width="3"/>${txt(76, 76, '17', 14, '#fff')}${txt(50, 27, '137 min', 19, '#c2255c')}</svg>`,
    'hd-cadran': () => `<svg viewBox="0 0 100 100">${fond('#e8defc')}<circle cx="44" cy="56" r="31" fill="#fffdf4"/><path d="M44 56V25A31 31 0 1 1 13 56Z" fill="#19b5a5"/><circle cx="44" cy="56" r="31" fill="none" stroke="${O}" stroke-width="4"/><path d="M44 25V56H13" stroke="${O}" stroke-width="3" fill="none"/>${ecran(52, 10, 42, '0,75 h', 14)}</svg>`,
    'hd-sauts': () => `<svg viewBox="0 0 100 100">${fond('#ffeec4')}<path d="M10 76H90M18 69v14M50 69v14M82 69v14" stroke="${O}" stroke-width="4"/><path d="M18 64Q34 36 50 64Q66 36 82 64" fill="none" stroke="#c2255c" stroke-width="4" stroke-dasharray="7 5"/>${img('tempo', 32, 10, 38, 39)}</svg>`,
    'hd-tableau': () => `<svg viewBox="0 0 100 100">${fond('#d9f4f1')}<rect x="12" y="20" width="76" height="60" rx="7" fill="${O}" stroke="#c98a1e" stroke-width="4"/>${[36, 54, 72].map((y, i) => `${txt(31, y, ['8:20', '9:05', '14:30'][i], 12.5, '#ffc54a')}${i === 1 ? `<rect x="54" y="${y - 12}" width="28" height="15" rx="3" fill="#fff"/>${txt(68, y, '?', 14, '#c2255c')}` : txt(69, y, ['9:10', '', '16:00'][i], 12.5, '#3fd0c9')}`).join('')}<path d="M34 80V94M66 80V94" stroke="${O}" stroke-width="5"/></svg>`
  };

  /* Valise du jeu de tri, avec son étiquette */
  ART.chest = label => `<div class="hd-valise" aria-hidden="true"><img src="${ART.img[label === 'Horaire' ? 'valise' : 'bleue']}" alt=""><span class="hd-etiq">${label}</span></div>`;

  /* Décor du jeu de bulles : le tunnel temporel */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%"><rect width="800" height="500" fill="#2a2368"/>${tunnel(400, 220, 520, 8)}<rect width="800" height="500" fill="#2a2368" opacity=".28"/>
    <path d="M0 460Q400 410 800 460V500H0Z" fill="#c98a1e" stroke="${O}" stroke-width="4"/>${img('machine', 60, 296, 134, 166)}${img('sablier', 660, 316, 72, 144)}</svg>`;

  /* Le lance-ressorts qui vise (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><rect x="0" y="-11" width="44" height="22" rx="4" fill="#ffc54a" stroke="${O}" stroke-width="4"/><rect x="38" y="-15" width="12" height="30" rx="4" fill="#19b5a5" stroke="${O}" stroke-width="4"/></g>${roue(0, 0, 25, '#c98a1e')}${cad(0, 0, 13, 4, 0)}</svg>`;

  const credit = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    credit('tempo.png', 'Rabbit', 'Mahua_Sarkar', '281451', 'Mascotte : page du chapitre, écrans de fin, les sauts dans le temps, le tableau des départs'),
    credit('tortue.png', 'TortoiseStage5', 'TomBrough', '82615', 'Scène du chapitre, les piles de 60 minutes'),
    credit('machine.png', 'Time Machine', 'zindyi', '276729', 'Scène du chapitre, les bulles temporelles, le réservoir à minutes'),
    credit('reveil.png', 'alarm clock is angry', 'OlKu', '134131', 'Scène du chapitre, les portails de l’heure'),
    credit('matin.png', 'alarm clock', 'Anonymous', '12591', 'La grande horloge'),
    credit('horloge.png', 'Longcase clock', 'klsgfx', '324224', 'Scène du chapitre'),
    credit('tour.png', 'cartoon-tower with a clock', 'loveandread', '191276', 'Scène du chapitre'),
    credit('sablier.png', 'Fantasy Hourglass', 'GDJ', '233884', 'Scène du chapitre, les bulles temporelles'),
    credit('sable.png', 'sandglass', 'Anonymous', '13168', 'Icône des bulles temporelles'),
    credit('valise.png', 'suitcase', 'LiesdeR', '171020', 'Scène du chapitre, les valises du voyageur'),
    credit('bleue.png', 'suitcase', 'cprostire', '181231', 'Scène du chapitre, les valises du voyageur'),
    credit('gousset.png', 'Pocket Watch', 'conte_magnus', '169296', 'Carnet de cours, scène du chapitre'),
    credit('lunettes.png', 'Goggles', 'stilg4r', '235035', 'Le tableau des départs'),
    credit('professeur.png', 'Cartoon scientist guy', 'Dog99x', '231773', 'Carte du carnet, la grande horloge, le réservoir à minutes')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.temps = ART;
})(window.MJ);
