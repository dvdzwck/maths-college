/* Univers « Le Cirque des compas » (6e · chapitre 7 Distance, cercle et triangles).
   L'intérieur d'un grand chapiteau : toile rayée, piste ronde de sable, projecteurs, trapéziste, tigre et jongleur.
   Palette : rouge cirque, crème, or, prune de la nuit. Contours prune très foncé. */
(function (MJ) {
  const O = '#2b1230', OR = '#ffc93c', RG = '#c9253a', CR = '#fff4dc';
  const ART = {};
  const IMG = 'img/cirque/';
  ART.img = Object.fromEntries(['chapiteau', 'clown', 'jongleur', 'tigre', 'lapin', 'projecteur', 'trapeziste', 'funambule', 'troupe', 'monocycle', 'popcorn'].map(n => [n, `${IMG}${n}.png`]));
  ART.img.haut = `${IMG}haut-de-forme.png`;
  ART.img.carnet = ART.img.chapiteau;   // image du carnet de cours
  ART.img.guide = ART.img.troupe;       // image à droite de la carte du carnet
  ART.mascot = ART.img.clown;
  ART.mascotAlt = 'Pépino le clown, mascotte du chapitre';

  const im = (n, x, y, w, h, cl = '', plus = '') => `<image href="${ART.img[n]}" x="${x}" y="${y}" width="${w}" height="${h}"${cl ? ` class="${cl}"` : ''} ${plus}/>`;
  const txt = (x, y, t, taille = 16, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  const nom = (x, y, t, taille = 22, col = O) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="STIX Two Text, Cambria, serif" font-style="italic" font-weight="600" font-size="${taille}" fill="${col}">${t}</text>`;
  const fond = c => `<rect x="4" y="4" width="92" height="92" rx="16" fill="${c}" stroke="${O}" stroke-width="4"/>`;
  const croix = (x, y, r = 4, c = O) => `<path d="M${x - r} ${y - r} l${2 * r} ${2 * r} m0 ${-2 * r} l${-2 * r} ${2 * r}" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
  const ligne = (x1, y1, x2, y2, c, w = 5) => `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

  /* Toile rayée qui descend du mât central, vue de l'intérieur */
  const toile = (W, H, cx, cy, n) => Array.from({ length: n }, (_, i) => { const a = i / n * W * 2 - W / 2, b = (i + 1) / n * W * 2 - W / 2; return `<path d="M${cx} ${cy} L${a} ${H} L${b} ${H} Z" fill="${i % 2 ? '#a71d31' : '#e9c9a4'}"/>`; }).join('');
  const fanions = (W, y, n) => Array.from({ length: n }, (_, i) => { const x = i * W / n, l = W / n, c = [OR, '#2ec4b6', '#ff8fab', '#7b6cf0'][i % 4], d = 16 * Math.sin((i + .5) / n * Math.PI); return `<path d="M${x + 3} ${y + d} h${l - 6} l${-(l - 6) / 2} 24 Z" fill="${c}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>`; }).join('');

  /* Grande scène : la piste (un cercle vu de biais), son centre O et un rayon, le tigre qui saute dans un cerceau */
  ART.scene = () => `
  <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" role="img" aria-label="L’intérieur d’un chapiteau de cirque : une piste ronde, une trapéziste, un tigre qui saute dans un cerceau et un jongleur">
    <defs><linearGradient id="cqNuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${O}" stop-opacity=".82"/><stop offset="1" stop-color="#5a1836" stop-opacity=".35"/></linearGradient><linearGradient id="cqLum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c8" stop-opacity=".55"/><stop offset="1" stop-color="#fff6c8" stop-opacity="0"/></linearGradient></defs>
    ${toile(1200, 330, 780, -60, 26)}<rect width="1200" height="420" fill="url(#cqNuit)"/>
    <path d="M700 -10 L560 330 H800 Z M900 -10 L820 330 H1080 Z" fill="url(#cqLum)" class="cq-lueur"/>
    ${fanions(1200, 6, 24)}
    <path d="M0 270 Q600 210 1200 270 V420 H0 Z" fill="#7a1a30" stroke="${O}" stroke-width="4"/>
    <ellipse cx="790" cy="348" rx="400" ry="78" fill="${RG}" stroke="${O}" stroke-width="5"/><ellipse cx="790" cy="342" rx="372" ry="64" fill="#f2cf8d" stroke="${O}" stroke-width="4"/>
    <path d="M790 346 L1118 372" stroke="${RG}" stroke-width="5" stroke-dasharray="4 10" stroke-linecap="round"/>${croix(790, 346, 7)}${nom(772, 372, 'O', 28)}
    ${im('trapeziste', 700, -46, 104, 248, 'cq-balance')}
    <g class="cq-feux"><circle cx="944" cy="222" r="62" fill="none" stroke="#ff922b" stroke-width="14" stroke-dasharray="10 6"/></g><circle cx="944" cy="222" r="54" fill="none" stroke="${O}" stroke-width="5"/><path d="M944 284 V350" stroke="${O}" stroke-width="8"/>
    ${im('tigre', 868, 128, 150, 172)}
    ${im('jongleur', 566, 172, 116, 188)}
  </svg>`;

  /* Icône du chapitre : un compas qui trace la piste */
  ART.chapIcon = () => `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="${RG}" stroke="${O}" stroke-width="5"/><circle cx="50" cy="50" r="34" fill="#f9dda4" stroke="${O}" stroke-width="3"/>${croix(50, 52)}<path d="M50 52 L62 14 L78 70" fill="none" stroke="#5b6b8c" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="62" cy="16" r="7" fill="${OR}" stroke="${O}" stroke-width="3"/></svg>`;

  ART.icon = {
    exo: num => `<svg viewBox="0 0 100 100"><path d="M50 4 L96 46 H4 Z" fill="${RG}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M50 4 L34 46 H66 Z" fill="${CR}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><rect x="10" y="46" width="80" height="48" rx="4" fill="${OR}" stroke="${O}" stroke-width="4"/><circle cx="50" cy="69" r="20" fill="#fffdf4" stroke="${O}" stroke-width="3"/>${txt(50, 78, num, 24, RG)}</svg>`,
    tri: () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}<g fill="#fff" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"><path d="M28 14 L44 52 H12 Z" fill="#ff9aa5"/><path d="M72 18 L92 52 H52 Z" fill="#8fd3ff"/><path d="M26 60 V88 H78 Z" fill="#a8e6a1"/></g><path d="M26 80 h8 v8" fill="none" stroke="${O}" stroke-width="2.5"/></svg>`,
    bulles: () => `<svg viewBox="0 0 100 100">${fond('#cdeffd')}${[[30, 30, '#ff6b7a'], [66, 24, OR], [74, 56, '#5cc98a']].map(([x, y, c]) => `<path d="M${x} ${y + 17} q-6 14 2 26" fill="none" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="14" ry="17" fill="${c}" stroke="${O}" stroke-width="3"/>`).join('')}${im('clown', 8, 52, 46, 44)}</svg>`,
    'cq-piste': () => `<svg viewBox="0 0 100 100">${fond('#8a2140')}<circle cx="50" cy="50" r="34" fill="#f9dda4" stroke="${O}" stroke-width="4"/>${ligne(50, 50, 78, 32, '#d6336c')}${ligne(22, 66, 58, 82, '#1c5fc4')}${croix(50, 50)}${nom(42, 44, 'O', 20)}</svg>`,
    'cq-projecteur': () => `<svg viewBox="0 0 100 100">${fond('#3a1f52')}<circle cx="62" cy="60" r="29" fill="#ffe98f" stroke="${OR}" stroke-width="3"/>${im('projecteur', 6, 10, 32, 76)}${im('jongleur', 48, 36, 28, 46)}</svg>`,
    'cq-cerceaux': () => `<svg viewBox="0 0 100 100">${fond('#ffe2a8')}<circle cx="52" cy="50" r="35" fill="#fff8e1" stroke="#ff922b" stroke-width="9" stroke-dasharray="8 4"/><circle cx="52" cy="50" r="30" fill="none" stroke="${O}" stroke-width="3"/>${im('tigre', 18, 14, 66, 74)}</svg>`,
    'cq-funambule': () => `<svg viewBox="0 0 100 100">${fond('#cdeffd')}${ligne(14, 74, 86, 74, '#5b3a1e')}${ligne(14, 60, 14, 94, RG, 7)}${ligne(86, 60, 86, 94, RG, 7)}${im('funambule', 22, 12, 60, 62)}</svg>`,
    'cq-lapins': () => `<svg viewBox="0 0 100 100">${fond('#e6d6ff')}<circle cx="24" cy="60" r="34" fill="none" stroke="#1c5fc4" stroke-width="3.5"/><circle cx="78" cy="60" r="30" fill="none" stroke="#d6336c" stroke-width="3.5"/>${fondBord()}${im('lapin', 32, 12, 38, 56)}</svg>`,
    'cq-chapiteau': () => `<svg viewBox="0 0 100 100">${fond('#cdeffd')}<path d="M50 20 L88 82 H12 Z" fill="${CR}" stroke="none"/><path d="M50 20 L62 82 H38 Z M50 20 L88 82 H76 Z M50 20 L24 82 H12 Z" fill="${RG}"/><path d="M50 20 L88 82 H12 Z" fill="none" stroke="${O}" stroke-width="5" stroke-linejoin="round"/><path d="M50 20 V8 l14 5 l-14 5" fill="${OR}" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`
  };
  /* recouvre ce qui dépasse du cadre arrondi */
  function fondBord() { return `<path d="M-60 -60 H160 V160 H-60 Z M20 4 H80 A16 16 0 0 1 96 20 V80 A16 16 0 0 1 80 96 H20 A16 16 0 0 1 4 80 V20 A16 16 0 0 1 20 4 Z" fill="var(--t-card, #fffdf8)" fill-rule="evenodd"/><rect x="4" y="4" width="92" height="92" rx="16" fill="none" stroke="${O}" stroke-width="4"/>`; }

  /* Petit chapiteau (pour le jeu de tri) */
  ART.chest = label => `<div class="cq-tente" aria-hidden="true"><img src="${ART.img.chapiteau}" alt=""><span class="cq-tente-nom">${label}</span></div>`;

  /* Décor du jeu de bulles : le ciel derrière le chapiteau */
  ART.bullesBg = () => `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" style="position:absolute;inset:0;width:100%;height:100%">
    <defs><linearGradient id="cqCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9adcf7"/><stop offset="1" stop-color="#fff0cf"/></linearGradient></defs><rect width="800" height="500" fill="url(#cqCiel)"/>
    <g fill="#fff" opacity=".8"><ellipse cx="150" cy="170" rx="70" ry="22"/><ellipse cx="200" cy="154" rx="46" ry="24"/><ellipse cx="620" cy="230" rx="76" ry="22"/><ellipse cx="570" cy="214" rx="44" ry="22"/></g>
    <path d="M0 440 Q400 396 800 440 V500 H0 Z" fill="#8bc77b" stroke="${O}" stroke-width="4"/>${im('chapiteau', 40, 296, 172, 160)}${im('popcorn', 690, 366, 60, 90)}</svg>`;

  /* Le canon à confettis (pivot au centre) */
  ART.cannon = () => `<svg viewBox="-60 -60 120 120" class="cannon-svg" aria-hidden="true">
    <g class="barrel" stroke="${O}" stroke-width="4" stroke-linejoin="round"><path d="M-22 -15 H44 V15 H-22 Q-34 0 -22 -15 Z" fill="${RG}"/><path d="M2 -15 h12 v30 h-12 Z" fill="${CR}"/><rect x="42" y="-19" width="12" height="38" rx="4" fill="${OR}"/></g>
    <path d="M-30 46 L0 2 L30 46 Z" fill="#5b3a9e" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><circle cx="0" cy="34" r="15" fill="${OR}" stroke="${O}" stroke-width="4"/><circle cx="0" cy="34" r="4" fill="${O}"/></svg>`;

  const cr = (fichier, titre, auteur, id, usage) => ({ fichier, titre, auteur, site: 'Openclipart', url: `https://openclipart.org/detail/${id}`, licence: 'CC0 1.0 (domaine public)', usage });
  ART.credits = [
    cr('clown.png', 'Clown', 'hypocore', '216371/clown', 'Mascotte, scène du chapitre, monter le chapiteau'),
    cr('chapiteau.png', 'Circus Tent - Colour Remix', 'j4p4n', '329574/circus-tent-colour-remix', 'Carnet de cours, les trois chapiteaux, les ballons du clown'),
    cr('jongleur.png', 'juggler clown', 'sammo241', '172164/juggler-clown', 'Scène du chapitre, le projecteur'),
    cr('tigre.png', 'Jumping Tiger - Colour Remix', 'j4p4n', '331108/jumping-tiger-colour-remix', 'Scène du chapitre, le saut du tigre'),
    cr('lapin.png', 'white rabbit in a hat', 'loveandread', '190871/white-rabbit-in-a-hat', 'Les lapins du magicien, le projecteur'),
    cr('haut-de-forme.png', 'Magic top hat', 'Juhele', '244729/magic-top-hat', 'Les lapins du magicien'),
    cr('projecteur.png', 'Stage spotlight on tripod, from Glitch (recadrée)', 'anarres', '281439/stage-spotlight-on-tripod-from-glitch', 'Le projecteur'),
    cr('trapeziste.png', 'Trapeze artist (colour)', 'Firkin', '283636/trapeze-artist-colour', 'Scène du chapitre'),
    cr('funambule.png', 'Kid on Tightrope - Colour Remix (recadrée)', 'j4p4n', '328969/kid-on-tightrope-colour-remix', 'Le funambule'),
    cr('troupe.png', 'circus scene', 'johnny_automatic', '189033/circus-scene', 'Carte du carnet de cours'),
    cr('monocycle.png', 'Unicycle', 'GDJ', '221146/unicycle', 'Le projecteur'),
    cr('popcorn.png', 'Popcorn', 'gnokii', '148543/popcorn', 'Le projecteur, les ballons du clown')
  ];

  MJ.ART = MJ.ART || {};
  MJ.ART.cirque = ART;
})(window.MJ);
