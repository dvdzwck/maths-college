/* Cavale à la tour Obsidienne · 3e, période 2 (progression de David : novembre-décembre, chapitres 5 à 8).
   Une course-poursuite : sept lieux en ligne droite, jamais de retour en arrière, la meute de Brutus derrière (elle avance avec le chrono),
   et trois courses de calcul mental où l’on regagne du temps. Distributivité = ch. 5, trigonométrie = ch. 6, statistiques = ch. 7, repérage = ch. 8.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, frac = U.frac, ORDRE = E.ORDRE, NOMS = E.NOMS, C = E.COUL;
  E.bruits({ porte: 'cavale/porte.mp3', grille: 'cavale/grille.mp3', camera: 'cavale/camera.mp3', baie: 'cavale/baie.mp3', lasers: 'cavale/lasers.mp3', gardes: 'cavale/gardes.mp3', cable: 'cavale/cable.mp3', vent: 'cavale/vent.mp3', treuil: 'cavale/treuil.mp3', charge: 'cavale/charge.mp3', grue: 'cavale/grue.mp3', drone: 'cavale/drone.mp3', portique: 'cavale/portique.mp3', moteur: 'cavale/moteur.mp3', alarme: 'cavale/alarme.mp3', cours: 'cavale/cours.mp3', helico: 'cavale/helico.mp3', tyrolienne: 'cavale/tyrolienne.mp3', arrivee: 'cavale/arrivee.mp3', depart1: 'cavale/depart1.mp3', depart2: 'cavale/depart2.mp3', depart3: 'cavale/depart3.mp3', urgence: 'cavale/urgence.mp3', seme: 'cavale/seme.mp3', talons: 'cavale/talons.mp3', alerte: 'cavale/alerte.mp3' });
  /* Bande-son de film (outil : bande-son-cavale.py) : une ambiance par quartier, et chaque course en deux versions calées l’une sur l’autre, la seconde avec les cuivres */
  E.fonds({ casse: ['cavale/fond-casse.mp3', 35.55556, .34], hauteurs: ['cavale/fond-hauteurs.mp3', 31.30435, .36], docks: ['cavale/fond-docks.mp3', 30, .34], meute: ['cavale/fond-meute.mp3', 30.47619, .36],
    course1: ['cavale/course1.mp3', 24, .5], 'course1-fort': ['cavale/course1-fort.mp3', 24, .55], course2: ['cavale/course2.mp3', 22.32558, .5], 'course2-fort': ['cavale/course2-fort.mp3', 22.32558, .55], course3: ['cavale/course3.mp3', 14.4, .5], 'course3-fort': ['cavale/course3-fort.mp3', 14.4, .55] });
  let allure = ''; // '' hors course, sinon 'course' ou 'fort'
  const DEDANS = ['galerie', 'serveurs', 'ascenseur'], MER = ['port', 'quai', 'course3'];
  E.familles({ coffre: 'cavale/f-coffre.mp3', casse: 'cavale/f-casse.mp3', nuit: 'cavale/f-nuit.mp3', course: 'cavale/f-course.mp3' }, () => { const S = E.etat && E.etat(), l = S ? S.lieu : 'galerie'; return /course/.test(l) ? ['course'] : DEDANS.includes(l) ? ['coffre', 'casse'] : ['nuit', 'coffre']; });
  const div = (html, cl = '') => h('div', { class: cl, html });
  const V = s => `<i class="var">${s}</i>`, x = V('x'), s_ = n => n > 1 ? 's' : '', fr = E.fr;
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#7cc6ff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 2, ...o });
  const code = (...p) => h('div', { class: 'code' }, ...p.map(q => typeof q === 'string' ? h('span', { html: q }) : q.el));
  /* Vérifie des champs numériques : vides → rappel gratuit ; sinon chaque champ se colore */
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }; zone.append(bouton(texte, v)); E.entree(zone, v); };
  const somme = L => L.reduce((a, b) => a + b, 0), tri = L => [...L].sort((a, b) => a - b), etendue = L => Math.max(...L) - Math.min(...L);
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  /* « k(ax + b) » écrit sans 1 inutile */
  const ax = a => (a === 1 ? '' : a) + x;
  /* Des lignes de choix : [intitulé, options, bonne réponse] */
  const choix = ({ zone, etat, garder, ok, non }, lignes, bt, fin, aide) => {
    etat.c = etat.c || {}; const g = h('div', { class: 'choix-lignes' });
    const L = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { etat.c[i] = o; U.sound('pop'); garder(); peindre(); } })); g.append(h('div', {}, h('span', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => L.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(etat.c[i] === lignes[i][1][j])); })); peindre();
    zone.append(g, bouton(bt, () => { if (lignes.some((_, i) => !etat.c[i])) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => etat.c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) return ok(fin); f.forEach(i => { L[i][lignes[i][1].indexOf(etat.c[i])].classList.add('faux'); L[i][lignes[i][1].indexOf(etat.c[i])].setAttribute('aria-pressed', 'false'); delete etat.c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${aide}`); }));
  };

  /* ---------- Un pavé droit gradué, vu en perspective : x vers la droite, y vers le fond, z vers le haut ---------- */
  const AX = { x: '#ff9d8a', y: '#8fe0a8', z: '#8ec9ff' };
  const pave = ([L, P, H], { u = 74, grille = true } = {}) => {
    const cx = .52, cy = .36, m = 54, W = (L + P * cx) * u + 2 * m + 24, Ht = (H + P * cy) * u + 2 * m + 20, X = (a, b, c) => [m + (a + b * cx) * u, Ht - m - (c + b * cy) * u];
    const li = (p, q, c, w = 2.5, plus = '') => seg(X(...p).map(Math.round), X(...q).map(Math.round), c, w, plus), n = k => Array.from({ length: k + 1 }, (_, i) => i);
    let g = `<path d="M${X(0, 0, 0)}L${X(L, 0, 0)}L${X(L, P, 0)}L${X(0, P, 0)}Z" fill="#7cc6ff" opacity=".12"/>`;
    if (grille) g += n(L).map(i => li([i, 0, 0], [i, P, 0], '#5e7199', 1.5)).join('') + n(P).map(i => li([0, i, 0], [L, i, 0], '#5e7199', 1.5)).join('');
    [[[0, P, 0], [0, P, H]], [[0, P, H], [L, P, H]], [[L, P, 0], [L, P, H]], [[0, 0, H], [0, P, H]], [[0, 0, H], [L, 0, H]], [[L, 0, 0], [L, 0, H]], [[L, 0, H], [L, P, H]], [[L, 0, 0], [L, P, 0]], [[0, P, 0], [L, P, 0]]].forEach(([a, b]) => { g += li(a, b, '#9fb3d6', 2, 'opacity=".6"'); });
    g += li([0, 0, 0], [L + .35, 0, 0], AX.x, 6) + li([0, 0, 0], [0, P + .35, 0], AX.y, 6) + li([0, 0, 0], [0, 0, H + .3], AX.z, 6);
    const e = (p, t, c, dx, dy, s = 21) => tx(X(...p)[0] + dx, X(...p)[1] + dy, t, s, c);
    n(L).slice(1).forEach(i => { g += e([i, 0, 0], i, AX.x, 0, 26); }); n(H).slice(1).forEach(i => { g += e([0, 0, i], i, AX.z, -18, 7); }); n(P).slice(1).forEach(i => { g += `<circle cx="${X(0, i, 0)[0]}" cy="${X(0, i, 0)[1]}" r="4" fill="${AX.y}"/>` + e([0, i, 0], i, AX.y, -13, -6); });
    g += e([0, 0, 0], 'O', '#fff', -14, 24) + `<g font-style="italic">${e([L + .35, 0, 0], 'x', AX.x, 16, 7, 28) + e([0, P + .35, 0], 'y', AX.y, 8, -10, 28) + e([0, 0, H + .3], 'z', AX.z, 0, -10, 28)}</g>`;
    return { W, Ht, X, li, g, e };
  };
  /* Un point et son chemin depuis l’origine : x, puis y, puis z */
  const point = (p3, p, nom, c, chemin = true) => { const [a, b, z] = p, q = p3.X(...p); return (chemin ? p3.li([a, 0, 0], [a, b, 0], AX.y, 3.5, 'stroke-dasharray="8 7"') + p3.li([a, b, 0], [a, b, z], AX.z, 3.5, 'stroke-dasharray="8 7"') + `<circle cx="${p3.X(a, 0, 0)[0]}" cy="${p3.X(a, 0, 0)[1]}" r="5" fill="${AX.x}"/>` : p3.li([a, b, 0], [a, b, z], AX.z, 3.5, 'stroke-dasharray="8 7"') + `<circle cx="${p3.X(a, b, 0)[0]}" cy="${p3.X(a, b, 0)[1]}" r="5" fill="#fff" opacity=".8"/>`) + `<g class="pt3"><circle cx="${q[0]}" cy="${q[1]}" r="${chemin ? 12 : 17}" fill="${c}" stroke="#05070d" stroke-width="3"/>${chemin ? tx(q[0] + 22, q[1] - 10, nom, 28, '#fff') : tx(q[0], q[1] + 8, nom, 22, '#fff')}</g>`; };
  const triplet = (nom, cs) => h('span', { class: 'triplet' }, nom + ' (', cs[0].el, ' ; ', cs[1].el, ' ; ', cs[2].el, ')');
  const trois = nom => ['abscisse', 'ordonnée', 'altitude'].map(t => nb(`${t} de ${nom}`, { large: 1 }));
  const co = p => `(${p.join(' ; ')})`;
  const permute = (nom, p, cs) => cs.some((c, i) => !E.egal(c.v, p[i])) && String(cs.map(c => E.lire(c.v)).sort()) === String([...p].sort());

  /* ---------- Triangle rectangle : angle droit en bas à droite ou à gauche ---------- */
  const triangle = (S, A0, { droit = [430, 250], sommet = [70, 250], haut = [430, 60] } = {}, plus = '') => { const [K, B, A] = [droit, sommet, haut], s = K[0] > B[0] ? -1 : 1, ang = Math.atan2(K[1] - A[1], Math.abs(K[0] - B[0])), r = 74, fin = [B[0] - s * r * Math.cos(ang), B[1] - r * Math.sin(ang)];
    return `<path d="M${B}L${K}L${A}Z" fill="#e9b44c" opacity=".16"/>` + `<path d="M${K[0] + s * 24} ${K[1]}v-24h${-s * 24}" fill="none" stroke="#fff" stroke-width="3"/>` + `<path d="M${B[0] - s * r} ${B[1]}A${r} ${r} 0 0 ${s < 0 ? 0 : 1} ${fin[0].toFixed(1)} ${fin[1].toFixed(1)}" fill="none" stroke="#ff9d8a" stroke-width="5"/>` + seg(B, K) + seg(K, A) + seg(B, A, '#ffe3a0', 6) + tx(B[0] + s * 24, B[1] + 14, S[0], 30, '#ffe7a8') + tx(K[0] - s * 24, K[1] + 14, S[1], 30, '#ffe7a8') + tx(A[0] - s * 22, A[1] - 6, S[2], 30, '#ffe7a8') + (A0 ? tx(B[0] - s * 106, B[1] - 16, A0, 24, '#ffb9a8') : '') + plus; };

  /* Chaque question : [énoncé, bonne réponse, deux erreurs classiques] */
  const eq = n => `${n} = ?`;
  const QUESTIONS = {
    dev(R) { const k = R.ent(2, 6), a = R.ent(2, 8); return [eq(`${k}(${x} + ${a})`), `${k}${x} + ${k * a}`, `${k}${x} + ${a}`, k * a === k + a ? `${x} + ${k * a}` : `${k}${x} + ${k + a}`]; },
    dev2(R) { const a = R.ent(3, 9); return [eq(`${x}(${x} + ${a})`), `${x}² + ${a}${x}`, `${x}² + ${a}`, `2${x} + ${a}`]; },
    red(R) { const [a, b] = distincts(R, 2, 3, 7); return [eq(`${a}${x} + ${b}${x}`), `${a + b}${x}`, `${a * b}${x}`, `${a + b}${x}²`]; },
    double(R) { const [a, b] = distincts(R, 2, 2, 5), s = a + b, p = a * b; return [eq(`(${x} + ${a})(${x} + ${b})`), `${x}² + ${s}${x} + ${p}`, `${x}² + ${p}`, `${x}² + ${p}${x} + ${s}`]; },
    cent(R) { const k = R.ent(3, 8); return [eq(`${k} × 102`), String(k * 102), String(k * 100 + 2), String(k * 120)]; },
    moy(R) { const m = R.ent(6, 14), e = R.ent(1, 4); return [`Moyenne de ${R.melange([m - e, m, m + e]).join(' ; ')} ?`, String(m), String(3 * m), String(2 * e)].map((v, i, t) => i === 3 && v === t[1] ? String(m + 1) : v); },
    med(R) { let L; do L = distincts(R, 5, 3, 19); while (L[2] === tri(L)[2]); const T = tri(L); return [`Médiane de ${L.join(' ; ')} ?`, String(T[2]), String(L[2]), String(T.find(v => v !== T[2] && v !== L[2]))]; },
    eten(R) { let L; do L = distincts(R, 4, 5, 24); while (etendue(L) === Math.max(...L) || L.includes(etendue(L)) || Math.abs(L[3] - L[0]) === etendue(L)); return [`Étendue de ${L.join(' ; ')} ?`, String(etendue(L)), String(Math.max(...L)), String(Math.max(...L) + Math.min(...L))]; },
    cos(R) { const F = { cos: ['adjacent', 'hypoténuse'], sin: ['opposé', 'hypoténuse'], tan: ['opposé', 'adjacent'] }, n = R.un(['cos', 'sin', 'tan']), o = Object.keys(F).filter(k => k !== n); return [`${{ cos: 'Cosinus', sin: 'Sinus', tan: 'Tangente' }[n]} d’un angle = ?`, ...[n, ...o].map(k => frac(...F[k]))]; },
    hyp(R) { return R.un([['Dans un triangle rectangle, le plus long côté est…', 'l’hypoténuse', 'le côté opposé', 'le côté adjacent'], ['Le côté en face de l’angle droit est…', 'l’hypoténuse', 'le côté opposé', 'le côté adjacent'], ['Le côté en face de l’angle aigu étudié est…', 'le côté opposé', 'l’hypoténuse', 'le côté adjacent']]); },
    tiers(R) { const L = R.un([['On connaît l’hypoténuse, on cherche le côté opposé. On utilise…', 'le sinus', 'le cosinus', 'la tangente'], ['On connaît l’hypoténuse, on cherche le côté adjacent. On utilise…', 'le cosinus', 'le sinus', 'la tangente'], ['On connaît les côtés opposé et adjacent. On utilise…', 'la tangente', 'le sinus', 'le cosinus']]); return L; },
    fois(R) { const [n, k] = [R.un([20, 30, 50]), R.un([5, 6, 8])]; return [`Hypoténuse ${n} m et cosinus ${fr(k / 10)} : côté adjacent ?`, `${n * k / 10} m`, `${n * k} m`, `${n + k} m`]; },
    coord(R) { const p = distincts(R, 3, 1, 9), i = R.ent(0, 2), o = [0, 1, 2].filter(j => j !== i); return [`Point M (${p.join(' ; ')}) : quelle est son ${['abscisse', 'ordonnée', 'altitude'][i]} ?`, ...[i, ...o].map(j => String(p[j]))]; },
    angle(R) { const a = 5 * R.ent(4, 14); const b = a === 45 ? 40 : a; return [`Triangle rectangle : un angle aigu mesure ${b}°. L’autre ?`, `${90 - b}°`, `${180 - b}°`, `${100 - b}°`]; }
  };

  const ENIGMES = [
    /* ================= 1. La galerie ================= */
    {
      id: 'camera', ch: 7, titre: 'La caméra qui pivote', partie: 'Médiane et étendue',
      tirage: R => { let L; do L = distincts(R, 7, 4, 24); while (String(L) === String(tri(L)) || L[3] === tri(L)[3]); return { L, m: tri(L)[3], e: etendue(L) }; },
      consigne: 'Voici la durée de sept balayages de la caméra, en secondes. Range-les dans l’ordre croissant, puis trouve la médiane et l’étendue : la caméra se coupera.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.r = etat.r || []; const haut = h('div', { class: 'valeurs' }), bas = h('div', { class: 'valeurs rangees', 'aria-label': 'Valeurs rangées' }), suite = h('div', { class: 'zone' }), T = tri(d.L); let pose = false;
        const peindre = () => {
          haut.replaceChildren(...d.L.map(v => h('button', { class: 'tuile' + (etat.r.includes(v) ? ' pris' : ''), type: 'button', disabled: etat.r.includes(v) || null, onclick: () => { if (v !== T[etat.r.length]) return non(`Il reste une valeur plus petite que ${v}.`); etat.r.push(v); U.sound('pop'); garder(); peindre(); } }, String(v))));
          bas.replaceChildren(...(etat.r.length ? etat.r.map(v => h('span', { class: 'tuile ok' }, String(v))) : [h('span', { class: 'etapes' }, 'Touche les valeurs, de la plus petite à la plus grande.')]));
          if (etat.r.length === 7 && !pose) { pose = true; const cs = [nb('Médiane', { unite: 's' }), nb('Étendue', { unite: 's' })]; suite.append(h('div', { class: 'questions' }, h('p', {}, 'Médiane :', cs[0].el), h('p', {}, 'Étendue :', cs[1].el))); valider(suite, cs, [d.m, d.e], 'Couper la caméra', () => ok('Clic. L’écran de contrôle devient noir.'), r => non(!r[0] ? 'La médiane partage la série rangée en deux groupes de même effectif.' : 'L’étendue est la différence entre la plus grande et la plus petite valeur.')); E.typo(suite); }
        }; peindre(); zone.append(haut, bas, suite);
      },
      rappel: '<p>La <b>médiane</b> partage la série rangée en deux groupes de même effectif : autant de valeurs avant qu’après.</p><p>L’<b>étendue</b> est la différence entre la plus grande et la plus petite valeur.</p>',
      pouce: d => `<p>Série rangée : ${tri(d.L).join(' ; ')}. Il y a 7 valeurs : la médiane est la 4<sup>e</sup>.</p>`,
      solution: d => `<p>Série rangée : ${tri(d.L).join(' ; ')}. Médiane : <b>${d.m} s</b>. Étendue : ${Math.max(...d.L)} − ${Math.min(...d.L)} = <b>${d.e} s</b>.</p>`,
      victoire: 'Caméra coupée ! Brutus ne nous voit plus. Au clavier, maintenant.', apres: 'La caméra dort. Elle ne nous verra pas sortir.'
    },
    {
      id: 'grille', ch: 5, titre: 'Le code de la grille', partie: 'Simple distributivité',
      tirage: R => ({ k: R.ent(2, 5), a: R.ent(2, 4), b: R.ent(2, 9), k2: R.ent(3, 6), b2: R.ent(2, 7), b3: R.ent(3, 9), c3: R.ent(2, 4) }),
      consigne: 'Le clavier attend trois expressions développées. Complète avec les bons nombres.',
      rendu({ d, zone, ok, non }) {
        const c = Array.from({ length: 6 }, (_, i) => nb('Case ' + (i + 1))), vs = [d.k * d.a, d.k * d.b, d.k2, d.k2 * d.b2, d.c3, d.c3 * d.b3];
        zone.append(h('div', { class: 'egalites' }, code(`${d.k}(${ax(d.a)} + ${d.b}) =`, c[0], `${x} +`, c[1]), code(`${d.k2}(${x} − ${d.b2}) =`, c[2], `${x} −`, c[3]), code(`${ax(d.c3)}(${x} + ${d.b3}) =`, c[4], `${x}² +`, c[5], x)));
        valider(zone, c, vs, 'Entrer le code', () => ok('Code accepté : la grille se lève !'), r => non(!r[1] || !r[3] || !r[5] ? 'Le facteur multiplie chaque terme de la parenthèse, pas seulement le premier.' : 'Multiplie le facteur par le premier terme de la parenthèse.'));
      },
      rappel: `<p>${V('k')}(${V('a')} + ${V('b')}) = ${V('k')} × ${V('a')} + ${V('k')} × ${V('b')}</p><p>Exemple : 3(2${x} + 5) = 3 × 2${x} + 3 × 5 = 6${x} + 15.</p>`,
      pouce: d => `<p>Première ligne : ${d.k} × ${d.a}${x} et ${d.k} × ${d.b}. Troisième ligne : ${d.c3}${x} × ${x} = ${d.c3}${x}².</p>`,
      solution: d => `<p>${d.k}(${d.a}${x} + ${d.b}) = <b>${d.k * d.a}</b>${x} + <b>${d.k * d.b}</b><br>${d.k2}(${x} − ${d.b2}) = <b>${d.k2}</b>${x} − <b>${d.k2 * d.b2}</b><br>${d.c3}${x}(${x} + ${d.b3}) = <b>${d.c3}</b>${x}² + <b>${d.c3 * d.b3}</b>${x}</p>`,
      victoire: 'La grille se lève. Attention : elle retombera derrière nous !', apres: 'La grille est ouverte.'
    },
    /* ================= 2. Les serveurs ================= */
    {
      id: 'baie', ch: 8, titre: 'La carte des serveurs', partie: 'Lire des coordonnées dans un pavé droit',
      tirage: R => { let A, B; do { A = [R.ent(1, 5), R.ent(1, 3), R.ent(1, 3)]; B = [R.ent(1, 5), R.ent(1, 3), R.ent(1, 3)]; } while (new Set(A).size < 3 || new Set(B).size < 3 || Math.abs(A[0] + A[1] * .52 - B[0] - B[1] * .52) < 1.2 || A[0] === B[0]); return { A, B }; },
      consigne: 'Deux serveurs alimentent les lasers. Lis leurs coordonnées sur la carte 3D. L’unité est la case.',
      rendu({ d, zone, ok, non }) {
        const p = pave([5, 3, 3]), a = trois('A'), b = trois('B'); zone.append(div(svg(`0 0 ${p.W} ${p.Ht}`, p.g + point(p, d.A, 'A', '#d8323f') + point(p, d.B, 'B', '#c98a2b'), 'Pavé droit de 5 sur 3 sur 3 avec deux points A et B. On suit les pointillés : x vers la droite, puis y vers le fond, puis z vers le haut'), 'pave3d'), h('div', { class: 'triplets' }, triplet('A', a), triplet('B', b)));
        valider(zone, [...a, ...b], [...d.A, ...d.B], 'Pirater les serveurs', () => ok('Accès obtenu. Les lasers perdent leur source principale.'), () => non(permute('A', d.A, a) || permute('B', d.B, b) ? 'Les bons nombres, mais pas dans le bon ordre : abscisse, ordonnée, altitude.' : 'Pars de O et suis les pointillés : d’abord x, ensuite y, puis z.'));
      },
      rappel: `<p>Dans un pavé droit, un point est repéré par trois coordonnées, toujours dans cet ordre : (<b>abscisse</b> ; <b>ordonnée</b> ; <b>altitude</b>).</p><p>On part de O : on avance le long de ${V('x')}, puis de ${V('y')}, puis on monte le long de ${V('z')}.</p>`,
      pouce: d => `<p>Pour A : le pointillé vert part de l’axe ${V('x')} à la graduation ${d.A[0]}. C’est l’abscisse. Il avance ensuite de ${d.A[1]} vers le fond.</p>`,
      solution: d => `<p>A <b>${co(d.A)}</b> et B <b>${co(d.B)}</b>.</p>`,
      victoire: 'Je suis dans leur réseau ! Il reste un pare-feu sur les lasers.', apres: 'La carte des serveurs est piratée.'
    },
    {
      id: 'lasers', ch: 5, titre: 'Le mur de lasers', partie: 'Double distributivité et aires',
      besoin: () => FAIT('baie') ? null : 'Les lasers sont alimentés par deux serveurs. Il faut d’abord les trouver sur la carte 3D.',
      tirage: R => { const [a, b] = distincts(R, 2, 2, 7); return { a, b, m: R.melange([0, 1, 2, 3, 4, 5]) }; },
      consigne: d => h('span', { html: `Le mur de lasers a pour aire (${x} + ${d.a})(${x} + ${d.b}). Place l’aire de chaque zone, puis réduis. Deux étiquettes sont en trop.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const bons = [`${x}²`, `${d.b}${x}`, `${d.a}${x}`, String(d.a * d.b)], et = [...bons, `2${x}`, String(d.a + d.b)], et2 = d.m.map(i => et[i]); etat.r = etat.r || [null, null, null, null]; let main = null, pose = false;
        const cases = bons.map((_, i) => h('button', { class: 'logement', type: 'button', 'aria-label': 'Zone ' + (i + 1), onclick: () => { if (main == null) { if (etat.r[i]) { etat.r[i] = null; garder(); peindre(); } else E.dire('Choisis d’abord une étiquette.'); return; } etat.r = etat.r.map(v => v === main ? null : v); etat.r[i] = main; main = null; U.sound('pop'); garder(); peindre(); } }));
        const tu = et2.map(t => h('button', { class: 'tuile', type: 'button', html: t, onclick: () => { main = main === t ? null : t; U.sound('pop'); peindre(); } }));
        const sp = t => h('span', { html: t }), bas = h('div', { class: 'zone' }), l = h('div', { class: 'ligne' }, ...tu);
        const peindre = () => { cases.forEach((c, i) => { c.innerHTML = etat.r[i] || ''; c.classList.toggle('plein', !!etat.r[i]); }); tu.forEach((b, i) => { b.setAttribute('aria-pressed', String(main === et2[i])); b.classList.toggle('ok', etat.r.includes(et2[i])); }); };
        const reduire = () => { if (pose) return; pose = true; l.remove(); bt.remove(); cases.forEach(c => { c.disabled = true; }); const cs = [nb('Coefficient de x'), nb('Terme constant')]; bas.append(code(`(${x} + ${d.a})(${x} + ${d.b}) = ${x}² +`, cs[0], `${x} +`, cs[1])); valider(bas, cs, [d.a + d.b, d.a * d.b], 'Couper les lasers', () => ok('Extinction ! Le passage est libre.'), () => non(`Ajoute les deux termes en x : ${d.b} et ${d.a}.`)); };
        const bt = bouton('Vérifier les aires', () => { if (etat.r.some(v => !v)) return E.dire('Il reste une zone sans étiquette.'); const f = etat.r.map((v, i) => v !== bons[i] ? i : -1).filter(i => i >= 0); if (f.length) { f.forEach(i => { etat.r[i] = null; }); garder(); peindre(); return non('L’aire d’un rectangle, c’est longueur × largeur. Les étiquettes fausses sont retirées.'); } etat.ok = true; bien('Les quatre aires sont justes. Maintenant, réduis.'); reduire(); });
        zone.append(h('div', { class: 'aires' }, sp(''), sp(x), sp(String(d.b)), sp(x), cases[0], cases[1], sp(String(d.a)), cases[2], cases[3]), l, bt, bas); peindre(); if (etat.ok) reduire();
      },
      rappel: `<p>(${V('a')} + ${V('b')})(${V('c')} + ${V('d')}) = ${V('ac')} + ${V('ad')} + ${V('bc')} + ${V('bd')} : quatre produits, comme les quatre zones du rectangle.</p><p>Exemple : (${x} + 2)(${x} + 5) = ${x}² + 5${x} + 2${x} + 10 = ${x}² + 7${x} + 10.</p>`,
      pouce: d => `<p>La zone en haut à droite mesure ${x} sur ${d.b} : son aire est ${d.b}${x}. En bas à droite : ${d.a} sur ${d.b}.</p>`,
      solution: d => `<p>Ligne du haut : <b>${x}²</b> et <b>${d.b}${x}</b>. Ligne du bas : <b>${d.a}${x}</b> et <b>${d.a * d.b}</b>.<br>Total : ${x}² + <b>${d.a + d.b}</b>${x} + <b>${d.a * d.b}</b>.</p>`,
      victoire: 'Plus un seul rayon. Fonce vers l’ascenseur !', apres: 'Les lasers sont éteints.'
    },
    /* ================= 3. L’ascenseur ================= */
    {
      id: 'gardes', ch: 7, titre: 'Les rondes de garde', partie: 'Moyenne d’une série',
      tirage: R => { const [m1, m2] = distincts(R, 2, 6, 12), s = m => { let L; do { L = [0, 0, 0].map(() => m + R.ent(-4, 4)); L.push(4 * m - somme(L)); } while (L[3] < 2 || L[3] > 18 || new Set(L).size < 3); return L; }; return { A: s(m1), B: s(m2), m1, m2 }; },
      consigne: 'Rex et Molosse passent chacun leur tour. Voici la durée de leurs quatre dernières rondes, en minutes. Calcule les deux moyennes, puis passe derrière celui qui est le plus lent en moyenne.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const cs = [nb('Moyenne de Rex', { unite: 'min' }), nb('Moyenne de Molosse', { unite: 'min' })], bas = h('div', { class: 'zone' }), lent = d.m1 > d.m2 ? 'Rex' : 'Molosse'; let pose = false;
        const qui = () => { if (pose) return; pose = true; bt.remove(); bas.append(h('p', { class: 'etapes' }, 'Derrière qui passer ?'), h('div', { class: 'ligne' }, ...['Rex', 'Molosse'].map(n => h('button', { class: 'tuile', type: 'button', onclick: () => n === lent ? ok(`Bien vu : ${n} est le plus lent en moyenne.`) : non(`${n} revient trop vite : compare les deux moyennes.`) }, n)))); };
        const serie = (n, L, c) => h('div', { class: 'serie' }, h('b', {}, n), h('div', { class: 'nombres' }, L.join(' ; ')), h('div', { class: 'ligne' }, 'Moyenne :', c.el));
        const v = () => { const r = verifier(cs, [d.m1, d.m2]); if (!r) return; if (r.every(Boolean)) { etat.ok = true; garder(); bien('Les deux moyennes sont justes.'); qui(); } else non('Additionne les quatre durées, puis divise par 4.'); };
        const bt = bouton('Calculer', v); zone.append(h('div', { class: 'series' }, serie('Rex', d.A, cs[0]), serie('Molosse', d.B, cs[1])), bt, bas); E.entree(zone, v); if (etat.ok) { cs.forEach((c, i) => { c.i.value = [d.m1, d.m2][i]; c.marque(true); }); qui(); }
      },
      rappel: '<p>Moyenne = somme de toutes les valeurs ÷ nombre de valeurs.</p><p>Exemple : 5 ; 7 ; 9 ; 11 → 32 ÷ 4 = 8.</p>',
      pouce: d => `<p>Rex : ${d.A.join(' + ')} = ${somme(d.A)}. Divise par 4. Fais pareil pour Molosse.</p>`,
      solution: d => `<p>Rex : ${somme(d.A)} ÷ 4 = <b>${d.m1} min</b>. Molosse : ${somme(d.B)} ÷ 4 = <b>${d.m2} min</b>. Le plus lent : <b>${d.m1 > d.m2 ? 'Rex' : 'Molosse'}</b>.</p>`,
      victoire: 'Ils sont passés. Occupe-toi du câble, vite !', apres: 'Les gardes sont loin, pour l’instant.'
    },
    {
      id: 'cable', ch: 6, titre: 'Le câble de l’ascenseur', partie: 'Vocabulaire du triangle rectangle',
      tirage: R => { const S = R.un([['A', 'B', 'C'], ['R', 'S', 'T'], ['E', 'F', 'G'], ['K', 'L', 'M']]), q = R.un([0, 1, 2]); return { S, miroir: R.un([false, true]), q }; },
      consigne: d => `Le câble tendu forme un triangle ${d.S.join('')} rectangle en ${d.S[1]}. Pour l’angle marqué en ${d.S[0]}, donne le nom de chaque côté, puis choisis la bonne formule.`,
      rendu(ctx) {
        const { d } = ctx, [P0, K, A] = d.S, N = ['hypoténuse', 'côté opposé', 'côté adjacent'], F = ['cosinus', 'sinus', 'tangente'], g = d.miroir ? { droit: [90, 250], sommet: [450, 250], haut: [90, 60] } : undefined;
        const cas = [['le côté adjacent', 'l’hypoténuse', 'cosinus'], ['le côté opposé', 'l’hypoténuse', 'sinus'], ['le côté opposé', 'le côté adjacent', 'tangente']][d.q];
        ctx.zone.append(div(svg('10 10 520 280', triangle(d.S, '', g), `Triangle ${d.S.join('')} rectangle en ${K}, angle marqué en ${P0}`), 'pave3d'));
        choix(ctx, [[`[${P0}${A}]`, N, N[0]], [`[${K}${A}]`, N, N[1]], [`[${P0}${K}]`, N, N[2]], [`Formule avec ${cas[0]} et ${cas[1]}`, F, cas[2]]], 'Tendre le câble', 'Le câble tient ! La cabine remonte.', 'L’hypoténuse est en face de l’angle droit. Le côté opposé est en face de l’angle marqué.');
      },
      rappel: `<p>L’<b>hypoténuse</b> est en face de l’angle droit. Le côté <b>opposé</b> est en face de l’angle étudié. Le côté <b>adjacent</b> touche cet angle, sans être l’hypoténuse.</p><p>CAH – SOH – TOA : cos = ${frac('adjacent', 'hypoténuse')}, sin = ${frac('opposé', 'hypoténuse')}, tan = ${frac('opposé', 'adjacent')}.</p>`,
      pouce: d => `<p>L’angle droit est en ${d.S[1]} : l’hypoténuse est le côté qui ne contient pas ${d.S[1]}. L’angle marqué est en ${d.S[0]} : le côté opposé ne contient pas ${d.S[0]}.</p>`,
      solution: d => `<p>[${d.S[0]}${d.S[2]}] : <b>hypoténuse</b>. [${d.S[1]}${d.S[2]}] : <b>côté opposé</b>. [${d.S[0]}${d.S[1]}] : <b>côté adjacent</b>. Formule : <b>${['cosinus', 'sinus', 'tangente'][d.q]}</b>.</p>`,
      victoire: 'La cabine est bloquée en haut : la cage est libre. Les escaliers mènent au toit !', apres: 'Le câble est tendu, la cabine ne gêne plus.'
    },
    /* ================= 4. Le toit ================= */
    {
      id: 'vent', ch: 7, titre: 'Le vent au sommet', partie: 'Comparer des étendues',
      tirage: R => { const E3 = distincts(R, 3, 4, 20), S = E3.map(e => { const b = R.ent(18, 40), M = [b, b + e, b + R.ent(1, e - 1), b + R.ent(1, e - 1), b + R.ent(1, e - 1)]; return R.melange(M); }); return { S, E3 }; },
      consigne: 'La station météo donne la vitesse du vent, en km/h, à trois moments. Pour s’élancer, il faut le vent le plus régulier : calcule les étendues, puis choisis le bon moment.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const N = ['Moment 1', 'Moment 2', 'Moment 3'], cs = N.map(n => nb('Étendue, ' + n, { unite: 'km/h' })), bas = h('div', { class: 'zone' }), b0 = d.E3.indexOf(Math.min(...d.E3)); let pose = false;
        const quand = () => { if (pose) return; pose = true; bt.remove(); bas.append(h('p', { class: 'etapes' }, 'Quel moment choisir ?'), h('div', { class: 'ligne' }, ...N.map((n, i) => h('button', { class: 'tuile', type: 'button', onclick: () => i === b0 ? ok('C’est le vent le plus régulier. On y va !') : non('Une grande étendue veut dire que le vent change beaucoup.') }, n)))); };
        const v = () => { const r = verifier(cs, d.E3); if (!r) return; if (r.every(Boolean)) { etat.ok = true; garder(); bien('Les trois étendues sont justes.'); quand(); } else non('Étendue = plus grande valeur − plus petite valeur.'); };
        const bt = bouton('Vérifier', v); zone.append(h('div', { class: 'series' }, ...d.S.map((L, i) => h('div', { class: 'serie' }, h('b', {}, N[i]), h('div', { class: 'nombres' }, L.join(' ; ')), h('div', { class: 'ligne' }, 'Étendue :', cs[i].el)))), bt, bas); E.entree(zone, v); if (etat.ok) { cs.forEach((c, i) => { c.i.value = d.E3[i]; c.marque(true); }); quand(); }
      },
      rappel: '<p>Étendue = plus grande valeur − plus petite valeur.</p><p>Plus l’étendue est petite, plus la série est régulière.</p>',
      pouce: d => `<p>Moment 1 : la plus grande valeur est ${Math.max(...d.S[0])}, la plus petite est ${Math.min(...d.S[0])}.</p>`,
      solution: d => `<p>${d.S.map((L, i) => `Moment ${i + 1} : ${Math.max(...L)} − ${Math.min(...L)} = <b>${d.E3[i]} km/h</b>`).join('<br>')}<br>Le plus régulier : <b>moment ${d.E3.indexOf(Math.min(...d.E3)) + 1}</b>.</p>`,
      victoire: 'Le vent sera régulier. Règle le treuil, maintenant.', apres: 'La station météo annonce un vent régulier.'
    },
    {
      id: 'tyrolienne', ch: 6, titre: 'La tyrolienne', partie: 'Calculer une longueur',
      tirage: R => { const L = R.un([20, 30, 40, 50, 100, 200]), g = R.un([37, 53]); return { L, g, s: g === 37 ? .6 : .8, c: g === 37 ? .8 : .6 }; },
      consigne: d => h('span', { html: `Le câble [BA] mesure ${d.L} m et fait un angle de ${d.g}° avec l’horizontale. Calcule la hauteur de la descente AC et la distance BC. On donne : <b>sin ${d.g}° ≈ ${fr(d.s)}</b> et <b>cos ${d.g}° ≈ ${fr(d.c)}</b>.` }),
      rendu({ d, zone, ok, non }) {
        const g = d.g === 37 ? { droit: [430, 290], sommet: [70, 290], haut: [430, 20] } : { droit: [370, 300], sommet: [150, 300], haut: [370, 20] }, m = [(g.sommet[0] + g.haut[0]) / 2, (g.sommet[1] + g.haut[1]) / 2], cs = [nb('AC en mètres', { unite: 'm', large: 3 }), nb('BC en mètres', { unite: 'm', large: 3 })];
        zone.append(div(svg('20 -14 480 360', triangle(['B', 'C', 'A'], d.g + '°', g, tx(m[0] - 34, m[1] - 14, d.L + ' m', 27, '#ffe3a0') + tx(g.droit[0] + 28, 170, '?', 34, '#ff9db0') + tx((g.sommet[0] + g.droit[0]) / 2, g.droit[1] + 36, '?', 34, '#ff9db0')), `Triangle ABC rectangle en C, BA = ${d.L} m, angle en B de ${d.g}°`), 'pave3d'), h('div', { class: 'ligne code' }, h('span', { class: 'duo' }, 'AC ≈', cs[0].el), h('span', { class: 'duo' }, 'BC ≈', cs[1].el)));
        valider(zone, cs, [d.L * d.s, d.L * d.c], 'Régler le treuil', () => ok('Treuil réglé. Accroche-toi !'), () => non(E.egal(cs[0].v, d.L * d.c) ? 'Tu as échangé sinus et cosinus : [AC] est le côté opposé à l’angle B.' : 'Longueur cherchée = hypoténuse × sinus (côté opposé) ou × cosinus (côté adjacent).'));
      },
      rappel: `<p>sin B = ${frac('AC', 'BA')}, donc AC = BA × sin B.</p><p>cos B = ${frac('BC', 'BA')}, donc BC = BA × cos B.</p>`,
      pouce: d => `<p>[BA] est l’hypoténuse. AC ≈ ${d.L} × ${fr(d.s)}. Pour t’aider : ${d.L} × ${d.s * 10} = ${Math.round(d.L * d.s * 10)}, puis divise par 10.</p>`,
      solution: d => `<p>AC ≈ ${d.L} × ${fr(d.s)} = <b>${fr(Math.round(d.L * d.s))} m</b>. BC ≈ ${d.L} × ${fr(d.c)} = <b>${fr(Math.round(d.L * d.c))} m</b>.</p>`,
      victoire: 'Le câble est prêt. L’hélicoptère revient : saute !', apres: 'Le treuil est réglé.'
    },
    /* ================= 5. Le chantier ================= */
    {
      id: 'charge', ch: 5, titre: 'Le monte-charge', partie: 'Calculer de tête avec la distributivité',
      tirage: R => { const k3 = R.ent(3, 9), u = R.ent(11, 17); return { k: R.ent(3, 9), p: R.ent(2, 5), k2: R.ent(3, 9), k3, u, v: 20 - u }; },
      consigne: 'Le monte-charge démarre si on lui donne trois masses exactes, en kilogrammes. Pas de calculatrice : utilise la distributivité.',
      rendu({ d, zone, ok, non }) {
        const c = Array.from({ length: 6 }, (_, i) => nb('Case ' + (i + 1), { large: i % 2 ? 3 : 2 })), vs = [d.k * d.p, d.k * (100 + d.p), d.k2, d.k2 * 99, 20, d.k3 * 20];
        zone.append(h('div', { class: 'egalites' }, code(`${d.k} × ${100 + d.p} = ${d.k * 100} +`, c[0], '=', c[1]), code(`${d.k2} × 99 = ${d.k2 * 100} −`, c[2], '=', c[3]), code(`${d.k3} × ${d.u} + ${d.k3} × ${d.v} = ${d.k3} ×`, c[4], '=', c[5])));
        valider(zone, c, vs, 'Démarrer', () => ok('Les trois masses sont exactes : la plateforme monte.'), r => non(!r[0] || !r[1] ? `${100 + d.p} = 100 + ${d.p} : multiplie aussi ${d.p} par ${d.k}.` : !r[2] || !r[3] ? '99 = 100 − 1 : combien faut-il enlever ?' : `${d.k3} est le facteur commun : ajoute ${d.u} et ${d.v}.`));
      },
      rappel: '<p>4 × 103 = 4 × (100 + 3) = 400 + 12 = 412.</p><p>4 × 99 = 4 × (100 − 1) = 400 − 4 = 396.</p><p>4 × 13 + 4 × 7 = 4 × (13 + 7) = 4 × 20 = 80.</p>',
      pouce: d => `<p>${d.k} × ${100 + d.p} = ${d.k} × 100 + ${d.k} × ${d.p}. ${d.k2} × 99 = ${d.k2} × 100 − ${d.k2} × 1.</p>`,
      solution: d => `<p>${d.k * 100} + <b>${d.k * d.p}</b> = <b>${d.k * (100 + d.p)}</b><br>${d.k2 * 100} − <b>${d.k2}</b> = <b>${d.k2 * 99}</b><br>${d.k3} × <b>20</b> = <b>${d.k3 * 20}</b></p>`,
      victoire: 'La plateforme monte. À la cabine de la grue !', apres: 'Le monte-charge fonctionne.'
    },
    {
      id: 'grue', ch: 6, titre: 'La flèche de la grue', partie: 'Calculer un angle',
      besoin: () => FAIT('charge') ? null : 'La cabine de la grue est tout en haut. Il faut d’abord faire démarrer le monte-charge.',
      tirage: R => { const L = R.un([10, 20, 50]), c = R.un([.5, .6, .8]); return { L, c, D: Math.round(L * c), a: { .5: 60, .6: 53, .8: 37 }[c] }; },
      consigne: d => `La flèche [GF] de la grue mesure ${d.L} m. Le bateau est à une distance horizontale GH de ${d.D} m. Calcule le cosinus de l’angle G, puis incline la flèche.`,
      rendu({ d, zone, etat, ok, non, garder }) {
        const TAB = [[20, .94], [30, .87], [37, .8], [45, .71], [53, .6], [60, .5], [70, .34]], G = [70, 270], Lg = 250; let i = etat.i ?? 0; const c = nb('Cosinus de l’angle G', { large: 3 }), ec = h('b', { class: 'code' });
        const f = div(svg('30 -10 420 320', `<path d="M40 270H440" stroke="#5e7199" stroke-width="3"/><path d="M52 270h36v36h-36z" fill="#f0b429" stroke="#05070d" stroke-width="4"/><g class="fleche-grue" style="transform-origin:${G[0]}px ${G[1]}px">${seg(G, [G[0] + Lg, G[1]], '#f0b429', 13)}${seg(G, [G[0] + Lg, G[1]], '#7a4a08', 4, 'stroke-dasharray="4 16"')}</g><g class="mobile"></g>`, `La flèche de la grue, longue de ${d.L} m, au-dessus d’une ligne horizontale`), 'bras-ligne');
        const cur = h('input', { type: 'range', min: 0, max: 6, step: 1, value: i, 'aria-label': 'Angle de la flèche', oninput: () => { i = etat.i = +cur.value; garder(); peindre(); } });
        const peindre = () => { const a = TAB[i][0], r = a * Math.PI / 180, F = [G[0] + Lg * Math.cos(r), G[1] - Lg * Math.sin(r)]; f.querySelector('.fleche-grue').style.transform = `rotate(${-a}deg)`; f.querySelector('.mobile').innerHTML = seg(F, [F[0], 270], '#8ec9ff', 4, 'stroke-dasharray="9 8"') + `<path d="M${G[0] + 62} 270A62 62 0 0 0 ${G[0] + 62 * Math.cos(r)} ${270 - 62 * Math.sin(r)}" fill="none" stroke="#ff9d8a" stroke-width="5"/>` + tx(G[0] - 22, 262, 'G', 28, '#ffe7a8') + tx(F[0] + 20, F[1] - 4, 'F', 28, '#ffe7a8') + tx(F[0] + 6, 300, 'H', 28, '#ffe7a8') + tx((G[0] + F[0]) / 2 - 34, (270 + F[1]) / 2 - 8, d.L + ' m', 24, '#ffe3a0'); ec.textContent = a + '°'; cur.setAttribute('aria-valuetext', a + ' degrés'); }; peindre();
        zone.append(f, h('div', { class: 'ligne code' }, h('span', { html: `cos G = ${frac('GH', 'GF')} = ${frac(d.D, d.L)} =` }), c.el), h('div', { class: 'defile', html: `<table><tr><th>angle</th>${TAB.map(t => `<td>${t[0]}°</td>`).join('')}</tr><tr><th>cosinus (environ)</th>${TAB.map(t => `<td>${fr(t[1])}</td>`).join('')}</tr></table>` }), h('div', { class: 'ligne bras-ligne' }, h('span', {}, 'Angle de la flèche :'), ec), h('div', { class: 'bras-ligne' }, cur), bouton('Bouger la flèche', () => { const r = verifier([c], [d.c]); if (!r) return; if (!r[0]) return non(`Divise la distance GH par la longueur GF : ${d.D} ÷ ${d.L}.`); TAB[i][0] === d.a ? ok('La flèche est juste au-dessus du quai.') : non(`Cherche dans le tableau l’angle dont le cosinus est ${fr(d.c)}.`); }));
      },
      rappel: `<p>cos G = ${frac('côté adjacent', 'hypoténuse')}. Quand on connaît le cosinus, on retrouve l’angle avec un tableau, ou avec la touche arccos de la calculatrice.</p>`,
      pouce: d => `<p>cos G = ${frac(d.D, d.L)}. ${d.L === 10 ? 'Diviser par 10, c’est décaler la virgule.' : `Multiplie le haut et le bas par ${100 / d.L} pour obtenir un dénominateur égal à 100.`}</p>`,
      solution: d => `<p>cos G = ${d.D} ÷ ${d.L} = <b>${fr(d.c)}</b>, donc l’angle mesure environ <b>${d.a}°</b>.</p>`,
      victoire: 'Attrape le crochet, la grue nous dépose au port !', apres: 'La flèche est bien inclinée.'
    },
    /* ================= 6. Le port ================= */
    {
      id: 'drone', ch: 8, titre: 'Le drone de repérage', partie: 'Trouver un point par ses coordonnées',
      tirage: R => { const T = R.un([[1, 2, 3], [1, 2, 4], [1, 3, 4], [2, 3, 4]].slice(0, 1)), [a, b, c] = T, X = p => [p[0] + p[1] * .52, p[2] + p[1] * .36], loin = (p, q) => Math.hypot(X(p)[0] - X(q)[0], X(p)[1] - X(q)[1]) > .62; const P = R.melange([[a, b, c], [a, c, b], [b, a, c], [b, c, a], [c, a, b], [c, b, a], [4, 1, 2], [4, 3, 1], [4, 2, 3]]), S = []; P.forEach(p => { if (S.length < 6 && S.every(q => loin(p, q))) S.push(p); }); const N = R.melange(['A', 'B', 'C', 'D', 'E', 'F']).slice(0, S.length), i = R.melange(S.map((_, k) => k)); return { S, N, but: i.slice(0, 3) }; },
      consigne: 'Le bateau attend derrière trois conteneurs à ouvrir. Le drone donne leurs coordonnées, l’une après l’autre : touche chaque fois le bon conteneur.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; const p = pave([4, 3, 3], { u: 84 }), titre = h('p', { class: 'code' }), f = div(svg(`0 0 ${p.W} ${p.Ht}`, p.g + [...d.S.keys()].sort((a, b) => d.S[b][1] - d.S[a][1]).map(i => `<g class="boite" data-i="${i}" role="button" tabindex="0" aria-label="Conteneur ${d.N[i]}">${point(p, d.S[i], d.N[i], ['#b5432e', '#2f6f9e', '#6a4aa0', '#a06a1c', '#8a2f5e', '#3b5a78'][i], false)}</g>`).join(''), 'Pavé droit gradué de 4 sur 3 sur 3 avec des conteneurs. Un pointillé relie chaque conteneur au sol'), 'pave3d');
        const peindre = () => { titre.textContent = `Conteneur ${etat.n + 1} sur 3 : ${co(d.S[d.but[etat.n]])}`; f.querySelectorAll('.boite').forEach(b => b.classList.toggle('bonne', d.but.slice(0, etat.n).includes(+b.dataset.i))); };
        const choisir = i => { const b = d.S[d.but[etat.n]], q = d.S[i]; if (d.but.slice(0, etat.n).includes(i)) return; if (i !== d.but[etat.n]) return non(q[2] !== b[2] ? `L’altitude est le dernier nombre : cherche un conteneur à la hauteur ${b[2]}.` : `Regarde le pied du pointillé, au sol : il doit être à ${b[0]} sur l’axe x et à ${b[1]} sur l’axe y.`); etat.n++; garder(); if (etat.n === 3) { etat.n = 2; f.querySelector(`[data-i="${i}"]`).classList.add('bonne'); return ok('Les trois conteneurs sont ouverts. Le passage est là !'); } bien('Oui, c’est bien lui.'); peindre(); };
        f.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) choisir(+b.dataset.i); }); f.addEventListener('keydown', e => { const b = e.target.closest('[data-i]'); if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choisir(+b.dataset.i); } });
        zone.append(titre, f); peindre();
      },
      rappel: `<p>(abscisse ; ordonnée ; altitude), toujours dans cet ordre. Le point (3 ; 1 ; 2) est à 3 sur l’axe ${V('x')}, à 1 sur l’axe ${V('y')}, et à une hauteur de 2.</p><p>Il est différent du point (1 ; 3 ; 2).</p>`,
      pouce: d => { const b = d.S[d.but[0]]; return `<p>Pour ${co(b)} : trouve sur le sol le croisement de ${b[0]} (axe ${V('x')}) et ${b[1]} (axe ${V('y')}). Monte ensuite de ${b[2]}.</p>`; },
      solution: d => `<p>${d.but.map(i => `${co(d.S[i])} : conteneur <b>${d.N[i]}</b>`).join('<br>')}</p>`,
      victoire: 'Trois conteneurs ouverts ! Le dernier bloque l’allée : il faut le soulever.', apres: 'Le drone s’est posé.'
    },
    {
      id: 'portique', ch: 8, titre: 'Le portique de levage', partie: 'Sommets, milieux et centre d’un pavé droit',
      tirage: R => { let L, P, H; do { L = 2 * R.ent(2, 3); P = 2 * R.ent(1, 2); H = 2 * R.ent(1, 2); } while (L === P && P === H); return { D: [L, P, H] }; },
      consigne: d => `Le conteneur est un pavé droit de ${d.D[0]} m de long, ${d.D[1]} m de profondeur et ${d.D[2]} m de haut. L’unité est le mètre. Donne les coordonnées du sommet S, du centre T du toit et du centre K du conteneur.`,
      rendu({ d, zone, ok, non }) {
        const [L, P, H] = d.D, p = pave(d.D, { u: 56, grille: false }), pts = [[L, P, H], [L / 2, P / 2, H], [L / 2, P / 2, H / 2]], cs = ['S', 'T', 'K'].map(trois);
        const o = p.li([0, 0, H], [L, P, H], '#ffe3a0', 2.5, 'stroke-dasharray="6 7"') + p.li([L, 0, H], [0, P, H], '#ffe3a0', 2.5, 'stroke-dasharray="6 7"') + p.li([L / 2, P / 2, 0], [L / 2, P / 2, H], '#8ec9ff', 2.5, 'stroke-dasharray="6 7"'), r = pts.map((q, i) => { const [a, b] = p.X(...q); return `<circle cx="${a}" cy="${b}" r="9" fill="${['#d8323f', '#e9b44c', '#4fe08f'][i]}" stroke="#05070d" stroke-width="3"/>` + tx(a + 22, b + (i ? 8 : -8), 'STK'[i], 28); }).join('');
        zone.append(div(svg(`0 0 ${p.W + 20} ${p.Ht}`, `<path d="M${p.X(0, 0, 0)}L${p.X(L, 0, 0)}L${p.X(L, 0, H)}L${p.X(0, 0, H)}Z" fill="#b5432e" opacity=".32"/><path d="M${p.X(0, 0, H)}L${p.X(L, 0, H)}L${p.X(L, P, H)}L${p.X(0, P, H)}Z" fill="#b5432e" opacity=".5"/>` + p.g + o + r, `Pavé droit de ${L} sur ${P} sur ${H}. S est le sommet en haut, au fond, à droite. T est le centre du toit. K est le centre du pavé`), 'pave3d'), h('div', { class: 'triplets' }, ...cs.map((c, i) => triplet('STK'[i], c))));
        valider(zone, cs.flat(), pts.flat(), 'Accrocher', () => ok('Le crochet est au bon endroit : le conteneur se soulève.'), r => non(r.slice(0, 3).includes(false) ? 'S est le sommet le plus loin de O : ses coordonnées sont les trois dimensions.' : r.slice(3, 6).includes(false) ? 'T est au milieu du toit : la moitié de la longueur, la moitié de la profondeur, et toute la hauteur.' : 'K est au centre : la moitié de chaque dimension.'));
      },
      rappel: '<p>Les coordonnées du sommet opposé à l’origine sont les trois dimensions du pavé droit.</p><p>Au milieu d’une longueur, on prend la moitié. Le centre du pavé droit (6 ; 4 ; 2) est (3 ; 2 ; 1).</p>',
      pouce: d => `<p>S ${co(d.D)}. Pour T, garde l’altitude ${d.D[2]} et prends la moitié des deux autres nombres.</p>`,
      solution: d => { const [L, P, H] = d.D; return `<p>S <b>${co([L, P, H])}</b>, T <b>${co([L / 2, P / 2, H])}</b>, K <b>${co([L / 2, P / 2, H / 2])}</b>.</p>`; },
      victoire: 'Le conteneur est en l’air. File au quai, je t’attends à bord !', apres: 'Le portique tient le dernier conteneur.'
    },
    /* ================= 7. Le quai ================= */
    {
      id: 'moteur', ch: 5, titre: 'Le moteur de la vedette', partie: 'Double distributivité : développer et réduire',
      tirage: R => ({ a: R.ent(2, 3), b: R.ent(1, 5), c: R.ent(2, 5) }),
      consigne: 'Le moteur demande un code : développe, puis réduis. Quatre produits, sans en oublier un seul !',
      rendu({ d, zone, ok, non }) {
        const { a, b, c } = d, f = Array.from({ length: 7 }, (_, i) => nb('Case ' + (i + 1))), vs = [a, a * c, b, b * c, a, a * c + b, b * c];
        zone.append(h('div', { class: 'egalites' }, code(`(${ax(a)} + ${b})(${x} + ${c}) =`), code('=', f[0], `${x}² +`, f[1], `${x} +`, f[2], `${x} +`, f[3]), code('=', f[4], `${x}² +`, f[5], `${x} +`, f[6])));
        const v = () => { if (f.some(z => !z.v.trim())) return E.dire('Il reste une case vide.'); const n = f.map(z => E.lire(z.v)), ech = n[1] === b && n[2] === a * c, w = ech ? [a, b, a * c, ...vs.slice(3)] : vs, r = f.map((z, i) => { const o = n[i] === w[i]; z.marque(o); return o; }); r.every(Boolean) ? ok('Le moteur rugit. Larguez les amarres !') : non(r.slice(0, 4).includes(false) ? `Calcule un par un : ${a}x × x, ${a}x × ${c}, ${b} × x, puis ${b} × ${c}.`.replace(/x(?= )/g, '_x_').replace(/x,/g, '_x_,') : 'Réduis : ajoute seulement les deux termes en _x_.'); };
        zone.append(bouton('Démarrer le moteur', v)); E.entree(zone, v);
      },
      rappel: `<p>(${V('a')} + ${V('b')})(${V('c')} + ${V('d')}) = ${V('ac')} + ${V('ad')} + ${V('bc')} + ${V('bd')}</p><p>Exemple : (2${x} + 3)(${x} + 4) = 2${x}² + 8${x} + 3${x} + 12 = 2${x}² + 11${x} + 12.</p>`,
      pouce: ({ a, b, c }) => `<p>${a}${x} × ${x} = ${a}${x}². ${a}${x} × ${c} = ${a * c}${x}. Il reste ${b} × ${x} et ${b} × ${c}.</p>`,
      solution: ({ a, b, c }) => `<p>(${a}${x} + ${b})(${x} + ${c}) = <b>${a}</b>${x}² + <b>${a * c}</b>${x} + <b>${b}</b>${x} + <b>${b * c}</b> = <b>${a}</b>${x}² + <b>${a * c + b}</b>${x} + <b>${b * c}</b></p>`,
      victoire: 'Le moteur tourne. Monte à bord !', apres: 'Le moteur ronronne.'
    },
    /* ================= Les trois courses : calcul mental ================= */
    ...[['course1', 'La course dans les escaliers', ['dev', 'dev2', 'red', 'moy', 'med', 'eten', 'cent']], ['course2', 'La course sur les toits', ['cos', 'hyp', 'tiers', 'fois', 'coord', 'coord', 'angle']], ['course3', 'La course en mer', ['double', 'dev', 'cos', 'coord', 'eten', 'fois', 'red']]].map(([id, titre, G]) => ({
      id, titre, partie: 'Course de calcul mental', tirage: R => G.slice(0, 7).map(g => QUESTIONS[g](R)).map(([q, bon, ...faux]) => ({ q, bon, L: R.melange([bon, ...faux]) })), solution: d => `<p>${d.map(q => `${q.q} <b>${q.bon}</b>`).join('<br>')}</p>`, consigne: '', rendu() {}, rappel: '', pouce: () => ''
    }))
  ];

  /* ---------- La piste : où est Nox, où est la meute ---------- */
  const reel = l => ORDRE.indexOf(l), REST = l => E.RESTE[l] || [];
  const placeNox = S => { const r = REST(S.lieu); return reel(S.lieu) + (r.length ? r.filter(e => S.faits[e]).length / (r.length + 1) : .4); };
  const placeMeute = S => -2.5 + (1 - S.reste / 1800) * 11.5;
  const prevenu = {};
  const piste = (el, S) => {
    const n = placeNox(S), m = Math.min(placeMeute(S), n - .12), fin = ORDRE.length, pc = v => Math.max(0, Math.min(100, (v + 1) / (fin + 1) * 100)) + '%', proche = Math.max(0, Math.min(1, 1 - (n - m) / 3));
    if (!el.querySelector('.rail')) { el.className = 'pieces piste'; el.setAttribute('role', 'img'); el.replaceChildren(h('div', { class: 'rail' }, h('i')), ...ORDRE.map((l, i) => h('span', { class: 'etape', title: NOMS[l], style: `left:${pc(i)}` })), h('img', { class: 'p-meute', src: E.IMG.chien, alt: '' }), h('img', { class: 'p-nox', src: E.IMG['nox-course'], alt: '', style: 'transform:translate(-50%,-50%) scaleX(-1)' })); }
    el.querySelector('.rail i').style.width = pc(n); el.querySelector('.p-nox').style.left = pc(n); el.querySelector('.p-meute').style.left = pc(m); el.querySelectorAll('.etape').forEach((e, i) => e.classList.toggle('faite', i <= n));
    el.setAttribute('aria-label', `Lieu ${reel(S.lieu) + 1} sur ${fin}. La meute est ${proche > .8 ? 'à la porte' : proche > .5 ? 'proche' : 'encore loin'}.`);
    document.body.style.setProperty('--proche', proche.toFixed(2)); document.body.style.setProperty('--retard', Math.round(-420 + proche * 330));
    if (proche > .8 && !prevenu[S.lieu] && REST(S.lieu).length && S.joue > 5) { prevenu[S.lieu] = 1; E.dire('Je les entends gratter à la porte. Dépêche-toi !'); }
  };

  /* ---------- Une course : sept questions, trois réponses, quinze secondes chacune ---------- */
  const SUIVANT = l => ORDRE[reel(l) + 1];
  let horloge = 0;
  const course = id => {
    clearInterval(horloge); document.querySelectorAll('.course').forEach(c => c.remove());
    const Q = E.donnees(id), box = h('div', { class: 'course' }), pan = h('div', { class: 'panneau', role: 'group', 'aria-label': 'Course' }), S = E.etat(), scene = document.querySelector('.scene'); let i = 0, justes = 0; if (!scene) return;
    box.append(pan); scene.after(box); scene.classList.add('arrete'); const vivant = () => box.isConnected && E.etat() === S;
    const MOT = { course1: 'Deux étages à grimper, et la meute dans l’escalier !', course2: 'De toit en toit, sous le projecteur de l’hélicoptère !', course3: 'Brutus a pris un bateau. Sème-le avant la pleine mer !' }[id];
    pan.append(h('p', { class: 'q' }, MOT), h('p', { class: 'suite' }, 'Sept questions, trois réponses, 15 secondes chacune. Une bonne réponse fait gagner 10 s, une erreur en coûte 10.'), bouton('Courir !', () => { scene.classList.remove('arrete'); E.bruitage('depart' + id.slice(-1)); allure = 'course'; E.changerFamille(id); E.ambiance(); poser(); }));
    E.typo(pan); allure = ''; E.ambiance(); if (!window.PAQUET) ['', '-fort'].forEach(v => fetch(`../../sons/cavale/${id}${v}.mp3`).catch(() => {})); // la musique de la course est prête au départ
    const saut = ok => { const g = document.querySelector('.scene .saut'); if (g && !matchMedia('(prefers-reduced-motion: reduce)').matches) g.animate(ok ? [{ transform: 'none' }, { transform: 'translate(40px,-150px) rotate(-8deg)', offset: .45 }, { transform: 'none' }] : [{ transform: 'none' }, { transform: 'translate(-90px,10px) rotate(16deg)', offset: .3 }, { transform: 'translate(-60px,0) rotate(-6deg)', offset: .6 }, { transform: 'none' }], { duration: ok ? 750 : 950, easing: 'ease-in-out' }); };
    const poser = () => {
      const q = Q[i], t0 = Date.now(), barre = h('i'), b = q.L.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => rep(o) })); let clos = false;
      pan.replaceChildren(h('div', { class: 'temps' }, barre), h('p', { class: 'suite' }, `Question ${i + 1} sur ${Q.length}`), h('div', { class: 'q', html: q.q.replace(/^(.*)$/, '<span>$1</span>') }), h('div', { class: 'choix' }, ...b)); E.typo(pan); let passe = 0; if (i >= 4) { allure = 'fort'; E.ambiance(); }
      const rep = o => {
        if (clos) return; clos = true; clearInterval(horloge); if (passe >= 10000) E.silence(); const ok = o === q.bon; if (i < 4) { allure = ok ? 'course' : 'fort'; E.ambiance(); } b.forEach((e, j) => { e.disabled = true; if (q.L[j] === q.bon) e.classList.add('bon'); else if (q.L[j] === o) e.classList.add('mauvais'); });
        saut(ok); if (ok) { justes++; U.sound('good'); E.regagner(10); } else { S.erreurs[id] = (S.erreurs[id] || 0) + 1; U.sound('bad'); E.perdre(10); }
        E.dire(ok ? ['Oui !', 'Bien joué !', 'Exact, continue !', 'Parfait !'][i % 4] : o == null ? 'Trop tard ! La bonne réponse est en vert.' : 'Aïe ! La bonne réponse est en vert.');
        setTimeout(() => { if (!vivant()) return; i++; if (i < Q.length) return poser(); fin(); }, ok ? 900 : 2300);
      };
      clearInterval(horloge); horloge = setInterval(() => { if (!vivant()) return clearInterval(horloge); if (document.hidden) return; passe += 100; barre.style.transform = `scaleX(${Math.max(0, 1 - passe / 15000)})`; if (passe === 10000) E.bruitage('urgence'); if (passe >= 15000) rep(null); }, 100);
    };
    const fin = () => { E.marquer(id); allure = 'fini'; E.ambiance(); E.bruitage(justes >= 4 ? 'seme' : 'talons'); scene.classList.add('arrete'); pan.replaceChildren(h('p', { class: 'q' }, `${justes} bonne${s_(justes)} réponse${s_(justes)} sur ${Q.length} !`), h('p', { class: 'suite' }, justes >= 6 ? 'Quelle course ! La meute est loin derrière.' : justes >= 4 ? 'On garde un peu d’avance.' : 'C’était juste, mais on est encore devant.'), bouton('Continuer', () => { box.remove(); if (id === 'course3') return E.cine({ id: 'arrivee' }).then(E.gagner); passer(id); })); E.typo(pan); pan.querySelector('.btn').focus(); };
  };
  ['course1', 'course2', 'course3'].forEach(id => { const d = E.DECORS[id]; E.DECORS[id] = () => { setTimeout(() => { if (E.etat().lieu === id && !document.querySelector('.course') && document.body.classList.contains('jeu')) course(id); }, 0); return d(); }; });
  const passer = l => { E.finMusique(); allure = ''; const s = SUIVANT(l); E.aller(s, true); E.changerFamille(); E.ambiance(); E.bruitage({ course2: 'helico', course3: 'moteur' }[s] || 'porte'); E.dire(LIEUX[s][1]()); };
  const sortir = l => async () => {
    const r = REST(l).filter(e => !FAIT(e)); if (r.length) { U.sound('bad'); return E.dire(`Pas encore : ${r.map(e => A_FAIRE[e]).join(' et ')}.`); }
    E.finMusique(); await E.cine({ id: 'sortie-' + l }); passer(l);
  };
  const A_FAIRE = { camera: 'la caméra nous filme', grille: 'la grille est fermée', baie: 'les serveurs alimentent les lasers', lasers: 'les lasers barrent le passage', gardes: 'les gardes font leur ronde', cable: 'la cabine de l’ascenseur bloque la cage', vent: 'on ne sait pas si le vent est régulier', tyrolienne: 'le treuil n’est pas réglé', charge: 'le monte-charge est à l’arrêt', grue: 'la flèche de la grue est mal inclinée', drone: 'le drone n’a pas trouvé le passage', portique: 'un conteneur bouche l’allée', moteur: 'le moteur est coupé' };

  /* ---------- Le piano à queue : il joue vraiment (Beethoven, 1801) ---------- */
  const piano = () => {
    if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter le piano.');
    E.silence(); E.dire(E.musique('piano', 'cavale/clair-de-lune.mp3') ? 'Beethoven, « Sonate au clair de lune », 1801. Touche encore le piano pour l’arrêter.' : 'Le silence revient. Enfin, à part l’alarme.');
  };

  /* ---------- Fiches : savants, œuvres, inventions et bâtiments ---------- */
  const FICHES = {
    descartes: ['René Descartes', '1596 – 1650 · philosophe et mathématicien français', 'descartes', 'En 1637, il explique comment repérer un point par des nombres et décrire une courbe par une équation. C’est de lui que vient le mot « cartésien ». Il répand aussi l’habitude de noter l’inconnue _x_ et d’écrire les puissances en exposant.', 'Repérage dans l’espace et calcul littéral'],
    regiomontanus: ['Regiomontanus', '1436 – 1476 · astronome et mathématicien allemand', 'regiomontanus', 'De son vrai nom Johannes Müller. Vers 1464, il écrit un grand traité sur les triangles, qui fait de la trigonométrie une matière à part entière en Europe. Ses tables de sinus servent ensuite aux astronomes et aux navigateurs.', 'Trigonométrie'],
    nightingale: ['Florence Nightingale', '1820 – 1910 · infirmière et statisticienne britannique', 'nightingale', 'Pendant la guerre de Crimée, elle compte les morts et leurs causes. Ses diagrammes montrent que les maladies tuent bien plus que les combats, et ils font changer les règles d’hygiène des hôpitaux. Elle est la première femme admise à la société de statistique de Londres.', 'Statistiques'],
    boole: ['George Boole', '1815 – 1864 · mathématicien britannique', 'boole', 'En 1854, il fait du calcul avec des idées « vraies » ou « fausses » écrites avec des lettres. La distributivité, _x_(_y_ + _z_) = _x__y_ + _x__z_, est l’une de ses règles de base. Tous les ordinateurs utilisent aujourd’hui cette algèbre.', 'Distributivité et calcul littéral'],
    ada: ['Ada Lovelace', '1815 – 1852 · mathématicienne britannique', 'ada', 'En 1843, elle décrit étape par étape comment une machine à calculer, imaginée par Charles Babbage, pourrait calculer une suite de nombres. On y voit souvent le premier programme informatique de l’histoire, un siècle avant les ordinateurs.', 'Algorithmique'],
    nuit: ['La Nuit étoilée', 'Vincent van Gogh, 1889', 'nuit-etoilee', 'Van Gogh peint cette vue de mémoire, d’après la fenêtre de sa chambre à Saint-Rémy-de-Provence. Des scientifiques ont étudié ses tourbillons : ils les ont comparés aux lois mathématiques de la turbulence, celles de l’air et de l’eau agités.', 'Art et sciences'],
    joconde: ['La Joconde', 'Léonard de Vinci, vers 1503 – 1519', 'joconde', 'Léonard de Vinci était aussi ingénieur et passionné de géométrie : il a dessiné les solides d’un livre de mathématiques de son ami Luca Pacioli. Le vrai tableau est au musée du Louvre, à Paris. Celui-ci est donc une copie, ou un vol de plus !', 'Art et géométrie'],
    perle: ['La Jeune Fille à la perle', 'Johannes Vermeer, vers 1665', 'perle', 'Vermeer est un maître de la lumière et de la perspective. Beaucoup d’historiens pensent qu’il s’aidait d’une chambre noire, une boîte percée d’un trou où l’image se forme à l’envers : une histoire de rayons et de triangles semblables.', 'Art et géométrie'],
    ascenseur: ['Le frein d’ascenseur', 'Invention d’Elisha Otis, 1853', ['ascenseur', '905 130 380 590'], 'À New York, Otis monte sur une plateforme et fait couper la corde devant le public : son frein automatique bloque la chute. Grâce à lui, on ose prendre l’ascenseur, et les villes peuvent construire des gratte-ciel.', 'Une invention'],
    anemometre: ['L’anémomètre à coupelles', 'Invention de Thomas Robinson, 1846', ['toit', '850 250 230 330'], 'Cet instrument mesure la vitesse du vent : plus il souffle, plus les coupelles tournent vite. Les météorologues relèvent ces mesures jour après jour, puis en tirent des moyennes et des records : ce sont des séries statistiques.', 'Une invention et les statistiques'],
    grue: ['La grue', 'Grèce antique, VIᵉ siècle avant J.-C.', ['chantier', '1230 0 370 420'], 'Les bâtisseurs grecs soulèvent déjà les blocs de leurs temples avec des grues à treuil et à poulies. Aujourd’hui encore, le grutier doit connaître l’angle de la flèche : plus elle est inclinée vers le haut, moins elle porte loin.', 'Une invention et la trigonométrie'],
    conteneur: ['Le conteneur', 'Invention de Malcom McLean, 1956', ['port', '980 330 620 320'], 'Avant lui, il fallait des jours pour charger un navire, sac par sac. Avec des boîtes toutes de mêmes dimensions, une grue les empile en quelques heures. Dans un port, chaque conteneur est repéré par trois nombres : la rangée, la file et le niveau.', 'Une invention et le repérage dans l’espace'],
    phare: ['Le phare', 'D’Alexandrie à Augustin Fresnel', ['quai', '1180 120 420 380'], 'Le phare d’Alexandrie, haut d’une centaine de mètres, était l’une des sept merveilles du monde antique. En 1822, le Français Augustin Fresnel invente une lentille en anneaux qui envoie la lumière bien plus loin. Un marin qui connaît la hauteur d’un phare et l’angle sous lequel il le voit peut calculer sa distance.', 'Un bâtiment et la trigonométrie']
  };
  const italique = t => t.replace(/_([a-z])_/g, (_, l) => V(l));
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (E.etat().objets.indexOf('f-' + id) < 0) E.etat().objets.push('f-' + id);
    const vue = typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : E.DECORS[im[0]]().replace('viewBox="0 0 1600 900" role="group"', `viewBox="${im[1]}" preserveAspectRatio="xMidYMid slice" role="img"`).replace(/ (data-z|tabindex)="[^"]*"| role="button"/g, '');
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne', html: italique(t) }), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbFiches()} sur ${Object.keys(FICHES).length}.`);
  };
  const nbFiches = () => E.etat().objets.filter(o => /^f-/.test(o)).length;

  /* ---------- Les lieux ---------- */
  const conseil = () => {
    const l = E.etat().lieu, r = REST(l).filter(e => !FAIT(e)); if (!r.length) return 'Tout est prêt. Touche la flèche verte, et surtout ne te retourne pas !';
    return { camera: 'La caméra nous filme, là-haut. Coupe-la avant de toucher au clavier.', grille: 'Le clavier à côté de la grille attend un code.', baie: 'La carte 3D, au milieu : elle montre quels serveurs alimentent les lasers.', lasers: 'Les lasers ont encore un pare-feu. Touche-les.', gardes: 'L’écran montre les rondes de Rex et Molosse. Regarde qui est le plus lent.', cable: 'Regarde dans la cage d’ascenseur : il faut tendre le câble.', vent: 'La station météo d’abord. Je ne saute pas avec un vent fou !', tyrolienne: 'Le treuil doit connaître la longueur de la descente.', charge: 'Le monte-charge mène à la cabine de la grue.', grue: 'Incline la flèche de la grue pour atteindre le port.', drone: 'Mon drone est posé là. Il connaît les coordonnées des bons conteneurs.', portique: 'Le portique peut soulever le dernier conteneur. C’est la grande grue bleue.', moteur: 'Je suis à bord ! Démarre le moteur.' }[r[0]];
  };
  const LIEUX = {
    galerie: ['La galerie', () => Object.keys(E.etat().vus).length < 2 && !FAIT('camera') ? (E.bruitage('alarme'), 'Ici Octave, dans ton oreillette. Tu as la couronne, mais l’alarme a sonné ! Coupe la caméra, ouvre la grille, et ne reviens jamais en arrière.') : 'La galerie privée. La sortie est derrière la grille.'],
    serveurs: ['La salle des serveurs', () => 'La grille est retombée derrière nous. Voici la salle des serveurs : au fond, un mur de lasers.'],
    ascenseur: ['Le palier', () => 'Le palier de l’ascenseur. Deux gardes tournent dans le coin, et la cabine bloque la cage.'],
    course1: ['Les escaliers', () => 'La meute monte ! Cours vers le toit.'],
    toit: ['Le toit', () => 'Cent soixante mètres de vide, un hélicoptère… et un câble. Tu vois où je veux en venir ?'],
    course2: ['Les toits', () => 'Atterrissage réussi ! Maintenant, de toit en toit.'],
    chantier: ['Le chantier', () => 'Un chantier. La grue peut nous déposer au port, si on arrive à la commander.'],
    port: ['Le port', () => 'Le port de Belval. Des conteneurs partout, un vrai labyrinthe : mon drone va nous aider.'],
    quai: ['Le quai', () => 'Me voilà ! Le bateau du musée est là. Il ne manque que le code du moteur.'],
    course3: ['Le large', () => 'Brutus nous suit en mer. Encore un effort !']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const Z = (l, o) => ({ nox: dit(conseil), retour: dit(() => parseFloat(document.body.style.getPropertyValue('--proche')) > .6 ? 'Ils sont juste derrière ! Surtout, n’ouvre pas.' : 'Verrouillée. On ne revient jamais en arrière.'), sortie: sortir(l), ...o });
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch0${num}` });

  E.demarrer({
    id: '3e-p2', titre: 'Cavale à la tour Obsidienne', sur: 'Escape game de maths · 3e, période 2', minutes: 30, depart: 'galerie', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Ombres', numero: 'Numéro de mission', partie: 'Mission', commencer: 'Lancer la cavale', reprendre: 'Reprendre la cavale', nouvelle: 'Nouvelle mission', fin: 'réussie', jauge: 'Avance', reserve: 'Avance sur la meute', secours: 'Retard', apres: 'rattrapée de justesse', carnet: 'Carnet', but: 'Mission', bientot: 'Plus que 5 minutes d’avance ! Les rappels de cours sont gratuits.', vide: 'La meute nous a rattrapés ! Je brouille leurs radios : continue, mais vite.' },
    histoire: ['La couronne de Valdoré a été volée au musée. Le coupable la cachait au 40e étage de la tour Obsidienne. Nox, la chatte la plus agile de la ville, vient de la reprendre… et l’alarme a sonné.', 'Mène Nox jusqu’au bateau du musée. Les portes se verrouillent derrière toi, et chaque erreur rapproche Brutus et sa meute.'],
    fond: p => /course/.test(p.lieu) && ['course', 'fort'].includes(allure) ? p.lieu + (allure === 'fort' ? '-fort' : '')
      : p.reste < 300 || (/course/.test(p.lieu) && allure !== 'fini') || (parseFloat(document.body.style.getPropertyValue('--proche')) > .85 && REST(p.lieu).some(e => !p.faits[e])) ? 'meute' : DEDANS.includes(p.lieu) || p.lieu === 'course1' ? 'casse' : MER.includes(p.lieu) ? 'docks' : 'hauteurs',
    affiche: E.affiche, guide: { nom: 'Octave, dans l’oreillette', img: E.IMG.octave }, pieces: [], piste, enigmes: ENIGMES,
    objectif: () => `Rejoindre le bateau du musée avec la couronne. Lieu : ${LIEUX[E.etat().lieu][0].toLowerCase()} (${reel(E.etat().lieu) + 1} sur ${ORDRE.length}). Fiches trouvées : ${nbFiches()} sur ${Object.keys(FICHES).length}.`,
    lignes: () => [['Fiches trouvées', `${nbFiches()} sur ${Object.keys(FICHES).length}`]],
    parcours: `<p>Parcours : ${ORDRE.map(l => LIEUX[l][0].toLowerCase()).join(' → ')}. Les tableaux, l’ascenseur, l’anémomètre, la grue, les conteneurs et le phare ouvrent ${Object.keys(FICHES).length} fiches facultatives (savants, œuvres, inventions, bâtiments).</p>`,
    lieux: Object.fromEntries(ORDRE.map(l => [l, { nom: LIEUX[l][0], parole: LIEUX[l][1], decor: () => E.DECORS[l]() }])),
    zones: {
      galerie: Z('galerie', { camera: O('camera'), grille: () => { if (!FAIT('camera')) { U.sound('bad'); return E.dire('Pas devant la caméra : coupe-la d’abord !'); } E.ouvrir('grille'); }, piano, socle: dit('Le socle est vide : la couronne est sur la tête de Nox. Elle lui va très bien.'), retour: dit('La porte du coffre s’est refermée. La meute arrive par l’autre côté.'), 't-descartes': fiche('descartes'), 't-regiomontanus': fiche('regiomontanus'), 't-nightingale': fiche('nightingale'), 't-boole': fiche('boole') }),
      serveurs: Z('serveurs', { baie: O('baie'), lasers: O('lasers'), 't-ada': fiche('ada') }),
      ascenseur: Z('ascenseur', { gardes: O('gardes'), cable: O('cable'), 't-nuit': fiche('nuit'), 't-joconde': fiche('joconde'), 't-perle': fiche('perle'), 't-ascenseur': fiche('ascenseur') }),
      course1: {}, course2: {}, course3: {},
      toit: Z('toit', { vent: O('vent'), tyrolienne: O('tyrolienne'), 't-anemometre': fiche('anemometre') }),
      chantier: Z('chantier', { charge: O('charge'), grue: O('grue'), casque: dit('Un casque. Trop grand pour Nox, et il cacherait la couronne.'), 't-grue': fiche('grue') }),
      port: Z('port', { drone: O('drone'), portique: O('portique'), 't-conteneur': fiche('conteneur') }),
      quai: Z('quai', { moteur: O('moteur'), 't-phare': fiche('phare') })
    },
    chapitres: [ch(5, 'Distributivité'), ch(6, 'Trigonométrie'), ch(7, 'Statistiques'), ch(8, 'Repérage dans l’espace')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Fantôme de la nuit', mot: 'personne ne vous a vus passer.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'As de la cavale', mot: 'la couronne est rentrée au musée.' },
      { si: b => b.reste > 0, nom: 'Fugitifs agiles', mot: 'la couronne est sauvée, avec un peu d’aide.' },
      { si: () => true, nom: 'Rescapés de justesse', mot: 'la meute vous a talonnés jusqu’au bout, mais la couronne est sauvée.' }
    ]
  });
})(window.MJ);
