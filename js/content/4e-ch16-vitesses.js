/* Contenu du chapitre 16 de 4e « Vitesses, débits et grandeurs composées » (univers « La Ronde des cinq étapes »).
   Ce fichier contient :
   - MJ.Velo : route d'étape, citerne et profil de col en SVG, trajets simples, objets qui flottent ou coulent,
     durées en heures décimales avec leurs pièges (1,4 h n'est pas 1 h 40 min), écho des corrections sur téléphone ;
   - le jeu de tri et les questions du jeu de bulles.
   Les nombres avec unité, les durées et les unités tapées passent par MJ.Vit (3e, chapitre 17), à charger avant.
   Source : la leçon de David « [cours]Vitesses et grandeurs composees.pdf » (Drive, 4e, chapitre 16) :
   I. Vitesse moyenne, II. Convertir des vitesses, III. Autres grandeurs composées. */
(function (MJ) {
  const { h, rand, pick, shuffle } = MJ.U;
  const { nb, prix, duree } = MJ.Vit;
  const O = '#22304a';

  const T = (x, y, t, taille = 18, col = O, a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-family="Baloo 2" font-weight="800" font-size="${taille}" fill="${col}">${t}</text>`;

  /* Une étape : distance dessous, durée au-dessus de la route, vitesse derrière le cycliste. Une valeur absente est notée « ? » */
  const route = ({ d, t, v, img = 'cycliste' }) => `<svg class="vl-route" viewBox="0 0 420 164" role="img" aria-label="Étape : distance ${d || 'inconnue'}, durée ${t || 'inconnue'}, vitesse ${v || 'inconnue'}">
    <rect x="3" y="3" width="414" height="158" rx="14" fill="#dff1fb" stroke="${O}" stroke-width="3"/><path d="M5 92Q70 50 150 82T300 74T415 88V112H5Z" fill="#a9d68a"/>
    <rect x="5" y="98" width="410" height="24" fill="#5d6677"/><path d="M14 110H410" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>
    <image href="img/velo/${img}.png" x="12" y="28" width="88" height="83"/><path d="M382 40V100" stroke="${O}" stroke-width="5"/><path d="M382 40H410V60H382Z" fill="#fff" stroke="${O}" stroke-width="3"/><path d="M382 40h9v10h10v-10h9v10h-9v10h-10v-10h-9z" fill="${O}"/>
    ${T(238, 34, `⏱\u00a0${t || '?'}`, 23, '#a3271c')}${T(238, 64, v || '? km/h', 23, '#125a94')}
    <path d="M18 143H402M18 136v14M402 136v14" stroke="${O}" stroke-width="3"/><rect x="152" y="127" width="116" height="31" rx="8" fill="#fff"/>${T(210, 151, d || '?', 23, '#1d6a35')}</svg>`;

  /* Citerne du ravitaillement : volume, débit, niveau d'eau de 0 à 1 */
  const citerne = ({ V, D, t, niveau = .5 }) => `<svg class="vl-citerne" viewBox="0 0 230 190" role="img" aria-label="Citerne : volume ${V || 'inconnu'}, débit ${D || 'inconnu'}${t ? `, durée ${t}` : ''}">
    <path d="M10 22H74Q92 22 92 40V52" fill="none" stroke="${O}" stroke-width="22"/><path d="M10 22H74Q92 22 92 40V52" fill="none" stroke="#c9d2de" stroke-width="14"/><path d="M34 2V14M22 3H46" stroke="#d9482b" stroke-width="7" stroke-linecap="round"/>
    <path d="M92 56V${178 - 104 * niveau}" stroke="#35b6ea" stroke-width="10" stroke-linecap="round"/><rect x="22" y="${178 - 104 * niveau}" width="196" height="${104 * niveau}" fill="#7fd4f5"/>
    <path d="M20 72V180H220V72" fill="none" stroke="${O}" stroke-width="6" stroke-linejoin="round"/>${T(164, 32, D || '? L/min', 21, '#125a94')}${t ? T(164, 60, `⏱\u00a0${t}`, 20, '#a3271c') : ''}${T(120, 160, V || '?', 25)}</svg>`;

  /* Profil d'un col : montée à gauche, descente à droite. o.d, o.v1, o.v2 : textes */
  const col = ({ d, v1, v2 }) => `<svg class="vl-profil" viewBox="0 0 520 210" role="img" aria-label="Un col : montée de ${d} à ${v1}, puis descente de ${d} à ${v2}">
    <rect x="3" y="3" width="514" height="204" rx="16" fill="#cfeafa" stroke="${O}" stroke-width="4"/><path d="M5 150Q90 96 170 128T360 112T515 136V205H5Z" fill="#b5dca0"/>
    <path d="M14 190L260 62L506 190Z" fill="#7dba62" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M212 87L260 62L308 87L286 96L262 84L236 98Z" fill="#fff" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M260 62V24" stroke="${O}" stroke-width="4"/><path d="M260 22H300L290 33L300 44H260Z" fill="#e8553a" stroke="${O}" stroke-width="3"/>
    <image href="img/velo/cycliste.png" x="92" y="66" width="62" height="58" transform="rotate(-27 123 95)"/><image href="img/velo/cycliste.png" x="352" y="60" width="62" height="58" transform="rotate(27 383 89)"/>
    ${T(80, 40, v1, 24, '#a3271c')}${T(440, 40, v2, 24, '#125a94')}${T(172, 178, `↗ ${d}`, 21, '#17351f')}${T(348, 178, `${d} ↘`, 21, '#17351f')}</svg>`;

  /* Trajets faciles à calculer de tête : [distance en km, durée en min, vitesse en km/h] */
  const TRAJETS = [[15, 30, 30], [10, 30, 20], [20, 30, 40], [15, 45, 20], [30, 45, 40], [30, 90, 20], [45, 90, 30], [60, 90, 40], [50, 150, 20], [75, 150, 30], [5, 15, 20], [10, 15, 40], [20, 120, 10], [60, 120, 30], [40, 120, 20], [90, 180, 30], [18, 36, 30], [36, 72, 30], [24, 72, 20], [42, 84, 30], [12, 36, 20]];
  const h10 = min => nb(min / 60);

  /* Heures décimales et leurs pièges : 1,4 h → 1 h 24 min, et pas 1 h 40 min ni 1 h 04 min */
  const DEC = [[.1, 6], [.2, 12], [.25, 15], [.3, 18], [.4, 24], [.5, 30], [.6, 36], [.7, 42], [.75, 45], [.8, 48], [.9, 54]];
  const ecrire = (H, m) => (H ? `${H}\u00a0h\u00a0${String(m).padStart(2, '0')}\u00a0min` : `${m}\u00a0min`);
  function chrono(n = 5) {
    const [f, m] = pick(DEC), H = n < 3 ? rand(0, 1) : rand(0, 3), dec = `${nb(H + f)}\u00a0h`, hm = ecrire(H, m), versMin = Math.random() < .5;
    const c = Math.round(f * 100), dix = Math.round(f * 10);
    const F = versMin
      ? [c < 60 ? ecrire(H, c) : null, dix < 10 ? ecrire(H, dix) : null, ecrire(H, m + 6 > 59 ? m - 6 : m + 6), ecrire(H, m > 12 ? m - 9 : m + 9), ecrire(H + 1, m)]
      : [`${nb(H + m / 100)}\u00a0h`, `${nb(H + (f > .15 ? f - .1 : f + .1))}\u00a0h`, `${nb(H + 1 + f)}\u00a0h`, `${nb(H + (f < .85 ? f + .1 : f - .2))}\u00a0h`];
    const bon = versMin ? hm : dec, faux = [...new Set(F.filter(x => x && x !== bon))].slice(0, 3);
    return { q: versMin ? dec : hm, bon, faux, why: `${nb(f)} h, c’est ${nb(f)} × 60 = ${m} min. Donc ${dec} = ${hm}.` };
  }

  /* Objets tombés du pont : [image, nom, masse volumique en g/cm³ (arrondie), [masse en g, volume en cm³]…] */
  const OBJETS = [
    { img: 'glacon', nom: 'un glaçon', L: [[27, 30], [18, 20], [45, 50], [90, 100]] },
    { img: 'bouchon', nom: 'un bouchon de liège', L: [[5, 20], [10, 40], [25, 100], [6, 24]] },
    { img: 'canard', nom: 'un canard en plastique', L: [[30, 100], [60, 200], [80, 240], [45, 150]] },
    { img: 'bougie', nom: 'une bougie', L: [[90, 100], [180, 200], [45, 50], [54, 60]] },
    { img: 'galet', nom: 'un galet', L: [[135, 50], [54, 20], [270, 100], [81, 30]] },
    { img: 'fer', nom: 'un fer à cheval', L: [[390, 50], [780, 100], [312, 40]] },
    { img: 'cloche', nom: 'une clochette', L: [[85, 10], [170, 20], [340, 40], [425, 50]] }
  ];

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu : on la répète sous les réponses (style .vl-echo) */
  function echo(api) {
    const el = h('p', { class: 'vl-echo', 'aria-hidden': 'true' });
    const o = new MutationObserver(() => { if (!el.isConnected) return o.disconnect(); el.innerHTML = api.info.querySelector('strong') ? api.info.innerHTML : ''; });
    o.observe(api.info, { childList: true, subtree: true, characterData: true });
    return el;
  }

  MJ.Velo = { route, citerne, col, TRAJETS, h10, DEC, ecrire, chrono, OBJETS, echo };

  const C = {};

  /* ================= Glisser-déposer : quelle formule ? ================= */
  C.triCategories = [
    { id: 'v', label: 'd ÷ t', hint: 'la vitesse' },
    { id: 'd', label: 'v × t', hint: 'la distance' },
    { id: 't', label: 'd ÷ v', hint: 'la durée' }
  ];
  C.triItems = function (count = 12) {
    const dedans = shuffle(TRAJETS.filter(x => x[1] % 30 === 0)), items = [];
    ['v', 'd', 't'].forEach(cat => { for (let k = 0; k < Math.ceil(count / 3); k++) {
      const [d, m, v] = dedans[items.length % dedans.length], t = `${h10(m)} h`;
      const html = { v: `${d} km<br>en ${t}`, d: `${t}<br>à ${v} km/h`, t: `${d} km<br>à ${v} km/h` }[cat];
      const why = { v: `On connaît la distance et la durée : v = d ÷ t = ${d} ÷ ${h10(m)} = ${v} km/h.`, d: `On connaît la vitesse et la durée : d = v × t = ${v} × ${h10(m)} = ${d} km.`, t: `On connaît la distance et la vitesse : t = d ÷ v = ${d} ÷ ${v} = ${h10(m)} h.` }[cat];
      items.push({ cat, why, html: `<span class="vl-dossard">${html}</span>` });
    } });
    return shuffle(items).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Bidons distribués !', parfait: 'Aucune erreur : le peloton te dit merci !', reste: 'Dossards', unite: 'dossard',
    consigne: 'Quelle grandeur manque ? Glisse chaque dossard vers le calcul qui permet de la trouver.', choisir: 'Choisis maintenant un bidon.', rate: 'Pas ce bidon !', nomCible: 'Bidon'
  };

  /* ================= Jeu de bulles : la pompe à vélo ================= */
  const b = t => `<span class="vl-bul${t.length > 8 ? ' vl-petit' : ''}">${t}</span>`;
  const q = (texte, bon, faux, why) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return { q: texte, why, choices: shuffle(out) };
  };
  const u = (x, un) => `${un[0] === '€' ? prix(x) : nb(x)}\u00a0${un}`;
  const MS = [[18, 5], [36, 10], [54, 15], [72, 20], [90, 25]];
  const QB = [
    () => { const t = pick([2, 3, 4]), v = pick([15, 20, 25, 30, 40]), d = v * t; return q(`${d} km en ${t} h<br><small>vitesse moyenne ?</small>`, u(v, 'km/h'), [u(v + 5, 'km/h'), u(v - 5, 'km/h'), u(d * t, 'km/h'), u(d + t, 'km/h')], `${d} ÷ ${t} = ${v} km/h.`); },
    () => { const v = pick([20, 30, 40, 50, 60]), [m, k] = pick([[30, .5], [90, 1.5]]); return q(`${v} km/h pendant ${duree(m * 60)}<br><small>distance ?</small>`, u(v * k, 'km'), [u(v * (k + .5), 'km'), u(v * 2, 'km'), u(v * k + 5, 'km'), u(v + m, 'km')], `${duree(m * 60)} = ${nb(k)} h, et ${v} × ${nb(k)} = ${nb(v * k)} km.`); },
    () => { const [d, m, v] = pick(TRAJETS.filter(x => x[1] % 30 === 0)); return q(`${d} km à ${v} km/h<br><small>durée ?</small>`, duree(m * 60), [duree((m + 30) * 60), duree((m + 15) * 60), duree((m > 30 ? m - 20 : m + 20) * 60), duree((m + 60) * 60)], `${d} ÷ ${v} = ${h10(m)} h = ${duree(m * 60)}.`); },
    () => { const c = chrono(); return q(`${c.q} = ?`, c.bon, c.faux, c.why); },
    () => { const c = chrono(); return q(`${c.q} = ?`, c.bon, c.faux, c.why); },
    () => { const [k, m] = pick(MS); return q(`${k} km/h = ? m/s`, u(m, 'm/s'), [u(m * 2, 'm/s'), u(m + 5, 'm/s'), u(k * 2, 'm/s'), u(k + 10, 'm/s')], `${k} ÷ 3,6 = ${m} m/s.`); },
    () => { const [k, m] = pick(MS); return q(`${m} m/s = ? km/h`, u(k, 'km/h'), [u(m * 6, 'km/h'), u(k + 10, 'km/h'), u(k / 2, 'km/h'), u(m * 3, 'km/h')], `${m} × 3,6 = ${k} km/h.`); },
    () => { const t = pick([2, 4, 5, 10]), D = pick([10, 12, 15, 20]); return q(`${D * t} L en ${t} min<br><small>débit ?</small>`, u(D, 'L/min'), [u(D * t * t, 'L/min'), u(D + 5, 'L/min'), u(D * 2, 'L/min'), u(D * t - t, 'L/min')], `${D * t} ÷ ${t} = ${D} L/min.`); },
    () => { const D = pick([10, 12, 15, 20]), t = pick([4, 5, 6, 10]); return q(`${D} L/min pendant ${t} min<br><small>volume ?</small>`, u(D * t, 'L'), [u(D + t, 'L'), u(D * t + 10, 'L'), u(D * t / 2, 'L'), u(D * t * 10, 'L')], `${D} × ${t} = ${D * t} L.`); },
    () => { const v = pick([2, 3, 5, .5]); return q(`${nb(v)} m³ = ? L`, u(v * 1000, 'L'), [u(v * 100, 'L'), u(v * 10, 'L'), u(v * 10000, 'L')], `1 m³ = 1 000 L, donc ${nb(v)} m³ = ${nb(v * 1000)} L.`); },
    () => { const v = pick([10, 20, 50]), r = pick([2, 3, 8, 4]); return q(`${r * v} g pour ${v} cm³<br><small>masse volumique ?</small>`, u(r, 'g/cm³'), [u(r + 1, 'g/cm³'), u(r * 10, 'g/cm³'), u(r / 10, 'g/cm³'), u(r + v, 'g/cm³')], `${r * v} ÷ ${v} = ${r} g/cm³.`); },
    () => { const p = pick([1.5, 2, 3, .5]), t = pick([2, 4, 6]); return q(`${nb(p)} kW pendant ${t} h<br><small>énergie ?</small>`, u(p * t, 'kWh'), [u(p + t, 'kWh'), u(p * t * 10, 'kWh'), u(p * t + 1.5, 'kWh'), u(p * t + 3, 'kWh')], `Une énergie est un produit : ${nb(p)} × ${t} = ${nb(p * t)} kWh.`); },
    () => { const [n, l, f] = pick([['Un débit', 'L/min', ['min/L', 'kg/m³', 'L × min']], ['Une vitesse', 'm/s', ['s/m', 'm × s', 'm³']], ['Une énergie', 'kWh', ['kW/h', 'kW', 'km/h']], ['Une masse volumique', 'g/cm³', ['cm³/g', 'cm³', 'L/min']]]); return q(`${n} se mesure en…`, l, f, `${n} : ${l}.`); }
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.gensBulles = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les ballons de l’arrivée', intro: 'Une question s’affiche en haut. Vise avec la pompe le ballon qui porte la bonne réponse avant qu’il s’envole.',
    feu: '💨 Pompe !', perdu: 'La pompe est à plat !', fini: 'La ligne d’arrivée est franchie !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch16'] = C;
})(window.MJ);
