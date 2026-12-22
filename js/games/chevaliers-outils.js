/* Outils des chapitres 11 à 15 de CE1, ajoutés à MJ.Jungle : monnaie, soustraction par compensation, sauts sur une ligne,
   points et angles, fractions avec un numérateur. À charger après noel-outils.js, avant les contenus et les jeux de ces chapitres. */
(function (MJ) {
  const J = MJ.Jungle, { rand } = MJ.U;
  const O = '#2b2a33', { U, D, C } = J;
  /* Comme J.noel : les carnets sont écrits avant que la page ait un thème. */
  J.chevaliers = nom => MJ.ART.chevaliers.image(nom);

  /* ---------- Monnaie : tout est compté en centimes (500 = billet de 5 €, 200 = pièce de 2 €, 20 = pièce de 20 centimes) ---------- */
  J.BILLETS = [10000, 5000, 2000, 1000, 500]; J.EUROS = [200, 100]; J.CENTIMES = [50, 20, 10, 5, 2, 1];
  J.sou = v => (v >= 500 ? `<span class="nl-billet b${v / 100}">${v / 100} €</span>` : v >= 100 ? `<span class="nl-sou e${v / 100}"><b>${v / 100} €</b></span>` : `<span class="nl-sou c${v}"><b>${v} c</b></span>`);
  J.bourse = l => `<span class="nl-bourse" role="img" aria-label="${l.map(v => (v >= 100 ? `${v / 100} €` : `${v} centimes`)).join(', ')}" data-dire="">${l.map(J.sou).join('')}</span>`;
  J.total = l => l.reduce((a, b) => a + b, 0);
  /* 320 → « 3 € et 20 centimes » */
  J.prix = c => { const e = Math.floor(c / 100), r = c % 100, s = `${r} centime${J.s(r)}`; return e && r ? `${e} € et ${s}` : e ? `${e} €` : s; };
  /* La somme avec le moins de billets et de pièces possible */
  J.rendre = c => { const l = []; for (const v of [...J.BILLETS, ...J.EUROS, ...J.CENTIMES]) while (c >= v) { l.push(v); c -= v; } return l; };
  /* « 20 + 10 + 5 = 35. », puis les centimes */
  J.compter = l => {
    const e = l.filter(v => v >= 100).map(v => v / 100), c = l.filter(v => v < 100), dit = (x, nom) => (x.length > 1 ? `${x.join(' + ')} = ${J.total(x)} ${nom}.` : '');
    return [dit(e, '€'), dit(c, 'centimes')].filter(Boolean).join(' ');
  };

  /* ---------- Soustraction en colonnes, par compensation ----------
     J.prets(a, b)[k] : vrai si la colonne k (0 centaines, 1 dizaines, 2 unités) demande 10 de plus en haut, et donc +1 en bas dans la colonne à gauche.
     J.soustraction(a, b, { prets, resultat, haut, bas, dix }) → HTML ; haut, bas, resultat : chiffre, '' ou un trou « {n} » par colonne ; dix(k) : bouton placé devant le chiffre du haut. */
  const chif = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  J.prets = (a, b) => { const h = chif(a), l = chif(b), p = [false, false, false]; for (let k = 2; k >= 0; k--) p[k] = h[k] < l[k] + (p[k + 1] ? 1 : 0); return p; };
  J.colonnesDe = n => J.chiffres(n, 3).map(c => c.trim());
  J.soustraction = (a, b, { prets = [], resultat = [], haut = J.colonnesDe(a), bas = J.colonnesDe(b), dix } = {}) => {
    const cols = a > 99 ? [0, 1, 2] : [1, 2], noms = ['c', 'd', 'u'];
    return `<table class="jg-add cv-moins" data-dire=""><thead><tr><th></th>${cols.map(k => `<th class="jg-col-${noms[k]}">${noms[k]}</th>`).join('')}</tr></thead><tbody>
      <tr><td></td>${cols.map(k => `<td data-col="${k}">${dix ? dix(k) : ''}<i class="cv-un" data-pret="${k}">${prets[k] ? 1 : ''}</i>${haut[k]}</td>`).join('')}</tr>
      <tr><td class="jg-signe">−</td>${cols.map(k => `<td data-col="${k}">${bas[k]}<i class="cv-plus" data-pret="${k + 1}">${prets[k + 1] ? '+1' : ''}</i></td>`).join('')}</tr>
      <tr class="jg-res"><td></td>${cols.map(k => `<td data-col="${k}">${resultat[k] ?? ''}</td>`).join('')}</tr></tbody></table>`;
  };
  J.montrerPrets = (zone, prets) => zone.querySelectorAll('[data-pret]').forEach(i => { const p = prets[+i.dataset.pret]; i.textContent = p ? (i.classList.contains('cv-un') ? '1' : '+1') : ''; });
  J.soustractionFaite = (a, b) => J.soustraction(a, b, { prets: J.prets(a, b), resultat: J.colonnesDe(a - b) });
  /* Tire deux nombres dont la soustraction a exactement les retenues demandées : [dans les dizaines, dans les unités] */
  J.tirageMoins = (gen, [rd, ru]) => {
    for (let i = 0; i < 9000; i++) { const [a, b] = gen(), p = J.prets(a, b); if (a > b && !p[0] && +p[1] === rd && +p[2] === ru) return [a, b]; }
    throw new Error('Aucun tirage possible');
  };
  /* « 2 − 7, c'est impossible. 12 − 7 = 5. » pour chaque colonne */
  J.raconterMoins = (a, b) => {
    const h = chif(a), l = chif(b), p = J.prets(a, b);
    return [2, 1, 0].filter(k => k >= 3 - String(a).length).map(k => {
      const f = [C, D, U][k], bas = l[k] + (p[k + 1] ? 1 : 0), plus = p[k + 1] && l[k] ? `${l[k]} + 1 = ${bas}, puis ` : '';
      return p[k] ? `${f(`${plus}${h[k]} − ${bas}`)}, c’est impossible. ${f(`${h[k] + 10} − ${bas} = ${h[k] + 10 - bas}`)}.` : `${f(`${plus}${h[k]} − ${bas} = ${h[k] - bas}`)}.`;
    }).join(' ');
  };

  /* ---------- Deux sauts sur une ligne ----------
     pts : trois [position de 0 à 10, texte ou trou] dans l'ordre du calcul ; dits : le texte de chaque saut */
  J.sauts = (pts, dits) => {
    const x = p => 60 + p * 52, arc = (a, b, t, haut) => { const m = (x(a) + x(b)) / 2, s = b > a ? 1 : -1; return `<path d="M${x(a)} 96 Q${m} ${haut} ${x(b) - 3 * s} 90" stroke="#c62f2f" stroke-width="4" fill="none"/><path d="M${x(b) - 12 * s} ${82} L${x(b)} 95 L${x(b) + 5 * s} 79 Z" fill="#c62f2f"/><text x="${m}" y="${(96 + haut) / 2 - 8}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="24" fill="#c62f2f">${t}</text>`; };
    const [p, q, r] = pts;
    return `<span class="cv-sauts" data-dire=""><svg viewBox="0 0 640 112" aria-hidden="true"><path d="M20 98 H620" stroke="${O}" stroke-width="4" stroke-linecap="round"/>${pts.map(([k]) => `<path d="M${x(k)} 88 v20" stroke="${O}" stroke-width="4"/>`).join('')}${arc(p[0], q[0], dits[0], Math.abs(q[0] - p[0]) > 5 ? -20 : 10)}${arc(q[0], r[0], dits[1], Math.abs(r[0] - q[0]) > 5 ? -20 : 10)}</svg>${pts.map(([k, t]) => `<span style="left:${x(k) / 6.4}%">${t}</span>`).join('')}</span>`;
  };
  /* Les sauts pour ajouter 9, 19, 29 ou soustraire 9 */
  J.sautsNeuf = (n, op, trous = true) => { // op : 9, 19, 29 ou −9
    const s = Math.sign(op), g = op + s, t = (v, i) => (trous ? `{${i}}` : v);
    return J.sauts(s > 0 ? [[0, n], [9, t(n + g, 0)], [6, t(n + op, 1)]] : [[10, n], [1, t(n + g, 0)], [4, t(n + op, 1)]], s > 0 ? [`+ ${g}`, '− 1'] : ['− 10', '+ 1']);
  };

  /* ---------- Points, segments, angles (SVG) ---------- */
  J.seg = (a, b) => `<span data-dire="${a} ${b}">[${a}${b}]</span>`;
  const G = J.Geo = {
    svg: (l, h, s, classe = '') => `<svg class="cv-geo ${classe}" viewBox="0 0 ${l} ${h}" width="${l}">${s}</svg>`,
    croix: ([x, y], nom = '', [dx, dy] = [0, -16], c = O) => `<path d="M${x - 7} ${y - 7} l14 14 M${x - 7} ${y + 7} l14 -14" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>${nom ? `<text x="${x + dx}" y="${y + dy}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="24" fill="${c}">${nom}</text>` : ''}`,
    trait: ([x, y], [z, t], c = O, w = 4, e = '') => `<path d="M${x} ${y} L${z} ${t}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${e}/>`,
    droite: ([x, y], [z, t], c = O, w = 4) => { const k = 900 / Math.hypot(z - x, t - y); return G.trait([x - k * (z - x), y - k * (t - y)], [x + k * (z - x), y + k * (t - y)], c, w); },
    milieu: ([x, y], [z, t]) => [(x + z) / 2, (y + t) / 2],
    /* Le code des longueurs égales : deux petits traits au milieu de chaque moitié */
    code: (a, b) => { const m = G.milieu(a, b), r = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; return [G.milieu(a, m), G.milieu(m, b)].map(([x, y]) => `<path d="M-6 9 L0 -9 M2 9 L8 -9" transform="translate(${x} ${y}) rotate(${r})" stroke="#c62f2f" stroke-width="3.5" stroke-linecap="round"/>`).join(''); },
    /* Angle de sommet S : premier côté dans la direction dir, ouverture en degrés, longueurs des côtés */
    bout: ([x, y], deg, l) => [x + l * Math.cos(deg * Math.PI / 180), y - l * Math.sin(deg * Math.PI / 180)],
    angle: (S, dir, ouv, l1, l2) => { const [a, b] = G.bout(S, dir, l1), [c, d] = G.bout(S, dir + ouv, l2); return `<path d="M${a} ${b} L${S[0]} ${S[1]} L${c} ${d}" stroke="${O}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; },
    carre: (S, dir, t = 24) => { const p = [G.bout(S, dir, t), G.bout(S, dir + 45, t * Math.SQRT2), G.bout(S, dir + 90, t)]; return `<path d="M${p.map(q => q.join(' ')).join(' L')}" stroke="#c62f2f" stroke-width="4" fill="none"/>`; },
    part: (S, dir, ouv, r, c) => { const [a, b] = G.bout(S, dir, r), [x, y] = G.bout(S, dir + ouv, r); return `<path d="M${S[0]} ${S[1]} L${a} ${b} A${r} ${r} 0 0 0 ${x} ${y} Z" fill="${c}"/>`; },
    equerre: (S, dir) => { const g = (a, b) => { const [x, y] = G.bout(S, dir, a), r = (dir + 90) * Math.PI / 180; return `${x + b * Math.cos(r)} ${y - b * Math.sin(r)}`; }; return `<path d="M${g(0, 0)} L${g(150, 0)} L${g(0, 110)} Z M${g(26, 24)} L${g(26, 62)} L${g(78, 24)} Z" fill="#ffd84a" fill-opacity=".72" fill-rule="evenodd" stroke="#a87a00" stroke-width="3" stroke-linejoin="round"/>`; }
  };
  /* Rend des éléments d'un dessin touchables, à la souris, au doigt ou au clavier */
  J.toucher = (racine, sel, fn) => racine.querySelectorAll(sel).forEach(e => {
    e.setAttribute('role', 'button'); e.setAttribute('tabindex', '0');
    e.addEventListener('click', () => fn(e));
    e.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); fn(e); } });
  });

  /* ---------- Fractions avec un numérateur ---------- */
  const PARTS = { 2: 'demi', 3: 'tiers', 4: 'quart', 5: 'cinquième', 6: 'sixième', 8: 'huitième', 10: 'dixième' };
  J.parts = (d, n = 2) => PARTS[d] + (n > 1 && d !== 3 ? 's' : '');
  J.nomFr = (n, d) => `${J.mots(n)} ${J.parts(d, n)}`; // 3, 8 → « trois huitièmes »
  J.frac = (n, d) => `<span class="nl-fr" role="img" aria-label="${J.nomFr(n, d)}" data-dire="${J.nomFr(n, d)}"><b>${n}</b><b>${d}</b></span>`;
  J.premiers = n => Array.from({ length: n }, (_, i) => i);
  /* n parts au hasard parmi d */
  J.auHasard = (n, d) => { const l = J.premiers(d); while (l.length > n) l.splice(rand(0, l.length - 1), 1); return l; };
})(window.MJ);
