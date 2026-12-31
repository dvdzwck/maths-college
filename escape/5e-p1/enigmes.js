/* Mission Astro-6 · 5e, période 1 (progression de David : septembre-octobre, chapitres 1 à 4).
   D’après son scénario « Astro-6 » : une éruption solaire a coupé le vaisseau, il faut réparer quatre systèmes.
   Poste radar = ch. 1 (nombres décimaux), atelier = ch. 2 (triangles), machines = ch. 3 (calculs), survie = ch. 4 (statistiques).
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { fr, champ, bouton, svg } = E, C = E.COUL;
  const FAIT = E.fait, frac = U.frac;
  const cpl = p => `(${fr(p[0])} ; ${fr(p[1])})`;
  const tx = (x, y, t, s = 20, c = '#fff', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}">${t}</text>`;
  const div = (html, cl = '') => h('div', { class: cl, html });

  /* Pièces du code final */
  const PIECES = [
    { id: 'etoile', signe: '★', nom: 'Cristal étoile', valeur: D => D.saut.e }, { id: 'losange', signe: '◆', nom: 'Cristal losange', valeur: D => D.saut.l },
    { id: 'rond', signe: '●', nom: 'Cristal rond', valeur: D => D.saut.r }, { id: 'triangle', signe: '▲', nom: 'Cristal triangle', valeur: D => D.saut.t }
  ];

  /* Figure de triangle à l’échelle dans un cadre l × H : points (en px), étiquettes d’angles */
  const cadrer = (P, l, H, m = 40) => {
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), w = Math.max(...xs) - x0, hh = Math.max(...ys) - y0, k = Math.min((l - 2 * m) / w, (H - 2 * m) / hh);
    return P.map(([x, y]) => [(l - w * k) / 2 + (x - x0) * k, H - (H - hh * k) / 2 - (y - y0) * k]);
  };
  const triAngles = (a, b) => { const A = a * Math.PI / 180, B = b * Math.PI / 180, t = Math.sin(B) / Math.sin(A + B); return [[0, 0], [1, 0], [t * Math.cos(A), t * Math.sin(A)]]; };

  /* Triangle replacé pour que son cercle circonscrit tienne dans le cadre 560 × 420 */
  const centrer = ([[a, b], [c, d], [e, f]]) => { const D = 2 * (a * (d - f) + c * (f - b) + e * (b - d)), A = a * a + b * b, B = c * c + d * d, K = e * e + f * f, x = (A * (d - f) + B * (f - b) + K * (b - d)) / D, y = (A * (e - c) + B * (a - e) + K * (c - a)) / D, k = 172 / Math.hypot(a - x, b - y); return [[a, b], [c, d], [e, f]].map(p => [280 + (p[0] - x) * k, 212 + (p[1] - y) * k]); };

  const ENIGMES = [
    /* ================= Passerelle ================= */
    {
      id: 'fusibles', ch: 1, titre: 'La boîte à fusibles', partie: 'Ranger des nombres décimaux',
      tirage(R) { const u = R.ent(1, 8), a = R.ent(1, 7), b = R.ent(a + 1, 9), n = (...c) => Number(`${u}.${c.join('')}`); const tri = [n(0, a, b), n(a, 0, b), n(a, b), n(b), n(b, a)]; let ordre; do ordre = R.melange(tri); while (ordre.filter((v, i) => v === tri[i]).length > 1); return { tri, ordre }; },
      besoin: () => { const m = [0, 1, 2, 3, 4].filter(i => !E.a('f' + i)).length; return m ? `Il manque ${m} fusible${m > 1 ? 's' : ''}. Cherche avec la lampe : ils brillent dans le noir.` : null; },
      consigne: 'Range les fusibles dans l’ordre croissant. Touche un fusible, puis un logement.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.pose = etat.pose || [null, null, null, null, null]; let main = null;
        const stock = h('div', { class: 'ligne' }), log = h('div', { class: 'ligne' });
        const peindre = faux => {
          stock.replaceChildren(...d.ordre.filter(v => !etat.pose.includes(v)).map(v => h('button', { class: 'tuile' + (main === v ? ' choisie' : ''), type: 'button', onclick: () => { main = main === v ? null : v; peindre(); } }, fr(v))));
          log.replaceChildren(...etat.pose.map((v, i) => h('button', { type: 'button', class: 'logement' + (v != null ? ' plein' : '') + (faux && v !== d.tri[i] ? ' faux' : ''), 'aria-label': `Logement ${i + 1}${v != null ? ' : ' + fr(v) : ', vide'}`, onclick: () => { U.sound('pop'); if (main != null) { etat.pose[i] = main; main = null; } else etat.pose[i] = null; garder(); peindre(); } }, v == null ? '' : fr(v))));
        };
        peindre();
        zone.append(stock, h('div', { class: 'etapes' }, 'du plus petit au plus grand →'), log, bouton('Mettre le courant', () => {
          if (etat.pose.includes(null)) return non2(); if (etat.pose.every((v, i) => v === d.tri[i])) ok('Le courant revient !'); else { peindre(true); non('Les fusibles rouges ne sont pas à leur place.'); }
        }));
        const non2 = () => { U.sound('pop'); E.dire('Il reste un logement vide.'); };
      },
      rappel: '<p>On compare d’abord les parties entières, puis les chiffres des dixièmes, puis les centièmes, puis les millièmes.</p><p>5,3 = 5,300 : on peut ajouter des zéros à la fin pour avoir le même nombre de chiffres.</p>',
      pouce: d => `<p>Écris-les tous avec trois chiffres après la virgule : ${d.ordre.map(v => v.toFixed(3).replace('.', ',')).join(' ; ')}.</p>`,
      solution: d => `<p>${d.tri.map(fr).join(' &lt; ')}</p>`,
      victoire: 'Je revois clair ! Le poste radar et la salle des machines sont ouverts.', apres: 'Le courant est revenu, la boîte est en ordre.'
    },
    /* ================= Poste radar (ch. 1) ================= */
    {
      id: 'antenne', ch: 1, titre: 'L’antenne', partie: 'Droite graduée',
      tirage(R) { const n = R.ent(2, 8), a = n + R.un([.4, .6, .8]), b = n + 1 + R.un([.1, .3]), c = n + 1 + R.un([.5, .7, .9]); return { n, cibles: R.melange([a, b, c]).map(x => Math.round(x * 10) / 10) }; },
      consigne: 'Trois sondes nous appellent. Place le curseur sur l’abscisse de chaque sonde, puis émets.',
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.i = etat.i || 0;
        const X = v => 50 + (v - d.n) * 350, t = h('p', { class: 'code' }), fig = div('', 'axe'), notes = h('div', { class: 'etapes' });
        const cur = h('input', { class: 'sur-axe', type: 'range', min: 0, max: 20, step: 1, value: 0, 'aria-label': 'Position du curseur' });
        const dessin = () => {
          let g = `<path d="M50 90H790l-14-8m14 8l-14 8" stroke="#fff" stroke-width="4" fill="none"/>`;
          for (let i = 0; i <= 10; i++) { const x = 50 + i * 70, gd = i % 5 === 0; g += `<path d="M${x} ${gd ? 72 : 80}V${gd ? 108 : 100}" stroke="#fff" stroke-width="${gd ? 5 : 3}"/>` + (gd ? tx(x, 140, d.n + i / 5, 28) : ''); }
          const x = 50 + cur.value * 35;
          fig.innerHTML = svg('0 0 840 160', g + `<path d="M${x} 88l-15-30h30z" fill="${C.jaune}"/><path d="M${x} 58V20" stroke="${C.jaune}" stroke-width="5"/>`, `Droite graduée de ${d.n} à ${d.n + 2}, avec cinq intervalles par unité`);
        };
        const peindre = () => { t.textContent = etat.i < 3 ? `Sonde ${etat.i + 1} : ${fr(d.cibles[etat.i])}` : ''; notes.textContent = `${etat.i} sonde${etat.i > 1 ? 's' : ''} sur 3`; };
        cur.addEventListener('input', () => { U.sound('flip'); dessin(); });
        dessin(); peindre();
        zone.append(t, fig, cur, bouton('Émettre', () => {
          const v = d.n + cur.value / 10; if (etat.i > 2) return;
          if (Math.abs(v - d.cibles[etat.i]) < 1e-6) { etat.i++; if (etat.i === 3) { t.textContent = 'Signal parfait'; ok('Les trois sondes répondent : elles envoient leurs coordonnées.'); } else { bien('Contact établi !'); peindre(); } }
          else non(`Que du bruit : tu as émis sur ${fr(v)}.`);
        }), notes);
      },
      gain() { const p = E.donnees('radar').points; E.noter('coord', 'Message des sondes (dans cet ordre)', p.map(q => cpl(q.p)).join(' , ')); },
      suite: () => E.dire('Les coordonnées sont dans le carnet de bord. Regarde le grand écran radar.'),
      rappel: '<p>On cherche deux graduations connues, on calcule leur écart, puis on divise par le nombre d’intervalles : on obtient la valeur d’une graduation.</p>',
      pouce: d => `<p>Entre ${d.n} et ${d.n + 1}, il y a 5 intervalles : une graduation vaut 1 ÷ 5 = 0,2. Le curseur peut aussi se placer au milieu entre deux graduations.</p>`,
      solution: d => '<p>' + d.cibles.map(v => { const k = Math.round((v - d.n) * 10); return `${fr(v)} : ${k % 2 ? `au milieu, juste après la graduation n° ${(k - 1) / 2}` : `sur la graduation n° ${k / 2}`} en partant de ${d.n}`; }).join('<br>') + '</p>',
      apres: 'Antenne réglée. Les coordonnées sont dans le carnet de bord.'
    },
    {
      id: 'radar', ch: 1, cristal: 'etoile', titre: 'Le grand écran radar', partie: 'Se repérer dans le plan',
      tirage(R) {
        const mot = R.un(['ASTRE', 'VENUS', 'LASER', 'RADIO', 'NUAGE', 'SONDE', 'CIBLE', 'TEMPS']), paires = [];
        for (let x = 0; x <= 7; x++) for (let y = 0; y < x; y++) if (x < 7 && y < 7) paires.push([x, y]);
        const ps = R.melange(paires.filter(p => p[1] > 0)).slice(0, 4); ps.splice(R.ent(0, 4), 0, [R.ent(2, 6), 0]);
        const reste = R.melange('BCFGHJKLPQXYZW'.split('').filter(l => !mot.includes(l)));
        const points = ps.map((p, i) => ({ p: R.ent(0, 1) ? p : [p[1], p[0]], l: mot[i] })), leurres = points.map((q, i) => ({ p: [q.p[1], q.p[0]], l: reste[i] }));
        return { mot, points, leurres };
      },
      besoin: () => FAIT('antenne') ? null : 'Écran vide : il faut d’abord régler l’antenne, à gauche.',
      consigne: 'Suis les coordonnées envoyées par les sondes. Les cinq lettres forment le mot de passe des archives.',
      rendu({ d, zone, ok, non }) {
        const X = x => 60 + x * 56, Y = y => 440 - y * 56; let g = `<rect width="520" height="500" rx="18" fill="#07202b"/>`;
        for (let i = 0; i <= 7; i++) g += `<path d="M${X(i)} 440V${Y(7)}M60 ${Y(i)}H${X(7)}" stroke="#1f6468" stroke-width="2"/>` + (i ? tx(X(i), 470, i, 21, '#bfe8dc') + tx(36, Y(i) + 7, i, 21, '#bfe8dc') : tx(40, 468, 0, 21, '#bfe8dc'));
        g += `<path d="M60 440H490l-11-7m11 7l-11 7M60 440V18l-7 11m7-11l7 11" stroke="#fff" stroke-width="3" fill="none"/>`;
        [...d.points, ...d.leurres].forEach(q => { const [x, y] = q.p; g += `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${C.jaune}"/>` + tx(X(x) + 17, Y(y) - 9, q.l, 25, '#fff'); });
        const c = champ({ label: 'Mot de passe', texte: true, large: 8 }); c.i.maxLength = 5; c.i.classList.add('lettres');
        const v = () => { const m = U.normTexte(c.v).toUpperCase(); if (m === d.mot) { c.marque(true); ok(`Mot de passe ${d.mot} accepté : les archives s’ouvrent.`); } else if (m.length < 5) { E.dire('Le mot a cinq lettres.'); } else { c.marque(false); non('Accès refusé. Vérifie l’ordre des deux coordonnées.'); } };
        zone.append(h('div', { class: 'deux' }, div(svg('0 0 520 500', g, 'Repère du plan avec dix points nommés par des lettres')), h('div', { class: 'zone' }, h('div', { class: 'code', style: 'text-align:center' }, ...d.points.map(q => h('div', {}, cpl(q.p)))), c.el, bouton('Valider', v)))); E.entree(zone, v);
      },
      gain() { E.prendre('etoile'); E.prendre('badge'); },
      rappel: '<p>Un point est repéré par deux nombres : toujours d’abord l’abscisse (axe horizontal), puis l’ordonnée (axe vertical).</p>',
      pouce: d => `<p>Pour ${cpl(d.points[0].p)} : avance de ${d.points[0].p[0]} vers la droite, puis monte de ${d.points[0].p[1]}. Tu arrives sur la lettre ${d.points[0].l}.</p>`,
      solution: d => `<p>${d.points.map(q => `${cpl(q.p)} : ${q.l}`).join('<br>')}</p><p>Mot de passe : <b>${d.mot}</b></p>`,
      victoire: 'Dans les archives : le cristal étoile et le badge de l’atelier !', apres: 'Radar réparé. Les archives sont vides maintenant.'
    },
    /* ================= Salle des machines (ch. 3) ================= */
    {
      id: 'allumage', ch: 3, titre: 'La séquence d’allumage', partie: 'Priorités opératoires',
      tirage(R) {
        const c = R.ent(2, 5), q = R.ent(2, 6), s1 = R.ent(2, 9), a = q + R.ent(6, 14);
        const k = R.ent(2, 5), s = R.ent(4, 9), y = R.ent(1, 3) + .5, m = R.ent(1, 7), g = R.ent(2, 5), f = R.ent(2, 4), e = R.ent(2, 9);
        return { L: [
          { t: [[a, '−', c * q, '÷*', c, '+', s1], [a, '−*', q, '+', s1], [a - q, '+*', s1]], r: a - q + s1 },
          { t: [[k, '×', '(', s - y, '+*', y, ')', '−', m], [k, '×*', s, '−', m], [k * s, '−*', m]], r: k * s - m },
          { t: [[e, '+', f, '×', g, '²*'], [e, '+', f, '×*', g * g], [e, '+*', f * g * g]], r: e + f * g * g }] };
      },
      consigne: 'Touche l’opération à faire en premier. Le calcul se simplifie. À la fin, tape le résultat.',
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.l = etat.l || 0; etat.e = etat.e || 0;
        const n = h('p', { class: 'etapes' }), calc = h('div', { class: 'calcul' }), hist = h('div', { class: 'etapes' }), bas = h('div', { class: 'ligne' });
        const txt = t => t.map(x => typeof x === 'number' ? fr(x) : x.replace('*', '')).join(' ').replace('( ', '(').replace(' )', ')').replace(' ²', '²');
        const peindre = () => {
          const L = d.L[etat.l], t = L.t[etat.e], fin = etat.e === 2; n.textContent = `Calcul ${etat.l + 1} sur 3`;
          hist.replaceChildren(...L.t.slice(0, etat.e).map(x => h('div', {}, txt(x) + ' =')));
          calc.replaceChildren(...t.map(x => typeof x === 'number' ? h('span', {}, fr(x)) : '()'.includes(x) ? h('span', {}, x) : fin ? h('span', {}, x.replace('*', '')) : h('button', { class: 'op', type: 'button', 'aria-label': { '÷': 'diviser', '×': 'multiplier', '+': 'additionner', '−': 'soustraire', '²': 'mettre au carré' }[x[0]], onclick: () => {
            if (x.endsWith('*')) { U.sound('pop'); etat.e++; peindre(); } else non('Pas celle-là en premier. Pense aux priorités.');
          } }, x.replace('*', ''))));
          bas.replaceChildren(); if (fin) {
            const c = champ({ label: 'Résultat' }), v = () => { if (!c.v.trim()) return c.i.focus(); if (E.egal(c.v, L.r)) { c.marque(true); if (etat.l === 2) ok('Séquence validée : le réacteur préchauffe.'); else { bien(`Oui, ${fr(L.r)} !`); etat.l++; etat.e = 0; peindre(); } } else { c.marque(false); non('Ce n’est pas le bon résultat.'); } };
            bas.append(h('span', { class: 'code' }, '='), c.el, bouton('Valider', v)); bas.onkeydown = e => { if (e.key === 'Enter' && e.target === c.i) v(); }; c.i.focus({ preventScroll: true });
          }
        };
        peindre(); zone.append(n, hist, calc, bas);
      },
      rappel: '<p>D’abord les parenthèses, puis les carrés et les cubes, puis les multiplications et les divisions, enfin les additions et les soustractions, de gauche à droite.</p>',
      pouce: () => '<p>Calcul 1 : la division passe avant. Ensuite, on calcule de gauche à droite.<br>Calcul 2 : commence dans les parenthèses.<br>Calcul 3 : commence par le carré, par exemple 3² = 3 × 3 = 9.</p>',
      solution: d => '<p>' + d.L.map(L => L.t.map(t => t.map(x => typeof x === 'number' ? fr(x) : x.replace('*', '')).join(' ').replace(' ²', '²').replace('( ', '(').replace(' )', ')')).join(' = ') + ` = <b>${fr(L.r)}</b>`).join('<br>') + '</p>',
      apres: 'La séquence d’allumage est validée.'
    },
    {
      id: 'tuyaux', ch: 3, titre: 'Les vannes de refroidissement', partie: 'Distributivité',
      tirage(R) {
        const a = R.ent(3, 9), m = R.ent(2, 4), b = R.ent(4, 9), c = R.ent(2, 8) + R.un([.5, .3, .7]), p = R.un([13, 24, 36, 41]), e = R.ent(3, 9), q = R.ent(2, 5);
        const G = [`${a} × ${100 + m}`, `${b} × 9,9`, `${fr(c)} × ${p} + ${fr(c)} × ${100 - p}`, `${e} × ${10 + q} − ${e} × ${q}`];
        const B = [`${a * 100} + ${a * m}`, `${b * 10} − ${fr(b / 10)}`, `${fr(c)} × 100`, `${e} × 10`], faux = [`${a * 100} + ${m}`, `${b * 10} − 0,1`];
        return { G, B, D: R.melange([...B, ...faux]) };
      },
      consigne: 'Relie chaque calcul à celui qui lui est égal. Deux sorties ne servent pas : elles fuient !',
      rendu({ d, zone, etat, ok, non }) {
        etat.lien = etat.lien || {}; let main = null; const cols = ['#ffc94d', '#6cc5ff', '#6fe3b4', '#ff9db0'];
        const t = h('div', { class: 'tuyaux' }), g = h('div'), dr = h('div', { class: 'droite' }), s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); t.append(g, dr, s);
        const bg = d.G.map((x, i) => h('button', { class: 'tuile', type: 'button', onclick: () => { main = i; delete etat.lien[i]; peindre(); } }, x));
        const bd = d.D.map((x, j) => h('button', { class: 'tuile', type: 'button', onclick: () => { if (main == null) return E.dire('Choisis d’abord un calcul à gauche.'); Object.keys(etat.lien).forEach(k => { if (etat.lien[k] === j) delete etat.lien[k]; }); etat.lien[main] = j; main = null; U.sound('pop'); peindre(); } }, x));
        g.append(...bg); dr.append(...bd);
        const peindre = () => {
          bg.forEach((b, i) => { b.setAttribute('aria-pressed', main === i); b.style.boxShadow = etat.lien[i] != null ? `inset -8px 0 0 ${cols[i]}` : ''; }); bd.forEach((b, j) => { const k = Object.keys(etat.lien).find(k => etat.lien[k] === j); b.style.boxShadow = k != null ? `inset 8px 0 0 ${cols[k]}` : ''; });
          const r = t.getBoundingClientRect(); if (!r.width) return; s.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
          s.innerHTML = Object.entries(etat.lien).map(([i, j]) => { const a = bg[i].getBoundingClientRect(), b = bd[j].getBoundingClientRect(), x1 = a.right - r.left, y1 = a.top - r.top + a.height / 2, x2 = b.left - r.left, y2 = b.top - r.top + b.height / 2, m = (x1 + x2) / 2; const p = `M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}`; return `<path d="${p}" stroke="#0a1a2b" stroke-width="16" fill="none"/><path d="${p}" stroke="${cols[i]}" stroke-width="10" fill="none"/>`; }).join('');
        };
        const obs = new ResizeObserver(peindre); obs.observe(t);
        zone.append(t, bouton('Ouvrir les vannes', () => {
          if (Object.keys(etat.lien).length < 4) return E.dire('Il reste un calcul à relier.');
          const faux = d.G.map((_, i) => i).filter(i => d.D[etat.lien[i]] !== d.B[i]); if (!faux.length) return ok('Aucune fuite : le refroidissement marche.');
          faux.forEach(i => delete etat.lien[i]); peindre(); non(`${faux.length} tuyau${faux.length > 1 ? 'x' : ''} ${faux.length > 1 ? 'fuient : ils se sont décrochés' : 'fuit : il s’est décroché'}.`);
        }));
      },
      rappel: '<p>Développer : 7 × 102 = 7 × (100 + 2) = 7 × 100 + 7 × 2.</p><p>Factoriser : 4,7 × 13 + 4,7 × 87 = 4,7 × (13 + 87) = 4,7 × 100.</p>',
      pouce: () => '<p>9,9 = 10 − 0,1. Et n’oublie pas : le nombre devant les parenthèses multiplie les deux termes.</p>',
      solution: d => '<p>' + d.G.map((x, i) => `${x} = ${d.B[i]}`).join('<br>') + '</p>',
      apres: 'Les vannes sont ouvertes, plus aucune fuite.'
    },
    {
      id: 'digicode', ch: 3, cristal: 'losange', titre: 'Le digicode du réacteur', partie: 'Diviser par un décimal, carrés et cubes',
      tirage(R) { const [v, c] = R.un([[6, .5], [3, .2], [4, .25], [9, .5], [2, .1], [7, .5], [5, .2]]), n = R.ent(5, 9), k = R.ent(2, 4); return { v, c, n, k, val: { Rouge: Math.round(v / c), Bleu: n * n, Vert: k ** 3 }, ordre: R.melange(['Rouge', 'Bleu', 'Vert']) }; },
      besoin: () => !FAIT('allumage') ? 'Digicode éteint : valide d’abord la séquence d’allumage.' : !FAIT('tuyaux') ? 'Trop chaud ! Il faut d’abord réparer les vannes de refroidissement.' : null,
      consigne: 'Le code est formé de trois nombres, un par réservoir. L’ordre des couleurs est affiché quelque part dans le vaisseau.',
      rendu({ d, zone, ok, non }) {
        const cub = () => { let s = ''; const c = 22, e = 9; for (let i = 0; i < d.k; i++) for (let j = 0; j < d.k; j++) s += `<path d="M${i * c} ${j * c + d.k * e}h${c}v${c}h-${c}z" fill="#6fe3b4" stroke="#12263a" stroke-width="2"/><path d="M${i * c + j * e} ${(d.k - j) * e}h${c}l${e}-${e}h-${c}z" fill="#a9f5d5" stroke="#12263a" stroke-width="2"/><path d="M${d.k * c + i * e} ${(d.k - i) * e + j * c}l${e}-${e}v${c}l-${e} ${e}z" fill="#3fae84" stroke="#12263a" stroke-width="2"/>`; const T = d.k * (c + e) + 2; return svg(`-1 -1 ${T} ${T}`, s, `Un cube de ${d.k} batteries d’arête`); };
        const car = () => svg('0 0 100 100', Array.from({ length: d.n * d.n }, (_, i) => { const c = 100 / d.n; return `<rect x="${(i % d.n) * c + 1}" y="${Math.floor(i / d.n) * c + 1}" width="${c - 2}" height="${c - 2}" fill="#6cc5ff"/>`; }).join(''), `Un carré de ${d.n} dalles de côté`);
        const bid = () => svg('0 0 170 100', `<rect x="4" y="10" width="76" height="84" rx="12" fill="#ff6a55"/>${tx(42, 62, fr(d.v) + ' L', 25, '#12263a')}<path d="M92 54h26l-9-8m9 8l-9 8" stroke="#fff" stroke-width="4" fill="none"/><path d="M132 44v-12h16v12l8 10v40h-32v-40z" fill="#ff9d8d"/>${tx(140, 80, fr(d.c), 17, '#12263a')}`, `Un réservoir de ${fr(d.v)} litres et des bidons de ${fr(d.c)} litre`);
        const cuve = (n, c, f, t) => h('div', { class: 'cuve', style: `--c:${c}` }, h('b', {}, n), div(f), h('p', {}, t));
        const cs = [1, 2, 3].map(i => champ({ label: `Nombre ${i}`, large: 3 }));
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il faut trois nombres.'); const bon = d.ordre.map(k => d.val[k]), eu = cs.map(c => E.lire(c.v)); if (bon.every((x, i) => x === eu[i])) { cs.forEach(c => c.marque(true)); ok('Code accepté. Le réacteur démarre !'); } else { const memes = bon.slice().sort().join() === eu.slice().sort().join(); cs.forEach(c => c.marque(false)); non(memes ? 'Les trois nombres sont justes, mais pas dans cet ordre.' : 'Code refusé.'); } };
        zone.append(h('div', { class: 'cuves' }, cuve('Rouge', C.rouge, bid(), `Combien de bidons de ${fr(d.c)} L faut-il pour ${fr(d.v)} L ?`), cuve('Bleu', C.bleu, car(), `Un sol carré de ${d.n} dalles de côté. Combien de dalles ?`), cuve('Vert', C.vert, cub(), `Un cube de ${d.k} batteries d’arête. Combien de batteries ?`)), h('div', { class: 'ligne' }, ...cs.map(c => c.el), bouton('Valider', v))); E.entree(zone, v);
      },
      gain() { E.prendre('losange'); },
      rappel: `<p>Pour diviser par un décimal, on multiplie les deux nombres par 10 ou 100 : 6 ÷ 0,75 = 600 ÷ 75 = 8.</p><p>7² = 7 × 7 = 49 et 5³ = 5 × 5 × 5 = 125.</p>`,
      pouce: d => `<p>Rouge : ${fr(d.v)} ÷ ${fr(d.c)}. Bleu : ${d.n}². Vert : ${d.k}³.</p><p>L’ordre des couleurs est sur une affiche de la passerelle, à droite de la grande vitre.</p>`,
      solution: d => `<p>${d.ordre.map(k => `${k} : ${d.val[k]}`).join(', puis ')}. Code : <b>${d.ordre.map(k => d.val[k]).join(' – ')}</b></p>`,
      victoire: 'Réacteur en marche ! Il cachait le cristal losange, et le module de survie a de nouveau du courant.', apres: 'Le réacteur ronronne.'
    },
    /* ================= Atelier de la coque (ch. 2) ================= */
    {
      id: 'cadre', ch: 2, titre: 'Le cadre de la brèche', partie: 'Inégalité triangulaire',
      tirage(R) { const b = R.un([[2, 3, 4, 7, 12], [3, 4, 6, 10, 17], [3, 5, 7, 12, 20], [2, 5, 6, 11, 18], [4, 5, 7, 12, 20], [3, 6, 7, 13, 21]]); return { b, ordre: R.melange(b) }; },
      consigne: 'Il faut un cadre en triangle. Choisis les trois barres qui peuvent se fermer, puis soude.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.ch = etat.ch || []; const COL = [C.jaune, C.bleu, C.rouge], col = x => COL[etat.ch.indexOf(x)] || C.jaune; // une barre garde la même couleur sur son bouton et sur le dessin
        const fig = div(''), compte = h('p', { class: 'etapes', role: 'status' }), choix = h('div', { class: 'barre-choix' });
        const plan = (t = [], ferme = false) => {
          const s = [...t].sort((a, b) => b - a), k = 560 / (s[0] || 1), [a, b, c] = s.map(x => x * k), x0 = 40, x1 = 40 + (a || 560); let g = '';
          if (!t.length) g = tx(320, 160, 'Trois barres à choisir', 26, '#7f9bae');
          else {
            const constr = s.length === 3 && s[0] < s[1] + s[2], al = constr ? Math.acos((a * a + b * b - c * c) / (2 * a * b)) * 180 / Math.PI : 0, be = constr ? Math.acos((a * a + c * c - b * b) / (2 * a * c)) * 180 / Math.PI : 0;
            const leve = l => Math.min(62, Math.asin(Math.min(1, 235 / l)) * 180 / Math.PI); // bras levés sans sortir du cadre
            const bar = (l, col, r, o) => `<g class="bras" style="transform-origin:${o}px 270px;transform:rotate(${r}deg)"><path d="M${o} 270h${l}" stroke="#12263a" stroke-width="22" stroke-linecap="round"/><path d="M${o} 270h${l}" stroke="${col}" stroke-width="14" stroke-linecap="round"/></g>`;
            g = bar(a, col(s[0]), 0, x0) + (b ? bar(b, col(s[1]), ferme ? -al : -leve(b), x0) : '') + (c ? bar(-c, col(s[2]), ferme ? be : leve(c), x1).replace(/h-(-?)/g, 'h-') : '');
            g += tx((x0 + x1) / 2, 312, `${s[0]} dm`, 24, col(s[0])) + (b ? tx(70, 32, `${s[1]} dm`, 24, col(s[1]), 'start') : '') + (c ? tx(570, 32, `${s[2]} dm`, 24, col(s[2]), 'end') : '');
          }
          fig.innerHTML = svg('0 0 640 324', g, `Barres choisies : ${t.join(' ; ') || 'aucune'}`);
        };
        const peindre = () => { choix.replaceChildren(...d.ordre.map(x => h('button', { class: 'tuile', type: 'button', 'aria-pressed': String(etat.ch.includes(x)), onclick: () => { U.sound('pop'); if (etat.ch.includes(x)) etat.ch = etat.ch.filter(y => y !== x); else { if (etat.ch.length === 3) etat.ch.pop(); etat.ch.push(x); } garder(); peindre(); } }, `${etat.ch.includes(x) ? '✓ ' : ''}${x} dm`)));
          [...choix.children].forEach((b, i) => { if (etat.ch.includes(d.ordre[i])) b.style.background = col(d.ordre[i]); });
          compte.textContent = etat.ch.length < 3 ? `${etat.ch.length} barre${etat.ch.length > 1 ? 's' : ''} sur 3` : `3 barres sur 3. Une autre barre remplacera celle de ${etat.ch[2]} dm.`; E.typo(choix); E.typo(compte); plan(etat.ch); };
        peindre(); fig.style.width = '100%';
        zone.append(fig, compte, choix, bouton('Souder', () => {
          if (etat.ch.length < 3) return E.dire('Il faut trois barres.'); const s = [...etat.ch].sort((a, b) => b - a), som = s[1] + s[2];
          plan(etat.ch); requestAnimationFrame(() => requestAnimationFrame(() => {
            const bras = fig.querySelectorAll('.bras'), [a, b, c] = s, ang = (x, y, z) => { const q = (x * x + y * y - z * z) / (2 * x * y); return q >= 1 ? 0 : Math.acos(q) * 180 / Math.PI; };
            bras[1].style.transform = `rotate(${-ang(a, b, c)}deg)`; bras[2].style.transform = `rotate(${ang(a, c, b)}deg)`;
          }));
          setTimeout(() => { if (s[0] < som) ok('Le cadre se ferme : il tient !'); else non(s[0] === som ? `${s[1]} + ${s[2]} = ${s[0]} : les barres sont alignées, le triangle est aplati.` : `${s[1]} + ${s[2]} = ${som} : trop court pour rejoindre les bouts de la barre de ${s[0]} dm.`); }, 950);
        }));
      },
      rappel: '<p>On peut construire un triangle seulement si le plus grand côté est plus petit que la somme des deux autres.</p>',
      pouce: d => `<p>Pour chaque essai, ajoute les deux plus petites longueurs et compare à la plus grande. La barre de ${d.b[4]} dm est bien trop longue.</p>`,
      solution: d => `<p>${d.b[0]} dm, ${d.b[1]} dm et ${d.b[2]} dm, car ${d.b[0]} + ${d.b[1]} = ${d.b[0] + d.b[1]} et ${d.b[2]} &lt; ${d.b[0] + d.b[1]}.</p>`,
      apres: 'Le cadre est soudé. Il faut maintenant découper les plaques.'
    },
    {
      id: 'plaques', ch: 2, titre: 'La découpeuse laser', partie: 'Somme des angles d’un triangle',
      tirage(R) { let a, b; do { a = R.ent(5, 8) * 10; b = R.ent(4, 8) * 10; } while (a === b || a + b === 90 || a + b > 140 || 180 - a - b === a || 180 - a - b === b || 180 - a - b === 90); const c = R.un([20, 30, 35, 40, 50, 55, 60, 70]), s = R.un([20, 40, 80, 100]); return { P: [{ a, b, r: 180 - a - b }, { c, r: 90 - c }, { s, r: (180 - s) / 2 }] }; },
      besoin: () => FAIT('cadre') ? null : 'Pas de découpe sans cadre : regarde d’abord la brèche et le râtelier de barres.',
      consigne: 'Le laser attend l’angle manquant de chaque plaque. Les figures sont à l’échelle.',
      rendu({ d, zone, ok, non }) {
        const fig = (al, be, lab, plus) => {
          const P = cadrer(triAngles(al, be), 280, 210, 30), G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; let g = `<path d="M${P.map(p => p.map(z => z.toFixed(1)).join(' ')).join('L')}Z" fill="#3a607c" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`;
          const angs = [al, be, 180 - al - be];
          P.forEach((p, i) => { if (!lab[i]) return; const dx = G[0] - p[0], dy = G[1] - p[1], n = Math.hypot(dx, dy), r = Math.min(n * .75, 26 + 1500 / Math.max(18, angs[i])); g += tx(p[0] + dx / n * r, p[1] + dy / n * r + 7, lab[i], 21, lab[i] === '?' ? C.jaune : '#fff'); });
          return div(svg('0 0 280 210', g + (plus ? plus(P) : ''), 'Une plaque triangulaire'));
        };
        const [p, q, r] = d.P, tic = (A, B) => { const mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[1] - A[1], dy = A[0] - B[0], n = Math.hypot(dx, dy) / 9; return `<path d="M${mx - dx / n} ${my - dy / n}L${mx + dx / n} ${my + dy / n}" stroke="${C.jaune}" stroke-width="4"/>`; };
        const F = [[fig(p.a, p.b, [`${p.a}°`, `${p.b}°`, '?']), 'Plaque 1'], [fig(90, q.c, ['', `${q.c}°`, '?'], P => `<path d="M${P[0][0]} ${P[0][1] - 18}h18v18" stroke="#fff" stroke-width="3" fill="none"/>`), 'Plaque 2, rectangle'], [fig(r.r, r.r, ['?', '', `${r.s}°`], P => tic(P[0], P[2]) + tic(P[1], P[2])), 'Plaque 3, isocèle']];
        const cs = d.P.map((_, i) => champ({ label: `Angle de la plaque ${i + 1}`, unite: '°', large: 3 }));
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il manque un angle.'); const faux = d.P.filter((x, i) => { const b = E.egal(cs[i].v, x.r); cs[i].marque(b); return !b; }).length; if (!faux) ok('Découpe parfaite : les trois plaques bouchent la brèche.'); else non(faux > 1 ? `${faux} angles sont à revoir.` : 'Un angle est à revoir.'); };
        zone.append(h('div', { class: 'plaques' }, ...F.map(([f, t], i) => h('div', { class: 'plaque' }, h('b', {}, t), f, h('div', { class: 'ligne' }, '? = ', cs[i].el)))), bouton('Découper', v)); E.entree(zone, v);
      },
      rappel: '<p>La somme des trois angles d’un triangle vaut 180°.</p><p>Triangle rectangle : les deux angles aigus font 90° ensemble. Triangle isocèle : les deux angles à la base sont égaux.</p>',
      pouce: d => `<p>Plaque 1 : 180 − (${d.P[0].a} + ${d.P[0].b}).<br>Plaque 2 : 90 − ${d.P[1].c}.<br>Plaque 3 : enlève ${d.P[2].s} à 180, puis partage en deux.</p>`,
      solution: d => `<p>Plaque 1 : 180 − ${d.P[0].a + d.P[0].b} = <b>${d.P[0].r}°</b><br>Plaque 2 : 90 − ${d.P[1].c} = <b>${d.P[1].r}°</b><br>Plaque 3 : (180 − ${d.P[2].s}) ÷ 2 = ${180 - d.P[2].s} ÷ 2 = <b>${d.P[2].r}°</b></p>`,
      apres: 'Les plaques sont posées. Reste à lancer le bouclier.'
    },
    {
      id: 'bouclier', ch: 2, cristal: 'triangle', titre: 'Le générateur de bouclier', partie: 'Droites remarquables et aire',
      tirage(R) { const T = R.un([[[90, 330], [470, 300], [210, 70]], [[100, 300], [480, 330], [350, 70]], [[110, 330], [450, 350], [330, 60]]]); const b = R.ent(3, 8) * 2, hh = R.un([3, 4, 5, 6, 7, 9].filter(x => x < b)); return { T, b, h: hh, o: hh + 1, r: b * hh / 2 }; },
      besoin: () => FAIT('plaques') ? null : 'Le bouclier a besoin d’une coque fermée : il faut d’abord découper les plaques.',
      consigne: 'Place le générateur à la même distance des trois attaches A, B et C. Quelles droites faut-il tracer ?',
      rendu({ d, zone, etat, ok, non, bien }) {
        const [A, B, K] = centrer(d.T), mil = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], pied = (p, q, r) => { const u = [r[0] - q[0], r[1] - q[1]], t = ((p[0] - q[0]) * u[0] + (p[1] - q[1]) * u[1]) / (u[0] ** 2 + u[1] ** 2); return [q[0] + t * u[0], q[1] + t * u[1]]; };
        const inter = (p, q, r, s) => { const D = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]), a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0]; return [(a * (r[0] - s[0]) - (p[0] - q[0]) * b) / D, (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / D]; };
        const cotes = [[A, B, K], [B, K, A], [K, A, B]], med = ([p, q]) => { const m = mil(p, q); return [m, [m[0] + (q[1] - p[1]), m[1] - (q[0] - p[0])]]; };
        const droites = { mediatrices: cotes.map(med), hauteurs: cotes.map(([p, q, r]) => [r, pied(r, p, q)]), medianes: cotes.map(([p, q, r]) => [r, mil(p, q)]) };
        const lab = (n, p, dx, dy) => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${C.jaune}"/>` + tx(p[0] + dx, p[1] + dy, n, 28, C.jaune);
        const fig = div(''); fig.style.width = 'min(560px,100%)';
        const plan = (type, cercle) => {
          let g = `<clipPath id="cadreB"><rect width="560" height="420" rx="16"/></clipPath><g clip-path="url(#cadreB)"><rect width="560" height="420" fill="#07202b"/><path d="M${A}L${B}L${K}Z" fill="#24425a" stroke="#fff" stroke-width="4"/>`;
          if (type) {
            const L = droites[type], P = inter(...L[0], ...L[1]); L.forEach(([p, q]) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / l * 700, (q[1] - p[1]) / l * 700]; g += `<path d="M${p[0] - u[0]} ${p[1] - u[1]}L${p[0] + u[0]} ${p[1] + u[1]}" stroke="${C.bleu}" stroke-width="3"/>`; });
            g += `<circle cx="${P[0]}" cy="${P[1]}" r="10" fill="${C.rouge}"/>`; if (cercle) g += `<circle cx="${P[0]}" cy="${P[1]}" r="${Math.hypot(P[0] - A[0], P[1] - A[1])}" fill="${C.bleu}" fill-opacity=".14" stroke="${C.vert}" stroke-width="5"/>`;
          }
          fig.innerHTML = svg('0 0 560 420', g + lab('A', A, 0, 34) + lab('B', B, 0, 34) + lab('C', K, K[0] < 280 ? -26 : 26, 0) + '</g>', 'Les trois attaches A, B et C du bouclier');
        };
        const consigne = zone.parentElement.querySelector('.consigne');
        const etape2 = () => {
          if (consigne) consigne.textContent = 'Le générateur est bien placé. Combien de m² le bouclier doit-il couvrir ?';
          const k = Math.min(380 / d.b, 250 / d.h), x0 = 90, y0 = 330, x1 = x0 + d.b * k, hx = x0 + Math.sqrt((d.o) ** 2 - d.h ** 2) * k, y1 = y0 - d.h * k;
          fig.innerHTML = svg('0 0 560 390', `<rect width="560" height="390" rx="16" fill="#07202b"/><path d="M${x0} ${y0}H${x1}L${hx} ${y1}Z" fill="${C.bleu}" fill-opacity=".3" stroke="#fff" stroke-width="4"/><path d="M${hx} ${y1}V${y0}" stroke="${C.jaune}" stroke-width="4" stroke-dasharray="9 7"/><path d="M${hx} ${y0 - 18}h18v18" stroke="${C.jaune}" stroke-width="3" fill="none"/>` + tx((x0 + x1) / 2, y0 + 34, `${d.b} m`, 26) + tx(hx + 14, (y0 + y1) / 2 + 20, `${d.h} m`, 26, C.jaune, 'start') + tx((x0 + hx) / 2 - 12, (y0 + y1) / 2, `${d.o} m`, 26, '#fff', 'end'), `Triangle de base ${d.b} m, de hauteur ${d.h} m, avec un côté de ${d.o} m`);
          const c = champ({ label: 'Aire du bouclier', unite: 'm²', large: 4 }), v = () => { if (!c.v.trim()) return c.i.focus(); if (E.egal(c.v, d.r)) { c.marque(true); ok('Bouclier déployé ! La coque est étanche.'); } else { c.marque(false); non(E.egal(c.v, d.b * d.h) ? 'C’est l’aire du rectangle, pas celle du triangle.' : 'Ce n’est pas la bonne aire.'); } };
          zone.replaceChildren(fig, h('div', { class: 'ligne' }, c.el, bouton('Déployer', v))); E.entree(zone.lastChild, v); E.typo(zone);
        };
        if (etat.p === 2) return zone.append(fig), etape2();
        let type = null; plan();
        const bs = [['hauteurs', 'Les hauteurs'], ['mediatrices', 'Les médiatrices'], ['medianes', 'Les médianes']].map(([k, t]) => h('button', { class: 'tuile', type: 'button', 'aria-pressed': 'false', onclick: e => { type = k; bs.forEach(b => b.setAttribute('aria-pressed', b === e.target)); U.sound('flip'); plan(k); } }, t));
        zone.append(fig, h('div', { class: 'barre-choix' }, ...bs), bouton('Placer le générateur ici', e => {
          if (!type) return E.dire('Choisis d’abord des droites.'); plan(type, true);
          if (type !== 'mediatrices') return non('Le bouclier ne passe pas par les trois attaches.');
          e.target.disabled = true; etat.p = 2; bien('Le bouclier passe par A, B et C.'); setTimeout(() => { if (zone.isConnected) etape2(); }, 1800);
        }));
      },
      gain() { E.prendre('triangle'); },
      rappel: '<p>Tout point de la médiatrice d’un segment est à la même distance des deux extrémités. Les trois médiatrices se coupent au centre du cercle circonscrit.</p><p>Aire d’un triangle = base × hauteur ÷ 2.</p>',
      pouce: d => `<p>« À la même distance » : c’est la propriété d’une des trois sortes de droites.</p><p>Pour l’aire : la base mesure ${d.b} m et la hauteur est en pointillés. Un des nombres ne sert pas.</p>`,
      solution: d => `<p>Les médiatrices. Aire : ${d.b} × ${d.h} ÷ 2 = <b>${fr(d.r)} m²</b></p>`,
      victoire: 'La coque est réparée ! Le cristal triangle était coincé dans le générateur.', apres: 'Bouclier actif, la coque est étanche.'
    },
    /* ================= Module de survie (ch. 4) ================= */
    {
      id: 'melange', ch: 4, titre: 'Le mélange d’air', partie: 'Effectifs et fréquences',
      tirage(R) { const e = R.melange(R.un([[9, 5, 4, 2], [8, 6, 4, 2], [10, 5, 3, 2], [7, 6, 4, 3], [8, 7, 3, 2]])); return { e, sac: R.melange(e.flatMap((n, i) => Array(n).fill(i))) }; },
      consigne: 'Voici les 20 capsules d’air. Compte chaque gaz, puis donne sa fréquence en pourcentage.',
      rendu({ d, zone, ok, non }) {
        const G = [['O', 'Oxygène', '#6cc5ff'], ['A', 'Azote', '#ffc94d'], ['V', 'Vapeur', '#6fe3b4'], ['H', 'Hélium', '#ff9db0']];
        const ef = G.map(g => champ({ label: `Effectif, ${g[1]}`, large: 2 })), fq = G.map(g => champ({ label: `Fréquence, ${g[1]}`, unite: '%', large: 2 }));
        const v = () => { if ([...ef, ...fq].some(c => !c.v.trim())) return E.dire('Le tableau n’est pas complet.'); let f = 0; ef.forEach((c, i) => { const b = E.egal(c.v, d.e[i]); c.marque(b); f += !b; }); fq.forEach((c, i) => { const b = E.egal(c.v, d.e[i] * 5) || (/[/,.]|%/.test(c.v) && E.egal(c.v.replace('%', ''), d.e[i] / 20)); c.marque(b); f += !b; }); f ? non(f > 1 ? `${f} cases sont à revoir.` : 'Une case est à revoir.') : ok('Mélange réglé : les ventilateurs repartent.'); };
        zone.append(h('div', { class: 'capsules' }, ...d.sac.map(i => h('span', { style: `--c:${G[i][2]}`, title: G[i][1] }, G[i][0]))),
          h('div', { class: 'defile' }, h('table', {}, h('tr', {}, h('th', {}, 'Gaz'), h('th', {}, 'Effectif'), h('th', {}, 'Fréquence')), ...G.map((g, i) => h('tr', {}, h('th', { style: `color:${g[2]}` }, `${g[1]} (${g[0]})`), h('td', {}, ef[i].el), h('td', {}, fq[i].el))), h('tr', {}, h('th', {}, 'Total'), h('td', {}, '20'), h('td', {}, '100 %')))), bouton('Régler le mélange', v)); E.entree(zone, v);
      },
      rappel: `<p>L’effectif, c’est le nombre de fois où une valeur apparaît.</p><p>fréquence = ${frac('effectif', 'effectif total')}. Par exemple 10 sur 25 = ${frac(10, 25)} = ${frac(40, 100)} = 40 %.</p>`,
      pouce: () => `<p>Une capsule sur 20, c’est ${frac(1, 20)} = ${frac(5, 100)} = 5 %. Multiplie chaque effectif par 5.</p>`,
      solution: d => '<p>' + ['Oxygène', 'Azote', 'Vapeur', 'Hélium'].map((g, i) => `${g} : ${d.e[i]} capsules, ${d.e[i] * 5} %`).join('<br>') + '</p>',
      apres: 'Le mélange d’air est réglé.'
    },
    {
      id: 'journal', ch: 4, titre: 'L’écran des températures', partie: 'Lire un graphique',
      tirage(R) {
        let y, mx, mn; const base = R.un([[12, 10, 14, 18, 22, 16, 14, 8, 10], [16, 14, 8, 12, 18, 20, 24, 18, 14], [14, 18, 24, 20, 16, 12, 6, 10, 12], [10, 6, 12, 16, 14, 20, 22, 18, 12]]), k = R.un([-2, 0, 2]); y = base.map(v => v + k); mx = y.indexOf(Math.max(...y)); mn = y.indexOf(Math.min(...y));
        const lu = R.un([1, 2, 3, 4, 5, 6, 7].filter(i => i !== mx && i !== mn)); return { y, mx, mn, lu, r: [mx * 3, mn * 3, y[lu]] };
      },
      consigne: 'Le thermostat a tout oublié. Lis le graphique d’hier pour le régler.',
      rendu({ d, zone, ok, non }) {
        const X = i => 70 + i * 68, Y = t => 330 - t * 11; let g = '<rect width="660" height="400" rx="16" fill="#07202b"/>';
        for (let i = 0; i <= 8; i++) g += `<path d="M${X(i)} 330V44" stroke="#1f4f5c" stroke-width="2"/>` + tx(X(i), 360, i * 3, 20, '#cfe2ee');
        for (let t = 0; t <= 26; t += 2) g += `<path d="M70 ${Y(t)}H614" stroke="${t % 4 ? '#143d49' : '#1f4f5c'}" stroke-width="2"/>` + (t % 4 ? '' : tx(56, Y(t) + 7, t, 20, '#cfe2ee', 'end'));
        g += `<path d="M70 44V330H630" stroke="#fff" stroke-width="3" fill="none"/>` + tx(70, 26, 'Température (°C)', 20, '#fff', 'start') + tx(614, 388, 'Heure (h)', 20, '#fff', 'end') + `<path d="M${d.y.map((t, i) => `${X(i)} ${Y(t)}`).join('L')}" stroke="${C.jaune}" stroke-width="5" fill="none" stroke-linejoin="round"/>` + d.y.map((t, i) => `<circle cx="${X(i)}" cy="${Y(t)}" r="7" fill="${C.jaune}"/>`).join('');
        const Q = ['Il faisait le plus chaud à', 'Il faisait le plus froid à', `À ${d.lu * 3} h, il faisait`], un = ['h', 'h', '°C'], cs = Q.map((q, i) => champ({ label: q, unite: un[i], large: 2 }));
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il manque une réponse.'); let f = 0; cs.forEach((c, i) => { const b = E.egal(c.v, d.r[i]); c.marque(b); f += !b; }); f ? non(f > 1 ? `${f} réponses sont à revoir.` : 'Une réponse est à revoir.') : ok('Thermostat réglé : fini de grelotter.'); };
        const fig = div(svg('0 0 660 400', g, 'Température de la cabine heure par heure')); fig.style.width = 'min(660px,100%)';
        zone.append(fig, ...Q.map((q, i) => h('div', { class: 'ligne' }, h('span', {}, q), cs[i].el)), bouton('Régler', v)); E.entree(zone, v);
      },
      rappel: '<p>L’axe horizontal donne l’heure, l’axe vertical donne la température. On part de l’heure, on monte jusqu’à la courbe, puis on lit à gauche.</p>',
      pouce: () => '<p>Le plus chaud, c’est le point le plus haut : redescends jusqu’à l’axe pour lire l’heure. Sur l’axe vertical, une ligne vaut 2 °C.</p>',
      solution: d => `<p>Le plus chaud à ${d.r[0]} h, le plus froid à ${d.r[1]} h, et ${d.r[2]} °C à ${d.lu * 3} h.</p>`,
      apres: 'Le thermostat est réglé.'
    },
    {
      id: 'bouteilles', ch: 4, cristal: 'rond', titre: 'Les bouteilles d’oxygène', partie: 'Moyenne',
      tirage(R) {
        const m1 = R.ent(6, 10), a = R.ent(1, 3), b = R.ent(4, 5), s1 = R.melange([m1 + a, m1 - a, m1 + b - a, m1 - b + a].map((v, i) => i === 2 ? m1 + b : i === 3 ? m1 - b : v));
        let m2, s2; do { m2 = R.ent(7, 10); s2 = Array.from({ length: 4 }, () => R.ent(4, 14)); } while (new Set(s2).size < 4 || m2 * 5 - s2.reduce((x, y) => x + y) < 1 || m2 * 5 - s2.reduce((x, y) => x + y) > 16 || s2.reduce((x, y) => x + y) === m2 * 4);
        return { m1, s1, m2, s2, x: m2 * 5 - s2.reduce((x, y) => x + y) };
      },
      besoin: () => !FAIT('melange') ? 'Avant de remplir les bouteilles, il faut régler le mélange d’air, à gauche.' : !FAIT('journal') ? 'Avant de remplir les bouteilles, il faut régler le thermostat, au centre.' : null,
      consigne: 'On ouvre les robinets : l’oxygène se répartit également. Quelle sera la pression dans chaque bouteille ?',
      rendu({ d, zone, etat, ok, non, bien }) {
        const consigne = zone.parentElement.querySelector('.consigne');
        const dessin = (L, der) => svg(`0 0 ${L.length * 110 + 20} 270`, L.map((v, i) => { const x = 25 + i * 110, H = Math.max(0, v) * 11; return `<rect x="${x + 28}" y="6" width="24" height="26" rx="5" fill="#a9cbe0"/><rect x="${x}" y="28" width="80" height="200" rx="26" fill="#0f2435" stroke="#6b93ad" stroke-width="4"/><clipPath id="o${i}"><rect x="${x + 4}" y="32" width="72" height="192" rx="22"/></clipPath><rect x="${x}" y="${224 - H}" width="80" height="${H}" fill="${der && i === L.length - 1 ? C.jaune : C.bleu}" clip-path="url(#o${i})"/>` + tx(x + 40, 260, der && i === L.length - 1 && v === 0 ? '?' : `${fr(v)} bars`, 23); }).join(''), `Bouteilles : ${L.join(', ')} bars`);
        const etape2 = () => {
          consigne.textContent = `Cinquième bouteille : règle-la pour que la moyenne des cinq soit exactement ${d.m2} bars.`;
          const fig = div(''), c = h('input', { type: 'range', min: 0, max: 17, step: 1, value: 0, 'aria-label': 'Pression de la cinquième bouteille' }), p = () => { fig.innerHTML = dessin([...d.s2, Number(c.value)], true); }; fig.style.width = 'min(600px,100%)'; p(); c.addEventListener('input', () => { U.sound('flip'); p(); });
          zone.replaceChildren(fig, c, bouton('Tester', () => { const v = Number(c.value), s = d.s2.reduce((x, y) => x + y) + v; if (v === d.x) ok(`${[...d.s2, v].join(' + ')} = ${s}, et ${s} ÷ 5 = ${d.m2}. C’est parfait !`); else non(`Avec ${v} bars, la moyenne est ${s / 5 < d.m2 ? 'trop petite' : 'trop grande'}.`); }));
        };
        if (etat.p === 2) return etape2();
        const fig = div(dessin(d.s1)); fig.style.width = 'min(500px,100%)';
        const c = champ({ label: 'Pression moyenne', unite: 'bars', large: 3 }), v = () => { if (!c.v.trim()) return c.i.focus(); if (!E.egal(c.v, d.m1)) { c.marque(false); return non('Les niveaux ne s’égalisent pas à cette valeur.'); } c.marque(true); fig.innerHTML = dessin(d.s1.map(() => d.m1)); etat.p = 2; bien(`Oui : ${d.m1} bars partout. Plus qu’une bouteille !`); b.disabled = true; setTimeout(() => { if (zone.isConnected) etape2(); }, 2000); }, b = bouton('Ouvrir les robinets', v);
        zone.append(fig, h('div', { class: 'ligne' }, c.el, b)); E.entree(fig.parentElement.lastChild, v);
      },
      gain() { E.prendre('rond'); },
      rappel: `<p>moyenne = ${frac('somme des valeurs', 'nombre de valeurs')}. C’est la valeur que chacun aurait si on partageait tout également.</p>`,
      pouce: d => `<p>Quatre bouteilles : (${d.s1.join(' + ')}) ÷ 4.</p><p>Cinq bouteilles avec une moyenne de ${d.m2} : la somme doit faire 5 × ${d.m2} = ${5 * d.m2}. Combien manque-t-il ?</p>`,
      solution: d => `<p>${d.s1.join(' + ')} = ${4 * d.m1} et ${4 * d.m1} ÷ 4 = <b>${d.m1} bars</b>.</p><p>5 × ${d.m2} = ${5 * d.m2} et ${d.s2.join(' + ')} = ${5 * d.m2 - d.x}. Il manque ${5 * d.m2} − ${5 * d.m2 - d.x} = <b>${d.x} bars</b>.</p>`,
      victoire: 'On respire ! Le cristal rond brillait au fond de la dernière bouteille.', apres: 'Les bouteilles sont pleines.'
    },
    /* ================= Final ================= */
    {
      id: 'saut', ch: 3, titre: 'La console du commandant', partie: 'Le code du saut',
      tirage(R) { const e = R.ent(3, 6), s = R.ent(5, 9), l = R.ent(1, 3) + .5, t = R.ent(2, 9); return { e, l, r: s - l, t, s, v: e * s - t }; },
      besoin: () => { const m = PIECES.filter(p => !E.a(p.id)); return m.length ? `Il manque ${m.length} cristal${m.length > 1 ? 'ux' : ''} : ${m.map(p => p.signe).join(' ')}. Il y en a un par système à réparer.`.replace('cristalux', 'cristaux') : null; },
      consigne: 'Remplace chaque cristal par son nombre, puis calcule le code du saut.',
      rendu({ d, zone, ok, non }) {
        const c = champ({ label: 'Code du saut', large: 4 }), v = () => { if (!c.v.trim()) return c.i.focus(); if (E.egal(c.v, d.v)) { c.marque(true); ok('Code accepté. Moteurs en route !'); } else { c.marque(false); non('Code refusé. Vérifie les priorités.'); } };
        const p = (s, x) => h('span', { style: 'display:inline-grid;justify-items:center;min-width:1.6em' }, h('span', { style: `color:${C.jaune}` }, s), h('small', { style: 'font-size:1.15rem;color:#b4cad9' }, fr(x)));
        zone.append(h('div', { class: 'calcul', style: 'font-size:2.7rem;gap:12px;align-items:start' }, p('★', d.e), ...['×', '('].map(x => h('span', {}, x)), p('◆', d.l), h('span', {}, '+'), p('●', d.r), ...[')', '−'].map(x => h('span', {}, x)), p('▲', d.t)), h('div', { class: 'ligne' }, c.el, bouton('Lancer', v))); E.entree(zone, v);
      },
      suite: () => E.ouvrir('asteroides'),
      rappel: '<p>D’abord les parenthèses, puis la multiplication, enfin la soustraction.</p>',
      pouce: d => `<p>Commence par ${fr(d.l)} + ${fr(d.r)}.</p>`,
      solution: d => `<p>${d.e} × (${fr(d.l)} + ${fr(d.r)}) − ${d.t} = ${d.e} × ${d.s} − ${d.t} = ${d.e * d.s} − ${d.t} = <b>${d.v}</b></p>`,
      victoire: 'Moteurs en route ! Il reste à traverser les astéroïdes.', apres: 'Moteurs en route.'
    },
    {
      id: 'asteroides', ch: 1, titre: 'La ceinture d’astéroïdes', partie: 'Intercaler un nombre décimal',
      tirage(R) {
        const n = (...c) => Number(c.join('')), P = [];
        for (let i = 0; i < 6; i++) {
          const u = R.ent(1, 9), a = R.ent(1, 8), b = R.ent(1, 9), k = [0, 1, 0, 2, 1, 0][i]; let q;
          if (k === 0) q = { min: n(u, '.', a), max: n(u, '.', a + 1), bon: n(u, '.', a, b), faux: [n(u, '.', 0, a, b), n(u, '.', a + 1, b)] };
          else if (k === 1) q = { min: u, max: u + 1, bon: n(u, '.', 0, b), faux: [n(u + 1, '.', b), n(0, '.', u, b)] };
          else q = { min: n(u, '.0', a), max: n(u, '.0', a + 1), bon: n(u, '.0', a, b), faux: [n(u, '.', a, b), n(u, '.', a + 1)] };
          q.o = R.melange([q.bon, ...q.faux]); P.push(q);
        }
        return { P };
      },
      besoin: () => FAIT('saut') ? null : 'Il faut d’abord le code du saut.',
      consigne: 'Dernière épreuve ! Passe à chaque fois par la porte dont le nombre est entre les deux balises.',
      rendu({ d, zone, etat, ok, non }) {
        etat.i = etat.i || 0; let libre = true;
        const vol = h('div', { class: 'vol' }), balise = h('p', { class: 'code' }), bs = h('div', { class: 'ligne' }), compte = h('p', { class: 'etapes' });
        const X = [130, 360, 590];
        const scene = () => {
          const q = d.P[etat.i], roc = [[40, 60, 70], [230, 30, 50], [460, 60, 60], [660, 20, 66], [250, 160, 44], [480, 170, 50], [20, 210, 60], [650, 200, 60]];
          vol.innerHTML = svg('0 0 720 330', `<rect width="720" height="330" rx="16" fill="#141038"/>${Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 137) % 720}" cy="${(i * 71) % 330}" r="1.6" fill="#fff" opacity=".7"/>`).join('')}<g class="portes">${roc.map(([x, y, w]) => `<image href="${E.IMG.rocher}" x="${x}" y="${y}" width="${w}" height="${w}"/>`).join('')}${q.o.map((v, i) => `<rect x="${X[i] - 72}" y="62" width="144" height="84" rx="42" fill="#0b1424" stroke="${C.bleu}" stroke-width="7"/>` + tx(X[i], 116, fr(v), 32)).join('')}</g><g class="navette" style="transform:translate(360px,262px)"><g transform="rotate(-90)">${E.vaisseau(0, 0, .22)}</g></g>`, `Trois portes : ${q.o.map(fr).join(', ')}`);
          balise.textContent = `${fr(q.min)} < ? < ${fr(q.max)}`; compte.textContent = `Passage ${etat.i + 1} sur 6`;
          bs.replaceChildren(...q.o.map((v, i) => h('button', { class: 'tuile', type: 'button', onclick: () => choisir(i) }, fr(v))));
        };
        const choisir = i => {
          if (!libre) return; libre = false; const q = d.P[etat.i], v = q.o[i], nav = vol.querySelector('.navette');
          nav.style.transform = `translate(${X[i]}px,262px)`; bs.children[i].classList.add('choisie');
          setTimeout(() => {
            if (v === q.bon) { nav.style.transform = `translate(${X[i]}px,-80px)`; U.sound('good'); setTimeout(() => { etat.i++; if (etat.i === 6) { etat.i = 5; ok('Passage libre : on saute !'); } else { scene(); libre = true; } }, 650); }
            else { non(`Aïe, un choc ! ${fr(v)} est plus ${v < q.min ? `petit que ${fr(q.min)}` : `grand que ${fr(q.max)}`}.`); nav.style.transform = 'translate(360px,262px)'; bs.children[i].classList.remove('choisie'); bs.children[i].disabled = true; libre = true; }
          }, 700);
        };
        scene(); zone.append(compte, balise, vol, bs);
      },
      suite: () => E.gagner(),
      rappel: '<p>Intercaler, c’est trouver un nombre compris entre les deux autres. Entre 2,4 et 2,5, on écrit 2,40 et 2,50 : il y a par exemple 2,45.</p>',
      pouce: () => '<p>Écris les trois nombres avec autant de chiffres après la virgule que le plus long, puis compare rang par rang.</p>',
      solution: d => `<p>${d.P.map(q => `${fr(q.min)} &lt; <b>${fr(q.bon)}</b> &lt; ${fr(q.max)}`).join('<br>')}</p>`,
      victoire: 'Cap sur la Terre !', apres: 'Cap sur la Terre !'
    }
  ];

  const sys = [['radar', 'réparer le radar'], ['digicode', 'relancer le réacteur'], ['bouclier', 'refermer la coque'], ['bouteilles', 'rétablir l’oxygène']];
  const O = id => () => E.ouvrir(id);
  const porte = (lieu, ouverte, non) => () => { if (ouverte()) E.aller(lieu); else { U.sound('bad'); E.dire(non); } };
  const parleVega = () => { const e = E.etat(), n = sys.filter(s => !FAIT(s[0])); E.dire(!FAIT('fusibles') ? 'Trouve les cinq fusibles avec la lampe, puis va à la boîte à fusibles, sous la vitre à gauche.' : n.length ? `Il reste à ${n.map(s => s[1]).join(', ').replace(/, ([^,]*)$/, ' et $1')}. Ouvre le carnet de bord pour relire tes indices.` : e.lieu === 'passerelle' ? 'Tout est réparé ! La console du commandant t’attend.' : 'Tout est réparé ! Retourne à la passerelle.'); U.sound('pop'); };
  const commun = { vega: parleVega, sortie: () => E.aller('passerelle') };

  E.demarrer({
    id: '5e-p1', titre: 'Mission Astro-6', sur: 'Escape game de maths · 5e, période 1', minutes: 30, depart: 'passerelle', retour: '../../index.html#/5e',
    histoire: ['Une éruption solaire a coupé tous les systèmes du vaisseau Astro-6. Tu dérives vers une ceinture d’astéroïdes, avec 30 minutes d’oxygène.', 'Répare les quatre systèmes, trouve les quatre cristaux et relance les moteurs.'],
    affiche: E.affiche, guide: { nom: 'Véga, le robot de bord', img: E.IMG.vega }, pieces: PIECES, enigmes: ENIGMES,
    objectif: () => { const n = sys.filter(s => !FAIT(s[0])); return !FAIT('fusibles') ? 'Remettre le courant sur la passerelle.' : n.length ? `Il reste à ${n.map(s => s[1]).join(', ')}. Chaque système cache un cristal.` : 'Entrer le code sur la console du commandant, puis traverser les astéroïdes.'; },
    lieux: {
      passerelle: { nom: 'Passerelle', decor: E.DECORS.passerelle, parole: () => !FAIT('fusibles') ? 'Ici Véga. Panne générale ! Prends ta lampe et trouve les cinq fusibles dans le noir.' : FAIT('saut') ? 'Reprends les commandes sur la console.' : sys.every(s => FAIT(s[0])) ? 'Tout est réparé ! Va à la console du commandant.' : 'La passerelle. Quatre portes, quatre systèmes à réparer.' },
      radar: { nom: 'Poste radar', decor: E.DECORS.radar, parole: () => FAIT('radar') ? 'Le radar tourne parfaitement.' : 'Le poste radar. Des sondes essaient de nous parler, mais on n’entend rien.' },
      machines: { nom: 'Machines', decor: E.DECORS.machines, parole: () => FAIT('digicode') ? 'Le réacteur chauffe doucement.' : 'La salle des machines. Le réacteur est froid et les tuyaux fuient.' },
      coque: { nom: 'Atelier', decor: E.DECORS.coque, parole: () => FAIT('bouclier') ? 'Plus aucun courant d’air.' : 'L’atelier. Il y a un trou dans la coque ! Il faut le reboucher.' },
      survie: { nom: 'Survie', decor: E.DECORS.survie, parole: () => FAIT('bouteilles') ? 'Les plantes repartent déjà.' : 'Le module de survie. L’air est bizarre et les plantes fanent.' }
    },
    zones: {
      passerelle: {
        ...commun, ...Object.fromEntries([0, 1, 2, 3, 4].map(i => ['f' + i, () => { E.prendre('f' + i); const n = [0, 1, 2, 3, 4].filter(k => E.a('f' + k)).length, c = document.getElementById('faisceau'), p = c && [c.getAttribute('cx'), c.getAttribute('cy')]; E.dessiner(); const c2 = document.getElementById('faisceau'); if (p && c2) { c2.setAttribute('cx', p[0]); c2.setAttribute('cy', p[1]); } E.dire(n < 5 ? `Fusible trouvé : ${n} sur 5.` : 'Les cinq fusibles ! Direction la boîte à fusibles, sous la vitre à gauche.'); }])),
        boite: O('fusibles'), console: () => FAIT('saut') ? E.ouvrir('asteroides') : FAIT('fusibles') ? E.ouvrir('saut') : E.dire('La console est hors tension.'),
        cables: () => { if (!FAIT('fusibles')) return E.dire('Trop sombre pour lire cette affiche.'); const o = E.donnees('digicode').ordre; E.noter('cables', 'Plan des câbles de la passerelle (de haut en bas)', o.join(', ')); U.sound('pop'); E.dire(`Plan des câbles, de haut en bas : ${o.join(', ').toLowerCase()}. C’est noté dans le carnet de bord.`); },
        plante: 'Une plante en pot. Elle a l’air de mieux supporter la panne que nous.',
        'p-radar': porte('radar', () => FAIT('fusibles'), 'Pas de courant, la porte est bloquée.'), 'p-machines': porte('machines', () => FAIT('fusibles'), 'Pas de courant, la porte est bloquée.'),
        'p-coque': porte('coque', () => E.a('badge'), 'Il faut un badge pour entrer dans l’atelier. Il est sûrement dans les archives du poste radar.'), 'p-survie': porte('survie', () => FAIT('digicode'), 'Cette porte a besoin du réacteur. Il faut d’abord réparer la salle des machines.')
      },
      radar: { ...commun, antenne: O('antenne'), radar: O('radar'), casier: () => E.dire(FAIT('radar') ? 'Les archives sont vides maintenant.' : 'Les archives sont verrouillées par un mot de passe de cinq lettres.') },
      machines: { ...commun, allumage: O('allumage'), tuyaux: O('tuyaux'), digicode: O('digicode'), cuves: 'Trois réservoirs : rouge, bleu et vert. Leurs nombres servent au digicode du réacteur.' },
      coque: { ...commun, breche: () => E.ouvrir(!FAIT('cadre') ? 'cadre' : !FAIT('plaques') ? 'plaques' : 'bouclier'), barres: O('cadre'), plaques: O('plaques'), bouclier: O('bouclier') },
      survie: { ...commun, melange: O('melange'), journal: O('journal'), bouteilles: O('bouteilles') }
    },
    chapitres: [
      { num: 1, titre: 'Utiliser les nombres décimaux', lien: '../../index.html#/5e/ch01' }, { num: 2, titre: 'Utiliser les triangles', lien: '../../index.html#/5e/ch02' },
      { num: 3, titre: 'Calculer avec les nombres décimaux', lien: '../../index.html#/5e/ch03' }, { num: 4, titre: 'Traiter des données statistiques', lien: '../../index.html#/5e/ch04' }],
    rangs: [
      { si: b => b.reste > 0 && b.sol === 0 && b.err <= 4, nom: 'Commandant', mot: 'une mission presque parfaite, le vaisseau est à toi !' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Pilote', mot: 'le vaisseau est sauvé à temps, bravo !' },
      { si: () => true, nom: 'Mécano', mot: 'le vaisseau est réparé et tout l’équipage est sain et sauf.' }]
  });
})(window.MJ);
