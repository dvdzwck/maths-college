/* La Chambre qui n’existe pas · 3e, période 2 (progression de David : novembre-décembre, chapitres 5 à 8).
   Un palace dont chaque pièce est un point (x ; y ; z). On circule librement avec un ascenseur qui va dans les trois directions, en tapant des coordonnées.
   Quatre pièces sont accessibles dès le début, dans n’importe quel ordre. Dans chacune : une première épreuve donne un objet, dont un AUTRE client a besoin pour la seconde.
   Chaque client satisfait donne une médaille (un nombre) et un indice. Deux indices situent une pièce cachée ; les sept médailles situent la chambre secrète.
   Distributivité = ch. 5, trigonométrie = ch. 6, statistiques = ch. 7, repérage = ch. 8. tirage(R) donne les nombres, rendu(ctx) dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, frac = U.frac, C = E.COUL;
  const LB = 38.4; // durée des boucles de musique, en secondes
  const B = n => `vertigo/${n}.mp3`;
  E.bruits(Object.fromEntries(['porte', 'ascenseur', 'sonnette', 'tambour', 'arrosage', 'floraison', 'biscuits', 'gateau', 'echelle', 'passage', 'dalles', 'valse', 'globe', 'telegraphe', 'etoile', 'neons', 'plaque', 'maquette', 'final', 'medaille', 'alerte'].map(n => [n, B(n)])));
  /* Bande-son composée pour le jeu (outil : sons-vertigo.py) : le même thème, arrangé pour chaque pièce */
  E.fonds({ hall: [B('fond-hall'), LB, .3], jardin: [B('fond-jardin'), LB, .32], cuisine: [B('fond-cuisine'), LB, .28], bibliotheque: [B('fond-biblio'), LB, .32], bal: [B('fond-bal'), LB, .3], voyages: [B('fond-voyages'), LB, .3], toit: [B('fond-toit'), LB, .32], chambre: [B('fond-chambre'), LB, .32], presse: [B('fond-presse'), LB, .3] });
  E.familles({ vibra: B('f-vibra'), jazz: B('f-jazz'), celesta: B('f-celesta'), cuivres: B('f-cuivres') }, () => ({ jardin: ['celesta', 'vibra'], cuisine: ['jazz', 'cuivres'], bibliotheque: ['celesta', 'jazz'], bal: ['cuivres', 'vibra'], toit: ['vibra', 'cuivres'], chambre: ['celesta', 'vibra'] }[E.etat() && E.etat().lieu] || ['vibra', 'jazz']));

  const div = (html, cl = '') => h('div', { class: cl, html });
  const V = s => `<i class="var">${s}</i>`, x = V('x'), fr = E.fr;
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#8ecbff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 2, ...o });
  const code = (...p) => h('div', { class: 'code' }, ...p.map(q => typeof q === 'string' ? h('span', { html: q }) : q.el));
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? (b.remove(), oui()) : non(r); }, b = bouton(texte, v); zone.append(b); const f = cs.at(-1).i; f.addEventListener('keydown', e => { if (e.key === 'Enter' && b.isConnected) v(); }); };
  const somme = L => L.reduce((a, b) => a + b, 0), tri = L => [...L].sort((a, b) => a - b), etendue = L => Math.max(...L) - Math.min(...L), mediane = L => tri(L)[L.length >> 1];
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  /* Une rangée de tuiles : un nouveau choix remplace le dernier */
  const tuiles = (opts, clic, v0 = null) => { const o = { v: v0 }, b = opts.map((t, i) => h('button', { class: 'tuile', type: 'button', html: String(t), 'aria-pressed': String(v0 === i), onclick: () => { o.v = i; U.sound('pop'); b.forEach((e, j) => e.setAttribute('aria-pressed', String(i === j))); if (clic) clic(i); } })); o.b = b; o.el = h('div', { class: 'ligne' }, ...b); o.vide = () => { o.v = null; b.forEach(e => e.setAttribute('aria-pressed', 'false')); }; return o; };
  /* Une suite de manches : manche(i, zone, suivant) dessine la manche i ; les manches gagnées restent gagnées */
  const manches = ({ zone, etat, garder, bien, ok }, n, manche, fin) => {
    etat.m = etat.m || 0; const pips = h('div', { class: 'pips', 'aria-hidden': 'true' }), z = h('div', { class: 'zone' }); zone.append(pips, z);
    const aller = () => { pips.replaceChildren(...Array.from({ length: n }, (_, i) => h('i', { class: i < etat.m ? 'fait' : i === etat.m ? 'ici' : '' }))); z.replaceChildren(); manche(etat.m, z, t => { etat.m++; garder(); if (etat.m >= n) { pips.lastChild.className = 'fait'; etat.m = n - 1; return ok(fin); } bien(t); aller(); z.firstChild.scrollIntoView({ block: 'nearest' }); }); E.typo(z); };
    aller();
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

  const LIM = [6, 4, 5], co = p => `(${p.join(' ; ')})`;
  const memes = (a, b) => a.every((v, i) => v === b[i]), permute = (p, q) => !memes(p, q) && String(tri(p)) === String(tri(q));

  /* ---------- Triangle rectangle ---------- */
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
    geo(R) { return R.un([['La latitude se mesure à partir…', 'de l’équateur', 'du méridien de Greenwich', 'du pôle Nord'], ['La longitude se mesure à partir…', 'du méridien de Greenwich', 'de l’équateur', 'du pôle Sud'], ['Un point a pour latitude 20° Sud. Il est…', 'sous l’équateur', 'au-dessus de l’équateur', 'à gauche de Greenwich'], ['Dans (4 ; 1 ; 3), de combien monte-t-on ?', '3', '4', '1']]); },
    angle(R) { const a = 5 * R.ent(4, 14); const b = a === 45 ? 40 : a; return [`Triangle rectangle : un angle aigu mesure ${b}°. L’autre ?`, `${90 - b}°`, `${180 - b}°`, `${100 - b}°`]; }
  };
  const GROUPES = [['Première aile : distributivité', ['dev', 'dev2', 'red', 'double', 'cent']], ['Deuxième aile : trigonométrie', ['cos', 'hyp', 'tiers', 'fois']], ['Troisième aile : statistiques', ['moy', 'med', 'eten']], ['Quatrième aile : repérage', ['coord', 'geo']]];
  /* Angles et valeurs approchées de leur tangente */
  const TAN = [[17, .3], [27, .5], [31, .6], [39, .8], [45, 1], [50, 1.2]];
  /* Latitude, longitude (positives vers le nord et vers l’est), nom, une phrase */
  const MONDE = {
    paris: [49, 2, 'Paris', 'La tour Eiffel, haute de 330 m, y a été construite en deux ans pour l’Exposition universelle de 1889.'], caire: [30, 31, 'Gizeh, en Égypte', 'La pyramide de Khéops a été la plus haute construction du monde pendant plus de 3 800 ans.'], agra: [27, 78, 'Agra, en Inde', 'Le Taj Mahal y est célèbre pour sa symétrie presque parfaite.'],
    rio: [-23, -43, 'Rio de Janeiro, au Brésil', 'La statue du Christ rédempteur y domine la baie depuis 1931.'], cusco: [-13, -73, 'le Machu Picchu, au Pérou', 'Cette cité inca est construite à plus de 2 400 m d’altitude.'], sydney: [-34, 151, 'Sydney, en Australie', 'Les toits de son opéra sont tous découpés dans une même sphère.'],
    newyork: [41, -74, 'New York, aux États-Unis', 'C’est la ville d’Elisha Otis, qui a rendu les ascenseurs sûrs.'], paques: [-27, -109, 'l’île de Pâques', 'Près de 900 statues géantes, les moaïs, y ont été sculptées.'], lecap: [-34, 18, 'Le Cap, en Afrique du Sud', 'La montagne de la Table y est plate comme… une table.'], tokyo: [36, 140, 'Tokyo, au Japon', 'Dans cette ville, des immeubles sont posés sur des amortisseurs pour résister aux séismes.'], mada: [-19, 47, 'Madagascar', 'C’est la seule terre où vivent les lémuriens à l’état sauvage.'], quebec: [47, -71, 'Québec, au Canada', 'Le château Frontenac y est l’un des hôtels les plus photographiés du monde.']
  };

  /* ---------- Les pièces et les clients ---------- */
  const LIEUX = { hall: 'Le hall', jardin: 'Le jardin d’hiver', cuisine: 'La cuisine', bibliotheque: 'La bibliothèque', bal: 'La salle de bal', voyages: 'Le salon des voyages', toit: 'Le toit', chambre: 'La chambre qui n’existe pas' };
  const LETTRE = E.LETTRE = { hall: 'O', jardin: 'J', cuisine: 'C', bibliotheque: 'B', bal: 'S', voyages: 'V', toit: 'T', chambre: '?' }, TEINTE = { hall: '#ffffff', jardin: '#62e0a6', cuisine: '#ffb27a', bibliotheque: '#ff8a94', bal: '#c79bff', voyages: '#8ecbff', toit: '#ff9bd0', chambre: '#ffe08a' };
  const DERNIERE = E.DERNIERE = { jardin: 'jardin2', cuisine: 'cuisine2', bibliotheque: 'biblio2', bal: 'bal2', voyages: 'voyages2', toit: 'toit2' }, CLIENTS = Object.keys(DERNIERE), PREMIERS = CLIENTS.slice(0, 4);
  /* objet : donné dans une pièce, demandé dans une autre */
  const OBJETS = { citron: ['un citron', 'cuisine'], chocolat: ['un chocolat chaud', 'bibliotheque'], partition: ['une partition', 'bal'], projecteur: ['un projecteur', 'jardin'] };
  const VEUT = Object.fromEntries(Object.entries(OBJETS).map(([o, [, l]]) => [l, o]));
  const fini = l => FAIT(DERNIERE[l]), P = () => E.donnees('plaque').p;
  const connue = l => l === 'hall' || PREMIERS.includes(l) || (l === 'voyages' ? fini('jardin') && fini('cuisine') : l === 'toit' ? fini('bibliotheque') && fini('bal') : FAIT('plaque')) || E.vu(l);
  E.adresse = (l, court) => { const d = E.donnees('plaque'); return d && (l !== 'chambre' || FAIT('plaque')) ? co(d.p[l]) : court ? '( ? ; ? ; ? )' : '? ; ? ; ?'; };
  const INDICE = { jardin: 'Le salon des voyages est pile au-dessus du jardin d’hiver : même abscisse, même ordonnée.', cuisine: 'Le salon des voyages est au même étage que la bibliothèque : même altitude.', bibliotheque: 'Le toit est à l’altitude 5, et il a la même abscisse que la salle de bal.', bal: 'Le toit a la même ordonnée que la cuisine.' };

  /* Ce que demande un client avant sa seconde épreuve : si l’objet est dans le sac, il est donné tout de suite */
  const demande = (l, t) => () => { const o = VEUT[l]; if (FAIT('objet-' + l)) return null; if (E.a(o)) { E.jeter(o); E.marquer('objet-' + l); return null; } return t; };
  const donne = o => () => E.prendre(o);

  const ENIGMES = [
    /* ================= La plaque : les sept médailles donnent l’adresse de la chambre ================= */
    {
      id: 'plaque', ch: 7, titre: 'La plaque de l’architecte', partie: 'Médiane, moyenne et étendue',
      besoin: () => CLIENTS.every(fini) ? null : `Il manque des médailles : ${CLIENTS.filter(fini).length + (FAIT('intro') ? 1 : 0)} sur 7. Chaque client rassuré donne la sienne.`,
      tirage: R => {
        for (;;) {
          const pt = () => [R.ent(1, 6), R.ent(1, 4), R.ent(0, 4)], p = { hall: [0, 0, 0], jardin: pt(), cuisine: pt(), bibliotheque: pt(), bal: pt() }, Q = PREMIERS.map(l => p[l]);
          if (Q.some(q => new Set(q).size < 3) || p.bibliotheque[2] <= p.jardin[2] || new Set(Q.map(q => q[0])).size < 4) continue;
          p.voyages = [p.jardin[0], p.jardin[1], p.bibliotheque[2]]; p.toit = [p.bal[0], p.cuisine[1], 5];
          const m = Array.from({ length: 7 }, () => R.ent(1, 6)), s = somme(m); if (s % 7) continue;
          p.chambre = [mediane(m), s / 7, etendue(m)]; if (new Set(p.chambre).size < 3 || p.chambre[1] > 4 || p.chambre[2] < 1 || m[3] === p.chambre[0]) continue;
          if (new Set(Object.values(p).map(String)).size < 8) continue;
          return { p, m };
        }
      },
      consigne: 'Sous la poussière, on lit : « Mon abscisse est la médiane, mon ordonnée est la moyenne, mon altitude est l’étendue. » Voici les sept médailles.',
      rendu({ d, zone, ok, non }) {
        const c = [nb('abscisse, la médiane'), nb('ordonnée, la moyenne'), nb('altitude, l’étendue')], ordre = h('div', { class: 'medailles' }); let r = [];
        const m = d.m.map((v, i) => ({ v, i })), peindre = () => ordre.replaceChildren(...[...r, ...m.filter(o => !r.includes(o))].map(o => h('button', { class: 'medaille' + (r.includes(o) ? ' rangee-m' : ''), type: 'button', 'aria-label': 'Médaille ' + o.v, onclick: () => { r = r.includes(o) ? r.filter(q => q !== o) : [...r, o]; U.sound('pop'); peindre(); } }, String(o.v))));
        peindre(); zone.append(h('p', { class: 'etapes' }, 'Touche les médailles dans l’ordre croissant pour les ranger, si cela t’aide.'), ordre, h('div', { class: 'questions' }, h('p', {}, 'Médiane :', c[0].el), h('p', {}, 'Moyenne :', c[1].el), h('p', {}, 'Étendue :', c[2].el)));
        valider(zone, c, d.p.chambre, 'Lire l’adresse', () => ok(`La chambre secrète est en ${co(d.p.chambre)}.`), r => non(!r[0] ? 'La médiane est la valeur du milieu, une fois les sept médailles rangées : la quatrième.' : !r[1] ? 'Moyenne : additionne les sept nombres, puis divise par 7.' : 'Étendue : la plus grande valeur moins la plus petite.'));
      },
      rappel: '<p>La <b>médiane</b> partage la série rangée en deux groupes de même effectif.</p><p>La <b>moyenne</b> : somme des valeurs ÷ nombre de valeurs.</p><p>L’<b>étendue</b> : plus grande valeur − plus petite valeur.</p>',
      pouce: d => `<p>Série rangée : ${tri(d.m).join(' ; ')}. Somme : ${somme(d.m)}.</p>`,
      solution: d => `<p>Médailles rangées : ${tri(d.m).join(' ; ')}. Médiane <b>${d.p.chambre[0]}</b>, moyenne ${somme(d.m)} ÷ 7 = <b>${d.p.chambre[1]}</b>, étendue ${Math.max(...d.m)} − ${Math.min(...d.m)} = <b>${d.p.chambre[2]}</b>.</p><p>Adresses : ${Object.keys(LIEUX).map(l => `${LIEUX[l].toLowerCase()} ${co(d.p[l])}`).join(', ')}.</p>`,
      gain: d => E.noter('chambre', 'La chambre qui n’existe pas', `<p>Son adresse : <b>${co(d.p.chambre)}</b>.</p>`),
      victoire: 'Une adresse qui n’est sur aucun plan ! Viens, l’ascenseur nous attend.', apres: 'La plaque a livré son secret. Prends l’ascenseur !'
    },
    /* ================= Le jardin d’hiver ================= */
    {
      id: 'jardin1', ch: 5, titre: 'Les vannes d’arrosage', partie: 'Simple distributivité',
      tirage: R => {
        const [a, b] = distincts(R, 2, 2, 6), k = R.ent(2, 5), k2 = R.un([2, 3, 4].filter(v => v !== k)), c = R.ent(2, 5), e = R.ent(2, 7);
        const paires = [[`${k}(${x} + ${a})`, `${k}${x} + ${k * a}`], [`${k}(${x} + ${b})`, `${k}${x} + ${k * b}`], [`${k2}(2${x} − ${c})`, `${2 * k2}${x} − ${k2 * c}`], [`${x}(${x} + ${e})`, `${x}² + ${e}${x}`]], pieges = [`${k}${x} + ${a === k * b ? b : a}`, `${2 * k2}${x} − ${c}`];
        return { paires, g: R.melange([0, 1, 2, 3]), dr: R.melange([0, 1, 2, 3, 4, 5]), rep: [...paires.map(p => p[1]), ...pieges], k, a };
      },
      consigne: 'Relie chaque vanne au pot qui a la même expression, développée. Touche une vanne, puis un pot. Deux pots ne servent à rien.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.l = etat.l || {}; let main = null; const box = h('div', { class: 'tuyaux' }), cs = ['#62e0a6', '#8ecbff', '#ffb27a', '#ff9bd0'], s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        const ga = d.g.map(i => h('button', { class: 'tuile', type: 'button', html: d.paires[i][0], onclick: () => { main = main === i ? null : i; U.sound('pop'); peindre(); } })), dr = d.dr.map(j => h('button', { class: 'tuile', type: 'button', html: d.rep[j], onclick: () => { if (main == null) return E.dire('Touche d’abord une vanne, à gauche.'); Object.keys(etat.l).forEach(k => { if (etat.l[k] === j) delete etat.l[k]; }); etat.l[main] = j; main = null; U.sound('pop'); garder(); peindre(); } }));
        const peindre = () => { ga.forEach((b, q) => { const i = d.g[q]; b.setAttribute('aria-pressed', String(main === i)); b.style.boxShadow = etat.l[i] != null ? `inset 0 -6px ${cs[i]}` : ''; }); dr.forEach((b, q) => { const i = Object.keys(etat.l).find(k => etat.l[k] === d.dr[q]); b.style.boxShadow = i != null ? `inset 0 -6px ${cs[i]}` : ''; });
          const o = box.getBoundingClientRect(); if (!o.width) return; s.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`); s.innerHTML = Object.entries(etat.l).map(([i, j]) => { const a = ga[d.g.indexOf(+i)].getBoundingClientRect(), b = dr[d.dr.indexOf(j)].getBoundingClientRect(), x1 = a.right - o.left, x2 = b.left - o.left, y1 = a.top - o.top + a.height / 2, y2 = b.top - o.top + b.height / 2; return `<path d="M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}" fill="none" stroke="${cs[i]}" stroke-width="8" stroke-linecap="round"/>`; }).join(''); };
        box.append(h('div', {}, ...ga), h('div', { class: 'droite' }, ...dr), s); zone.append(box, bouton('Ouvrir l’eau', () => { if (Object.keys(etat.l).length < 4) return E.dire('Il reste une vanne sans pot.'); const f = Object.keys(etat.l).filter(i => etat.l[i] !== +i); if (!f.length) return ok('L’eau coule dans les quatre pots, sans une goutte perdue.'); f.forEach(i => delete etat.l[i]); garder(); peindre(); non(`${f.length === 1 ? 'Un tuyau fuit' : f.length + ' tuyaux fuient'}. Le facteur multiplie les deux termes de la parenthèse.`); }));
        requestAnimationFrame(peindre); setTimeout(peindre, 250); if (window.ResizeObserver) new ResizeObserver(peindre).observe(box);
      },
      rappel: `<p>${V('k')}(${V('a')} + ${V('b')}) = ${V('k')} × ${V('a')} + ${V('k')} × ${V('b')}</p><p>Exemple : 3(2${x} + 5) = 3 × 2${x} + 3 × 5 = 6${x} + 15.</p>`,
      pouce: d => `<p>${d.paires[0][0]} : on calcule ${d.k} × ${x} puis ${d.k} × ${d.a}.</p>`,
      solution: d => `<p>${d.paires.map(p => `${p[0]} = <b>${p[1]}</b>`).join('<br>')}</p>`,
      gain: donne('citron'), victoire: 'Argus : « Mon citronnier a donné un fruit ! Prends ce citron, quelqu’un en cherche un. »', apres: 'Les pots sont arrosés, tout pousse.'
    },
    {
      id: 'jardin2', ch: 6, titre: 'La reine de la nuit', partie: 'Tangente d’un angle',
      besoin: demande('jardin', 'Argus : « Ma reine de la nuit ne s’ouvre que dans un faisceau de lumière. Il me faut un projecteur ! Ophélie en a, dans la salle de bal. »'),
      tirage: R => { const ts = distincts(R, 2, 0, 5), d1 = 10, d2 = R.un([5, 20]); return { q: [[d1, ts[0]], [d2, ts[1]]] }; },
      consigne: d => 'Incline le projecteur pour que le faisceau touche la fleur. Calcule la tangente de l’angle, puis lis l’angle dans la table.',
      rendu(ctx) {
        const { d, zone, non, bien } = ctx;
        manches(ctx, 2, (i, z, suivant) => {
          const [dist, k] = d.q[i], t = TAN[k][1], ht = dist * t, base = Math.min(390, 225 / t), X = 90 + base, hp = base * t, fig = div('', 'figure'), vue = a => { const th = a == null ? null : TAN[a][1] * base; fig.innerHTML = svg('0 0 620 330', `<path d="M40 290H590" stroke="#5f7f6c" stroke-width="6"/>${th == null ? '' : `<path d="M90 290L${X} ${(290 - th - 15).toFixed(0)}V${(290 - th + 15).toFixed(0)}Z" fill="#fff3c4" opacity=".65"/>`}${seg([90, 290], [X, 290])}${seg([X, 290], [X, 290 - hp])}<path d="M${X - 24} 290v-24h24" fill="none" stroke="#fff" stroke-width="3"/>${seg([90, 290], [X, 290 - hp], '#ffe3a0', 3, 'stroke-dasharray="10 9"')}<path d="M170 290A80 80 0 0 0 ${(90 + 80 * Math.cos(Math.atan(t))).toFixed(0)} ${(290 - 80 * Math.sin(Math.atan(t))).toFixed(0)}" fill="none" stroke="#ff9d8a" stroke-width="5"/>${E.im('projecteur', 22, 222, 84, 82, 'transform="translate(130 0) scale(-1 1)"')}<circle cx="${X}" cy="${290 - hp}" r="15" fill="#d9ccff" stroke="#4d3a86" stroke-width="5"/>` + tx(90 + base / 2, 322, `${dist} m`, 27, '#8ecbff') + tx(X + 18, 290 - hp / 2 + 9, `${fr(ht)} m`, 27, '#8ecbff', 'start') + tx(194, 282, '?', 28, '#ffb9a8'), `Triangle rectangle : côté adjacent ${dist} mètres, côté opposé ${fr(ht)} mètres`); }; vue();
          const c = nb('tangente de l’angle', { large: 3 }), suite = h('div', { class: 'zone' });
          z.append(fig, code('tan(angle) =', c), suite);
          valider(suite, [c], [t], 'Valider', () => { bien('Bonne tangente. Cherche l’angle dans la table.'); const a = tuiles(TAN.map(([g, v]) => `<b>${g}°</b><small>tan ≈ ${fr(v)}</small>`)); a.el.classList.add('table-tan'); suite.append(a.el, bouton('Allumer', () => { if (a.v == null) return E.dire('Choisis un angle.'); vue(a.v); if (a.v === k) { setTimeout(() => suivant('Le faisceau touche la fleur. Encore une !'), 500); } else non(a.v > k ? 'Trop haut ! Le faisceau passe au-dessus.' : 'Trop bas ! Le faisceau passe en dessous.'); })); E.typo(suite); }, () => non(`Tangente = côté opposé ÷ côté adjacent, donc ${fr(ht)} ÷ ${dist}.`));
        }, 'Les deux faisceaux se croisent sur la fleur.');
      },
      rappel: `<p>Dans un triangle rectangle : tan(angle) = ${frac('côté opposé', 'côté adjacent')}</p><p>Le côté opposé est en face de l’angle. Le côté adjacent va de l’angle à l’angle droit.</p>`,
      pouce: d => `<p>Première fleur : ${fr(d.q[0][0] * TAN[d.q[0][1]][1])} ÷ ${d.q[0][0]}.</p>`,
      solution: d => `<p>${d.q.map(([m, k]) => `${fr(m * TAN[k][1])} ÷ ${m} = <b>${fr(TAN[k][1])}</b>, donc <b>${TAN[k][0]}°</b>`).join('<br>')}</p>`,
      victoire: 'Argus : « Elle s’ouvre… Trente ans que j’attendais ça ! »', apres: 'La reine de la nuit est en fleur.'
    },
    /* ================= La cuisine ================= */
    {
      id: 'cuisine1', ch: 7, titre: 'Cinq assiettes bien égales', partie: 'Moyenne',
      tirage: R => { const m = R.ent(4, 6); let L; do { L = Array.from({ length: 4 }, () => m + R.ent(-3, 3)); L.push(5 * m - somme(L)); } while (L[4] < 1 || L[4] > 9 || L.some(v => v < 1) || somme(L.map(v => Math.abs(v - m))) > 10 || somme(L.map(v => Math.abs(v - m))) < 6); return { L, m }; },
      consigne: 'Barnabé veut le même nombre de biscuits dans chaque assiette. Touche une assiette trop pleine, puis une assiette trop vide : un biscuit change de place.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.l = etat.l || [...d.L]; let de = null, pose = false; const t = h('div', { class: 'assiettes' }), bas = h('div', { class: 'zone' });
        const peindre = () => t.replaceChildren(...etat.l.map((n, i) => h('button', { class: 'assiette', type: 'button', 'aria-pressed': String(de === i), 'aria-label': `Assiette ${i + 1} : ${n} biscuits`, disabled: pose || null, onclick: () => { if (de == null) { de = i; U.sound('pop'); } else if (de === i) de = null; else if (!etat.l[de]) { E.dire('Cette assiette est vide.'); de = null; } else { etat.l[de]--; etat.l[i]++; if (etat.l[de] <= d.m) de = null; U.sound('pop'); garder(); } peindre(); if (!pose && etat.l.every(v => v === d.m)) fin(); } }, h('span', { class: 'pile' }, ...Array.from({ length: n }, () => h('i'))), h('b', {}, String(n)))));
        const fin = () => { pose = true; peindre(); bien('Toutes les assiettes sont égales !'); const c = [nb('moyenne'), nb('nouvelle moyenne')]; bas.append(h('div', { class: 'questions' }, h('p', {}, 'La moyenne de la série ' + d.L.join(' ; ') + ' est', c[0].el), h('p', {}, `Barnabé apporte une 6e assiette avec ${d.m + 6} biscuits. Nouvelle moyenne :`, c[1].el))); valider(bas, c, [d.m, d.m + 1], 'Servir', () => ok('Le compte est bon. La moyenne, c’est le partage équitable.'), r => non(!r[0] ? 'Regarde les assiettes : la moyenne est la valeur obtenue quand on partage également.' : `Il y a maintenant ${5 * d.m} + ${d.m + 6} = ${6 * d.m + 6} biscuits pour 6 assiettes.`)); E.typo(bas); };
        zone.append(t, bas); peindre(); if (etat.l.every(v => v === d.m)) fin();
      },
      rappel: '<p>Moyenne = somme des valeurs ÷ nombre de valeurs.</p><p>C’est la valeur que l’on aurait partout si l’on partageait également.</p>',
      pouce: d => `<p>Il y a ${5 * d.m} biscuits en tout, pour 5 assiettes.</p>`,
      solution: d => `<p>Moyenne : ${5 * d.m} ÷ 5 = <b>${d.m}</b>. Avec la 6<sup>e</sup> assiette : ${6 * d.m + 6} ÷ 6 = <b>${d.m + 1}</b>.</p>`,
      gain: donne('chocolat'), victoire: 'Barnabé : « Parfait ! Tiens, un chocolat chaud. Il fait dormir même les insomniaques. »', apres: 'Les assiettes sont prêtes à partir.'
    },
    {
      id: 'cuisine2', ch: 5, titre: 'La plaque du gâteau', partie: 'Double distributivité',
      besoin: demande('cuisine', 'Barnabé : « Impossible de finir ma tarte sans un citron ! Argus en fait pousser, au jardin d’hiver. »'),
      tirage: R => { let a, b; do { a = R.ent(1, 3); b = R.ent(1, 3); } while (a * b < 2 || a + b === a * b); const [c, e] = distincts(R, 2, 2, 6); return { a, b, c, e }; },
      consigne: d => h('span', { html: `La plaque mesure (${x} + ${d.a}) sur (${x} + ${d.b}). Combien de parts de chaque sorte faut-il pour la remplir ?` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || [0, 0, 0]; const X = 120, u = 34, W = X + d.b * u, H = X + d.a * u, v = [1, d.a + d.b, d.a * d.b], cs = ['#f7c948', '#ff9f6b', '#ffe9a8'], ox = 60, oy = 44;
        const part = (i, a, b) => { const [w, k] = [[X, X], i === 1 ? [u, 74] : [u, u], [u, u]][i]; void k; return `<rect x="${a}" y="${b}" width="${w}" height="${i ? (i === 1 ? X : u) : X}" rx="5" fill="${cs[i]}" stroke="#7a3a12" stroke-width="3"/>`; };
        const fig = div('', 'figure'), vue = plein => { let g = `<rect x="${ox}" y="${oy}" width="${W}" height="${H}" rx="6" fill="#37444d" stroke="#aebcc6" stroke-width="6"/>`; if (plein) { g += part(0, ox, oy); for (let i = 0; i < d.b; i++) g += part(1, ox + X + i * u, oy); for (let j = 0; j < d.a; j++) g += `<rect x="${ox}" y="${oy + X + j * u}" width="${X}" height="${u}" rx="5" fill="${cs[1]}" stroke="#7a3a12" stroke-width="3"/>`; for (let i = 0; i < d.a * d.b; i++) g += part(2, ox + X + i % d.b * u, oy + X + (i / d.b | 0) * u); }
          else { g += `<path d="M${ox + X} ${oy}V${oy + H}M${ox} ${oy + X}H${ox + W}" stroke="#aebcc6" stroke-width="3" stroke-dasharray="9 7"/>`; }
          fig.innerHTML = svg(`0 0 ${W + 90} ${H + 70}`, g + tx(ox + X / 2, oy - 12, '<tspan class="var">x</tspan>', 30, '#ffe3a0') + tx(ox + X + d.b * u / 2, oy - 12, d.b, 28, '#ffe3a0') + tx(ox - 24, oy + X / 2 + 8, '<tspan class="var">x</tspan>', 30, '#ffe3a0') + tx(ox - 24, oy + X + d.a * u / 2 + 9, d.a, 28, '#ffe3a0'), `Rectangle de côtés x plus ${d.a} et x plus ${d.b}`); }; vue(false);
        const sortes = [[`grand carré ${x}²`, '<rect x="2" y="2" width="46" height="46" rx="4"'], [`barre ${x}`, '<rect x="17" y="2" width="16" height="46" rx="4"'], ['petit carré 1', '<rect x="17" y="17" width="16" height="16" rx="4"']], nbs = sortes.map(() => h('b', {}));
        const peindre = () => nbs.forEach((b, i) => { b.textContent = etat.n[i]; }), bouge = (i, k) => { etat.n[i] = Math.max(0, Math.min(12, etat.n[i] + k)); U.sound('pop'); garder(); peindre(); };
        const reg = h('div', { class: 'parts' }, ...sortes.map(([t, r], i) => h('div', {}, div(`<svg viewBox="0 0 50 50" width="44" height="44">${r} fill="${cs[i]}" stroke="#7a3a12" stroke-width="3"/></svg>`), h('span', { html: t }), h('div', { class: 'pas' }, h('button', { class: 'tuile', type: 'button', 'aria-label': 'Une part de moins', onclick: () => bouge(i, -1) }, '−'), nbs[i], h('button', { class: 'tuile', type: 'button', 'aria-label': 'Une part de plus', onclick: () => bouge(i, 1) }, '+'))))), bas = h('div', { class: 'zone' });
        const second = () => { b.remove(); vue(true); reg.querySelectorAll('button').forEach(q => { q.disabled = true; }); const c = [nb('coefficient de x'), nb('terme constant')]; bas.append(h('p', { class: 'etapes' }, 'Et pour la plaque du voisin, sans dessin :'), code(`(${x} + ${d.c})(${x} + ${d.e}) = ${x}² +`, c[0], `${x} +`, c[1])); valider(bas, c, [d.c + d.e, d.c * d.e], 'Enfourner', () => ok('Deux plaques, pas une miette de trop.'), r => non(!r[0] ? `Il y a deux sortes de barres : ${d.e}x et ${d.c}x. Ajoute-les.` : `Les petits carrés : ${d.c} × ${d.e}.`)); E.typo(bas); };
        const b = bouton('Remplir la plaque', () => { const f = etat.n.map((q, i) => q !== v[i]); if (!f.some(Boolean)) { etat.ok = 1; garder(); bien(`La plaque est pleine : x² + ${d.a + d.b}x + ${d.a * d.b}.`.replace(/x/g, '_x_')); return second(); } non(f[0] ? 'Il n’y a qu’un seul grand carré de côté x.' : f[1] ? 'Compte les barres à droite, puis les barres en bas.' : 'Les petits carrés remplissent le coin : c’est un rectangle.'); });
        zone.append(h('div', { class: 'deux' }, fig, reg), b, bas); peindre(); if (etat.ok) second();
      },
      rappel: `<p>(${V('a')} + ${V('b')})(${V('c')} + ${V('d')}) = ${V('ac')} + ${V('ad')} + ${V('bc')} + ${V('bd')}</p><p>Exemple : (${x} + 2)(${x} + 5) = ${x}² + 5${x} + 2${x} + 10 = ${x}² + 7${x} + 10.</p>`,
      pouce: d => `<p>À droite du grand carré : ${d.b} barre${d.b > 1 ? 's' : ''}. En dessous : ${d.a}. Dans le coin : ${d.a} × ${d.b} petits carrés.</p>`,
      solution: d => `<p>(${x} + ${d.a})(${x} + ${d.b}) : <b>1</b> grand carré, <b>${d.a + d.b}</b> barres, <b>${d.a * d.b}</b> petits carrés.<br>(${x} + ${d.c})(${x} + ${d.e}) = ${x}² + <b>${d.c + d.e}</b>${x} + <b>${d.c * d.e}</b>.</p>`,
      victoire: 'Barnabé : « Ma tarte au citron est parfaite. Tu es un vrai pâtissier ! »', apres: 'La tarte refroidit. N’y touche pas !'
    },
    /* ================= La bibliothèque ================= */
    {
      id: 'biblio1', ch: 6, titre: 'La grande échelle', partie: 'Vocabulaire du triangle rectangle',
      tirage: R => { const q = R.melange([0, 1, 2]); return { q: [...q, R.ent(0, 2)], m: R.melange([0, 1, 2, 3]), a: [0, 1, 1, 0].map(v => R.un([v, 1 - v])) }; },
      consigne: 'L’échelle, le mur et le sol forment un triangle rectangle. Touche sur la figure le côté demandé.',
      rendu(ctx) {
        const { d, non } = ctx, F = [[[90, 260], [430, 260], [430, 50]], [[430, 260], [90, 260], [90, 50]], [[120, 50], [120, 260], [470, 260]], [[460, 50], [460, 260], [110, 260]]], N = ['l’hypoténuse', 'le côté opposé à l’angle marqué', 'le côté adjacent à l’angle marqué'];
        manches(ctx, 5, (i, z, suivant) => {
          if (i === 4) { const r = [['le sinus', 'le cosinus', 'la tangente'], [['opposé', 'hypoténuse'], ['adjacent', 'hypoténuse'], ['opposé', 'adjacent']]], k = d.q[3], t = tuiles(r[1].map(f => frac(...f)), v => v === k ? suivant('') : (t.vide(), non('« Sinus : opposé sur hypoténuse. Cosinus : adjacent sur hypoténuse. » La tangente n’a pas besoin de l’hypoténuse.'))); z.append(h('p', { class: 'demande' }, `Quel quotient donne ${r[0][k]} de l’angle ?`), t.el); return; }
          const [A, K, Bb] = F[d.m[i]], inv = d.a[i], M = inv ? Bb : A, autre = inv ? A : Bb, but = d.q[i % 4] , cotes = [[A, Bb, 0], [K, autre, 1], [M, K, 2]], g = [(A[0] + Bb[0] + K[0]) / 3, (A[1] + Bb[1] + K[1]) / 3];
          const dir = (p, q, r) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * r / l, p[1] + (q[1] - p[1]) * r / l]; }, p1 = dir(M, K, 56), p2 = dir(M, autre, 56), cr = (p1[0] - M[0]) * (p2[1] - M[1]) - (p1[1] - M[1]) * (p2[0] - M[0]), k1 = dir(K, A, 24), k2 = dir(K, Bb, 24);
          const fig = div(svg('0 0 560 310', `<path d="M${A}L${K}L${Bb}Z" fill="#f0bf5a" opacity=".16"/><path d="M${k1}L${k1[0] + k2[0] - K[0]} ${k1[1] + k2[1] - K[1]}L${k2}" fill="none" stroke="#fff" stroke-width="3"/><path d="M${p1}A56 56 0 0 ${cr > 0 ? 1 : 0} ${p2}L${M}Z" fill="#ff7d6b" opacity=".85"/>` + cotes.map(([p, q, n]) => `<g class="cote" data-n="${n}" role="button" tabindex="0" aria-label="Un côté du triangle">${seg(p, q, '#8ecbff', 9)}${seg(p, q, 'transparent', 54)}</g>`).join(''), 'Triangle rectangle avec un angle marqué en rouge'), 'figure');
          const clic = e => { const t = e.target.closest('.cote'); if (!t || e.type === 'keydown' && !['Enter', ' '].includes(e.key)) return; const n = +t.dataset.n; if (n === but) return suivant('Oui ! ' + ['L’hypoténuse est en face de l’angle droit.', 'Le côté opposé est en face de l’angle.', 'Le côté adjacent va de l’angle à l’angle droit.'][n]); non(['C’est l’hypoténuse : elle est en face de l’angle droit.', 'C’est le côté opposé : il est en face de l’angle marqué.', 'C’est le côté adjacent : il touche l’angle marqué et l’angle droit.'][n]); };
          fig.addEventListener('click', clic); fig.addEventListener('keydown', clic); z.append(h('p', { class: 'demande' }, `Touche ${N[but]}.`), fig);
        }, 'L’échelle est bien calée. La partition est à toi !');
      },
      rappel: `<p><b>Hypoténuse</b> : le plus long côté, en face de l’angle droit.</p><p><b>Opposé</b> : en face de l’angle choisi. <b>Adjacent</b> : il relie l’angle choisi et l’angle droit.</p><p>cos = ${frac('adjacent', 'hypoténuse')} &nbsp; sin = ${frac('opposé', 'hypoténuse')} &nbsp; tan = ${frac('opposé', 'adjacent')}</p>`,
      pouce: () => '<p>Cherche d’abord l’angle droit (le petit carré blanc) : le côté d’en face est l’hypoténuse. Puis regarde l’angle rouge.</p>',
      solution: d => `<p>${[0, 1, 2, 3].map(i => ['l’hypoténuse : en face de l’angle droit', 'le côté opposé : en face de l’angle rouge', 'le côté adjacent : entre l’angle rouge et l’angle droit'][d.q[i]]).join('<br>')}<br>Quotient : <b>${['opposé ÷ hypoténuse', 'adjacent ÷ hypoténuse', 'opposé ÷ adjacent'][d.q[3]]}</b>.</p>`,
      gain: donne('partition'), victoire: 'Tout en haut, une vieille partition : « La Valse du vertige ». Une pianiste serait ravie !', apres: 'L’échelle est bien calée.'
    },
    {
      id: 'biblio2', ch: 7, titre: 'Les livres numérotés', partie: 'Médiane et étendue',
      besoin: demande('bibliotheque', 'Monsieur Morphée : « Je n’ai pas dormi depuis trois jours. Un chocolat chaud, par pitié ! Ensuite, je te parlerai des livres numérotés. »'),
      tirage: R => { let L; do L = distincts(R, 7, 3, 30); while (L[3] === mediane(L) || etendue(L) > 24); const g = Math.max(...L) + R.ent(1, 4), T = tri(L); return { L, g, t: [T[3] + 0, etendue(L)], ajout: [g, g + 2], nm: T[4] }; },
      consigne: 'Ces livres cachent un passage. Tire les bons volumes, dans le bon ordre.',
      rendu(ctx) {
        const { d, non } = ctx, T = tri(d.L), cs = ['#d8495a', '#2f7ab0', '#3f9b5c', '#d8a23a', '#8a55c0', '#e07a3c', '#3aa8a0', '#c0568f', '#5a6fd0'];
        const etag = (L, clic) => h('div', { class: 'livres' }, ...L.map((v, i) => h('button', { class: 'livre', type: 'button', style: `--c:${cs[i]}`, 'aria-label': 'Livre ' + v, onclick: e => clic(v, e.currentTarget) }, String(v))));
        manches(ctx, 3, (i, z, suivant) => {
          if (i === 0) z.append(h('p', { class: 'demande' }, 'Tire le livre qui porte la médiane.'), etag(d.L, v => v === T[3] ? suivant('Trois livres plus petits, trois livres plus grands : c’est la médiane.') : non(`${T.filter(w => w < v).length} livre(s) plus petit(s) et ${T.filter(w => w > v).length} plus grand(s) : il en faut autant de chaque côté.`)));
          if (i === 1) { const c = nb('étendue'); z.append(h('p', { class: 'demande' }, 'Quelle est l’étendue de cette série ?'), etag(d.L, () => E.dire('Cherche le plus grand et le plus petit.')), code('Étendue :', c)); valider(z, [c], [etendue(d.L)], 'Valider', () => suivant('Un déclic… Le fond de l’étagère bouge.'), () => non('Étendue : plus grande valeur moins plus petite valeur.')); }
          if (i === 2) z.append(h('p', { class: 'demande' }, `On ajoute les volumes ${d.ajout.join(' et ')}. Tire le livre de la nouvelle médiane.`), etag([...d.L, ...d.ajout], v => v === T[4] ? suivant('') : non(v === T[3] ? 'C’était l’ancienne médiane. Il y a maintenant neuf livres : quatre de chaque côté.' : 'Neuf livres : la médiane est le cinquième, dans l’ordre croissant.')));
        }, 'L’étagère pivote : voilà le passage secret !');
      },
      rappel: '<p>La <b>médiane</b> partage la série rangée en deux groupes de même effectif : autant de valeurs avant qu’après.</p><p>L’<b>étendue</b> est la différence entre la plus grande et la plus petite valeur.</p>',
      pouce: d => `<p>Série rangée : ${tri(d.L).join(' ; ')}.</p>`,
      solution: d => `<p>Série rangée : ${tri(d.L).join(' ; ')}. Médiane <b>${mediane(d.L)}</b>. Étendue ${Math.max(...d.L)} − ${Math.min(...d.L)} = <b>${etendue(d.L)}</b>. Avec les deux nouveaux volumes, la médiane est <b>${tri(d.L)[4]}</b>.</p>`,
      victoire: 'Monsieur Morphée : « Un passage… Et ce chocolat… Je crois que je… zzz. »', apres: 'Le passage est ouvert. Chut, Monsieur Morphée dort enfin.'
    },
    /* ================= La salle de bal ================= */
    {
      id: 'bal1', ch: 5, titre: 'La piste lumineuse', partie: 'Développer et réduire',
      tirage: R => { const a = R.ent(2, 5), e = b => b; void e; const bons = [`6(${x} + ${a})`, `3(2${x} + ${2 * a})`, `2(3${x} + ${3 * a})`, `4${x} + ${6 * a} + 2${x}`, `${6 * a} + 6${x}`], faux = [`6(${x} + ${6 * a})`, `3(2${x} + ${a})`, `2(3${x} + ${a})`, `6${x} + ${a}`, `${6 * a}${x}`, `5${x} + ${6 * a}`, `6${x} × ${a}`]; return { a, bons, t: R.melange([...bons, ...faux]) }; },
      consigne: d => h('span', { html: `La piste s’allume si l’on ne marche que sur les dalles égales à 6${x} + ${6 * d.a}. Il y en a cinq.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.t = etat.t || []; const b = d.t.map(t => h('button', { class: 'dalle', type: 'button', html: t, onclick: () => { if (etat.t.includes(t)) return; if (!d.bons.includes(t)) { q.get(t).classList.add('faux'); setTimeout(() => q.get(t).classList.remove('faux'), 700); return non('Cette dalle grince. Développe : le facteur multiplie chaque terme.'); } etat.t.push(t); garder(); peindre(); if (etat.t.length === 5) ok('Cinq pas, zéro faute : la boule à facettes se met à tourner !'); else bien(`Bien dansé ! Encore ${5 - etat.t.length}.`); } })), q = new Map(d.t.map((t, i) => [t, b[i]]));
        const peindre = () => d.t.forEach((t, i) => b[i].classList.toggle('allumee', etat.t.includes(t))); peindre(); zone.append(h('div', { class: 'piste-dalles' }, ...b));
      },
      rappel: `<p>Pour comparer, développe et réduis : 3(2${x} + 4) = 6${x} + 12.</p><p>On réduit les termes de même sorte : 4${x} + 2${x} = 6${x}.</p>`,
      pouce: d => `<p>3(2${x} + ${2 * d.a}) = 3 × 2${x} + 3 × ${2 * d.a}. Compare avec 6${x} + ${6 * d.a}.</p>`,
      solution: d => `<p>Les bonnes dalles : <b>${d.bons.join('</b> ; <b>')}</b>.</p>`,
      gain: donne('projecteur'), victoire: 'Ophélie : « Quel style ! Je n’ai plus besoin de ce projecteur, prends-le. »', apres: 'La piste brille de toutes ses couleurs.'
    },
    {
      id: 'bal2', ch: 7, titre: 'La Valse du vertige', partie: 'Diagramme, fréquence et moyenne',
      besoin: demande('bal', 'Ophélie : « J’ai perdu ma partition ! Sans elle, pas de valse. Je crois que je l’ai laissée à la bibliothèque. »'),
      tirage: R => { for (;;) { const n = Array.from({ length: 4 }, () => R.ent(1, 5)), s = somme(n.map((v, i) => v * (i + 1))); if (somme(n) === 10 && s % 10 === 0 && new Set(n).size > 2) return { n, m: s / 10, i: R.ent(0, 3) }; } },
      consigne: 'Ophélie a compté les notes de chaque mesure. Lis le diagramme pour l’aider à trouver le bon tempo.',
      rendu({ d, zone, ok, non }) {
        const cs = ['#ff9bd0', '#8ecbff', '#ffe08a', '#62e0a6'], g = Array.from({ length: 6 }, (_, k) => `<path d="M70 ${250 - k * 38}H520" stroke="#fff" opacity=".25" stroke-width="2"/>` + tx(54, 258 - k * 38, k, 22)).join('') + d.n.map((v, i) => `<rect x="${100 + i * 106}" y="${250 - v * 38}" width="62" height="${v * 38}" rx="5" fill="${cs[i]}"/>` + tx(131 + i * 106, 280, i + 1, 26)).join('') + tx(295, 312, 'Nombre de notes dans la mesure', 21, '#d9cbe8') + `<g transform="translate(20 160) rotate(-90)">${tx(0, 0, 'Mesures', 21, '#d9cbe8')}</g>`;
        const c = [nb('nombre total de mesures'), nb('fréquence en pourcentage', { unite: '%' }), nb('moyenne')];
        zone.append(div(svg('0 0 540 322', g, `Diagramme en barres : ${d.n.map((v, i) => `${v} mesures de ${i + 1} note(s)`).join(', ')}`), 'figure'), h('div', { class: 'questions' }, h('p', {}, 'Nombre total de mesures :', c[0].el), h('p', {}, `Fréquence des mesures de ${d.i + 1} note${d.i ? 's' : ''} :`, c[1].el), h('p', {}, 'Nombre moyen de notes par mesure :', c[2].el)));
        valider(zone, c, [10, d.n[d.i] * 10, d.m], 'Donner le tempo', () => ok('Un, deux, trois… Un, deux, trois… La valse commence !'), r => non(!r[0] ? 'Ajoute les hauteurs des quatre barres.' : !r[1] ? `Fréquence = ${d.n[d.i]} mesures sur 10.` : `Total des notes : ${d.n.map((v, i) => `${v} × ${i + 1}`).join(' + ')}. Divise ensuite par 10.`));
      },
      rappel: '<p>Effectif total : on ajoute tous les effectifs.</p><p>Fréquence = effectif ÷ effectif total.</p><p>Moyenne : on multiplie chaque valeur par son effectif, on ajoute, puis on divise par l’effectif total.</p>',
      pouce: d => `<p>Total des notes : ${d.n.map((v, i) => `${v} × ${i + 1}`).join(' + ')} = ${d.m * 10}.</p>`,
      solution: d => `<p>Total : <b>10</b> mesures. Fréquence : ${d.n[d.i]} ÷ 10 = <b>${d.n[d.i] * 10} %</b>. Moyenne : ${d.m * 10} ÷ 10 = <b>${d.m}</b>.</p>`,
      victoire: 'Ophélie : « Écoute… C’est exactement ça ! »', apres: 'Ophélie joue, tout le monde valse.'
    },
    /* ================= Le salon des voyages ================= */
    {
      id: 'voyages1', ch: 8, titre: 'Les escales du commandant', partie: 'Latitude et longitude',
      tirage: R => { const s = [[1, 1], [1, -1], [-1, 1], [-1, -1]], q = R.melange([0, 1, 2, 3]).slice(0, 3); return { q: q.map(i => [s[i][0] * R.un([15, 30, 45]), s[i][1] * R.un([15, 30, 45, 60])]) }; },
      consigne: 'Le commandant a planté un drapeau à chaque escale. Lis la latitude et la longitude. Les lignes vont de 15° en 15° ; l’équateur est jaune, le méridien de Greenwich est rouge.',
      rendu(ctx) {
        const { d, non } = ctx;
        manches(ctx, 3, (i, z, suivant) => {
          const [a, b] = d.q[i], r = 190, [X, Y] = E.proj(a, b, 0, 0, r), gr = [-60, -45, -30, -15, 15, 30, 45, 60], c = [nb('latitude en degrés', { unite: '°' }), nb('longitude en degrés', { unite: '°' })], ns = tuiles(['Nord', 'Sud']), eo = tuiles(['Ouest', 'Est']);
          const noms = gr.map(v => { const [p, q] = E.proj(v, 0, 0, 0, r), [s, t] = E.proj(0, v, 0, 0, r); return tx(p - 7, q - 5, Math.abs(v), 17, '#fff', 'end', 'stroke="#12355a" stroke-width="5" paint-order="stroke"') + tx(s, t + 20, Math.abs(v), 17, '#fff', 'middle', 'stroke="#12355a" stroke-width="5" paint-order="stroke"'); }).join('');
          z.append(h('div', { class: 'deux' }, div(svg('-215 -215 430 430', E.globe(0, 0, r, 0, 0, { pas: 15, points: noms + `<circle cx="${X}" cy="${Y}" r="9" fill="#ff3d6a" stroke="#fff" stroke-width="3"/><path d="M${X} ${Y}v-46l32 11-32 11" fill="#ff3d6a" stroke="#fff" stroke-width="3"/>` }), `Globe avec un drapeau : latitude ${Math.abs(a)} degrés, longitude ${Math.abs(b)} degrés, côtés à déterminer`), 'figure globe-fig'), h('div', { class: 'zone coords' }, h('p', { class: 'demande' }, `Escale ${i + 1}`), h('div', { class: 'ligne' }, 'Latitude :', c[0].el, ns.el), h('div', { class: 'ligne' }, 'Longitude :', c[1].el, eo.el), bouton('Valider', () => {
            if (ns.v == null || eo.v == null) return E.dire('Choisis aussi Nord ou Sud, et Ouest ou Est.'); const v = verifier(c, [Math.abs(a), Math.abs(b)]); if (!v) return; const o1 = ns.v === (a > 0 ? 0 : 1), o2 = eo.v === (b > 0 ? 1 : 0);
            if (v[0] && v[1] && o1 && o2) return suivant('Escale retrouvée !'); non(E.egal(c[0].v, Math.abs(b)) && E.egal(c[1].v, Math.abs(a)) && Math.abs(a) !== Math.abs(b) ? 'Tu as échangé les deux. La latitude se lit de bas en haut, à partir de l’équateur.' : !v[0] || !v[1] ? 'Suis les lignes du drapeau jusqu’à l’équateur et jusqu’au méridien rouge, et compte de 15 en 15.' : !o1 ? 'Nord : au-dessus de l’équateur. Sud : en dessous.' : 'Est : à droite du méridien de Greenwich. Ouest : à gauche.');
          }))));
        }, 'Les trois escales sont retrouvées.');
      },
      rappel: '<p>Un point de la Terre est repéré par deux angles.</p><p><b>Latitude</b> : à partir de l’équateur, vers le Nord ou vers le Sud (de 0° à 90°).</p><p><b>Longitude</b> : à partir du méridien de Greenwich, vers l’Est ou vers l’Ouest (de 0° à 180°).</p>',
      pouce: d => `<p>Première escale : la latitude est de ${Math.abs(d.q[0][0])}°. Reste à voir si c’est au Nord ou au Sud.</p>`,
      solution: d => `<p>${d.q.map(([a, b], i) => `Escale ${i + 1} : <b>${Math.abs(a)}° ${a > 0 ? 'Nord' : 'Sud'}</b>, <b>${Math.abs(b)}° ${b > 0 ? 'Est' : 'Ouest'}</b>`).join('<br>')}</p>`,
      victoire: 'Le commandant : « Bravo, matelot ! Mais trois télégrammes attendent une réponse… »', apres: 'Les trois drapeaux sont en place.'
    },
    {
      id: 'voyages2', ch: 8, titre: 'Les télégrammes', partie: 'Trouver un lieu sur le globe',
      besoin: () => FAIT('voyages1') ? null : 'Le commandant : « D’abord mes escales, sur le grand globe. Les télégrammes ensuite ! »',
      tirage: R => ({ q: R.melange(Object.keys(MONDE)).slice(0, 12).filter((k, i, L) => L.findIndex(m => Math.sign(MONDE[m][0]) === Math.sign(MONDE[k][0]) && Math.sign(MONDE[m][1]) === Math.sign(MONDE[k][1])) === i).slice(0, 3) }),
      consigne: 'Chaque télégramme donne seulement une position. Fais glisser le globe avec le doigt ou la souris pour l’amener sous la croix, puis ajuste avec les boutons. À 3° près, c’est bon.',
      rendu(ctx) {
        const { d, non } = ctx;
        manches(ctx, 3, (i, z, suivant) => {
          const [a, b, nom] = MONDE[d.q[i]], e = { a: 0, b: 0 }, fig = div('', 'figure globe-fig'), dit = h('p', { class: 'position' });
          const vue = () => { fig.innerHTML = svg('-215 -215 430 430', E.globe(0, 0, 190, e.a, e.b, { pas: 30 }) + '<path d="M-26 0H-7M7 0H26M0-26V-7M0 7V26" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle r="15" fill="none" stroke="#ff3d6a" stroke-width="4"/>', 'Globe terrestre qui tourne, avec une croix au centre'); dit.textContent = `Sous la croix : ${Math.abs(e.a)}°${e.a ? e.a > 0 ? ' Nord' : ' Sud' : ''} et ${Math.abs(e.b)}°${e.b ? e.b > 0 ? ' Est' : ' Ouest' : ''}`; }; vue();
          // le globe se tourne au doigt ou à la souris ; les boutons avancent de 10° ou de 1°, et défilent si l’on reste appuyé
          const curs = {}, pose = (k, v) => { const m = k === 'a' ? 90 : 180; e[k] = Math.max(-m, Math.min(m, Math.round(v))); curs[k].value = e[k]; };
          const reg = (k, t, m) => {
            const r = curs[k] = h('input', { type: 'range', min: -m, max: m, step: 1, value: 0, 'aria-label': t, oninput: () => { e[k] = +r.value; vue(); } });
            const pas = n => {
              let attente, file, long = false; const va = () => { pose(k, e[k] + n); vue(); }, fin = () => { clearTimeout(attente); clearInterval(file); };
              const b = h('button', { class: 'tuile', type: 'button', 'aria-label': `${t} ${n > 0 ? '+' : '−'}${Math.abs(n)}°`, onclick: () => { if (long) { long = false; return; } U.sound('pop'); va(); } }, `${n > 0 ? '+' : '−'}${Math.abs(n)}°`);
              b.addEventListener('pointerdown', () => { long = false; fin(); attente = setTimeout(() => { long = true; file = setInterval(() => b.isConnected ? va() : fin(), Math.abs(n) > 1 ? 160 : 60); }, 350); });
              ['pointerup', 'pointerleave', 'pointercancel'].forEach(x => b.addEventListener(x, fin)); b.addEventListener('contextmenu', x => x.preventDefault()); return b;
            };
            return h('div', { class: 'reglage' }, h('span', {}, t), pas(-10), pas(-1), pas(1), pas(10), r);
          };
          let prise = null; fig.classList.add('tournant');
          fig.addEventListener('pointerdown', x => { prise = { x: x.clientX, y: x.clientY, a: e.a, b: e.b, r: fig.querySelector('svg').getBoundingClientRect().height * 190 / 430 }; fig.setPointerCapture(x.pointerId); });
          fig.addEventListener('pointermove', x => { if (!prise) return; const g = 57.3 / prise.r; pose('a', prise.a + (x.clientY - prise.y) * g); pose('b', prise.b - (x.clientX - prise.x) * g); vue(); });
          ['pointerup', 'pointercancel'].forEach(x => fig.addEventListener(x, () => { prise = null; }));
          z.append(h('p', { class: 'telegramme' }, `TÉLÉGRAMME ${i + 1} · ${Math.abs(a)}° ${a > 0 ? 'N' : 'S'} · ${Math.abs(b)}° ${b > 0 ? 'E' : 'O'} · STOP`), h('div', { class: 'deux large telegr' }, fig, h('div', { class: 'zone' }, dit, reg('a', 'Sud ↔ Nord', 90), reg('b', 'Ouest ↔ Est', 180), bouton('Atterrir', () => { if (Math.abs(e.a - a) <= 3 && Math.abs(e.b - b) <= 3) { E.noter('v-' + d.q[i], nom, `<p>${MONDE[d.q[i]][3]}</p>`); return suivant(`C’est ${nom} ! ${MONDE[d.q[i]][3]}`); } non(Math.abs(e.a + a) <= 3 && Math.abs(a) > 3 ? 'Bon angle, mais du mauvais côté de l’équateur.' : Math.abs(e.b + b) <= 3 ? 'Bon angle, mais du mauvais côté de Greenwich.' : Math.abs(e.a - a) > 3 ? 'La latitude (N ou S) ne correspond pas encore.' : 'La longitude (E ou O) ne correspond pas encore.'); }))));
        }, 'Les trois télégrammes sont partis.');
      },
      rappel: '<p>N ou S : la <b>latitude</b>, au nord ou au sud de l’équateur.</p><p>E ou O : la <b>longitude</b>, à l’est ou à l’ouest du méridien de Greenwich.</p>',
      pouce: d => `<p>Premier télégramme : fais tourner le globe jusqu’à ${Math.abs(MONDE[d.q[0]][0])}° ${MONDE[d.q[0]][0] > 0 ? 'Nord' : 'Sud'}, puis ${Math.abs(MONDE[d.q[0]][1])}° ${MONDE[d.q[0]][1] > 0 ? 'Est' : 'Ouest'}.</p>`,
      solution: d => `<p>${d.q.map(k => { const [a, b, n] = MONDE[k]; return `${Math.abs(a)}° ${a > 0 ? 'Nord' : 'Sud'} et ${Math.abs(b)}° ${b > 0 ? 'Est' : 'Ouest'} : <b>${n}</b>`; }).join('<br>')}</p>`,
      victoire: 'Le commandant : « Messages transmis ! Tu as le pied marin. »', apres: 'Les télégrammes sont partis.'
    },
    /* ================= Le toit ================= */
    {
      id: 'toit1', ch: 6, titre: 'Hisser l’étoile', partie: 'Calculer une longueur',
      tirage: R => { const n = R.melange([10, 20, 30, 50]); return { q: [['sin', n[0], 37], ['cos', n[1], 37], ['hyp', R.un([4, 6, 9]), 30]] }; },
      consigne: 'Le câble de l’étoile forme un triangle rectangle avec le mât et le toit. Choisis le bon calcul.',
      rendu(ctx) {
        const { d, non, bien } = ctx;
        manches(ctx, 3, (i, z, suivant) => {
          const [t, n, g] = d.q[i], r = t === 'hyp' ? 2 * n : t === 'sin' ? n * .6 : n * .8, plus = t === 'hyp' ? tx(456, 160, `${n} m`, 27, '#8ecbff', 'start') + tx(252, 142, '? m', 30, '#ffe3a0') : tx(252, 142, `${n} m`, 27, '#ffe3a0') + (t === 'sin' ? tx(456, 160, '? m', 30, '#8ecbff', 'start') : tx(280, 294, '? m', 30, '#8ecbff'));
          const o = t === 'hyp' ? [`${n} ÷ sin(30°)`, `${n} × sin(30°)`, `${n} × cos(30°)`] : [`${n} × sin(${g}°)`, `${n} × cos(${g}°)`, `${n} × tan(${g}°)`], bon = t === 'cos' ? 1 : 0, ordre = [1, 0, 2], suite = h('div', { class: 'zone' });
          const ch = tuiles(ordre.map(k => o[k]), k => { if (ordre[k] !== bon) { ch.vide(); return non(t === 'hyp' ? 'On connaît le côté opposé et on cherche l’hypoténuse : sin = opposé ÷ hypoténuse.' : 'On connaît l’hypoténuse. Le côté cherché est-il opposé ou adjacent à l’angle ?'); } ch.b.forEach(b => { b.disabled = true; }); bien('Bon calcul ! Termine-le.'); const c = nb('longueur', { unite: 'm' }); suite.append(h('p', { class: 'etapes' }, t === 'hyp' ? 'sin(30°) = 0,5' : t === 'sin' ? 'sin(37°) ≈ 0,6' : 'cos(37°) ≈ 0,8'), code(o[bon] + ' ≈', c)); valider(suite, [c], [r], 'Tirer le câble', () => suivant('Longueur exacte : l’étoile monte !'), () => non(t === 'hyp' ? 'Diviser par 0,5, c’est multiplier par 2.' : `${n} × 0,${t === 'sin' ? 6 : 8} : calcule ${n / 10} × ${t === 'sin' ? 6 : 8}.`)); c.i.focus({ preventScroll: true }); E.typo(suite); });
          z.append(h('p', { class: 'demande' }, ['Quelle est la hauteur du mât ?', 'À quelle distance du mât fixer le câble ?', 'Quelle longueur de câble faut-il ?'][i]), div(svg('0 0 560 300', triangle(['', '', ''], `${g}°`, { droit: [430, 262], sommet: [130, 262], haut: [430, g === 37 ? 36 : 89] }, plus), `Triangle rectangle, angle de ${g} degrés`), 'figure'), ch.el, suite);
        }, 'L’étoile est tout en haut du mât.');
      },
      rappel: `<p>cos = ${frac('adjacent', 'hypoténuse')} &nbsp; sin = ${frac('opposé', 'hypoténuse')} &nbsp; tan = ${frac('opposé', 'adjacent')}</p><p>Côté opposé = hypoténuse × sin(angle). Côté adjacent = hypoténuse × cos(angle).</p>`,
      pouce: d => `<p>1. Le mât est opposé à l’angle : sinus. 2. Le sol est adjacent à l’angle : cosinus. 3. Hypoténuse = opposé ÷ sinus.</p>`,
      solution: d => `<p>${d.q.map(([t, n]) => t === 'hyp' ? `${n} ÷ 0,5 = <b>${2 * n} m</b>` : `${n} × 0,${t === 'sin' ? 6 : 8} = <b>${fr(n * (t === 'sin' ? 6 : 8) / 10)} m</b>`).join('<br>')}</p>`,
      victoire: 'Céleste : « Une étoile de plus dans le ciel ! Et si on rallumait l’enseigne ? »', apres: 'L’étoile brille en haut du mât.'
    },
    {
      id: 'toit2', ch: 5, titre: 'Les trois tubes de néon', partie: 'Calcul rapide avec la distributivité',
      besoin: () => FAIT('toit1') ? null : 'Céleste : « Hisse d’abord mon étoile ! Sans elle, l’enseigne n’a pas de courant. »',
      tirage: R => { const k = distincts(R, 3, 3, 9); return { q: [[k[0], 100, 1, 2], [k[1], 100, -1, 1], [k[2], 50, 1, 2]] }; },
      consigne: 'Chaque tube s’allume avec un produit calculé de tête. Coupe le grand nombre en deux, puis distribue.',
      rendu(ctx) {
        const { d, non } = ctx, cs = ['#ff6fb4', '#5ff0e6', '#ffe08a'];
        manches(ctx, 3, (i, z, suivant) => {
          const [k, c, s, u] = d.q[i], n = c + s * u, c1 = nb('première partie', { large: 3 }), c2 = nb('seconde partie'), c3 = nb('résultat', { large: 3 });
          z.append(div(svg('0 0 560 90', [0, 1, 2].map(j => `<rect x="${20 + j * 180}" y="30" width="160" height="26" rx="13" fill="${j < i ? cs[j] : '#3c3760'}" stroke="#120c1c" stroke-width="4" ${j < i ? `style="filter:drop-shadow(0 0 10px ${cs[j]})"` : ''}/>`).join(''), ''), 'figure'), h('div', { class: 'egalites' }, code(`${k} × ${n} = ${k} × (${c} ${s > 0 ? '+' : '−'} ${u})`), code(`= ${k} × ${c} ${s > 0 ? '+' : '−'} ${k} × ${u}`), code('=', c1, s > 0 ? '+' : '−', c2, '=', c3)));
          valider(z, [c1, c2, c3], [k * c, k * u, k * n], 'Allumer le tube', () => suivant('Le tube grésille… et s’allume !'), r => non(!r[0] ? `${k} × ${c} : calcule ${k} × ${c / 10}, puis ajoute un zéro.` : !r[1] ? `La seconde partie est ${k} × ${u}.` : s > 0 ? 'Ajoute les deux parties.' : 'Attention au signe : on enlève la seconde partie.'));
        }, 'Les trois tubes sont allumés !');
      },
      rappel: `<p>Exemple : 7 × 102 = 7 × (100 + 2) = 700 + 14 = 714.</p><p>Exemple : 7 × 99 = 7 × (100 − 1) = 700 − 7 = 693.</p>`,
      pouce: d => `<p>Premier tube : ${d.q[0][0]} × 100 = ${d.q[0][0] * 100}, puis ${d.q[0][0]} × ${d.q[0][3]}.</p>`,
      solution: d => `<p>${d.q.map(([k, c, s, u]) => `${k} × ${c + s * u} = ${k * c} ${s > 0 ? '+' : '−'} ${k * u} = <b>${k * (c + s * u)}</b>`).join('<br>')}</p>`,
      victoire: 'Céleste : « On doit nous voir depuis la Lune ! »', apres: 'L’enseigne illumine toute la ville.'
    },
    /* ================= La chambre ================= */
    {
      id: 'maquette', ch: 8, titre: 'La maquette en désordre', partie: 'Placer des points dans l’espace',
      tirage: (R, D) => ({ q: R.melange(PREMIERS).slice(0, 3).map(l => [l, D.plaque.p[l]]), dep: [0, 1, 2].map(() => [R.ent(0, 6), R.ent(0, 4), R.ent(0, 5)]) }),
      consigne: 'Octave : « Voilà pourquoi mon hôtel tourne en rond : ma maquette est en désordre ! Remets chaque pièce à sa place. »',
      rendu(ctx) {
        const { d, non } = ctx;
        manches(ctx, 3, (i, z, suivant) => {
          const [l, but] = d.q[i], q = [...d.dep[i]]; if (memes(q, but)) q[0] = q[0] ? 0 : 6; const p3 = pave(LIM, { u: 60 }), fig = div('', 'pave3d'), vue = () => { fig.innerHTML = svg(`0 0 ${p3.W} ${p3.Ht}`, p3.g + d.q.slice(0, i).map(([m, c]) => point(p3, c, LETTRE[m], TEINTE[m], false)).join('') + point(p3, q, LETTRE[l], TEINTE[l]), 'Pavé droit gradué avec la pièce à déplacer'); }; vue();
          const bouge = (k, v) => { const w = q[k] + v; if (w < 0 || w > LIM[k]) return E.dire('On sort de l’hôtel par là !'); q[k] = w; U.sound('pop'); vue(); };
          const axe = (k, t, c) => h('div', { class: 'reglage axe-' + k }, h('span', { style: `color:${c}` }, t), h('button', { class: 'tuile', type: 'button', 'aria-label': t + ' moins 1', onclick: () => bouge(k, -1) }, '−'), h('button', { class: 'tuile', type: 'button', 'aria-label': t + ' plus 1', onclick: () => bouge(k, 1) }, '+'));
          z.append(h('p', { class: 'demande' }, `${LIEUX[l]} : ${LETTRE[l]} ${co(but)}`), h('div', { class: 'deux large' }, fig, h('div', { class: 'zone' }, axe(0, 'vers la droite', AX.x), axe(1, 'vers le fond', AX.y), axe(2, 'vers le haut', AX.z), bouton('Poser la pièce', () => memes(q, but) ? suivant('Clac ! La pièce est à sa place.') : non(permute(q, but) ? 'Les bons nombres, mais dans le mauvais ordre : abscisse (droite), ordonnée (fond), altitude (haut).' : q[0] !== but[0] ? 'Vérifie l’abscisse : combien de cases vers la droite ?' : q[1] !== but[1] ? 'Vérifie l’ordonnée : combien de cases vers le fond ?' : 'Vérifie l’altitude : combien de cases vers le haut ?')))));
        }, 'La maquette est juste. Tout l’hôtel vient de trembler !');
      },
      rappel: `<p>Trois coordonnées, toujours dans cet ordre : (<b>abscisse</b> ; <b>ordonnée</b> ; <b>altitude</b>).</p><p>On part de O : on avance le long de ${V('x')}, puis de ${V('y')}, puis on monte le long de ${V('z')}.</p>`,
      pouce: d => `<p>${LIEUX[d.q[0][0]]} : ${d.q[0][1][0]} vers la droite, ${d.q[0][1][1]} vers le fond, ${d.q[0][1][2]} vers le haut, en partant de O.</p>`,
      solution: d => `<p>${d.q.map(([l, p]) => `${LIEUX[l]} ${co(p)} : ${p[0]} vers la droite, ${p[1]} vers le fond, ${p[2]} vers le haut`).join('<br>')}</p>`,
      gain: () => E.prendre('cle'), victoire: 'Octave : « Cinquante ans que je la cherche, cette erreur ! Tiens, la clé de la porte tambour. Je descends avec toi. »', apres: 'La maquette est parfaite. L’hôtel aussi, du coup.'
    },
    /* ================= La porte tambour ================= */
    {
      id: 'porte', ch: 0, titre: 'La porte tambour', partie: 'Tous ensemble',
      tirage: R => ({ q: GROUPES.map(([, L]) => { const o = R.melange(L); return Array.from({ length: 6 }, (_, i) => { const [t, ...r] = QUESTIONS[o[i % o.length]](R); return { t, r, m: R.melange([0, 1, 2]) }; }); }) }),
      consigne: 'Tout le monde pousse ! Chaque aile se débloque avec deux bonnes réponses.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || [0, 0, 0, 0]; etat.i = etat.i || [0, 0, 0, 0]; const ailes = h('div', { class: 'ailes-p', 'aria-hidden': 'true' }), z = h('div', { class: 'zone' }); zone.append(ailes, z);
        const aller = () => {
          const g = etat.n.findIndex(n => n < 2); ailes.replaceChildren(...etat.n.map((n, i) => h('span', { class: n >= 2 ? 'ouverte' : i === g ? 'ici' : '' }, h('i', { class: n > 0 ? 'on' : '' }), h('i', { class: n > 1 ? 'on' : '' })))); if (g < 0) return ok('Les quatre ailes tournent. La sortie est ouverte !');
          const q = d.q[g][etat.i[g] % 6], t = tuiles(q.m.map(k => q.r[k]), v => { if (fige) return; fige = true; etat.i[g]++; if (q.m[v] === 0) { etat.n[g]++; garder(); if (etat.n[g] === 2) { E.bruitage('tambour'); bien('Une aile se débloque !'); } else bien('Oui ! Encore une pour cette aile.'); setTimeout(aller, 350); } else { garder(); t.b[v].classList.add('faux'); t.b[q.m.indexOf(0)].classList.add('ok'); non('La bonne réponse est en vert.'); setTimeout(aller, 2200); } }); let fige = false;
          z.replaceChildren(h('p', { class: 'etapes' }, GROUPES[g][0]), h('p', { class: 'demande q', html: q.t }), t.el); t.el.classList.add('reponses'); E.typo(z);
        }; aller();
      },
      rappel: `<p>${V('k')}(${V('a')} + ${V('b')}) = ${V('ka')} + ${V('kb')}.</p><p>cos = ${frac('adjacent', 'hypoténuse')} &nbsp; sin = ${frac('opposé', 'hypoténuse')} &nbsp; tan = ${frac('opposé', 'adjacent')}</p><p>Médiane : au milieu de la série rangée. Étendue : plus grande − plus petite.</p><p>Coordonnées : (abscisse ; ordonnée ; altitude).</p>`,
      pouce: () => '<p>Prends ton temps : il n’y a pas de chrono sur chaque question. Élimine d’abord la réponse impossible.</p>',
      solution: d => d.q.map((L, g) => `<p><b>${GROUPES[g][0]}</b><br>${L.map(q => `${q.t} ${q.r[0]}`).join('<br>')}</p>`).join(''),
      victoire: 'La porte tourne… et cette fois, elle mène dehors !', apres: 'La porte est ouverte. Le soleil se lève.', suite: () => E.gagner()
    }
  ];

  /* ---------- Médailles et indices ---------- */
  const medailleDe = i => E.donnees('plaque').m[i], nbM = () => CLIENTS.filter(fini).length + (FAIT('intro') ? 1 : 0);
  const gravure = v => div(`<svg viewBox="0 0 120 120" width="120" height="120" aria-hidden="true"><defs><linearGradient id="g-or2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffeab0"/><stop offset=".5" stop-color="#dfa441"/><stop offset="1" stop-color="#855417"/></linearGradient></defs><path d="M34 0h22l10 30H48zM86 0H64L54 30h18z" fill="#c8334e"/><circle cx="60" cy="74" r="42" fill="url(#g-or2)" stroke="#3a2106" stroke-width="4"/><circle cx="60" cy="74" r="33" fill="none" stroke="#7d4e15" stroke-width="2.5"/><text x="60" y="90" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="46" fill="#3a2106">${v}</text></svg>`, 'gravure');
  const MERCI = { voyages: 'Ma médaille est à toi. Et si tu croises Octave, dis-lui qu’il me doit une partie d’échecs !', toit: 'De là-haut, j’ai compté les fenêtres de l’hôtel. Il y en a une de trop… Sa chambre existe !' };
  CLIENTS.forEach((l, i) => { const e = ENIGMES.find(q => q.id === DERNIERE[l]); e.suite = () => {
    const ind = INDICE[l]; E.bruitage('medaille'); if (ind) E.noter('i-' + l, `Indice de ${E.NOMSP[l === 'cuisine' ? 'chef' : { jardin: 'paon', bibliotheque: 'koala', bal: 'flamant' }[l]]}`, `<p>${ind}</p>`);
    const v = l === 'bibliotheque' || l === 'bal' ? 'toit' : 'voyages', nouveau = ind && connue(v) && !E.vu(v), tout = CLIENTS.every(fini);
    E.fenetre('Une médaille et un indice', `${nbM()} médaille${nbM() > 1 ? 's' : ''} sur 7`, h('div', { class: 'corps merci' }, gravure(medailleDe(i + 1)), h('div', { class: 'zone' }, h('p', { class: 'consigne' }, ind ? `« ${ind} »` : `« ${MERCI[l]} »`), nouveau ? h('p', { class: 'etapes' }, `Tu as les deux indices : ${LIEUX[v].toLowerCase()} est apparu sur le plan de l’ascenseur.`) : tout ? h('p', { class: 'etapes' }, 'Tu as les sept médailles ! La plaque de bronze du hall t’attend.') : null, bouton('Merci !', () => { E.fermer(); E.dire(tout ? 'Sept médailles ! Direction le hall : la plaque de bronze brille.' : 'Encore une sonnette qui se tait. L’ascenseur est prêt !'); }))));
  }; });

  /* ---------- L’ascenseur : on tape les coordonnées, la cabine glisse le long des trois axes ---------- */
  let cible = null;
  const ouvrirAscenseur = () => {
    if (E.occupe()) return; if (!FAIT('intro')) { E.dire('Pip : « Attends ! Essaie d’abord la porte tambour, au milieu du hall. »'); U.sound('bad'); return; }
    const ici = E.etat().lieu, D = P(), p3 = pave(LIM, { u: 62 }), fig = div('', 'pave3d'), cs = ['abscisse', 'ordonnée', 'altitude'].map(t => nb(t, { large: 1 })), msg = h('p', { class: 'message', role: 'status' }), droite = h('div', { class: 'zone commandes' });
    const dispo = Object.keys(LIEUX).filter(connue), neuves = dispo.filter(l => l !== ici && !E.vu(l)); if (!neuves.includes(cible)) cible = neuves[0] || null; let part = false;
    const vue = () => { fig.innerHTML = svg(`0 0 ${p3.W} ${p3.Ht}`, p3.g + dispo.filter(l => l !== cible && E.vu(l)).map(l => point(p3, D[l], LETTRE[l], TEINTE[l], false)).join('') + (PREMIERS.includes(cible) ? point(p3, D[cible], LETTRE[cible], TEINTE[cible]) : '') + `<g class="cab" transform="translate(${p3.X(...D[ici]).map(Math.round)})"><rect x="-17" y="-22" width="34" height="42" rx="6" fill="#fff3c4" stroke="#f0bf5a" stroke-width="6"/><path d="M0-22V20" stroke="#7d4e15" stroke-width="3"/></g>`, 'Plan de l’hôtel : un pavé droit gradué. x vers la droite, y vers le fond, z vers le haut'); };
    const partir = (l, q) => { if (part) return; part = true; droite.querySelectorAll('button,input').forEach(b => { b.disabled = true; }); E.bruitage('ascenseur'); const a = D[ici], et = [a, [q[0], a[1], a[2]], [q[0], q[1], a[2]], q].map(c => p3.X(...c)), g = fig.querySelector('.cab'); fig.querySelector('svg').append(g); const calme = matchMedia('(prefers-reduced-motion: reduce)').matches; if (!calme) g.animate(et.map(([X, Y]) => ({ transform: `translate(${X}px,${Y}px)` })), { duration: 1700, easing: 'ease-in-out', fill: 'forwards' });
      setTimeout(() => { if (!fig.isConnected) return; if (l) { cible = null; E.fermer(); E.aller(l); } else { part = false; droite.querySelectorAll('button,input').forEach(b => { b.disabled = false; }); cs.forEach(c => { c.i.readOnly = false; }); vue(); } }, calme ? 400 : 1900); };
    const aller = () => {
      if (cs.some(c => !c.v.trim())) { msg.className = 'message'; msg.textContent = 'Il faut trois nombres : abscisse, ordonnée, altitude.'; return; }
      const q = cs.map(c => E.lire(c.v)); if (q.some((v, i) => v == null || v % 1 || v < 0 || v > LIM[i])) { msg.className = 'message non'; msg.textContent = `L’ascenseur ne va pas si loin : ${V('x').replace(/<[^>]*>/g, '')} de 0 à 6, y de 0 à 4, z de 0 à 5.`; return; }
      const l = Object.keys(LIEUX).find(k => memes(D[k], q) && (k !== 'chambre' || FAIT('plaque'))); if (l === ici) { msg.className = 'message'; msg.textContent = 'Tu y es déjà !'; return; }
      if (l) { msg.className = 'message bien'; msg.textContent = `${LIEUX[l]} ! En route.`; cs.forEach(c => c.marque(true)); return partir(l, q); }
      U.sound('bad'); msg.className = 'message non'; const b = cible && D[cible]; if (b) cs.forEach((c, i) => c.i.classList.toggle('faux', q[i] !== b[i]));
      msg.textContent = b && permute(q, b) ? 'Un couloir vide… Tu as les bons nombres, mais pas dans le bon ordre : abscisse, ordonnée, altitude.' : `${co(q)} : un couloir vide. ${PREMIERS.includes(cible) ? 'Pars de O et suis les pointillés : x, puis y, puis z.' : 'Relis les indices.'}`; partir(null, q);
    };
    const choixN = neuves.length ? h('div', { class: 'ligne neuves' }, ...neuves.map(l => h('button', { class: 'tuile dest', type: 'button', 'aria-pressed': String(l === cible), style: `--c:${TEINTE[l]}`, onclick: e => { cible = l; U.sound('pop'); choixN.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); cs.forEach(c => { c.i.value = ''; c.i.classList.remove('faux'); }); msg.textContent = ''; vue(); texte(); } }, h('b', {}, LETTRE[l]), LIEUX[l]))) : null, aide = h('p', { class: 'etapes' });
    const texte = () => { aide.innerHTML = !cible ? 'Tu connais toutes les pièces ouvertes.' : PREMIERS.includes(cible) ? `Lis les coordonnées de ${LETTRE[cible]} sur le plan, en suivant les pointillés depuis O.` : cible === 'chambre' ? 'La plaque de bronze t’a donné son adresse (elle est dans le carnet).' : cible === 'voyages' ? `${INDICE.jardin} ${INDICE.cuisine}` : `${INDICE.bibliotheque} ${INDICE.bal}`; };
    const vues = dispo.filter(l => l !== ici && E.vu(l));
    texte(); droite.append(...[neuves.length ? h('p', { class: 'titre-c' }, 'Nouvelle pièce') : null, choixN, aide, neuves.length ? h('div', { class: 'ligne adresse-t' }, h('span', { class: 'triplet' }, '(', cs[0].el, ' ; ', cs[1].el, ' ; ', cs[2].el, ')'), bouton('Partir', aller)) : null, msg, vues.length ? h('p', { class: 'titre-c' }, 'Y retourner') : null, vues.length ? h('div', { class: 'ligne' }, ...vues.map(l => h('button', { class: 'tuile dest' + (attend(l) ? ' attend' : ''), type: 'button', style: `--c:${TEINTE[l]}`, onclick: () => partir(l, D[l]) }, h('b', {}, LETTRE[l]), LIEUX[l]))) : null].filter(Boolean)); E.entree(droite, aller); vue();
    E.fenetre('L’ascenseur', 'Il va à droite, au fond et en haut', h('div', { class: 'corps deux-asc' }, fig, droite), 'e-ascenseur');
  };
  /* Une pièce « attend » si l’on peut y faire quelque chose maintenant */
  const attend = l => l === 'hall' ? suiteHall() !== 'ascenseur' : l === 'chambre' ? !FAIT('maquette') : !fini(l) && (!FAIT(PREMIERE[l]) || !VEUT[l] || FAIT('objet-' + l) || E.a(VEUT[l]));
  const PREMIERE = { jardin: 'jardin1', cuisine: 'cuisine1', bibliotheque: 'biblio1', bal: 'bal1', voyages: 'voyages1', toit: 'toit1' };
  const suiteHall = () => !FAIT('intro') || (FAIT('maquette') && !FAIT('porte')) ? 'porte' : CLIENTS.every(fini) && !FAIT('plaque') ? 'plaque' : 'ascenseur';
  /* Contour lumineux : l’endroit où la suite se trouve */
  E.lueurs = () => { const S = E.etat(); if (!S) return null; const l = S.lieu; if (l === 'hall') return suiteHall(); if (l === 'chambre') return FAIT('maquette') ? 'ascenseur' : 'maquette'; return fini(l) || !attend(l) ? 'ascenseur' : FAIT(PREMIERE[l]) ? DERNIERE[l] : null; };

  /* ---------- Les clients : qui attend quoi ---------- */
  const QUI = { jardin: 'paon', cuisine: 'chef', bibliotheque: 'koala', bal: 'flamant', voyages: 'morse', toit: 'girafe' };
  const clients = () => {
    const c = h('div', { class: 'corps clients' }, ...CLIENTS.map((l, i) => { const k = connue(l), v = E.vu(l), f = fini(l); return h('div', { class: 'client' + (f ? ' ok' : ''), style: `--c:${TEINTE[l]}` }, k ? h('img', { src: E.IMG[QUI[l]], alt: '' }) : h('span', { class: 'inconnu' }, '?'), h('div', {}, h('b', {}, k ? E.NOMSP[QUI[l]] : 'Sonnette muette'), h('p', {}, !k ? 'Il manque des indices pour trouver cette pièce.' : f ? `Rassuré. ${INDICE[l] || 'Médaille reçue.'}` : !v ? `Sa sonnette s’affole. ${LIEUX[l]}, ${LETTRE[l]} sur le plan.` : VEUT[l] && !FAIT('objet-' + l) ? (E.a(VEUT[l]) ? `Il te reste à lui donner ${OBJETS[VEUT[l]][0]} : c’est dans ton sac !` : `Demande : ${OBJETS[VEUT[l]][0]}.`) : 'A encore besoin d’aide.')), f ? h('span', { class: 'medaille mini', title: 'Sa médaille' }, String(medailleDe(i + 1))) : null); }));
    E.fenetre('Les sonnettes', `${nbM()} médaille${nbM() > 1 ? 's' : ''} sur 7`, c, 'e-clients');
  };

  /* ---------- Curiosités : savants, inventions, bâtiments, œuvres ---------- */
  const FICHES = {
    descartes: ['René Descartes', '1596 – 1650 · philosophe et mathématicien français', 'descartes', 'En 1637, il explique comment repérer un point par des nombres. C’est de lui que vient le mot « cartésien ». Sans cette idée, impossible de commander cet ascenseur !', 'Repérage dans l’espace'],
    tambour: ['La porte tambour', 'Invention de Theophilus Van Kannel, 1888', ['hall', '590 20 420 660'], 'Cet inventeur américain la conçoit pour garder la chaleur : elle est toujours ouverte et toujours fermée à la fois. Avec quatre ailes, l’angle entre deux vitres voisines est de 90°.', 'Une invention et les angles'],
    nympheas: ['Le Bassin aux nymphéas', 'Claude Monet, 1899', 'nympheas', 'Monet a fait creuser ce bassin dans son jardin de Giverny, puis il a peint ses nénuphars environ 250 fois. Le pont japonais et son reflet jouent avec la symétrie.', 'Art et géométrie'],
    serre: ['Le Crystal Palace', 'Joseph Paxton, Londres, 1851', ['jardin', '500 0 620 420'], 'Ce palais de verre de plus de 500 m de long a été monté en quelques mois. Son secret : des pièces toutes pareilles, répétées des milliers de fois. Calculer pour une travée suffisait, il restait à multiplier.', 'Un bâtiment et la distributivité'],
    papin: ['La marmite de Denis Papin', 'Invention de 1679', ['cuisine', '470 290 280 170'], 'Ce savant français, né à Blois, enferme la vapeur dans une marmite : l’eau bout à plus de 100 °C et tout cuit plus vite. Il y ajoute la première soupape de sécurité. C’est l’ancêtre de la cocotte-minute.', 'Une invention'],
    laitiere: ['La Laitière', 'Johannes Vermeer, vers 1658', 'laitiere', 'Sur le vrai tableau, on a trouvé un minuscule trou d’épingle près de la main : Vermeer y accrochait sans doute un fil enduit de craie pour tracer ses lignes de perspective.', 'Art et géométrie'],
    nightingale: ['Florence Nightingale', '1820 – 1910 · infirmière et statisticienne britannique', 'nightingale', 'Pendant la guerre de Crimée, elle compte les morts et leurs causes. Ses diagrammes montrent que les maladies tuent plus que les combats, et ils font changer l’hygiène des hôpitaux.', 'Statistiques'],
    regiomontanus: ['Regiomontanus', '1436 – 1476 · astronome et mathématicien allemand', 'regiomontanus', 'De son vrai nom Johannes Müller. Vers 1464, il écrit un grand traité sur les triangles. La trigonométrie devient une matière à part entière, et ses tables de sinus guident les navigateurs.', 'Trigonométrie'],
    boulier: ['Le boulier', 'Utilisé depuis des siècles', 'boulier', 'Chaque tige porte un rang : unités, dizaines, centaines. Pour multiplier 102 par 7, on fait 100 × 7 puis 2 × 7 : c’est la distributivité, avec les doigts.', 'Une invention et la distributivité'],
    danse: ['La Classe de danse', 'Edgar Degas, XIXᵉ siècle', 'danse', 'Degas a peint et dessiné des centaines de danseuses. Il décale souvent ses personnages sur un côté et laisse un grand vide : l’œil suit les diagonales du parquet.', 'Art et géométrie'],
    mappemonde: ['La mappemonde', 'Le monde en deux disques', 'mappemonde', 'Impossible d’aplatir une sphère sans la déformer : Carl Friedrich Gauss l’a démontré en 1827. Chaque carte du monde doit donc choisir ce qu’elle abîme, les distances, les angles ou les surfaces.', 'Repérage sur la sphère'],
    eiffel: ['La tour Eiffel', 'Gustave Eiffel et ses ingénieurs, 1889', ['voyages', '960 60 210 360'], 'Sur la tour sont gravés en lettres d’or 72 noms de savants français. Pour la mesurer sans y monter, il suffit d’une distance, d’un angle et d’une tangente.', 'Un bâtiment et la trigonométrie'],
    boussole: ['La boussole', 'Chine, puis le monde entier', ['voyages', '1000 530 152 152'], 'Les marins chinois s’en servent vers l’an 1100. Elle donne le nord, donc la direction. Pour la longitude, il a fallu attendre les horloges de précision de John Harrison, au XVIIIᵉ siècle.', 'Une invention et le repérage'],
    telescope: ['Le télescope', 'Isaac Newton, 1668', ['toit', '230 500 260 280'], 'Les premières lunettes grossissaient grâce à des lentilles. Newton les remplace par un miroir courbe. Aujourd’hui, le miroir du télescope spatial James-Webb mesure 6,5 m de diamètre.', 'Une invention'],
    lune: ['La distance de la Lune', 'Hipparque, IIᵉ siècle avant J.-C.', ['toit', '120 30 260 250'], 'Cet astronome grec estime la distance de la Lune avec des angles et des triangles. Il construit pour cela l’une des premières tables de trigonométrie connues.', 'Trigonométrie'],
    boole: ['George Boole', '1815 – 1864 · mathématicien britannique', 'boole', 'En 1854, il calcule avec des idées « vraies » ou « fausses » écrites avec des lettres. La distributivité, _x_(_y_ + _z_) = _x__y_ + _x__z_, est l’une de ses règles de base.', 'Distributivité'],
    penrose: ['Le triangle impossible', 'Dessiné par Oscar Reutersvärd en 1934', ['chambre', '370 280 210 230'], 'On peut le dessiner, mais pas le construire. Le mathématicien Roger Penrose et son père l’ont rendu célèbre en 1958, et il a inspiré l’artiste Escher. Nos yeux croient voir trois dimensions là où il n’y en a que deux.', 'Repérage dans l’espace']
  };
  const TF = Object.keys(FICHES).length, nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length, italique = t => t.replace(/_([a-z])_/g, '<i class="var">$1</i>');
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.a('f-' + id)) E.etat().objets.push('f-' + id); E.garderPartie();
    const vue = typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : E.DECORS[im[0]]().replace(/viewBox="0 0 1600 900" role="group"/, `viewBox="${im[1]}" role="img"`).replace('xMidYMid meet', 'xMidYMid slice').replace(/<rect class="lueur"[^>]*>/g, '').replace(/ (data-z|tabindex)="[^"]*"| role="button"/g, '');
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne', html: italique(t) }), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Curiosité notée : ${nom}. ${nbF()} sur ${TF}.`);
  };
  E.garderPartie = () => E.noter('curieux', 'Curiosités', ''); // enregistre la partie

  /* ---------- Dialogues ---------- */
  const dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const hote = l => () => { const o = VEUT[l]; if (fini(l)) return dit(l === 'bibliotheque' ? 'Monsieur Morphée ronfle. Surtout, ne le réveille pas.' : 'Encore merci ! On se retrouve dans le hall.')(); if (FAIT(PREMIERE[l]) && (!o || FAIT('objet-' + l) || E.a(o))) return E.ouvrir(DERNIERE[l]); dit(DIT[l][FAIT(PREMIERE[l]) ? 1 : 0])(); };
  const DIT = {
    jardin: ['Argus : « Mes vannes sont toutes mélangées, et mes pots ont soif ! Aide-moi, puis trouve-moi un projecteur pour ma reine de la nuit. »', 'Argus : « Il me faut un projecteur. Ophélie en a, dans la salle de bal. »'],
    cuisine: ['Barnabé : « Cinq assiettes, et aucune pareille ! Un client va se plaindre. Et il me faut un citron pour ma tarte… »', 'Barnabé : « Un citron, vite ! Argus en fait pousser au jardin d’hiver. »'],
    bibliotheque: ['Monsieur Morphée : « Trois nuits sans dormir… Tu vois la partition, tout en haut de l’échelle ? Moi, je rêve d’un chocolat chaud. »', 'Monsieur Morphée : « Un chocolat chaud… Barnabé en prépare, à la cuisine. »'],
    bal: ['Ophélie : « Cette piste est capricieuse ! Allume-la, et je te donne un projecteur. Et si tu trouves ma partition… »', 'Ophélie : « Ma partition doit être à la bibliothèque. »'],
    voyages: ['Le commandant Boréal : « Sonnette ? Quelle sonnette ? C’est une corne de brume ! Viens lire mes escales sur le globe. »', 'Le commandant : « Aux télégrammes ! »'],
    toit: ['Céleste : « J’ai fait un vœu en regardant une étoile filante : hisser la mienne tout en haut du mât. »', 'Céleste : « L’enseigne, maintenant ! Le boîtier est derrière moi. »']
  };
  const PAROLE = {
    hall: () => !FAIT('intro') ? 'Je suis Pip, la liftière. Tu voulais sortir ? Essaie la porte tambour. Tu vas rire.' : { porte: 'Tout le monde est là ! Octave a la clé. À la porte tambour !', plaque: 'Sept médailles ! Va voir la plaque de bronze, à côté de l’ascenseur.', ascenseur: FAIT('porte') ? 'Le soleil se lève.' : FAIT('plaque') ? 'On connaît l’adresse secrète. À l’ascenseur !' : 'Le hall. Chaque client rassuré descend ici. On repart ?' }[suiteHall()],
    jardin: () => 'Le jardin d’hiver ! Ici, même la nuit, les plantes ont soif.', cuisine: () => 'La cuisine. Barnabé cuisine toujours pour cinquante, même quand ils sont six.', bibliotheque: () => 'La bibliothèque. Chut… Monsieur Morphée essaie de dormir.', bal: () => 'La salle de bal ! Dommage que la piste soit éteinte.',
    voyages: () => 'Le salon des voyages : le commandant Boréal a tout vu, sauf la sortie.', toit: () => 'Le toit ! Attention au vent. L’enseigne est en panne depuis des années.', chambre: () => 'Mais… les meubles sont au plafond ! Et là, c’est Octave Vertigo en personne !'
  };
  const intro = () => {
    if (FAIT('porte')) return E.gagner(); if (FAIT('maquette')) return E.ouvrir('porte'); E.bruitage('tambour');
    if (FAIT('intro')) return E.dire('Un tour… et te revoilà dans le hall. Il faut trouver Octave Vertigo, l’architecte.');
    E.marquer('intro'); E.noter('intro', 'L’architecte disparu', '<p>Octave Vertigo a disparu il y a cinquante ans, dans son propre hôtel. Lui seul sait réparer la porte.</p>');
    E.fenetre('Retour au hall', 'La porte tambour', h('div', { class: 'corps merci' }, gravure(medailleDe(0)), h('div', { class: 'zone' }, h('p', { class: 'consigne' }, 'Tu pousses la porte, tu fais un tour complet… et tu te retrouves dans le hall.'), h('p', {}, 'Pip : « Elle fait ça à tout le monde. Seul Octave Vertigo, l’architecte, pourrait la réparer. Il a disparu dans une chambre qui n’est sur aucun plan. Les vieux clients ont tous une médaille de lui. Voici la mienne. Rassure-les, ils te donneront la leur ! »'), bouton('Appeler l’ascenseur', () => { E.fermer(); E.dessiner(); E.dire('Quatre sonnettes s’affolent. Va où tu veux, dans l’ordre que tu veux !'); ouvrirAscenseur(); }))));
    E.dessiner();
  };
  const O = id => () => E.ouvrir(id), morceau = (z, f, t) => () => { E.silence(); E.dire(E.musique(z, B(f)) ? t : 'Le silence revient.'); };
  const Z = (l, o) => ({ ascenseur: ouvrirAscenseur, ...(CLIENTS.includes(l) ? { hote: hote(l) } : {}), ...o });
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch0${num}` });

  E.demarrer({
    id: '3e-p2-vertigo', titre: 'La Chambre qui n’existe pas', sur: 'Escape game de maths · 3e, période 2', minutes: 30, depart: 'hall', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Grooms', numero: 'Numéro de nuit', partie: 'Nuit', commencer: 'Entrer dans l’hôtel', reprendre: 'Reprendre la nuit', nouvelle: 'Nouvelle nuit', fin: 'terminée', jauge: 'Nuit', reserve: 'Temps avant l’aube', secours: 'Aube', apres: 'sortis après le lever du soleil', carnet: 'Carnet', but: 'But', bientot: 'Plus que 5 minutes avant l’aube ! Les rappels de cours sont gratuits.', vide: 'L’aube arrive, et l’hôtel s’étire ! Je bloque les ascenseurs : continue, mais vite.' },
    histoire: ['Une panne, la pluie, un vieux palace aux lumières dorées… Tu entres une minute au Grand Hôtel Vertigo. Mais la porte tambour ramène toujours dans le hall.', 'Ici, chaque pièce est un point de l’espace, et l’ascenseur va dans toutes les directions. Va où tu veux, aide les clients, et trouve la chambre qui n’est sur aucun plan.'],
    affiche: E.affiche, guide: { nom: 'Pip, la liftière', img: E.IMG.pip }, pieces: [], enigmes: ENIGMES,
    sac: { citron: { nom: 'un citron', img: `<img src="${E.IMG.citron}" alt="">` }, chocolat: { nom: 'un chocolat chaud', img: `<img src="${E.IMG.chocolat}" alt="">` }, partition: { nom: 'une partition', img: `<svg viewBox="0 0 100 100">${E.OBJ.partition(50, 50, 96)}</svg>` }, projecteur: { nom: 'un projecteur', img: `<img src="${E.IMG.projecteur}" alt="">` }, cle: { nom: 'la clé de la porte tambour', img: `<img src="${E.IMG.cle}" alt="">` } },
    utiliser: (l, z, o) => { if (o === 'cle') { if (z === 'porte') { E.ouvrir('porte'); return true; } return false; } if (OBJETS[o][1] !== l || ![DERNIERE[l], 'hote'].includes(z)) return false; E.ouvrir(DERNIERE[l]); return true; }, passages: z => z === 'ascenseur',
    outils: [{ nom: 'Ascenseur', f: ouvrirAscenseur }, { nom: 'Sonnettes', f: clients }],
    fond: p => p.reste < 300 && !p.faits.porte ? 'presse' : p.lieu,
    objectif: () => FAIT('maquette') ? 'Ouvrir la porte tambour du hall avec Octave.' : FAIT('plaque') ? `Trouver Octave Vertigo dans sa chambre, en ${co(P().chambre)}.` : `Aider les six clients pour réunir les sept médailles (${nbM()} sur 7), puis lire la plaque de bronze du hall. Curiosités : ${nbF()} sur ${TF}.`,
    lignes: () => [['Curiosités', `${nbF()} sur ${TF}`]],
    parcours: '<p>Hall, puis quatre pièces dans n’importe quel ordre (jardin d’hiver, cuisine, bibliothèque, salle de bal). Dans chacune, la première épreuve donne un objet demandé par un autre client : citron → cuisine, chocolat → bibliothèque, partition → salle de bal, projecteur → jardin. Les indices du jardin et de la cuisine situent le salon des voyages ; ceux de la bibliothèque et de la salle de bal situent le toit. Avec les sept médailles, la plaque du hall donne l’adresse de la chambre secrète. Fin au hall, à la porte tambour.</p><p>Pour se déplacer, l’élève tape les coordonnées d’une nouvelle pièce ; une erreur ne coûte pas de temps. Les adresses sont dans la solution de la plaque.</p>',
    lieux: Object.fromEntries(Object.keys(LIEUX).map(l => [l, { nom: LIEUX[l], parole: PAROLE[l], decor: () => { const s = E.lueurs() === 'ascenseur'; document.querySelectorAll('.hud .outil').forEach(b => { if (b.textContent === 'Ascenseur') b.classList.toggle('luit', s); }); return E.DECORS[l](); } }])),
    zones: {
      hall: Z('hall', { porte: intro, plaque: () => FAIT('plaque') ? E.dire(`La plaque donne l’adresse de la chambre : ${co(P().chambre)}.`) : E.ouvrir('plaque'), sonnettes: clients, sonnette: () => { E.bruitage('sonnette'); E.dire('Ding ! Personne au comptoir. Pip : « C’est moi, le comptoir aussi. »'); }, pip: dit(() => PAROLE.hall()), descartes: fiche('descartes') }),
      jardin: Z('jardin', { jardin1: O('jardin1'), jardin2: O('jardin2'), nympheas: fiche('nympheas'), serre: fiche('serre') }),
      cuisine: Z('cuisine', { cuisine1: O('cuisine1'), cuisine2: O('cuisine2'), marmite: fiche('papin'), laitiere: fiche('laitiere') }),
      bibliotheque: Z('bibliotheque', { biblio1: O('biblio1'), biblio2: O('biblio2'), nightingale: fiche('nightingale'), regiomontanus: fiche('regiomontanus'), boulier: fiche('boulier') }),
      bal: Z('bal', { bal1: O('bal1'), bal2: O('bal2'), danse: fiche('danse'), piano: morceau('piano', 'entertainer', 'Scott Joplin, « The Entertainer », 1902. Touche encore le piano pour l’arrêter.'), saxo: morceau('saxo', 'saints', '« When the Saints Go Marching In », air traditionnel de La Nouvelle-Orléans. Le saxophone, lui, a été inventé par le Belge Adolphe Sax vers 1840.') }),
      voyages: Z('voyages', { voyages1: O('voyages1'), voyages2: O('voyages2'), mappemonde: fiche('mappemonde'), eiffel: fiche('eiffel'), boussole: fiche('boussole') }),
      toit: Z('toit', { toit1: O('toit1'), toit2: O('toit2'), telescope: fiche('telescope'), lune: fiche('lune') }),
      chambre: Z('chambre', { maquette: O('maquette'), hote: dit(() => FAIT('maquette') ? 'Octave : « File au hall, je te suis par mon tunnel ! »' : 'Octave : « Un visiteur ! Je suis descendu dormir une heure, il y a… quel jour est-on ? Regarde ma maquette : tout est de travers. »'), boole: fiche('boole'), penrose: fiche('penrose') })
    },
    chapitres: [ch(5, 'Distributivité'), ch(6, 'Trigonométrie'), ch(7, 'Statistiques'), ch(8, 'Repérage dans l’espace')],
    rangs: [
      { si: b => b.reste > 420 && b.err <= 6 && !b.sol, nom: 'Directeurs du palace', mot: 'l’hôtel n’a plus aucun secret pour vous.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Grooms étoilés', mot: 'tous les clients vous réclament déjà.' },
      { si: b => b.reste > 0, nom: 'Visiteurs malins', mot: 'dehors avant l’aube, avec un petit coup de pouce.' },
      { si: () => true, nom: 'Lève-tôt', mot: 'le soleil était debout avant vous, mais la porte est réparée.' }
    ]
  });
})(window.MJ);
