/* Outils des chapitres 16 à 20 de CE1, ajoutés à MJ.Jungle : longueurs et règle graduée, prix à virgule, tables de multiplication,
   figures planes, jeu « ranger dans l'ordre ». À charger après chevaliers-outils.js, avant les contenus et les jeux de ces chapitres. */
(function (MJ) {
  const J = MJ.Jungle, { h, shuffle, sound } = MJ.U, { Geo } = J;
  const O = '#2b2a33';
  /* Comme J.noel : les carnets sont écrits avant que la page ait un thème. */
  J.ruche = nom => MJ.ART.abeilles.image(nom);

  /* ---------- Longueurs : écrites « 6 cm », lues « 6 centimètres » ---------- */
  const NOM = { cm: 'centimètre', m: 'mètre', km: 'kilomètre' };
  J.unite = (u, n = 2) => `<span data-dire="${NOM[u]}${J.s(n)}">${u}</span>`;
  J.nomUnite = u => NOM[u];
  J.lg = (n, u) => `<span class="ab-n" data-dire="${n} ${NOM[u]}${J.s(n)}">${J.fmt(n)}\u00a0${u}</span>`;
  J.lgMixte = cm => `${J.lg(Math.floor(cm / 100), 'm')}${cm % 100 ? ` et ${J.lg(cm % 100, 'cm')}` : ''}`; // 128 → « 1 m et 28 cm »

  /* Règle de n centimètres (contenu SVG) : le 0 est en x = 0, un centimètre mesure P */
  J.P = 56;
  J.regle = (n, P = J.P) => {
    let fin = '', gros = '';
    for (let i = 0; i <= 10 * n; i++) { const t = `M${(i * P / 10).toFixed(1)} 0v`; if (i % 10 === 0) gros += `${t}24`; else fin += `${t}${i % 5 ? 9 : 16}`; }
    return `<rect x="-22" y="0" width="${n * P + 44}" height="66" rx="5" fill="#ffe89a" stroke="#a87a00" stroke-width="3"/><path d="${fin}" stroke="#a87a00" stroke-width="1.5"/><path d="${gros}" stroke="${O}" stroke-width="3"/>${
      Array.from({ length: n + 1 }, (_, i) => `<text x="${i * P}" y="52" text-anchor="middle" font-family="Andika" font-weight="700" font-size="25" fill="${O}">${i}</text>`).join('')}`;
  };
  /* Objets longs à mesurer, posés sur la ligne y = 0, de x = 0 à x = l */
  const b = `stroke="${O}" stroke-width="3" stroke-linejoin="round"`;
  J.objetLong = {
    crayon: l => `<path d="M0 -30h${l - 34}l34 15l-34 15h-${l - 34}z" fill="#ffb03a" ${b}/><path d="M0 -30h22v30h-22z" fill="#e8717f" ${b}/><path d="M${l - 34} -30l34 15l-34 15z" fill="#fbe3c0" ${b}/><path d="M${l - 11} -20l11 5l-11 5z" fill="${O}"/>`,
    epee: l => `<path d="M46 -24h${l - 70}l24 9l-24 9h-${l - 70}z" fill="#ccd6dd" ${b}/><path d="M0 -21h40v12h-40z" fill="#8a5a2b" ${b}/><path d="M38 -34h11v38h-11z" fill="#ffd84a" ${b}/>`,
    ruban: l => `<path d="M0 -26h${l}v22h-${l}z" fill="#c62f2f" ${b}/><path d="M6 -15h${l - 12}" stroke="#ffd84a" stroke-width="4" stroke-dasharray="12 9"/>`,
    cle: l => `<path d="M40 -20h${l - 40}v18h-12v-9h-9v9h-10v-9h-${l - 71}z" fill="#d9a13a" ${b}/><circle cx="22" cy="-15" r="20" fill="#d9a13a" ${b}/><circle cx="22" cy="-15" r="8" fill="#fff" ${b}/>`
  };

  /* ---------- Prix à virgule : 205 → « 2,05 € », lu « 2 euros et 5 centimes » ---------- */
  J.direPrix = c => { const e = Math.floor(c / 100), r = c % 100, x = e ? `${e} euro${J.s(e)}` : '', y = `${r} centime${J.s(r)}`; return e && r ? `${x} et ${y}` : e ? x : y; };
  J.virgule = c => `${Math.floor(c / 100)},${String(c % 100).padStart(2, '0')}`;
  J.euro = c => `<span class="ab-n" data-dire="${J.direPrix(c)}">${J.virgule(c)}\u00a0€</span>`;

  /* ---------- Tables ---------- */
  /* Une astuce pour retrouver a × t */
  J.astuce = (a, t) => ({
    3: `Le double de ${a}, c’est ${2 * a}. Ajoute encore ${a}.`, 4: `Le double de ${a}, c’est ${2 * a}. Prends encore le double.`,
    6: `3 fois ${a}, c’est ${3 * a}. Prends le double.`, 7: `5 fois ${a}, c’est ${5 * a}. Ajoute 2 fois ${a}.`,
    8: `4 fois ${a}, c’est ${4 * a}. Prends le double.`, 9: `10 fois ${a}, c’est ${10 * a}. Enlève une fois ${a}.`
  })[t];
  J.table = (t, c) => `<div class="ab-table" style="--c:${c}" data-dire=""><b>Table de ${t}</b>${Array.from({ length: 10 }, (_, i) => `<span>${i + 1} × ${t} = <strong>${(i + 1) * t}</strong></span>`).join('')}</div>`;
  /* a étagères de n objets */
  J.rayons = (a, n, nom = 'miel') => `<span class="ab-rayons" data-dire="">${`<span>${`<img src="${J.ruche(nom)}" alt="">`.repeat(n)}</span>`.repeat(a)}</span>`;
  /* Une alvéole avec un texte */
  J.alveole = t => `<svg class="ab-alveole" viewBox="0 0 104 92"><path d="M28 4H76L100 46L76 88H28L4 46Z" fill="#ffd84a" stroke="#7a4a00" stroke-width="5" stroke-linejoin="round"/><text x="52" y="58" text-anchor="middle" font-family="Andika" font-weight="700" font-size="34" fill="${O}">${t}</text></svg>`;

  /* ---------- Figures planes ----------
     J.forme(type, centre, taille, angle, { fond, code }) → SVG. « code » : marques des angles droits (et des côtés égaux du carré). */
  const PTS = {
    carre: [[-.8, -.8], [.8, -.8], [.8, .8], [-.8, .8]], rectangle: [[-1.1, -.55], [1.1, -.55], [1.1, .55], [-1.1, .55]], fin: [[-1.15, -.32], [1.15, -.32], [1.15, .32], [-1.15, .32]],
    trect: [[-.85, .65], [.95, .65], [-.85, -.65]], trect2: [[-.6, .85], [.6, .85], [-.6, -.85]], triangle: [[0, -.9], [.95, .7], [-.95, .7]], triangle2: [[-1.1, .4], [1.1, .4], [.1, -.35]],
    para: [[-.6, -.6], [1.2, -.6], [.6, .6], [-1.2, .6]], trapeze: [[-.5, -.6], [.5, -.6], [1.05, .6], [-1.05, .6]], losange: [[0, -.95], [.6, 0], [0, .95], [-.6, 0]],
    penta: Array.from({ length: 5 }, (_, i) => [.95 * Math.sin(i * 1.2566), -.95 * Math.cos(i * 1.2566)]), hexa: Array.from({ length: 6 }, (_, i) => [.95 * Math.cos(i * 1.0472), .95 * Math.sin(i * 1.0472)])
  };
  const DROITS = { carre: [0, 1, 2, 3], rectangle: [0, 1, 2, 3], fin: [0, 1, 2, 3], trect: [0], trect2: [0] };
  /* Petit carré rouge au sommet s, entre les points a et b */
  J.angleDroit = (s, a, c, t = 14) => { const u = p => { const l = Math.hypot(p[0] - s[0], p[1] - s[1]); return [t * (p[0] - s[0]) / l, t * (p[1] - s[1]) / l]; }, [x, y] = u(a), [z, w] = u(c); return `<path d="M${s[0] + x} ${s[1] + y}L${s[0] + x + z} ${s[1] + y + w}L${s[0] + z} ${s[1] + w}" stroke="#c62f2f" stroke-width="3" fill="none"/>`; };
  J.forme = (type, [cx, cy], r, angle = 0, { fond = '#fff', code = false } = {}) => {
    if (type === 'cercle') return `<circle cx="${cx}" cy="${cy}" r="${r * .85}" fill="none" stroke="${O}" stroke-width="4"/>`;
    if (type === 'disque') return `<circle cx="${cx}" cy="${cy}" r="${r * .85}" fill="#ffb27a" stroke="none"/>`;
    const a = angle * Math.PI / 180, p = PTS[type].map(([x, y]) => [cx + r * (x * Math.cos(a) - y * Math.sin(a)), cy + r * (x * Math.sin(a) + y * Math.cos(a))].map(v => +v.toFixed(1))), n = p.length;
    const marques = `<g class="ab-code">${(DROITS[type] || []).map(i => J.angleDroit(p[i], p[(i + 1) % n], p[(i + n - 1) % n], Math.min(14, r * .22))).join('')}${type === 'carre' ? p.map((s, i) => { const q = p[(i + 1) % 4], [x, y] = Geo.milieu(s, q); return `<path d="M-3 7L3 -7" transform="translate(${x} ${y}) rotate(${Math.atan2(q[1] - s[1], q[0] - s[0]) * 180 / Math.PI})" stroke="#c62f2f" stroke-width="3"/>`; }).join('') : ''}</g>`;
    return `<path class="ab-forme" d="M${p.map(q => q.join(' ')).join('L')}Z" fill="${fond}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/>${code ? marques : ''}`;
  };
  J.formeSeule = (type, angle = 0, o = {}) => Geo.svg(150, 130, J.forme(type, [75, 65], 56, angle, o), 'ab-seule');
  /* Compas, pointe en c et mine en m */
  J.compas = ([x, y], [z, t]) => { const mx = (x + z) / 2, my = Math.min(y, t) - 92; return `<g class="ab-compas"><path d="M${x} ${y}L${mx} ${my}" stroke="#66757f" stroke-width="7" stroke-linecap="round"/><path d="M${z} ${t}L${mx} ${my}" stroke="#1969be" stroke-width="7" stroke-linecap="round"/><path d="M${mx} ${my}v-20" stroke="${O}" stroke-width="8" stroke-linecap="round"/><circle cx="${mx}" cy="${my}" r="10" fill="#ffd84a" stroke="${O}" stroke-width="3"/></g>`; };

  /* ---------- Ranger dans l'ordre : toucher les cartes, de la plus petite à la plus grande ----------
     items : [{ html, val }] ; aide(item, attendu) : conseil quand la carte touchée n'est pas la bonne. */
  J.ordre = (api, { items, aide, explique, classe = '' }) => {
    const bons = [...items].sort((x, y) => x.val - y.val); let k = 0, fini = false;
    J.prevoir(aide, explique);
    const places = bons.map(() => h('div', { class: 'ab-place' })), file = h('div', { class: `ab-file ${classe}` }, places.flatMap((p, i) => (i ? [h('b', {}, '<'), p] : [p])));
    const poser = (it, c = 'ok') => { const p = places[k++]; p.innerHTML = it.html; p.classList.add('plein', c); };
    const reserve = h('div', { class: `ab-reserve ${classe}` }, shuffle(items).map(it => {
      const e = h('button', { type: 'button', class: 'jg-carte', html: it.html });
      e.onclick = () => {
        if (fini) return;
        if (it === bons[k]) {
          poser(it); e.disabled = true; e.classList.add('parti'); sound('pop');
          if (k === bons.length - 1) { const d = bons[k]; poser(d); reserve.querySelectorAll('button').forEach(x => { x.disabled = true; x.classList.add('parti'); }); }
          if (k === bons.length) { fini = true; api.essai(true, { explique }); }
          return;
        }
        e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake');
        fini = api.essai(false, { indice: aide, explique, corrige: () => { while (k < bons.length) poser(bons[k], 'corrige'); } }) !== 'encore';
        if (fini) reserve.querySelectorAll('button').forEach(x => { x.disabled = true; x.classList.add('parti'); });
      };
      return e;
    }));
    api.stage.append(file, reserve);
  };
})(window.MJ);
