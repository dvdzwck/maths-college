/* Contenu du chapitre 17 de 3e « Grandeurs composées : vitesses et débits » (univers « Les Super-Héros de Turboville »).
   Ce fichier contient :
   - MJ.Vit : nombres avec unité tapés (90 = 90 km/h = « 90 km par heure »), durées tapées (1 h 30 min = 1h30 = 90 min = 1,5 h),
     unités composées tapées (km/h = km.h-1), formules tapées (d/t = d ÷ t), conversions, route, réservoir et horloge en SVG ;
   - le jeu de tri, les dominos et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Grandeurs composees vitesses et debits.tex » (Drive, 3e, chapitre 17) :
   I. Grandeurs produits et grandeurs quotients, II. Vitesse moyenne, III. Débit, IV. Conversions d'unités composées. */
(function (MJ) {
  const { rand, pick, shuffle, normTexte, frac } = MJ.U;
  const O = '#1b1f4b';

  /* ================= Écriture ================= */
  /* 7200 → « 7 200 » ; 0.72 → « 0,72 » (espaces insécables, seulement dans la partie entière) */
  const nb = x => { const [e, d] = String(Math.round(x * 1e6) / 1e6).split('.'); return e.replace(/\B(?=(\d{3})+$)/g, '\u00a0') + (d ? ',' + d : ''); };
  /* 4.5 → « 4,50 » ; 3 → « 3 » (sans le signe €) */
  const prix = x => (Number.isInteger(Math.round(x * 100) / 100) ? nb(x) : (Math.round(x * 100) / 100).toFixed(2).replace('.', ','));
  const proche = (a, b, tol = 1e-6) => Math.abs(a - b) <= tol * Math.max(1, Math.abs(b));
  /* Lettres des formules, en italique arrondi : v ≠ V, et rien ne ressemble à × */
  const V = l => `<i class="sh-var">${l}</i>`;
  /* Durée en secondes → « 1 h 30 min », « 45 s », « 5 min 30 s » */
  const duree = s => {
    s = Math.round(s);
    const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), r = s % 60, L = [];
    if (h) L.push(`${h}\u00a0h`); if (m) L.push(`${m}\u00a0min`); if (r || !L.length) L.push(`${r}\u00a0s`);
    return L.join(' ');
  };
  const heure = min => `${Math.floor(min / 60) % 24}\u00a0h\u00a0${String(min % 60).padStart(2, '0')}`;

  /* ================= Unités ================= */
  /* g : famille ; k : valeur dans l'unité de base de la famille */
  const UNITES = {
    'km/h': { g: 'vitesse', k: 1 / 3.6 }, 'm/s': { g: 'vitesse', k: 1 }, 'm/min': { g: 'vitesse', k: 1 / 60 }, 'km/min': { g: 'vitesse', k: 1000 / 60 }, 'm/h': { g: 'vitesse', k: 1 / 3600 }, 'mm/s': { g: 'vitesse', k: .001 }, 'km/s': { g: 'vitesse', k: 1000 },
    'L/min': { g: 'débit', k: 1 / 60 }, 'L/s': { g: 'débit', k: 1 }, 'L/h': { g: 'débit', k: 1 / 3600 }, 'm³/h': { g: 'débit', k: 1 / 3.6 }, 'm³/min': { g: 'débit', k: 1000 / 60 }, 'm³/s': { g: 'débit', k: 1000 },
    'Mo/s': { g: 'débit de données', k: 1 }, 'Go/s': { g: 'débit de données', k: 1000 },
    km: { g: 'distance', k: 1000 }, m: { g: 'distance', k: 1 }, cm: { g: 'distance', k: .01 },
    L: { g: 'volume', k: 1 }, 'm³': { g: 'volume', k: 1000 }, 'cm³': { g: 'volume', k: .001 },
    h: { g: 'durée', k: 3600 }, min: { g: 'durée', k: 60 }, s: { g: 'durée', k: 1 },
    kWh: { g: 'énergie', k: 1000 }, Wh: { g: 'énergie', k: 1 }, kW: { g: 'puissance', k: 1000 }, W: { g: 'puissance', k: 1 },
    '€': { g: 'prix', k: 1 }, '€/kg': { g: 'prix au kilo', k: 1 }, '€/L': { g: 'prix au litre', k: 1 }, '€/kWh': { g: 'prix du kWh', k: 1 },
    'g/cm³': { g: 'masse volumique', k: 1000 }, 'kg/m³': { g: 'masse volumique', k: 1 }, 'hab/km²': { g: 'densité de population', k: 1 },
    g: { g: 'masse', k: .001 }, kg: { g: 'masse', k: 1 }, 'm²': { g: 'aire', k: 1 }, 'km²': { g: 'aire', k: 1e6 }, Mo: { g: 'données', k: 1 }, Go: { g: 'données', k: 1000 },
    jours: { g: 'nombre de jours', k: 1 }, 'personnes-jours': { g: 'travail', k: 1 }
  };
  /* « km par heure », « km.h-1 », « Km / H », « kmh » → « km/h » ; « m^3/h », « m3/h » → « m³/h » */
  const cle = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/²/g, '2').replace(/³/g, '3').replace(/[⁻−–]/g, '-').replace(/¹/g, '1').replace(/\^/g, '')
    .replace(/kilometres?/g, 'km').replace(/centimetres?/g, 'cm').replace(/metres?/g, 'm').replace(/cubes?/g, '3').replace(/carres?/g, '2')
    .replace(/kilowatt-?\s?heures?/g, 'kwh').replace(/litres?/g, 'l').replace(/heures?/g, 'h').replace(/minutes?|\bmn\b/g, 'min').replace(/secondes?|\bsec\b/g, 's')
    .replace(/euros?/g, '€').replace(/kilogrammes?|kilos?/g, 'kg').replace(/grammes?/g, 'g').replace(/habitants?/g, 'hab').replace(/\bpar\b/g, '/').replace(/\bau\b/g, '/')
    .replace(/[\s·.×*]/g, '').replace(/^(.+?)(h|s|min|kg|cm3|m3|km2)-1$/, '$1/$2').replace(/^kmh$/, 'km/h').replace(/^jour$/, 'jours').replace(/^personne-?jours?$|^personnes-?jours?$/, 'personnes-jours');
  const CLES = {}; Object.keys(UNITES).forEach(u => { CLES[cle(u)] = u; });
  const lireUnite = s => CLES[cle(s)] || null;
  const convertir = (x, de, vers) => x * UNITES[de].k / UNITES[vers].k;

  /* ================= Lecture des réponses tapées ================= */
  const NOMBRE = /^[≈~=]?\s*(-?\d[\d\s\u00a0\u202f]*(?:[.,]\d+)?)(?:\s*[/÷:]\s*(\d+(?:[.,]\d+)?))?\s*(.*)$/;
  const versNombre = t => Number(t.replace(/[\s\u00a0\u202f]/g, '').replace(',', '.'));
  /* « v = 90 km/h » → { v: 90, unite: 'km/h' } ; unite: null si rien, undefined si inconnue */
  const lire = s => {
    const m = String(s == null ? '' : s).replace(/−/g, '-').replace(/^.*=/, '').trim().match(NOMBRE);
    if (!m) return null;
    let v = versNombre(m[1]); if (m[2]) v /= versNombre(m[2]);
    if (!isFinite(v)) return null;
    const u = m[3].trim();
    return { v, unite: u ? lireUnite(u) || undefined : null };
  };
  /* Trou « nombre v en unité u » (l'unité est écrite après le trou, l'élève peut la retaper).
     msgs : { valeur fausse: conseil } ; o.tol : écart accepté pour une valeur approchée */
  const num = (v, u, msgs = {}, o = {}) => ({
    rep: nb(v),
    check: s => {
      const x = lire(s);
      if (!x) return { ok: false, msg: 'Tape un nombre.' };
      if (x.unite === undefined) return { ok: false, msg: 'Je ne reconnais pas cette unité.' };
      const juste = w => (o.tol ? Math.abs(w - v) <= o.tol : proche(w, v));
      if (x.unite && u && x.unite !== u) {
        if (UNITES[x.unite].g !== UNITES[u].g) return { ok: false, msg: `On attend une réponse en ${u}.` };
        return { ok: false, msg: juste(convertir(x.v, x.unite, u)) ? `C’est la bonne grandeur, mais on demande le résultat en ${u}.` : `On demande le résultat en ${u}.` };
      }
      if (juste(x.v)) return { ok: true };
      const c = Object.keys(msgs).find(k => proche(Number(k), x.v));
      return { ok: false, msg: c != null ? msgs[c] : '' };
    }
  });
  /* « 1 h 30 min », « 1h30 », « 1:30 », « 90 min », « 1,5 h », « 1/2 h », « 2 h et demie » → secondes ; null si illisible ; 'unite' si l'unité manque */
  const lireDuree = s => {
    let t = String(s || '').toLowerCase().replace(/^.*=/, '').replace(/[≈~]/g, '').replace(/heures?/g, 'h').replace(/minutes?|mn/g, 'min').replace(/secondes?|sec/g, 's').replace(/(\d)\s*:\s*(\d)/, '$1h$2').replace(/,/g, '.');
    let demi = 0;
    if (/demie?s?/.test(t)) { t = t.replace(/(et|une)?\s*demie?s?[\s-]*(h)?/, ''); demi = 1800; }
    t = t.replace(/\bet\b/g, '').replace(/(\d)[\s\u00a0\u202f](?=\d{3}\b)/g, '$1').replace(/[\s\u00a0\u202f]/g, '');
    if (!t && demi) return { s: demi, hm: false, decimal: false };
    if (/^\d+(\.\d+)?$/.test(t)) return 'unite';
    /* Un nombre final sans unité prend l'unité suivante : 1h30 → 30 min ; 5 min 30 → 30 s */
    const m = t.match(/^(?:(\d+(?:\.\d+)?(?:\/\d+)?)h)?(?:(\d+(?:\.\d+)?(?:\/\d+)?)(?:min|m))?(?:(\d+(?:\.\d+)?)s)?(\d+)?$/);
    if (!m || !(m[1] || m[2] || m[3]) || (m[4] && m[3])) return null;
    const val = x => { const [a, b] = x.split('/').map(Number); return b ? a / b : a; };
    const h = m[1] ? val(m[1]) : 0, min = m[2] ? val(m[2]) : m[4] ? Number(m[4]) : 0, sec = m[3] ? Number(m[3]) : m[2] && m[4] ? Number(m[4]) : 0;
    return { s: h * 3600 + min * 60 + sec + demi, decimal: !Number.isInteger(h) || !Number.isInteger(min), brutMin: !m[1] && min >= 60 };
  };
  /* Trou « durée ». o.hm : on exige l'écriture en heures et minutes ; msgs : { secondes fausses: conseil } */
  const trouDuree = (sec, o = {}) => ({
    rep: duree(sec).replace(/\u00a0/g, ' '),
    check: s => {
      const x = lireDuree(s);
      if (x === 'unite') return { ok: false, msg: 'Précise l’unité : h, min ou s.' };
      if (!x) return { ok: false, msg: 'Écris une durée, par exemple 1 h 30 min.' };
      if (proche(x.s, sec)) return o.hm && (x.decimal || x.brutMin) ? { ok: false, msg: 'C’est la bonne durée, mais écris-la en heures et minutes.' } : { ok: true };
      const c = Object.keys(o.msgs || {}).find(k => proche(Number(k), x.s));
      return { ok: false, msg: c != null ? o.msgs[c] : '' };
    }
  });
  /* Trou « heure » : 14 h 55 = 14h55 = 14:55 */
  const trouHeure = min => ({ rep: heure(min).replace(/\u00a0/g, ' '), check: s => { const x = lireDuree(s); return x && x !== 'unite' && proche(x.s, min * 60) ? { ok: true } : { ok: false, msg: x && x !== 'unite' ? '' : 'Écris une heure, par exemple 14 h 55.' }; } });
  /* Trou « unité composée » */
  const unite = u => ({
    rep: u,
    check: s => {
      const x = lireUnite(s);
      if (x === u) return { ok: true };
      if (x && UNITES[x].g === UNITES[u].g) return { ok: false, msg: 'C’est une unité possible pour cette grandeur, mais garde les unités de l’énoncé.' };
      return { ok: false, msg: 'Regarde l’opération : une division donne « / », une multiplication colle les deux unités.' };
    }
  });
  /* Trou « formule » : d/t = d ÷ t = d : t ; v×t = t×v = vt */
  const formule = (rep, formes) => {
    const f = s => String(s || '').toLowerCase().replace(/^.*=/, '').replace(/[\s\u00a0().]/g, '').replace(/[÷:]/g, '/').replace(/[×*·]/g, '');
    return { rep, check: s => ({ ok: [rep, ...(formes || [])].some(x => f(x) === f(s)), msg: 'Pense aux unités : elles donnent l’opération.' }) };
  };
  const sansArticle = s => normTexte(s).replace(/^(le|la|les|l|un|une|des|du|de|d|grandeur) /, '');
  const mot = (ok, msgs = {}) => ({
    rep: ok[0],
    check: s => {
      const v = sansArticle(s);
      if (ok.some(m => sansArticle(m) === v)) return { ok: true };
      const m = Object.keys(msgs).find(k => sansArticle(k) === v);
      return { ok: false, msg: m ? msgs[m] : '' };
    }
  });

  /* ================= Dessins ================= */
  const T = (x, y, t, taille = 18, col = O, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;
  /* Route : distance dessous, durée dessus, vitesse sur le héros. Une valeur absente est notée « ? » */
  const route = ({ d, t, v, img = 'comete' }) => `<svg class="sh-route" viewBox="0 0 420 150" role="img" aria-label="Trajet : distance ${d || 'inconnue'}, durée ${t || 'inconnue'}, vitesse ${v || 'inconnue'}">
    <rect x="8" y="92" width="404" height="26" rx="8" fill="#5b628f" stroke="${O}" stroke-width="3"/><path d="M22 105 H400" stroke="#ffd23f" stroke-width="4" stroke-dasharray="18 12"/>
    <path d="M70 78 H340" stroke="${O}" stroke-width="3" stroke-dasharray="3 7"/><path d="M352 78 l-14 -8 v16 z" fill="${O}"/>
    <image href="img/heros/${img}.png" x="4" y="22" width="72" height="68"/><image href="img/heros/tour.png" x="366" y="22" width="40" height="70"/>
    ${T(208, 66, `⏱\u00a0${t || '?'}`, 21, '#b3202c')}${v ? T(208, 34, v, 21, '#1259a8') : ''}
    <path d="M12 130 H408 M12 124 v12 M408 124 v12" stroke="${O}" stroke-width="3"/><rect x="150" y="119" width="120" height="28" rx="8" fill="#fff"/>${T(210, 141, d || '?', 21, '#17703a')}</svg>`;
  /* Réservoir : volume, débit et niveau (0 à 1) */
  const cuve = ({ V: vol, D, niveau = .55 }) => `<svg class="sh-cuve" viewBox="0 0 220 180" role="img" aria-label="Réservoir : volume ${vol || 'inconnu'}, débit ${D || 'inconnu'}">
    <image href="img/heros/robinet.png" x="2" y="2" width="72" height="78" transform="translate(76 0) scale(-1 1)"/>
    <path d="M70 72 V${170 - 100 * niveau}" stroke="#35b6ea" stroke-width="9" stroke-linecap="round"/>
    <rect x="44" y="${170 - 100 * niveau}" width="166" height="${100 * niveau}" fill="#6fd0f5"/><path d="M42 62 V170 H212 V62" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>
    ${T(146, 40, D || '?', 21, '#1259a8')}${T(136, 140, vol || '?', 24, O)}</svg>`;
  /* Horloge à aiguilles ; min : minutes depuis minuit */
  const horloge = (min, classe = '') => {
    const a = (min % 60) * 6, b = (min % 720) / 2;
    return `<svg class="sh-horloge ${classe}" viewBox="0 0 200 200" role="img" aria-label="Horloge : ${heure(min)}"><circle cx="100" cy="100" r="92" fill="#ffd23f" stroke="${O}" stroke-width="6"/><circle cx="100" cy="100" r="78" fill="#fff" stroke="${O}" stroke-width="4"/>
      ${Array.from({ length: 60 }, (_, i) => `<path d="M100 ${i % 5 ? 27 : 26} V${i % 5 ? 31 : 36}" stroke="${O}" stroke-width="${i % 5 ? 1.5 : 4}" transform="rotate(${i * 6} 100 100)"/>`).join('')}
      ${Array.from({ length: 12 }, (_, i) => { const r = (i + 1) * Math.PI / 6; return T((100 + 53 * Math.sin(r)).toFixed(1), (106 - 53 * Math.cos(r)).toFixed(1), i + 1, 17); }).join('')}
      <path d="M100 108 V62" stroke="${O}" stroke-width="8" stroke-linecap="round" transform="rotate(${b} 100 100)"/><path d="M100 110 V36" stroke="#e63946" stroke-width="5" stroke-linecap="round" transform="rotate(${a} 100 100)"/><circle cx="100" cy="100" r="7" fill="${O}"/></svg>`;
  };
  /* Chaîne de conversion : ['36 km en 1 h', '36 000 m en 3 600 s', '10 m en 1 s'] */
  const chaine = L => `<div class="sh-chaine">${L.map((t, i) => `${i ? '<b aria-hidden="true">→</b>' : ''}<span>${t}</span>`).join('')}</div>`;

  /* Vitesses simples : [km/h, m/s] */
  const KMH = [[18, 5], [36, 10], [54, 15], [72, 20], [90, 25], [108, 30], [144, 40], [180, 50]];

  MJ.Vit = { nb, prix, proche, V, duree, heure, UNITES, lireUnite, convertir, lire, num, lireDuree, trouDuree, trouHeure, unite, formule, mot, route, cuve, horloge, chaine, KMH };

  const C = {};

  /* ================= Glisser-déposer : grandeur simple, produit ou quotient ? ================= */
  C.triCategories = [
    { id: 's', label: 'Simple', hint: 'une seule grandeur' },
    { id: 'p', label: 'Produit', hint: 'on multiplie' },
    { id: 'q', label: 'Quotient', hint: 'on divise' }
  ];
  const ITEMS_TRI = {
    s: [['La longueur d’une piste', 'km', 'une distance, seule'], ['La durée d’un vol', 'min', 'un temps, seul'], ['La masse du teckel', 'kg', 'une masse, seule'], ['Le prix d’une cape', '€', 'une somme d’argent, seule'], ['Le nombre d’habitants', 'hab', 'un simple comptage'], ['La puissance d’un four', 'kW', 'ici, aucune autre unité ne l’accompagne']],
    p: [['L’aire d’un toit', 'm²', 'm × m = m²'], ['L’énergie d’un four', 'kWh', 'kW × h = kWh'], ['Le travail d’une équipe', 'personnes-jours', 'nombre de personnes × nombre de jours'], ['Le volume d’un réservoir', 'm³', 'm × m × m = m³'], ['L’énergie d’une lampe', 'Wh', 'W × h = Wh'], ['L’aire de la ville', 'km²', 'km × km = km²']],
    q: [['La vitesse de Comète', 'km/h', 'une distance divisée par une durée'], ['Le débit d’une lance', 'L/min', 'un volume divisé par une durée'], ['Le prix des pommes', '€/kg', 'un prix divisé par une masse'], ['La masse volumique de l’or', 'g/cm³', 'une masse divisée par un volume'], ['La densité de population', 'hab/km²', 'un nombre d’habitants divisé par une aire'], ['La vitesse du son', 'm/s', 'une distance divisée par une durée'], ['Un débit de données', 'Mo/s', 'une quantité de données divisée par une durée'], ['Le prix du carburant', '€/L', 'un prix divisé par un volume']]
  };
  C.triItems = function (count = 12) {
    const N = { s: 3, p: 4, q: 5 }, items = [];
    Object.keys(ITEMS_TRI).forEach(cat => shuffle(ITEMS_TRI[cat]).slice(0, N[cat]).forEach(([t, u, why]) => items.push({ cat, t, u, why, html: `<span class="sh-piece">${t}<b>${u}</b></span>` })));
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => `${it.t} (${it.u}) : ${it.why}.`;
  C.triTextes = {
    titre: 'Archives rangées !', parfait: 'Aucune erreur : la ligue des super-héros est impressionnée !', reste: 'Fiches', unite: 'fiche',
    consigne: 'Grandeur simple, produit ou quotient ? Regarde l’unité et glisse chaque fiche sur le bon blason.', choisir: 'Choisis maintenant un blason.', rate: 'Pas ce blason !', nomCible: 'Blason'
  };

  /* ================= Dominos : une même grandeur, plusieurs écritures ================= */
  const dom = t => ({ html: `<span class="sh-dom">${t.replace(/ en /, '<br>en ')}</span>` });
  const FORMES = [
    /* la réponse simple d'abord, puis les écritures à calculer ; aucune vitesse n'apparaît dans deux familles */
    ...[20, 60, 80, 100, 120].map(k => [`${k} km/h`, `${k / 2} km en 30 min`, `${k * 2} km en 2 h`]),
    ...[5, 15, 30, 40].map(m => [`${m} m/s`, `${m * 10} m en 10 s`, `${m * 2} m en 2 s`]),
    ['36 km/h', '10 m/s'], ['72 km/h', '20 m/s'], ['90 km/h', '25 m/s'],
    ...[1, 2, 3, 5].map(l => [`${l * 60} L/min`, `${l} L/s`, `${l * 10} L en 10 s`]),
    ['1,5 h', '1 h 30 min', '90 min'], ['0,75 h', '45 min'], ['0,1 h', '6 min'], ['2,25 h', '2 h 15 min'],
    ['1,5 kWh', '1 500 Wh'], ['3 kWh', '1 kW pendant 3 h', '3 000 Wh']
  ];
  C.dominos = function (n = 8, intrus = 2) {
    const idx = shuffle(FORMES.map((_, i) => i)), ch = idx.slice(0, n + 2), autres = idx.slice(n + 2, n + 2 + intrus), F = FORMES.map(([s, ...L]) => ({ g: dom(s), d: dom(pick(L)) })), dominos = [];
    for (let k = 0; k <= n; k++) dominos.push({ g: F[ch[k]].g, d: F[ch[k + 1]].d, vg: ch[k], vd: ch[k + 1] });
    const pieges = autres.map(v => { const cible = pick(ch.slice(2)); return { g: F[v].g, d: F[cible].d, vg: v, vd: cible, intrus: true }; });
    return { depart: dominos[0], main: shuffle([...dominos.slice(1), ...pieges]), aPoser: n };
  };
  C.dominosTextes = {
    consigne: 'Accroche au bout le domino dont la moitié gauche est la même vitesse, le même débit, la même durée ou la même énergie.',
    faux: 'Ces deux moitiés ne sont pas la même grandeur. Convertis dans la même unité pour comparer.'
  };

  /* ================= Jeu de bulles : le canon à eau d'Aqua ================= */
  const b = t => `<span class="sh-bul${t.length > 8 ? ' sh-long' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const q = (texte, bon, faux, why) => ({ q: texte, why, choices: choix(bon, faux) });
  const u = (x, un) => `${un[0] === '€' ? prix(x) : nb(x)}\u00a0${un}`;
  const QB = [
    () => { const t = pick([2, 3, 4]), v = pick([40, 50, 60, 70, 80, 90]), d = v * t; return q(`${u(d, 'km')} en ${t} h<br><small>vitesse moyenne ?</small>`, u(v, 'km/h'), [u(v + 10, 'km/h'), u(d * t, 'km/h'), u(v - 10, 'km/h'), u(d + t, 'km/h')], `${d} ÷ ${t} = ${v} km/h.`); },
    () => { const v = pick([40, 60, 80, 100, 120, 90]); return q(`${v} km/h pendant 30 min<br><small>distance ?</small>`, u(v / 2, 'km'), [u(v * 30, 'km'), u(v / 30, 'km').length > 9 ? u(v / 4, 'km') : u(v / 30, 'km'), u(v * 2, 'km'), u(v + 30, 'km')], `30 min = 0,5 h, et ${v} × 0,5 = ${v / 2} km.`); },
    () => { const [d, v, s, f] = pick([[60, 40, 5400, ['1 h 50 min', '2 h 30 min', '40 min']], [30, 60, 1800, ['2 h', '50 min', '1 h']], [45, 60, 2700, ['75 min', '1 h 15 min', '15 min']], [100, 40, 9000, ['2 h 50 min', '2 h 05 min', '4 h']], [90, 40, 8100, ['2 h 25 min', '2 h 30 min', '3 h']]]); return q(`${d} km à ${v} km/h<br><small>durée ?</small>`, duree(s), f, `${d} ÷ ${v} = ${nb(d / v)} h = ${duree(s)}.`); },
    () => { const [k, m] = pick(KMH.slice(0, 6)); return q(`${k} km/h = ? m/s`, u(m, 'm/s'), [u(m * 2, 'm/s'), u(k * 3.6, 'm/s'), u(m + 5, 'm/s'), u(k / 60, 'm/s')].filter(x => x.length < 11), `${k} ÷ 3,6 = ${m} m/s.`); },
    () => { const [k, m] = pick(KMH.slice(0, 6)); return q(`${m} m/s = ? km/h`, u(k, 'km/h'), [u(m * 6, 'km/h'), u(k + 10, 'km/h'), u(k / 2, 'km/h'), u(m * 3, 'km/h')], `${m} × 3,6 = ${k} km/h.`); },
    () => { const t = pick([2, 4, 5, 10]), D = pick([10, 12, 15, 20, 25]); return q(`${u(D * t, 'L')} en ${t} min<br><small>débit ?</small>`, u(D, 'L/min'), [u(D * t * t, 'L/min'), u(D + 5, 'L/min'), u(D * 2, 'L/min'), u(t, 'L/min')], `${D * t} ÷ ${t} = ${D} L/min.`); },
    () => { const t = pick([5, 6, 8, 10]), D = pick([10, 12, 15, 20]); return q(`${D} L/min pendant ${t} min<br><small>volume ?</small>`, u(D * t, 'L'), [u(D + t, 'L'), u(D * t + 20, 'L'), u(D * t / 2, 'L'), u(D * t * 10, 'L')], `${D} × ${t} = ${D * t} L.`); },
    () => { const D = pick([20, 40, 50, 25]); return q(`1 m³ à ${D} L/min<br><small>durée ?</small>`, u(1000 / D, 'min'), [u(D, 'min'), u(100 / D, 'min'), u(10000 / D, 'min'), u(1000 / D + 10, 'min')], `1 m³ = 1 000 L, et 1 000 ÷ ${D} = ${1000 / D} min.`); },
    () => { const l = pick([2, 3, 4, 5]); return q(`${l} L/s = ? L/min`, u(l * 60, 'L/min'), [u(l * 3.6, 'L/min'), u(l * 10, 'L/min'), u(l * 100, 'L/min'), u(l * 60 + 60, 'L/min')], `En 1 min = 60 s : ${l} × 60 = ${l * 60} L.`); },
    () => { const [m, d, f] = pick([[90, '1,5 h', ['1,3 h', '1,9 h', '0,9 h']], [45, '0,75 h', ['0,45 h', '4,5 h', '0,7 h']], [15, '0,25 h', ['0,15 h', '1,5 h', '0,4 h']], [6, '0,1 h', ['0,6 h', '0,06 h', '6 h']], [72, '1,2 h', ['1,12 h', '0,72 h', '1,02 h']]]); return q(`${duree(m * 60)} = ? h`, d, f, `${m} ÷ 60 = ${d}.`); },
    () => { const [d, s, f] = pick([['1,2 h', 4320, ['1 h 20 min', '1 h 02 min', '1 h 2 min']], ['0,4 h', 1440, ['40 min', '4 min', '14 min']], ['2,1 h', 7560, ['2 h 10 min', '2 h 1 min', '21 min']], ['1,75 h', 6300, ['1 h 75 min', '2 h 15 min', '1 h 07 min']]]); return q(`${d} = ?`, duree(s), f, `On multiplie la partie décimale par 60 : ${d} = ${duree(s)}.`); },
    () => { const p = pick([1.5, 2, 3, .5]), t = pick([2, 4, 6]); return q(`${nb(p)} kW pendant ${t} h<br><small>énergie ?</small>`, u(p * t, 'kWh'), [u(p + t, 'kWh'), u(p * t * 10, 'kWh'), u(p * t + 1.5, 'kWh'), u(t / p, 'kWh').length > 9 ? u(t, 'kWh') : u(t / p, 'kWh')], `${nb(p)} × ${t} = ${nb(p * t)} kWh.`); },
    () => { const k = pick([2, 3, 4]), p = pick([1.5, 2.5, 2, 3]); return q(`${k} kg pour ${u(p * k, '€')}<br><small>prix au kilo ?</small>`, u(p, '€/kg'), [u(p * k * k, '€/kg'), u(p + 1, '€/kg'), u(p * 2, '€/kg'), u(p + .5, '€/kg')], `${prix(p * k)} ÷ ${k} = ${prix(p)} €/kg.`); },
    () => { const [n, l, f] = pick([['Une vitesse', 'km/h', ['km·h', 'h/km', 'km']], ['Un débit', 'L/min', ['min/L', 'L', 'L × min']], ['Une énergie', 'kWh', ['kW/h', 'kW', 'h/kW']], ['Une masse volumique', 'g/cm³', ['cm³/g', 'g', 'cm³']], ['Un prix au kilo', '€/kg', ['kg/€', '€', 'kg']]]); return q(`${n} se mesure en…`, l, f, `${n} : ${l}.`); }
  ];
  let sacQB = [];
  C.bubbleQuestion = function () { if (!sacQB.length) sacQB = shuffle(QB); return sacQB.pop()(); };
  C.bullesTextes = {
    titre: 'Le canon à eau d’Aqua', intro: 'Une question s’affiche en haut. Tire un jet d’eau sur la bulle qui porte la bonne réponse avant qu’elle s’envole.',
    feu: '💦 Feu !', perdu: 'Le réservoir est vide !', fini: 'Turboville est sauvée pour ce soir !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['3e/ch17'] = C;
})(window.MJ);
