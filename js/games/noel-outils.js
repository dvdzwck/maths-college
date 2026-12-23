/* Outils des chapitres 6 à 10 de CE1 (univers de Noël), ajoutés à MJ.Jungle : nombres en lettres, demi-droites graduées,
   paquets et plaques d'objets, fractions, jeu de paires. À charger avant les contenus et les jeux de ces chapitres. */
(function (MJ) {
  const J = MJ.Jungle, { h, shuffle, sound } = MJ.U;
  /* Les carnets sont écrits au chargement, avant que la page ait un thème : on demande donc l'image à l'univers de Noël. */
  J.noel = nom => MJ.ART.noel.image(nom);
  const O = '#2b2a33', PLEIN = '#ef8a4a';

  /* 1000 → « 1 000 » (espace insécable), comme dans les cours */
  J.fmt = n => (n >= 1000 ? `${Math.floor(n / 1000)}\u00a0${String(n % 1000).padStart(3, '0')}` : String(n));

  /* Nombre en lettres, avec un tiret entre tous les mots */
  const PETITS = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' ');
  const DIX = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante', 'soixante', 'quatre-vingt', 'quatre-vingt'];
  J.mots = n => {
    if (n === 1000) return 'mille';
    if (n >= 100) { const c = Math.floor(n / 100), r = n % 100; return (c > 1 ? PETITS[c] + '-' : '') + 'cent' + (r ? '-' + J.mots(r) : c > 1 ? 's' : ''); }
    if (n < 20) return PETITS[n];
    const d = Math.floor(n / 10), u = n - 10 * (d === 7 || d === 9 ? d - 1 : d);
    if (n === 80) return 'quatre-vingts';
    return DIX[d] + (u === 0 ? '' : (u === 1 || u === 11) && d < 8 ? '-et-' + PETITS[u] : '-' + PETITS[u]);
  };

  /* Demi-droite graduée : nb graduations à partir de « de », de pas en pas ; ecrits : rangs dont le nombre est écrit ; points : { rang: étiquette } */
  J.droite = ({ de, pas, nb = 10, ecrits = [], points = {}, extra = '' }) => {
    const L = 640, x = i => 34 + i * (L - 84) / nb;
    return `<svg class="nl-droite" viewBox="0 0 ${L} 112" width="${L}" role="img" aria-label="Demi-droite graduée"><path d="M10 62 H${L - 14} m-12 -8 l12 8 -12 8" stroke="${O}" stroke-width="3.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>${
      Array.from({ length: nb + 1 }, (_, i) => `<path d="M${x(i)} 52 v20" stroke="${O}" stroke-width="3.5"/>${ecrits.includes(i) ? `<text x="${x(i)}" y="100" text-anchor="middle" font-family="Andika" font-weight="700" font-size="20" fill="${O}">${J.fmt(de + i * pas)}</text>` : ''}`).join('')}${
      Object.entries(points).map(([i, t]) => `<path d="M${x(+i)} 62 V32" stroke="#c62f2f" stroke-width="4"/><circle cx="${x(+i)}" cy="62" r="7" fill="#c62f2f"/><rect x="${x(+i) - 27}" y="4" width="54" height="30" rx="7" fill="#ffd84a" stroke="${O}" stroke-width="2.5"/><text x="${x(+i)}" y="26" text-anchor="middle" font-family="Andika" font-weight="700" font-size="20" fill="${O}">${t}</text>`).join('')}${extra}</svg>`;
  };
  J.droite.x = (i, nb = 10) => 34 + i * 556 / nb;

  /* p paquets de n objets, puis l rangées de c objets */
  J.paquets = (p, n, nom) => `<span class="nl-paquets" data-dire="">${`<span class="nl-paquet" style="--n:${n > 6 ? 5 : n > 4 ? 3 : n > 1 ? 2 : 1}">${`<img src="${J.noel(nom)}" alt="">`.repeat(n)}</span>`.repeat(p)}</span>`;
  J.plaque = (l, c, nom = 'biscuit', cache = () => false) => `<span class="nl-plaque" style="--c:${c}" data-dire="">${Array.from({ length: l * c }, (_, i) => cache(Math.floor(i / c), i % c) ? '<i></i>' : `<img src="${J.noel(nom)}" alt="">`).join('')}</span>`;

  /* ---------- Fractions ---------- */
  J.NOMS = { 2: 'un demi', 3: 'un tiers', 4: 'un quart', 5: 'un cinquième', 6: 'un sixième', 8: 'un huitième', 10: 'un dixième' };
  J.fr = d => `<span class="nl-fr" role="img" aria-label="${J.NOMS[d]}" data-dire="${J.NOMS[d]}"><b>1</b><b>${d}</b></span>`;
  /* Une fraction à écrire : la case {0} en haut, la case {1} en bas */
  J.trouFr = (dire = '') => '<span class="nl-fr nl-fr-trou" data-dire="' + dire + '"><b>{0}</b><b>{1}</b></span>';
  const svg = (w, H, s) => `<svg class="nl-fig" viewBox="-3 -3 ${w + 6} ${H + 6}" width="${w + 6}" height="${H + 6}" aria-hidden="true"><g stroke="${O}" stroke-width="3" stroke-linejoin="round">${s}</g></svg>`;
  /* bornes : découpes du tour, de 0 à 1 ; pleins : rangs coloriés */
  J.disque = (n, pleins = [0], bornes) => {
    const b = bornes || Array.from({ length: n + 1 }, (_, i) => i / n), p = t => `${60 + 58 * Math.sin(t * 2 * Math.PI)} ${60 - 58 * Math.cos(t * 2 * Math.PI)}`;
    return svg(120, 120, b.slice(1).map((t, i) => `<path d="M60 60 L${p(b[i])} A58 58 0 ${t - b[i] > .5 ? 1 : 0} 1 ${p(t)} Z" fill="${pleins.includes(i) ? PLEIN : '#fff'}"/>`).join(''));
  };
  J.bande = (n, pleins = [0], bornes, w = 180) => {
    const b = bornes || Array.from({ length: n + 1 }, (_, i) => i / n);
    return svg(w, 56, b.slice(1).map((t, i) => `<rect x="${b[i] * w}" y="0" width="${(t - b[i]) * w}" height="56" fill="${pleins.includes(i) ? PLEIN : '#fff'}"/>`).join(''));
  };
  J.grille = (l, c, pleins = [0], T = 34) => svg(c * T, l * T, Array.from({ length: l * c }, (_, i) => `<rect x="${i % c * T}" y="${Math.floor(i / c) * T}" width="${T}" height="${T}" fill="${pleins.includes(i) ? PLEIN : '#fff'}"/>`).join(''));

  /* ---------- Jeu de paires, toutes les cartes visibles ----------
     paires : [[html, html], …] ; dit(i) : phrase quand la paire i est trouvée ; aide(i) : conseil quand la carte de la paire i est mal associée. */
  J.paires = (api, { paires, dit, aide, fin, conseil }) => {
    let fautes = 0, reste = paires.length, choisi = null, attente = false;
    J.prevoir(fin, conseil);
    const zone = h('div', { class: 'nl-paires' });
    shuffle(paires.flatMap((p, i) => p.map(html => ({ html, i })))).forEach(({ html, i }) => {
      const b = h('button', { type: 'button', class: 'jg-carte nl-boule', html });
      b.paire = i;
      b.onclick = () => {
        if (attente) return;
        if (choisi === b) { b.classList.remove('pris'); choisi = null; return; }
        b.classList.add('pris'); sound('pop');
        if (!choisi) { choisi = b; return; }
        const a = choisi; choisi = null;
        if (a.paire === i) {
          [a, b].forEach(x => { x.classList.remove('pris'); x.classList.add('ok'); x.disabled = true; });
          sound('good'); api.dire(dit(i)); reste--;
          if (!reste) api.plus(700, () => { if (fautes > 1) { api.essai(false, { indice: ' ' }); api.essai(true, { explique: `${fin} ${conseil}` }); } else api.essai(true, { explique: fin }); });
        } else {
          fautes++; attente = true; sound('bad'); api.dire(aide(a.paire), 'encore');
          [a, b].forEach(x => x.classList.add('shake'));
          api.plus(700, () => { [a, b].forEach(x => x.classList.remove('shake', 'pris')); attente = false; });
        }
      };
      zone.append(b);
    });
    api.stage.append(zone);
  };
})(window.MJ);
