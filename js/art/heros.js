/* Univers « Les Super-Héros de Turboville » (3e · chapitre 17 Grandeurs composées : vitesses et débits).
   Une ville de bande dessinée et ses héros originaux : Comète (vitesse), Aqua (débits), Volt (énergie), le teckel turbo,
   et leur adversaire le Professeur Bouchon, spécialiste des embouteillages et des tuyaux bouchés.
   Palette : bleu nuit, rouge, jaune, bleu ciel. Contours bleu nuit épais, trames de points et éclats de BD. */
(function (MJ) {
  const O = '#1b1f4b'; // couleur des contours (bleu nuit)
  const ART = {};

  /* Images libres de droits (CC0, Openclipart), rangées dans img/heros/. */
  const IMG = 'img/heros/';
  ART.img = {};
  ['comete', 'aqua', 'volt', 'teckel', 'professeur', 'escargot', 'chat', 'pompiers', 'helico', 'moto', 'borne', 'robinet', 'ampoule', 'immeuble', 'tour', 'mairie', 'police', 'reservoir', 'chrono', 'goutte'].forEach(n => { ART.img[n] = `${IMG}${n}.png`; });
  ART.img.carnet = ART.img.chrono;       // image du carnet de cours
  ART.img.guide = ART.img.aqua;          // image à droite de la carte du carnet
  ART.img.boulet = ART.img.goutte;       // projectile du jeu de bulles
  ART.mascot = ART.img.comete;
  ART.mascotAlt = 'Comète, la super-héroïne la plus rapide de Turboville, mascotte du chapitre';

  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const im = (nom, x, y, w, hh, classe = '') => `<image href="${ART.img[nom]}" x="${x}" y="${y}" width="${w}" height="${hh}"${classe ? ` class="${classe}"` : ''}/>`;
  /* Éclat de BD à n pointes */
  const eclat = (x, y, r, c, n = 12, k = .68) => `<path d="${Array.from({ length: 2 * n }, (_, i) => { const a = i * Math.PI / n, R = i % 2 ? r * k : r * (i % 4 ? .92 : 1.08); return `${i ? 'L' : 'M'}${(x + R * 1.25 * Math.cos(a)).toFixed(1)} ${(y + R * Math.sin(a)).toFixed(1)}`; }).join(' ')} Z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  /* Rangée d'immeubles simples, dessinés (arrière-plan) : [x, largeur, hauteur] */
  const ville = (L, base, c, f) => L.map(([x, w, H]) => `<rect x="${x}" y="${base - H}" width="${w}" height="${H}" fill="${c}"/>${Array.from({ length: Math.floor((H - 20) / 30) }, (_, r) => Array.from({ length: Math.floor((w - 12) / 22) }, (_, k) => ((r * 3 + k * 5 + x) % 4 ? `<rect x="${x + 10 + k * 22}" y="${base - H + 14 + r * 30}" width="12" height="16" fill="${f}"/>` : '')).join('')).join('')}`).join('');
  const nuage = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0 30 Q-4 10 18 10 Q26 -10 48 0 Q66 -12 78 8 Q102 8 98 30 Z" fill="#fff" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>`;
  const trame = id => `<pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="2.6" fill="#fff" opacity=".45"/><circle cx="12" cy="12" r="2.6" fill="#fff" opacity=".45"/></pattern>`;

  /* Grande scène de la page chapitre */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Turboville : Comète vole entre les immeubles à 90 km/h, Aqua se tient près d’une borne à incendie, Volt veille devant la mairie, un teckel volant file dans le ciel et le Professeur Bouchon ricane sur un toit">
    <defs><linearGradient id="shCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb8f2"/><stop offset="1" stop-color="#d3f1ff"/></linearGradient>${trame('shTrame')}</defs>
    <rect width="1200" height="420" fill="url(#shCiel)"/><rect width="1200" height="230" fill="url(#shTrame)"/>
    <circle cx="1110" cy="62" r="44" fill="#ffd23f" stroke="${O}" stroke-width="4"/>${nuage(440, 40, .8)}${nuage(1000, 118, .7)}
    ${ville([[0, 90, 190], [100, 70, 130], [180, 96, 220], [290, 80, 150], [384, 104, 200], [500, 70, 120], [584, 90, 180], [690, 74, 230], [780, 100, 150], [894, 80, 200], [990, 92, 140], [1096, 104, 210]], 360, '#8fb4e6', '#cfe4ff')}
    ${im('tour', 372, 158, 86, 208)}${im('immeuble', 466, 178, 178, 188)}${im('mairie', 742, 194, 128, 172)}${im('reservoir', 886, 150, 142, 216)}
    <path d="M0 356 H1200 V420 H0 Z" fill="#5b628f"/><path d="M0 356 H1200" stroke="${O}" stroke-width="5"/><path d="M0 366 H1200" stroke="#c9cfe8" stroke-width="12"/><path d="M12 398 H1200" stroke="#ffd23f" stroke-width="6" stroke-dasharray="46 30"/>
    ${im('professeur', 500, 92, 74, 104, 'sh-ricane')}
    ${eclat(662, 112, 70, '#fff', 14, .76)}${txt(662, 110, '90 km/h', 26, '#d02534')}${txt(662, 136, '= 25 m/s', 21)}
    <g class="sh-file-ciel"><path d="M782 56 h44 M770 76 h56 M786 96 h40" stroke="#fff" stroke-width="6" stroke-linecap="round"/>${im('teckel', 832, 42, 138, 58)}</g>
    ${im('borne', 646, 292, 54, 80)}${im('aqua', 690, 266, 98, 116, 'sh-penche')}${im('volt', 868, 262, 72, 122, 'sh-penche sh-b2')}
    ${im('police', 60, 350, 176, 62, 'sh-roule')}${im('pompiers', 330, 336, 196, 78, 'sh-roule sh-b2')}
  </svg>`;

  /* Icône du chapitre : un blason avec un éclair */
  const eclair = (x, y, k, c = '#ffd23f') => `<path transform="translate(${x} ${y}) scale(${k})" d="M8 -34 L-20 6 H-3 L-9 34 L20 -8 H3 Z" fill="${c}" stroke="${O}" stroke-width="${(4 / k).toFixed(1)}" stroke-linejoin="round"/>`;
  const blason = (c, w = 4) => `<path d="M50 5 L92 20 Q94 70 50 96 Q6 70 8 20 Z" fill="${c}" stroke="${O}" stroke-width="${w}" stroke-linejoin="round"/>`;
  ART.chapIcon = () => `<svg viewBox="0 0 100 100">${blason('#e63946')}${eclair(50, 48, 1)}</svg>`;

  /* Icônes des jeux */
  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100">${blason('#1f7fd1')}<circle cx="50" cy="47" r="27" fill="#ffd23f" stroke="${O}" stroke-width="3.5"/>${txt(50, 57, num, String(num).length > 2 ? 24 : 29)}</svg>`,
    dominos: () => `<svg viewBox="0 0 100 100">
      <g transform="rotate(-10 50 32)"><rect x="6" y="14" width="86" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M49 16 v30" stroke="${O}" stroke-width="3"/>${txt(28, 36, '1,5 h', 13)}${txt(70, 36, '36 km/h', 10.5, '#d02534')}</g>
      <g transform="rotate(8 50 70)"><rect x="6" y="54" width="86" height="34" rx="6" fill="#fff" stroke="${O}" stroke-width="4"/><path d="M49 56 v30" stroke="${O}" stroke-width="3"/>${txt(28, 76, '10 m/s', 11.5, '#d02534')}${txt(70, 76, '2 L/s', 13, '#1259a8')}</g></svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#cdeaff')}${[['#f7a531', '1', 4], ['#2fa866', '×', 36], ['#e63946', '÷', 68]].map(([c, t, x]) => `<g transform="translate(${x} 48) scale(.3)">${blason(c, 9)}</g>${txt(x + 15, 71, t, 24, '#fff')}`).join('')}<rect x="27" y="14" width="46" height="24" rx="5" fill="#fff" stroke="${O}" stroke-width="3" transform="rotate(-6 50 26)"/>${txt(50, 31, 'kWh', 15)}</svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#9fdcf8')}<circle cx="66" cy="33" r="23" fill="#eafaff" stroke="${O}" stroke-width="4"/>${txt(66, 38, '20 L', 16)}<image href="${ART.img.borne}" x="8" y="40" width="38" height="52"/><path d="M46 62 Q56 62 60 55" stroke="#1f7fd1" stroke-width="6" stroke-linecap="round" stroke-dasharray="1 9" fill="none"/></svg>`,
    'sh-duel': () => `<svg viewBox="0 0 100 100"><path d="M8 8 H92 L8 92 Z" fill="#ffd23f"/><path d="M92 8 V92 H8 Z" fill="#4fb8f2"/><rect x="6" y="6" width="88" height="88" rx="14" fill="none" stroke="${O}" stroke-width="4"/><image href="${ART.img.moto}" x="10" y="12" width="50" height="26"/><image href="${ART.img.teckel}" x="38" y="66" width="54" height="24"/>${eclat(50, 51, 17, '#fff', 9)}${txt(50, 57, 'VS', 17, '#e63946')}</svg>`,
    'sh-sauvetage': () => `<svg viewBox="0 0 100 100">${fond('#9fdcf8')}<path d="M10 40 h14 M8 52 h12 M12 64 h12" stroke="#fff" stroke-width="5" stroke-linecap="round"/><image href="${ART.img.comete}" x="20" y="24" width="44" height="54"/><image href="${ART.img.tour}" x="66" y="42" width="26" height="52"/><image href="${ART.img.chat}" x="62" y="22" width="32" height="24"/></svg>`,
    'sh-horloge': () => `<svg viewBox="0 0 100 100">${fond('#ffe28a')}<circle cx="50" cy="50" r="34" fill="#fff" stroke="${O}" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<path d="M50 21 v7" stroke="${O}" stroke-width="4" transform="rotate(${i * 90} 50 50)"/>`).join('')}<path d="M50 50 V28" stroke="#e63946" stroke-width="4" stroke-linecap="round" transform="rotate(270 50 50)"/><path d="M50 50 V35" stroke="${O}" stroke-width="5" stroke-linecap="round" transform="rotate(52 50 50)"/><circle cx="50" cy="50" r="4" fill="${O}"/></svg>`,
    'sh-lances': () => `<svg viewBox="0 0 100 100">${fond('#cdeaff')}<image href="${ART.img.robinet}" x="10" y="10" width="34" height="36"/><image href="${ART.img.robinet}" x="52" y="10" width="34" height="36"/><path d="M16 52 V88 H84 V52" fill="none" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><rect x="18.5" y="66" width="63" height="19.5" fill="#4fb8f2"/>${txt(50, 82, '6 m³', 16, '#fff')}</svg>`,
    'sh-centrale': () => `<svg viewBox="0 0 100 100">${fond('#bfeecb')}<rect x="16" y="34" width="62" height="38" rx="7" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="79" y="45" width="8" height="16" rx="2" fill="${O}"/><rect x="21" y="39" width="36" height="28" rx="3" fill="#2fa866"/>${eclair(47, 52, .78)}${txt(50, 26, 'kW × h', 16)}</svg>`
  };

  /* Blason (pour le jeu de tri), avec son étiquette */
  ART.chest = label => { const [c, s] = { Simple: ['#f7a531', '1'], Produit: ['#2fa866', '×'], Quotient: ['#e63946', '÷'] }[label] || ['#1f7fd1', '?'];
    return `<div class="sh-blason" aria-hidden="true"><svg viewBox="0 0 100 100">${blason(c)}<path d="M50 13 L84 25 Q85 65 50 87 Q15 65 16 25 Z" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>${txt(50, 70, s, 58, '#fff')}</svg><span>${label}</span></div>`; };

  /* Décor du jeu de bulles */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="shCielB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc6f5"/><stop offset="1" stop-color="#e3f6ff"/></linearGradient>${trame('shTrameB')}</defs>
    <rect width="800" height="500" fill="url(#shCielB)"/><rect width="800" height="260" fill="url(#shTrameB)"/>
    ${ville([[0, 80, 170], [88, 90, 240], [190, 70, 150], [272, 90, 200], [440, 80, 180], [530, 96, 250], [640, 70, 160], [720, 80, 220]], 450, '#a9c8ee', '#dcebff')}
    <path d="M0 446 H800 V500 H0 Z" fill="#5b628f"/><path d="M0 446 H800" stroke="${O}" stroke-width="5"/>${im('aqua', 270, 372, 84, 98)}${im('pompiers', 520, 400, 190, 76)}</svg>`;

  /* La lance à eau, montée sur sa pompe (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel"><path d="M-6 -11 H34 L52 -7 V7 L34 11 H-6 Z" fill="#ffd23f" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="48" y="-11" width="9" height="22" rx="3" fill="#c9cfe8" stroke="${O}" stroke-width="3.5"/></g>
    <circle r="24" fill="#e63946" stroke="${O}" stroke-width="4"/><circle r="10" fill="#ffd23f" stroke="${O}" stroke-width="3"/></svg>`;

  const cc = (fichier, titre, auteur, id, slug, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}/${slug}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cc('comete.png', 'Super Mum Remix', 'GDJ', 304958, 'super-mom-no-sign', 'Mascotte : page du chapitre, écrans de fin, sauvetage express'),
    cc('aqua.png', 'Aqua Hero Full', 'ginkgo', 250757, 'aqua-hero-full', 'Scène du chapitre, carte du carnet, lances d’Aqua'),
    cc('volt.png', 'Eco Man Full', 'ginkgo', 251362, 'eco-man-full', 'Scène du chapitre, centrale de Volt'),
    cc('teckel.png', 'Super Dog', 'snoopingasusual', 276115, 'super-dog', 'Scène du chapitre, duel des bolides'),
    cc('professeur.png', 'Mad scientist', 'Eva_M1', 190943, 'mad-scientist', 'Scène du chapitre, horloge de la mairie'),
    cc('escargot.png', 'Cartoon Snail Art', 'vectorsme', 181969, 'cartoon-snail-art', 'Exercice sur les conversions'),
    cc('chat.png', 'Cartoon cat', 'Bingenberg', 301355, 'cartoon-cat', 'Sauvetage express'),
    cc('pompiers.png', 'Fire Engine', 'klsgfx', 303079, 'fire-engine', 'Scène du chapitre, duel des bolides, décors'),
    cc('helico.png', 'Cartoon Bell helicopter', 'Hyperslower', 244730, 'cartoon-bell-helicopter', 'Exercices, duel des bolides'),
    cc('moto.png', 'Motorcycle', 'Jarno', 182960, 'motorcycle', 'Exercices, duel des bolides'),
    cc('borne.png', 'Hydrant (Improved)', 'algotruneman', 268126, 'hydrant-improved', 'Scène du chapitre, duel des bolides'),
    cc('robinet.png', 'faucet', 'FLM', 317756, 'faucet', 'Réservoirs, lances d’Aqua'),
    cc('ampoule.png', 'Anthropomorphic Cartoon Light Bulb', 'Vookimedlo', 269989, 'anthropomorphic-cartoon-light-bulb', 'Centrale de Volt'),
    cc('immeuble.png', 'Apartment Building', 'oksmith', 285446, 'apartment-building', 'Scène du chapitre'),
    cc('tour.png', 'Tower flat', 'rdevries', 180868, 'tower-flat', 'Scène du chapitre, trajets, sauvetage express'),
    cc('mairie.png', '1920s building', 'derkommander0916', 216767, '1920s-building', 'Scène du chapitre'),
    cc('police.png', 'Classic Police Car', 'spadassin', 333663, 'classic-police-car', 'Scène du chapitre, exercices, duel des bolides'),
    cc('reservoir.png', 'Water Tower', 'azieser', 182135, 'water-tower', 'Scène du chapitre'),
    cc('chrono.png', 'Stopwatch (shaded)', 'dtjohnnymonkey', 3978, 'stopwatch-shaded', 'Carnet de cours'),
    cc('goutte.png', 'Water Droplet', 'core', 267927, 'water-droplet', 'Projectile du canon à eau')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.heros = ART;
})(window.MJ);
