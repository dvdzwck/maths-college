/* La Fête du Grand Truqueur · 5e, période 5 (chapitres 16 à 18).
   On se déplace en petit train sur une droite graduée : pour atteindre une station, il faut jouer des tickets de nombres relatifs dont la somme est le bon trajet.
   Trois attractions dans l’ordre que l’on veut (trois épreuves chacune), puis la roulotte du Truqueur, puis sa roue, repeinte pour devenir honnête.
   Tour = ch. 16 (relatifs), Palais des glaces = ch. 17 (parallélogramme), stands = ch. 18 (probabilités) ; la roulotte mélange les trois.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, EPREUVES, ABSCISSES, sg, ROUE } = E, FAIT = E.fait, frac = U.frac, C = E.COUL;
  /* Sons et musiques composés pour ce jeu (outil sons-foraine.py) */
  const SONS = ['porte', 'tchou', 'roule', 'panne', 'roue', 'perdu', 'sortilege', 'jetons', 'leviers', 'nacelle', 'miroir', 'grille', 'reflets', 'canards', 'lots', 'des', 'couture', 'coffre', 'portrait', 'libere', 'pop', 'cloche', 'popcorn', 'billes', 'gagne', 'fete'];
  E.bruits(Object.fromEntries(SONS.map(n => [n, `foraine/${n}.mp3`]).concat([['alerte', 'foraine/cloche.mp3']])));
  E.familles({ orgue: 'foraine/f-orgue.mp3', celesta: 'foraine/f-celesta.mp3', accordeon: 'foraine/f-accordeon.mp3' });
  E.fonds({ fete: ['foraine/fond-fete.mp3', 38.4, .2], nuit: ['foraine/fond-nuit.mp3', 43.2, .24], tour: ['foraine/fond-tour.mp3', 33.6, .22], glaces: ['foraine/fond-glaces.mp3', 48, .26], stands: ['foraine/fond-stands.mp3', 36, .22], roulotte: ['foraine/fond-roulotte.mp3', 48, .24], duel: ['foraine/fond-duel.mp3', 28.8, .24] });

  /* ---------- Petits outils ---------- */
  const div = (html, cl = '') => h('div', { class: cl, html }), p = (html, cl = '') => h('p', { class: cl, html });
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#ffc93c', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const pt = (q, c = '#fff', r = 7) => `<circle cx="${q[0]}" cy="${q[1]}" r="${r}" fill="${c}" stroke="#1d1233" stroke-width="2.5"/>`;
  const poly = (L, f, c = '#ffc93c', w = 5, plus = '') => `<path d="M${L.map(q => q.join(' ')).join('L')}Z" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" ${plus}/>`;
  const s_ = n => n > 1 ? 's' : '', par = n => `(${sg(n)})`, somme = L => L.reduce((a, b) => a + b, 0);
  /* « +5 », « (−3) », « 3/8 », « 0,5 », « 50 % » */
  const val = v => { const t = String(v).replace(/[()\s]/g, '').replace(/^\+/, ''), n = /%$/.test(t) ? U.lireNombre(t) : null; return n ? n.n / n.d : E.lire(t); };
  const juste = (v, x) => { const n = val(v); return n != null && Math.abs(n - x) < 1e-6; };
  const nb = (label, o = {}) => champ({ label, large: 3, texte: true, ...o });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => juste(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const ligne = (...a) => h('div', { class: 'ligne' }, ...a.map(q => typeof q === 'string' ? h('span', { html: q }) : q));
  const pas = t => p(t, 'etapes'), calme = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const montrer = el => { E.typo(el); setTimeout(() => el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 30); };
  const focus = c => { if (matchMedia('(pointer: fine)').matches) c.i.focus({ preventScroll: true }); };
  /* Des lignes de choix : [intitulé, options, bonne réponse] */
  const choix = ({ zone, etat, garder, non }, lignes, bt, fin, aide) => {
    etat.c = etat.c || {}; const c = etat.c, gr = h('div', { class: 'choix-lignes' });
    const Lb = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); gr.append(h('div', {}, h('div', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => Lb.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    const go = bouton(bt, () => { if (lignes.some((_, i) => !c[i])) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) return fin(); f.forEach(i => { const k = lignes[i][1].indexOf(c[i]); Lb[i][k].classList.add('faux'); Lb[i][k].setAttribute('aria-pressed', 'false'); delete c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${aide(f[0])}`); });
    zone.append(gr, go);
  };
  /* Clic ou touche Entrée sur un élément dessiné */
  const toucher = (fig, sel, f) => { const k = e => { const g = e.target.closest(sel); if (!g || (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ')) return; e.preventDefault(); f(g, e); }; fig.addEventListener('click', k); fig.addEventListener('keydown', k); };

  /* ---------- Parallélogrammes ---------- */
  const COMBOS = []; for (let a = 4; a <= 9; a++) for (let b = 3; b <= 6; b++) for (let t = 50; t <= 80; t += 5) { const ac = Math.sqrt(a * a + b * b + 2 * a * b * Math.cos(t * Math.PI / 180)); if (a !== b && Math.abs(ac - 2 * Math.round(ac / 2)) < .045) COMBOS.push([a, b, t, 2 * Math.round(ac / 2)]); }
  const NATURES = ['parallélogramme', 'rectangle', 'losange', 'carré'];
  const INDICES = {
    parallélogramme: [['d', 'Les diagonales ont le même milieu. Elles n’ont pas la même longueur et ne sont pas perpendiculaires.'], ['c', 'Les côtés opposés ont la même longueur. Il n’y a pas d’angle droit, et AB ≠ BC.']],
    rectangle: [['d', 'Les diagonales ont le même milieu et la même longueur, mais ne sont pas perpendiculaires.'], ['c', 'C’est un parallélogramme avec un angle droit, et AB ≠ BC.']],
    losange: [['d', 'Les diagonales ont le même milieu et sont perpendiculaires, mais n’ont pas la même longueur.'], ['c', 'C’est un parallélogramme avec AB = BC, sans angle droit.']],
    carré: [['d', 'Les diagonales ont le même milieu, la même longueur, et sont perpendiculaires.'], ['c', 'C’est un parallélogramme avec AB = BC et un angle droit.']]
  };
  const codage = (n, k) => { // le même dessin déformé pour tous : seul le codage renseigne
    const A = [44, 18], B = [150, 26], D2 = [126, 112], Dd = [20, 104], O = [85, 65], mil = (a, b, n2) => { const x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; return Array.from({ length: n2 }, (_, i) => { const d = (i - (n2 - 1) / 2) * 7; return seg([x + u[0] * d - u[1] * 8, y + u[1] * d + u[0] * 8], [x + u[0] * d + u[1] * 8, y + u[1] * d - u[0] * 8], '#ff7eb6', 3.5); }).join(''); };
    const droit = (o, a, b, l = 14) => { const v = q => { const m = Math.hypot(q[0] - o[0], q[1] - o[1]); return [(q[0] - o[0]) / m * l, (q[1] - o[1]) / m * l]; }, x = v(a), y = v(b); return `<path d="M${o[0] + x[0]} ${o[1] + x[1]}l${y[0]} ${y[1]}L${o[0] + y[0]} ${o[1] + y[1]}" fill="none" stroke="#7fe7ff" stroke-width="3.5"/>`; };
    const perp = n === 'losange' || n === 'carré', egal = n === 'rectangle' || n === 'carré';
    return `<svg viewBox="0 0 170 130" class="codage" role="img" aria-label="Miroir codé">${poly([A, B, D2, Dd], 'rgba(127,199,238,.28)', '#f0b73c', 4)}${k === 'd' ? seg(A, D2, '#fff', 3) + seg(B, Dd, '#fff', 3) + mil(A, O, 1) + mil(O, D2, 1) + mil(B, O, egal ? 1 : 2) + mil(O, Dd, egal ? 1 : 2) + (perp ? droit(O, A, B, 12) : '') : mil(A, B, 1) + mil(Dd, D2, 1) + mil(B, D2, perp ? 1 : 2) + mil(A, Dd, perp ? 1 : 2) + (egal ? droit(A, B, Dd) : '')}</svg>`;
  };

  /* ---------- Les boniments du Truqueur ---------- */
  const BONIMENTS = [
    [['« Soustraire −4, c’est pareil qu’ajouter 4. »', 1, 'Soustraire, c’est ajouter l’opposé.'], ['« La somme de deux nombres négatifs est positive. »', 0, '(−2) + (−3) = −5 : elle est négative.'], ['« Deux nombres opposés ont une somme égale à 0. »', 1, '(+7) + (−7) = 0.'], ['« La distance entre deux points peut être négative. »', 0, 'Une distance n’est jamais négative.']],
    [['« Les diagonales d’un parallélogramme ont le même milieu. »', 1, 'C’est son centre de symétrie.'], ['« Un losange a toujours quatre angles droits. »', 0, 'Il a quatre côtés égaux ; avec des angles droits, c’est un carré.'], ['« Un carré est aussi un rectangle. »', 1, 'Il a bien quatre angles droits.'], ['« Aire d’un parallélogramme = un côté × le côté voisin. »', 0, 'C’est base × hauteur.']],
    [['« Ma roue a perdu 8 fois de suite : au prochain tour, elle gagne, c’est sûr ! »', 0, 'La roue n’a pas de mémoire : les chances restent les mêmes.'], ['« Une probabilité est toujours comprise entre 0 et 1. »', 1, '0 pour l’impossible, 1 pour le certain.'], ['« Cet événement a une probabilité de 1,5 : il est super probable. »', 0, 'Une probabilité ne dépasse jamais 1.'], ['« Plus on lance un dé, plus la fréquence du 6 se rapproche de sa probabilité. »', 1, 'C’est vrai quand on répète un grand nombre de fois.']]
  ];

  const DUREE = k => calme() ? 30 : k;
  const ENIGMES = [
    /* ================= La Tour du Grand Frisson : ch. 16 ================= */
    {
      id: 'jetons', ch: 16, titre: 'Le pousse-jetons', partie: 'Additionner deux nombres relatifs',
      tirage: R => { const a = R.ent(2, 5), b = R.ent(2, 6), c = R.ent(2, 4), e = R.ent(c + 2, 9), f = R.ent(2, 4), g = R.ent(f + 2, 9), k = R.ent(3, 8); return { L: [[-a, -b], [c, -e], [-f, g], [-(10 + k), R.ent(3, 9)]] }; },
      consigne: 'Un jeton + et un jeton − s’annulent. Combien reste-t-il dans la machine ? Quatre calculs, et les jetons sont à toi.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; let retire = 0; const fig = div('', 'figure jeux-jetons'), bas = h('div', { class: 'zone' }); zone.append(fig, bas);
        const question = () => {
          const [a, b] = d.L[etat.n], r = a + b, c = nb('Résultat'), paires = a * b < 0 ? Math.min(Math.abs(a), Math.abs(b)) : 0, cache = etat.n === 3; retire = 0;
          const dessin = () => { const rang = (n, y) => Array.from({ length: Math.abs(n) }, (_, i) => E.jeton(44 + i * 50, y, n, 20, i < retire ? 'parti' : '')).join(''); fig.innerHTML = svg('0 0 560 150', `<rect x="2" y="2" width="556" height="146" rx="18" fill="#150a2b" stroke="#f0b73c" stroke-width="4"/>` + (cache ? tx(280, 66, 'Écran en panne', 30, '#a794c4') + tx(280, 108, 'de tête, cette fois !', 24, '#ffc93c') : rang(a, 46) + rang(b, 104)), cache ? 'Écran éteint' : `${Math.abs(a)} jetons ${a > 0 ? 'plus' : 'moins'} et ${Math.abs(b)} jetons ${b > 0 ? 'plus' : 'moins'}`); };
          dessin(); const enlever = h('button', { class: 'tuile', type: 'button', onclick: () => { if (retire < paires) { retire++; U.sound('pop'); dessin(); } else E.dire('Plus aucune paire à annuler : compte ce qui reste.'); } }, 'Annuler une paire + −');
          bas.replaceChildren(pas(`Calcul ${etat.n + 1} sur 4`), ligne(h('span', { class: 'gros' }, `${par(a)} + ${par(b)} =`), c.el), !cache && paires ? enlever : '');
          valider(bas, [c], [r], 'Valider', () => { etat.n++; garder(); if (etat.n === 4) return ok('Jackpot ! Les jetons dégringolent.'); bien(`Oui : ${par(a)} + ${par(b)} = ${sg(r)}.`); question(); }, () => non(juste(c.v, -r) ? 'Presque : regarde quel signe l’emporte.' : a * b > 0 ? 'Même signe : on garde le signe et on additionne.' : 'Signes contraires : les paires + − s’annulent. Que reste-t-il ?')); focus(c);
        }; question();
      },
      rappel: '<p><b>Même signe</b> : on garde le signe et on additionne les distances à zéro. (−6) + (−9) = −15.</p><p><b>Signes contraires</b> : on prend le signe du nombre le plus loin de zéro et on soustrait. (+3) + (−8) = −5.</p>',
      pouce: d => `<p>Dernier calcul : ${-d.L[3][0]} jetons − et ${d.L[3][1]} jetons +. Après avoir annulé ${d.L[3][1]} paires, il ne reste que des jetons −.</p>`,
      solution: d => `<p>${d.L.map(([a, b]) => `${par(a)} + ${par(b)} = <b>${sg(a + b)}</b>`).join('<br>')}</p>`,
      victoire: 'Une pluie de jetons ! La machine ne volera plus personne.', apres: 'Le pousse-jetons est vide.'
    },
    {
      id: 'manettes', ch: 16, titre: 'Le pupitre des manettes', partie: 'Soustraire un nombre relatif',
      tirage: R => { const a = R.ent(2, 5), b = R.ent(a + 2, 9), c = R.ent(2, 7), e = R.ent(c + 1, 9), f = R.ent(2, 6), g = R.ent(2, 7); return { L: [[a, b], [-c, -e], [-f, g]] }; },
      consigne: 'Le pupitre ne sait qu’additionner. Actionne les manettes pour changer la soustraction en une addition qui donne le même résultat, puis calcule.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; const corps = h('div', { class: 'zone' }); zone.append(corps);
        const question = () => {
          const [a, b] = d.L[etat.n], S = [1, 0, 1], r = a - b, c = nb('Résultat');
          const noms = [() => par(S[0] * a), () => S[1] ? '+' : '−', () => par(S[2] * b)], lev = noms.map((f, i) => h('button', { class: 'levier', type: 'button', onclick: () => { S[i] = i === 1 ? 1 - S[1] : -S[i]; U.sound('pop'); peindre(); } }));
          const peindre = () => lev.forEach((l, i) => { const haut = i === 1 ? !S[1] : S[i] > 0; l.className = 'levier' + (haut ? '' : ' bas'); l.innerHTML = `<b>${noms[i]()}</b><i></i>`; l.setAttribute('aria-label', `Manette ${i + 1} : ${noms[i]()}`); }); peindre();
          corps.replaceChildren(pas(`Calcul ${etat.n + 1} sur 3`), p(`${par(a)} − ${par(b)}`, 'gros'), h('div', { class: 'leviers' }, ...lev, h('span', { class: 'gros' }, '='), c.el));
          valider(corps, [c], [r], 'Brancher', () => S[0] === 1 && S[1] && S[2] === -1 ? (etat.n++, garder(), etat.n === 3 ? ok('Trois voyants verts : le pupitre obéit !') : (bien(`Oui : ${par(a)} − ${par(b)} = ${par(a)} + ${par(-b)} = ${sg(r)}.`), question())) : (c.i.readOnly = false, c.i.classList.remove('juste'), non('Le résultat est bon, mais les manettes ne montrent pas la bonne addition.')), () => non(S[0] !== 1 ? 'Le premier nombre ne change jamais. Remets sa manette en haut.' : !S[1] ? 'Il faut une addition : change le signe de l’opération.' : S[2] !== -1 ? 'Soustraire un nombre, c’est ajouter son opposé : change aussi le second nombre.' : 'L’addition est bonne. Calcule-la encore une fois.'));
        }; question();
      },
      rappel: '<p>Soustraire un nombre relatif, c’est <b>ajouter son opposé</b>.</p><p>(−5) − (−8) = (−5) + (+8) = +3.</p><p>Le premier nombre ne change pas. Seuls changent l’opération et le signe du second nombre.</p>',
      pouce: d => `<p>Premier calcul : ${par(d.L[0][0])} − ${par(d.L[0][1])} devient ${par(d.L[0][0])} + ${par(-d.L[0][1])}. Fais pareil pour les autres.</p>`,
      solution: d => `<p>${d.L.map(([a, b]) => `${par(a)} − ${par(b)} = ${par(a)} + ${par(-b)} = <b>${sg(a - b)}</b>`).join('<br>')}</p>`,
      victoire: 'Clac, clac, clac ! Le courant revient dans la tour.', apres: 'Le pupitre obéit au doigt et à l’œil.'
    },
    {
      id: 'chute', ch: 16, titre: 'La nacelle folle', partie: 'Calculer une somme algébrique',
      tirage: R => { for (;;) { const P = [R.ent(1, 3), R.ent(3, 6), -R.ent(5, 9), R.ent(2, 5), -R.ent(4, 8)], f = somme(P); let s = 0; if (f <= -1 && f >= -4 && P.every(x => (s += x) <= 10 && s >= -5)) { const q = [-R.ent(2, 5), R.ent(3, 6), -R.ent(1, 4), -R.ent(6, 9)]; return { P, fin: f, q }; } } },
      consigne: 'La nacelle monte et descend sans s’arrêter. Trouve à quel étage son programme la dépose.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const [qa, qb, qc, qd] = d.q, T = [[qb, -1], [qc, 1], [qd, -1]], pos = d.P.filter(x => x > 0), neg = d.P.filter(x => x < 0), corps = h('div', { class: 'zone' }); zone.append(corps);
        const suite = () => {
          const S = etat.s = etat.s || [1, 1, 1], c = nb('Étage d’arrivée'), b = T.map((t, i) => h('button', { class: 'tuile signe', type: 'button', onclick: () => { S[i] = -S[i]; U.sound('pop'); garder(); peindre(); } })), peindre = () => b.forEach((e, i) => { e.textContent = S[i] > 0 ? '+' : '−'; e.setAttribute('aria-label', `Signe devant ${Math.abs(T[i][0])} : ${S[i] > 0 ? 'plus' : 'moins'}`); }); peindre();
          corps.replaceChildren(pas('Second programme. Écris-le sans parenthèses : touche les signes pour les changer.'), p(`${par(qa)} − ${par(qb)} + ${par(qc)} − ${par(qd)}`, 'gros'), h('div', { class: 'ligne gros' }, '= −' + -qa, ...T.flatMap((t, i) => [b[i], h('span', {}, String(Math.abs(t[0])))]), h('span', {}, '='), c.el));
          const att = T.map(([x, s]) => Math.sign(x * s)), r = qa - qb + qc - qd;
          valider(corps, [c], [r], 'Arrêter la nacelle', () => S.every((s, i) => s === att[i]) ? ok('Freins serrés. La nacelle s’arrête en douceur !') : (c.i.readOnly = false, c.i.classList.remove('juste'), non('Le résultat est bon, mais un signe ne va pas.')), () => { const i = S.findIndex((s, j) => s !== att[j]); non(i >= 0 ? `Regarde le signe devant ${Math.abs(T[i][0])} : ${T[i][1] < 0 ? 'soustraire, c’est ajouter l’opposé.' : 'ajouter un nombre négatif, c’est le soustraire.'}` : 'Les signes sont bons. Regroupe les nombres négatifs, puis ajoute le positif.'); });
        };
        if (etat.a) return suite();
        const c = [nb('Total des montées', { large: 2 }), nb('Total des descentes', { large: 2 }), nb('Étage d’arrivée', { large: 2 })];
        corps.append(h('div', { class: 'programme' }, ...d.P.map((x, i) => h('span', { class: x > 0 ? 'plus' : 'moins' }, i ? (x > 0 ? '+ ' : '− ') + Math.abs(x) : String(x)))), pas('Regroupe d’abord les nombres positifs, puis les négatifs.'), ligne('Tous les +', c[0].el), ligne('Tous les −', c[1].el), ligne('Étage : ', h('span', { class: 'gros' }, 'les + moins les − ='), c[2].el));
        const A = somme(pos), B = -somme(neg); [c[1].i].forEach(i => i.addEventListener('change', () => { if (juste(i.value, -B)) i.value = String(B); }));
        valider(corps, c, [A, B, d.fin], 'Lancer le programme', () => { etat.a = true; garder(); bien(`${A} − ${B} = ${sg(d.fin)}. Mais un second programme démarre !`); suite(); }, r => non(!r[0] ? `Additionne les montées : ${pos.join(' + ')}.` : !r[1] ? `Additionne les descentes : ${neg.map(x => -x).join(' + ')}.` : `${A} − ${B} : elle descend plus qu’elle ne monte.`));
      },
      rappel: '<p>Écriture simplifiée : (+3) + (−5) − (−2) = 3 − 5 + 2.</p><p>On regroupe les positifs, puis les négatifs :<br>7 − 12 + 5 − 3 + 1 = (7 + 5 + 1) − (12 + 3) = 13 − 15 = −2.</p>',
      pouce: d => `<p>Premier programme : ${somme(d.P.filter(x => x > 0))} − ${-somme(d.P.filter(x => x < 0))}. Second programme : il commence par −${-d.q[0]} − ${d.q[1]}.</p>`,
      solution: d => { const [a, b, c, e] = d.q; return `<p>${d.P.map((x, i) => i ? (x > 0 ? '+ ' : '− ') + Math.abs(x) : x).join(' ')} = ${somme(d.P.filter(x => x > 0))} − ${-somme(d.P.filter(x => x < 0))} = <b>${sg(d.fin)}</b></p><p>−${-a} − ${b} − ${-c} + ${-e} = <b>${sg(a - b + c - e)}</b></p>`; },
      victoire: 'Ouf ! La nacelle ne fait plus de bonds.', apres: 'La nacelle attend sagement ses passagers.'
    },
    /* ================= Le Palais des glaces : ch. 17 ================= */
    {
      id: 'miroir', ch: 17, titre: 'Le coin brisé', partie: 'Construire le quatrième sommet',
      tirage: R => { const un = (k, f) => { for (;;) { const A = [R.ent(1, 10), R.ent(1, 6)], u = [R.ent(3, 6) * f, R.ent(-1, 1)], v = [R.ent(-2, 2), R.ent(2, 4)], Q = [A, [A[0] + u[0], A[1] + u[1]], [A[0] + u[0] + v[0], A[1] + u[1] + v[1]], [A[0] + v[0], A[1] + v[1]]], X = [0, 1, 2, 3].filter(i => i !== k).map(i => Q[i]), faux = [[X[0][0] + X[1][0] - X[2][0], X[0][1] + X[1][1] - X[2][1]], [X[1][0] + X[2][0] - X[0][0], X[1][1] + X[2][1] - X[0][1]]]; if ((v[0] || u[1]) && Q.every(q => q[0] >= 0 && q[0] <= 12 && q[1] >= 0 && q[1] <= 7) && faux.length) return { Q, k }; } }; return { L: [un(2, 1), un(3, 1), un(1, -1)] }; },
      consigne: 'Il manque un coin à chaque miroir. Touche le point du quadrillage où le placer pour que ABCD soit un parallélogramme.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; const fig = div('', 'figure quadrillage'), titre = pas(''), K = 46, X = q => [24 + q[0] * K, 24 + q[1] * K]; let essai = null; zone.append(titre, fig);
        const peindre = (fini) => { const { Q, k } = d.L[Math.min(etat.n, 2)], N = 'ABCD', c = [0, 1].map(j => somme(Q.map(q => q[j])) / 4);
          titre.textContent = `Miroir ${Math.min(etat.n, 2) + 1} sur 3 : place le point ${N[k]}.`;
          const Y = Q.map((q, i) => i === k ? essai : q), suite = [k + 1, k + 2, k + 3].map(i => X(Q[i % 4]));
          fig.innerHTML = svg('0 0 600 370', `<rect width="600" height="370" rx="14" fill="#1b2f6b"/>` + Array.from({ length: 13 }, (_, i) => seg([24 + i * K, 24], [24 + i * K, 346], '#5d7cc9', 1.5)).join('') + Array.from({ length: 8 }, (_, i) => seg([24, 24 + i * K], [576, 24 + i * K], '#5d7cc9', 1.5)).join('')
            + (fini ? poly(Q.map(X), 'rgba(159,214,238,.55)', '#ffc93c', 7) : (essai ? poly(Y.map(X), 'rgba(255,90,110,.2)', '#ff8d95', 4, 'stroke-dasharray="9 8"') : '') + `<path d="M${suite.map(a => a.join(' ')).join('L')}" fill="none" stroke="#ffc93c" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>`)
            + Array.from({ length: 104 }, (_, i) => { const q = [i % 13, Math.floor(i / 13)], a = X(q); return `<g class="noeud" data-q="${q}" tabindex="${fini ? -1 : 0}" role="button" aria-label="Colonne ${q[0]}, ligne ${q[1]}"><rect x="${a[0] - 23}" y="${a[1] - 23}" width="46" height="46" fill="transparent"/><circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#9db4f0" opacity=".55"/></g>`; }).join('')
            + Q.map((q, i) => { if (i === k && !fini) return ''; const a = X(q), dx = q[0] - c[0], dy = q[1] - c[1], l = Math.hypot(dx, dy); return `<g pointer-events="none">${pt(a, '#e5374a', 9)}${tx(a[0] + dx / l * 24, a[1] + dy / l * 24 + 9, N[i], 28, '#fff', 'middle', 'stroke="#1b2f6b" stroke-width="6" paint-order="stroke"')}</g>`; }).join(''), 'Quadrillage avec trois sommets'); }; peindre();
        toucher(fig, '.noeud', g => { if (etat.n > 2) return; const q = g.dataset.q.split(',').map(Number), { Q, k } = d.L[etat.n]; if (q[0] === Q[k][0] && q[1] === Q[k][1]) { essai = null; peindre(true); etat.n++; garder(); if (etat.n === 3) return ok('Les trois miroirs sont réparés. Quel reflet !'); bien('Le miroir est entier !'); return setTimeout(peindre, DUREE(1100)); }
          const P = (i, j, l) => [0, 1].every(z => q[z] === Q[i][z] + Q[j][z] - Q[l][z]), a = (k + 1) % 4, b = (k + 2) % 4, c = (k + 3) % 4; if (Q.some((r, i) => i !== k && r[0] === q[0] && r[1] === q[1])) return E.dire('Il y a déjà un coin ici.'); essai = q; peindre(); non(P(a, b, c) || P(b, c, a) ? 'C’est un parallélogramme, mais en tournant on ne lit plus A, B, C, D dans l’ordre.' : `De ${'ABCD'[b]} à ${'ABCD'[a]}, on fait un déplacement. Fais le même à partir de ${'ABCD'[c]}.`); });
      },
      rappel: '<p>Dans un parallélogramme ABCD, pour aller de A à D on fait le <b>même déplacement</b> que pour aller de B à C.</p><p>On nomme les sommets en tournant autour de la figure : A, B, C, D.</p>',
      pouce: d => { const { Q } = d.L[0], x = Q[3][0] - Q[0][0], y = Q[3][1] - Q[0][1]; return `<p>Premier miroir : de A à D, on se déplace de ${x ? `${Math.abs(x)} carreau${Math.abs(x) > 1 ? 'x' : ''} vers la ${x > 0 ? 'droite' : 'gauche'} et ` : ''}${Math.abs(y)} carreaux vers le bas. Fais pareil à partir de B.</p>`; },
      solution: d => `<p>${d.L.map(({ Q, k }, i) => `Miroir ${i + 1} : ${'ABCD'[k]} est à ${Q[k][0]} carreau${s_(Q[k][0])} du bord gauche et à ${Q[k][1]} carreau${s_(Q[k][1])} du bord haut.`).join('<br>')}</p>`,
      victoire: 'Plus une fissure. Recoiffe-toi, si tu veux.', apres: 'Le miroir renvoie un reflet parfait.'
    },
    {
      id: 'grille', ch: 17, titre: 'La grille articulée', partie: 'Propriétés : côtés, angles, diagonales',
      tirage: R => { const [a, b, t, ac] = R.un(COMBOS); return { a, b, t, ac }; },
      consigne: d => h('span', { html: `La grille est faite de parallélogrammes. Règle-la pour que l’angle en A mesure <b>${d.t}°</b>, puis remplis sa fiche.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.t = etat.t || 110; const fig = div('', 'figure'), droite = h('div', { class: 'zone' }), ech = 30, r = h('input', { type: 'range', min: 30, max: 150, step: 5, value: etat.t, 'aria-label': 'Ouverture de la grille' });
        const peindre = () => { const t = etat.t * Math.PI / 180, u = [d.a * ech, 0], v = [d.b * ech * Math.cos(t), d.b * ech * Math.sin(t)], w = u[0] + v[0], x0 = 210 - w / 2, y0 = 132 + v[1] / 2, A = [x0, y0], B = [x0 + u[0], y0], Cc = [x0 + u[0] + v[0], y0 - v[1]], D = [x0 + v[0], y0 - v[1]], O = [(A[0] + Cc[0]) / 2, (A[1] + Cc[1]) / 2], f = etat.ok;
          fig.innerHTML = svg('0 0 420 264', `<rect width="420" height="264" rx="14" fill="#150a2b"/>` + (f ? seg(A, Cc, '#7fe7ff', 3) + seg(B, D, '#7fe7ff', 3) : '') + poly([A, B, Cc, D], 'rgba(240,183,60,.12)', '#f0b73c', 10) + `<path d="M${A[0] + 40} ${A[1]}A40 40 0 0 0 ${A[0] + 40 * Math.cos(t)} ${A[1] - 40 * Math.sin(t)}" fill="none" stroke="#ff7eb6" stroke-width="5"/>` + tx(A[0] + 66 * Math.cos(t / 2), A[1] - 66 * Math.sin(t / 2) + 8, etat.t + '°', 24, '#ff9ecb', 'middle', 'stroke="#150a2b" stroke-width="7" paint-order="stroke"') + [[A, 'A', -18, 26], [B, 'B', 18, 26], [Cc, 'C', 20, -10], [D, 'D', -18, -10]].map(([q, n, x, y]) => pt(q, '#e5374a', 9) + tx(q[0] + x, q[1] + y, n, 26)).join('') + (f ? pt(O, '#7fe7ff', 6) + tx(O[0], O[1] - 14, 'O', 24, '#7fe7ff') : ''), `Parallélogramme ABCD, angle en A de ${etat.t} degrés`); }; peindre();
        r.addEventListener('input', () => { etat.t = +r.value; peindre(); });
        const suite = () => { const c = [nb('Angle en C', { unite: '°' }), nb('Angle en B', { unite: '°' }), nb('Longueur DC', { unite: 'cm' }), nb('Longueur BC', { unite: 'cm' }), nb('Longueur OA', { unite: 'cm' })];
          droite.replaceChildren(p(`AB = <b>${d.a} cm</b>, AD = <b>${d.b} cm</b>, AC = <b>${d.ac} cm</b>`, 'etapes'), h('div', { class: 'fiche-grille' }, ...['Angle en C', 'Angle en B', 'DC', 'BC', 'OA'].map((n, i) => h('div', {}, h('b', {}, n), c[i].el))));
          valider(droite, c, [d.t, 180 - d.t, d.a, d.b, d.ac / 2], 'Ouvrir la grille', () => ok('La grille se replie en grinçant. Le passage est libre !'), q => non(!q[0] ? 'Deux angles opposés ont la même mesure.' : !q[1] ? 'Deux angles qui se suivent ont une somme de 180°.' : !q[2] || !q[3] ? 'Les côtés opposés ont la même longueur.' : 'O est le milieu de la diagonale [AC].')); };
        if (!etat.ok) droite.append(pas('Fais glisser pour ouvrir ou fermer la grille. Regarde : les côtés opposés restent parallèles.'), r, bouton('Bloquer la grille', () => { if (etat.t !== d.t) return non(`L’angle en A mesure ${etat.t}°. Il faut ${d.t}°.`); etat.ok = true; garder(); peindre(); bien('Bloquée ! Maintenant, la fiche.'); suite(); })); else suite();
        zone.append(h('div', { class: 'deux large' }, fig, droite));
      },
      rappel: '<p>Dans un parallélogramme :</p><p>• les côtés opposés ont la même longueur ;<br>• les angles opposés ont la même mesure ;<br>• deux angles qui se suivent ont une somme de 180° ;<br>• les diagonales ont le même milieu.</p>',
      pouce: d => `<p>C est en face de A. B est à côté de A : 180 − ${d.t}. Et OA est la moitié de AC.</p>`,
      solution: d => `<p>Angle en C : <b>${d.t}°</b>. Angle en B : 180 − ${d.t} = <b>${180 - d.t}°</b>.<br>DC = AB = <b>${d.a} cm</b>. BC = AD = <b>${d.b} cm</b>. OA = ${d.ac} ÷ 2 = <b>${d.ac / 2} cm</b>.</p>`,
      victoire: 'Et derrière la grille… un vieux balai. Charmant.', apres: 'La grille est repliée.'
    },
    {
      id: 'galerie', ch: 17, titre: 'Les faux reflets', partie: 'Rectangle, losange, carré',
      tirage: R => { const g = [0, 0, 1, 1], m = R.melange(g); return { L: R.melange(NATURES).map((n, i) => [n, ...INDICES[n][m[i]]]) }; },
      consigne: 'Ces quatre miroirs déforment tout ! Ne te fie pas à l’allure, seulement au codage et à la légende. Donne le nom le plus précis.',
      rendu(ctx) { const { d, ok } = ctx; choix(ctx, d.L.map(([n, k, t]) => [`<div class="reflet">${codage(n, k)}<span>${t}</span></div>`, NATURES, n]), 'Briser l’illusion', () => ok('Les quatre miroirs montrent enfin la vérité !'), i => ({ parallélogramme: 'Rien de spécial dans ce codage ? Alors le nom reste général.', rectangle: 'Même longueur pour les diagonales, ou un angle droit : à quoi cela fait-il penser ?', losange: 'Diagonales perpendiculaires, ou côtés qui se suivent égaux : à quoi cela fait-il penser ?', carré: 'Ici, il y a les deux particularités à la fois.' })[d.L[i][0]]); },
      rappel: '<p>Un parallélogramme…</p><p>• dont les diagonales ont la même longueur, ou qui a un angle droit, est un <b>rectangle</b> ;<br>• dont les diagonales sont perpendiculaires, ou qui a deux côtés consécutifs égaux, est un <b>losange</b> ;<br>• qui est les deux à la fois est un <b>carré</b>.</p>',
      pouce: () => '<p>Chaque nom sert une seule fois. Cherche d’abord le miroir qui a les deux particularités : c’est le carré.</p>',
      solution: d => `<p>${d.L.map(([n], i) => `Miroir ${i + 1} : <b>${n}</b>`).join('<br>')}</p>`,
      victoire: 'Les reflets ne mentent plus. Le Truqueur va détester ça.', apres: 'Les quatre miroirs disent la vérité.'
    },
    /* ================= L’allée des stands : ch. 18 ================= */
    {
      id: 'canards', ch: 18, titre: 'La pêche aux canards', partie: 'L’échelle des probabilités',
      tirage: R => { const [j, r, b] = R.un([[5, 3, 2], [2, 5, 3], [3, 1, 6], [6, 2, 2], [1, 4, 5], [4, 3, 3]]); const sol = R.un([['jaune', j], ['rose', r], ['bleu', b]]), duo = R.un([['jaune ou rose', j + r], ['rose ou bleu', r + b], ['jaune ou bleu', j + b]].filter(x => x[1] !== sol[1])); return { n: [j, r, b], E: R.melange([['un canard ' + sol[0], sol[1]], ['un canard ' + duo[0], duo[1]], ['un canard vert', 0], ['un canard, quelle que soit sa couleur', 10]]), s: R.ent(1, 99) }; },
      consigne: 'Dix canards flottent, et on en pêche un les yeux fermés. Place chaque événement sur l’échelle des probabilités.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.l = etat.l || {}; let pris = null; const CO = ['#ffc93c', '#ff7eb6', '#7fe7ff', '#9cff9c'], coul = E.hasard(d.s).melange(d.n.flatMap((n, i) => Array(n).fill(i)));
        const bassin = div(`<div class="bassin" role="img" aria-label="${d.n[0]} canards jaunes, ${d.n[1]} roses, ${d.n[2]} bleus">${coul.map((c, i) => `<img src="${E.IMG.canard}" alt="" class="can c${c}" style="animation-delay:-${i * .37}s">`).join('')}</div>`), ech = div('', 'figure echelle');
        const b = d.E.map((e, i) => h('button', { class: 'tuile evenement', type: 'button', style: `--c:${CO[i]}`, onclick: () => { pris = pris === i ? null : i; U.sound('pop'); peindre(); } }, 'Pêcher ' + e[0]));
        const peindre = () => { b.forEach((e, i) => { e.setAttribute('aria-pressed', String(pris === i)); e.classList.remove('faux'); e.classList.toggle('pose', etat.l[i] != null); });
          ech.innerHTML = svg('0 0 680 150', seg([40, 92], [640, 92], '#fff', 7) + Array.from({ length: 11 }, (_, k) => { const x = 40 + k * 60, L = Object.keys(etat.l).filter(i => etat.l[i] === k); return `<g class="grad" data-k="${k}" role="button" tabindex="0" aria-label="${E.fr(k / 10)}"><rect x="${x - 29}" y="0" width="58" height="146" fill="transparent"/>${seg([x, 78], [x, 106], '#fff', k % 5 ? 4 : 7)}${tx(x, 134, E.fr(k / 10), 24, k % 10 ? '#cbb8ea' : '#ffc93c')}${L.map((i, q) => `<path d="M${x} ${72 - q * 30}l-13-20h26z" fill="${CO[i]}" stroke="#1d1233" stroke-width="3"/>`).join('')}</g>`; }).join(''), 'Échelle de 0 à 1'); }; peindre();
        toucher(ech, '.grad', g => { if (pris == null) return E.dire('Touche d’abord un événement, puis sa place sur l’échelle.'); etat.l[pris] = +g.dataset.k; pris = null; U.sound('pop'); garder(); peindre(); });
        zone.append(bassin, h('div', { class: 'evenements' }, ...b), ech, bouton('Valider l’échelle', () => { if (Object.keys(etat.l).length < 4) return E.dire('Il reste un événement à placer.'); const f = d.E.map((e, i) => etat.l[i] !== e[1] ? i : -1).filter(i => i >= 0); if (!f.length) return ok('Tout est à sa place : de l’impossible au certain.'); f.forEach(i => { delete etat.l[i]; }); garder(); peindre(); f.forEach(i => b[i].classList.add('faux')); const v = d.E[f[0]][1]; non(v === 0 ? 'Y a-t-il un canard vert ? Sinon, c’est impossible.' : v === 10 ? 'Un événement certain a pour probabilité 1.' : 'Compte les canards qui conviennent : 3 canards sur 10, c’est 0,3.'); }));
      },
      rappel: '<p>La probabilité mesure les chances, de <b>0</b> (impossible) à <b>1</b> (certain).</p><p>S’il y a 3 œufs bleus parmi 10 œufs, la probabilité de prendre un œuf bleu est 3/10 = 0,3.</p>',
      pouce: d => `<p>Il y a ${d.n[0]} canards jaunes, ${d.n[1]} rose${s_(d.n[1])} et ${d.n[2]} bleus. Aucun n’est vert.</p>`,
      solution: d => `<p>${d.E.map(e => `Pêcher ${e[0]} : <b>${E.fr(e[1] / 10)}</b>`).join('<br>')}</p>`,
      victoire: 'Coin coin ! Les canards font la fête.', apres: 'Les canards barbotent tranquillement.'
    },
    {
      id: 'loterie', ch: 18, titre: 'La roue aux lots', partie: 'Calculer une probabilité et son contraire',
      tirage: R => { const [r, b, o, v] = R.un([[3, 4, 1, 0], [5, 2, 1, 0], [3, 3, 2, 0], [4, 3, 1, 2], [3, 4, 1, 2], [5, 3, 2, 0], [5, 4, 1, 2], [4, 5, 1, 2], [7, 2, 1, 2]]), S = [...Array(r).fill('r'), ...Array(b).fill('b'), ...Array(o).fill('o'), ...Array(v).fill('v')]; let M; do M = R.melange(S); while (M.every((c, i) => !i || c === M[i - 1])); return { S: M, r, b, o, N: S.length }; },
      consigne: 'Tous les secteurs sont identiques. Écris chaque probabilité en fraction ou en nombre décimal.',
      rendu({ d, zone, ok, non }) {
        const c = [nb('Probabilité de rouge', { large: 4 }), nb('Probabilité de bleu', { large: 4 }), nb('Probabilité de or', { large: 4 }), nb('Probabilité de pas or', { large: 4 })];
        const fig = div(svg('-150 -160 300 310', E.dessinRoue(0, 0, 118, d.S, 0), `Roue de ${d.N} secteurs : ${d.r} rouges, ${d.b} bleus, ${d.o} or`), 'figure'), bas = h('div', { class: 'zone' });
        bas.append(h('div', { class: 'probas' }, ...[['P(rouge)', C.rouge], ['P(bleu)', C.bleu], ['P(or)', C.or], ['P(pas or)', '#fff']].map(([t, k], i) => h('div', { style: `--c:${k}` }, h('b', {}, t), '=', c[i].el))));
        valider(bas, c, [d.r / d.N, d.b / d.N, d.o / d.N, 1 - d.o / d.N], 'Faire tourner', () => ok('La roue est honnête, et tout le monde le sait maintenant.'), r => { const i = r.indexOf(false); non(i === 3 ? '« Pas or » est le contraire de « or » : calcule 1 − P(or).' : `Combien de secteurs ${['rouges', 'bleus', 'or'][i]} ? Et combien de secteurs en tout ?`); });
        zone.append(h('div', { class: 'deux large' }, fig, bas));
      },
      rappel: `<p>Si toutes les issues ont la même chance : P = ${frac('issues favorables', 'nombre total d’issues')}.</p><p>Avec 3 secteurs rouges sur 8 : P(rouge) = ${frac(3, 8)}.</p><p>Événement contraire : P(pas rouge) = 1 − ${frac(3, 8)} = ${frac(5, 8)}.</p>`,
      pouce: d => `<p>La roue a ${d.N} secteurs : c’est le dénominateur de toutes les fractions. « Pas or », ce sont tous les autres secteurs.</p>`,
      solution: d => `<p>P(rouge) = <b>${frac(d.r, d.N)}</b>, P(bleu) = <b>${frac(d.b, d.N)}</b>, P(or) = <b>${frac(d.o, d.N)}</b>, P(pas or) = 1 − ${frac(d.o, d.N)} = <b>${frac(d.N - d.o, d.N)}</b></p>`,
      victoire: 'Vendu ! Enfin, gagné. Le nounours est content.', apres: 'La roue aux lots tourne honnêtement.'
    },
    {
      id: 'des', ch: 18, titre: 'Le dé pipé', partie: 'Fréquence et probabilité',
      tirage: R => ({ t: R.ent(0, 2) }),
      consigne: 'L’un de ces trois dés est pipé : il tombe trop souvent sur le 6. Lance-les et observe les fréquences pour démasquer le tricheur.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const NOM = ['rouge', 'bleu', 'vert'], CO = [C.rouge, C.bleu, '#2fb573']; etat.n = etat.n || [0, 1, 2].map(() => [0, 0, 0, 0, 0, 0]); const fig = h('div', { class: 'trois-des' }), total = pas(''), barre = h('div', { class: 'ligne' }), bas = h('div', { class: 'zone' });
        const face = i => i === d.t ? (Math.random() < .5 ? 5 : Math.floor(Math.random() * 5)) : Math.floor(Math.random() * 6), N = () => somme(etat.n[0]);
        const peindre = () => { const n = N(); total.textContent = n ? `Chaque dé a été lancé ${n.toLocaleString('fr-FR')} fois.` : 'Aucun lancer pour l’instant.';
          fig.replaceChildren(...etat.n.map((L, i) => h('div', { class: 'de', style: `--c:${CO[i]}` }, h('b', {}, `Dé ${NOM[i]}`), div(svg('0 0 220 150', `<rect width="220" height="150" rx="10" fill="#150a2b"/>` + seg([12, 120 - 100 / 6 * 1.7], [212, 120 - 100 / 6 * 1.7], '#fff', 2, 'stroke-dasharray="6 6" opacity=".7"') + L.map((x, k) => { const H = n ? x / n * 170 : 0; return `<rect x="${14 + k * 33}" y="${120 - H}" width="26" height="${H}" rx="3" fill="${CO[i]}"/>${tx(27 + k * 33, 142, k + 1, 20)}`; }).join(''), `Dé ${NOM[i]}, diagramme des fréquences`)), h('span', {}, 'Fréquence du 6 : ', h('strong', {}, n ? E.fr(Math.round(L[5] / n * 100) / 100) : '…'))))); };
        const lancer = k => () => { for (let q = 0; q < k; q++) etat.n.forEach((L, i) => { L[face(i)]++; }); garder(); E.bruitage('des'); peindre(); if (N() < 1000) E.dire(`Après ${N()} lancers, le hasard peut encore tromper. Continue pour en être sûr.`); else E.dire('Les fréquences se stabilisent. Alors, quel dé triche ?'); };
        const suite = () => { barre.remove(); bas.replaceChildren(pas('Un dé honnête a une chance sur six de donner un 6. Après des milliers de lancers, sa fréquence de 6 est proche de…'), h('div', { class: 'barre-choix' }, ...[['0,5', 0], ['0,17', 1], ['0,6', 0], ['0,06', 0]].map(([t, v]) => h('button', { class: 'tuile', type: 'button', onclick: () => v ? ok('Exact : 1 ÷ 6 ≈ 0,17. Le dé pipé est confisqué !') : non('Calcule 1 ÷ 6, ou regarde les deux dés honnêtes.') }, t)))); montrer(bas); };
        zone.append(fig, total); if (etat.t) { peindre(); zone.append(bas); return suite(); }
        barre.append(...[10, 100, 1000].map(k => h('button', { class: 'tuile', type: 'button', onclick: lancer(k) }, `Lancer ${k.toLocaleString('fr-FR')} fois`)));
        bas.append(pas('Le dé pipé est…'), h('div', { class: 'barre-choix' }, ...NOM.map((n, i) => h('button', { class: 'tuile', type: 'button', style: `box-shadow:inset 0 -7px 0 ${CO[i]}`, onclick: () => { if (N() < 1000) return E.dire('Trop peu de lancers pour accuser ! Il en faut au moins 1 000.'); if (i !== d.t) return non('Pour ce dé, la fréquence du 6 est proche de celle des autres faces. Il est honnête.'); etat.t = 1; garder(); bien(`Démasqué : le dé ${n} tombe sur 6 une fois sur deux !`); suite(); } }, n)))); zone.append(barre, bas); peindre();
      },
      rappel: `<p>Fréquence = ${frac('nombre de fois où l’issue est obtenue', 'nombre total d’expériences')}.</p><p>Quand on répète un grand nombre de fois, la fréquence se rapproche de la probabilité. Sur peu de lancers, elle peut en être loin : c’est le hasard.</p>`,
      pouce: () => '<p>Lance plusieurs fois 1 000, puis compare les barres du 6 à la ligne pointillée, qui marque 1/6.</p>',
      solution: d => `<p>Le dé pipé est le dé <b>${['rouge', 'bleu', 'vert'][d.t]}</b>. Pour un dé honnête : 1 ÷ 6 ≈ <b>0,17</b>.</p>`,
      victoire: 'Un petit plomb était caché dedans. Quel filou !', apres: 'Il ne reste que des dés honnêtes.'
    },
    /* ================= La roulotte du Truqueur : les trois chapitres ================= */
    {
      id: 'bache', ch: 17, titre: 'La bâche du chapiteau', partie: 'Aire d’un parallélogramme',
      tirage: R => { const un = (B, H) => { const b = R.un(B), t = R.un(H); return { b, t, c: t + R.ent(1, 2) }; }; const A = un([6, 7, 8], [3, 4, 5]), B = un([5, 6, 9], [4, 6]), k = R.ent(4, 7), m = R.un([3, 4, 5]); return { A, B, k, m }; },
      consigne: 'Le Truqueur recoud la bâche de son chapiteau. Calcule l’aire des toiles. Attention : il a noté une longueur qui ne sert à rien.',
      rendu({ d, zone, ok, non }) {
        const c = [nb('Aire de la toile 1', { unite: 'm²' }), nb('Aire de la toile 2', { unite: 'm²' }), nb('Hauteur de la toile 3', { unite: 'm' })];
        const toile = (o, n, couche) => { const K = 22, W = o.b * K, H = o.t * K, x = Math.sqrt(o.c * o.c - o.t * o.t) * K, t = 'stroke="#1d1233" stroke-width="6" paint-order="stroke"', g = `<defs><pattern id="ray${n}" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#fff4dc"/><rect width="14" height="28" fill="${n ? '#3f6fd0' : '#d92a41'}"/></pattern></defs>`, x0 = 20;
          const corps = `<g class="bout">${poly([[x0, H + 20], [x0 + x, 20], [x0 + x, H + 20]], `url(#ray${n})`, '#1d1233', 3)}</g>${poly([[x0 + x, 20], [x0 + W + x, 20], [x0 + W, H + 20], [x0 + x, H + 20]], `url(#ray${n})`, '#1d1233', 3)}${seg([x0 + x, 20], [x0 + x, H + 20], '#7fe7ff', 4, 'stroke-dasharray="8 6"')}`;
          const textes = tx(x0 + W / 2 + 8, H + 46, o.b + ' m', 23, '#fff') + tx(x0 + x + 10, H / 2 + 30, o.t + ' m', 23, '#7fe7ff', 'start', t) + tx(x0 + W + x / 2 + 12, H / 2 + 34, o.c + ' m', 23, '#fff', 'start', 'class="cote"');
          return `<svg viewBox="-4 4 ${W + x + 92} ${H + 54}" class="fig toile" role="img" aria-label="Parallélogramme de base ${o.b} mètres, hauteur ${o.t} mètres, côté ${o.c} mètres" style="--w:${W}px">${g}${couche ? `<g transform="rotate(0)">${corps}</g>` : corps}${textes}</svg>`; };
        const f1 = div(toile(d.A, 0)), coupe = h('button', { class: 'tuile', type: 'button', onclick: () => { f1.classList.toggle('coupe'); U.sound('pop'); E.dire(f1.classList.contains('coupe') ? `Le triangle de gauche se recolle à droite : on obtient un rectangle de ${d.A.b} m sur ${d.A.t} m.` : 'Retour au parallélogramme : l’aire n’a pas changé.'); } }, 'Découper et recoller');
        zone.append(h('div', { class: 'toiles' }, h('div', { class: 'zone' }, h('b', {}, 'Toile 1'), f1, coupe, c[0].el), h('div', { class: 'zone' }, h('b', {}, 'Toile 2'), div(toile(d.B, 1)), c[1].el), h('div', { class: 'zone' }, h('b', {}, 'Toile 3'), p(`Aire : <b>${d.k * d.m} m²</b><br>Base : <b>${d.k} m</b>`, 'etapes'), ligne('Hauteur', c[2].el))));
        valider(zone, c, [d.A.b * d.A.t, d.B.b * d.B.t, d.m], 'Coudre', () => ok('Zzzip ! La bâche est recousue au centimètre près.'), r => non(!r[0] ? (juste(c[0].v, d.A.b * d.A.c) ? `Le côté de ${d.A.c} m est un piège : on utilise la hauteur.` : 'Toile 1 : aire = base × hauteur. Découpe et recolle pour voir le rectangle.') : !r[1] ? 'Toile 2 : aire = base × hauteur. La hauteur est perpendiculaire à la base.' : `Toile 3 : ${d.k} × ? = ${d.k * d.m}.`));
      },
      rappel: '<p>Aire d’un parallélogramme = <b>base × hauteur</b>.</p><p>La hauteur est perpendiculaire à la base. Le côté penché ne sert pas.</p><p>Base 5 cm et hauteur 3 cm : aire = 5 × 3 = 15 cm².</p>',
      pouce: d => `<p>Toile 1 : ${d.A.b} × ${d.A.t}. Toile 2 : ${d.B.b} × ${d.B.t}. Toile 3 : ${d.k * d.m} ÷ ${d.k}.</p>`,
      solution: d => `<p>Toile 1 : ${d.A.b} × ${d.A.t} = <b>${d.A.b * d.A.t} m²</b>. Toile 2 : ${d.B.b} × ${d.B.t} = <b>${d.B.b * d.B.t} m²</b>. Toile 3 : ${d.k * d.m} ÷ ${d.k} = <b>${d.m} m</b>.</p>`,
      victoire: 'Dans l’ourlet, un billet : « Ma roue est truquée, chut ! »', apres: 'La bâche est recousue.'
    },
    {
      id: 'guirlande', ch: 16, titre: 'Le coffre à guirlande', partie: 'Distance entre deux points d’une droite graduée',
      tirage: R => { const a = -R.ent(1, 4), b = R.ent(1, 5), c = -R.ent(7, 9); let e; do e = c + R.ent(3, 5); while (e === a); const k = R.ent(2, 8), m = 10 * R.ent(3, 7) + R.ent(1, 9 - k > 0 ? 9 - k : 1); return { a, b, c, e, k, f: -(m + k), g: -m }; },
      consigne: 'Le code du coffre est caché dans la guirlande : chaque chiffre est une distance entre deux ampoules.',
      rendu({ d, zone, ok, non }) {
        const X = n => 30 + (n + 9) * 35, c = [nb('Distance AB', { large: 2 }), nb('Distance CD', { large: 2 }), nb('Distance EF', { large: 2 })], P = [['A', d.a, 1], ['B', d.b, 1], ['C', d.c, 0], ['D', d.e, 0]];
        zone.append(div(svg('0 0 690 150', `<rect width="690" height="150" rx="14" fill="#150a2b"/>` + seg([16, 92], [674, 92], '#c9cfe0', 5) + Array.from({ length: 19 }, (_, i) => seg([X(i - 9), 82], [X(i - 9), 102], '#c9cfe0', 3) + ((i - 9) % 3 ? '' : tx(X(i - 9), 132, sg(i - 9), 22, '#ffe7b0'))).join('') + P.map(([n, x, k]) => `<circle cx="${X(x)}" cy="62" r="24" fill="url(#h-${k ? 'o' : 'b'})"/><path d="M${X(x)} 74V92" stroke="#c9cfe0" stroke-width="4"/><circle cx="${X(x)}" cy="62" r="13" fill="${k ? '#ffe28a' : '#7fe7ff'}" stroke="#1d1233" stroke-width="3"/>` + tx(X(x), 36, n, 26)).join(''), `Droite graduée : A(${d.a}), B(${d.b}), C(${d.c}), D(${d.e})`), 'figure'),
          p(`La suite de la guirlande sort du cadre : <b>E(${sg(d.f)})</b> et <b>F(${sg(d.g)})</b>.`, 'etapes'), h('div', { class: 'cadrans' }, ...['AB', 'CD', 'EF'].map((n, i) => h('div', {}, h('b', {}, n), c[i].el))));
        valider(zone, c, [d.b - d.a, d.e - d.c, d.k], 'Tourner la molette', () => ok('Clic, clic, clac ! Le coffre s’ouvre.'), r => { const i = r.indexOf(false); non(val(c[i].v) < 0 ? 'Une distance n’est jamais négative.' : i === 0 ? 'De A à B, on traverse le zéro : ajoute les deux distances à zéro.' : i === 1 ? 'Le plus grand moins le plus petit. Compte les graduations pour vérifier.' : 'E et F sont tous les deux négatifs, et F est le plus grand : calcule F − E.'); });
      },
      rappel: '<p>Distance = <b>le plus grand − le plus petit</b>. Elle n’est jamais négative.</p><p>A(−4) et B(3) : AB = 3 − (−4) = 3 + 4 = 7.</p><p>Archimède : né en −287, mort en −212. (−212) − (−287) = −212 + 287 = 75 ans.</p>',
      pouce: d => `<p>AB = ${d.b} − (${sg(d.a)}) = ${d.b} + ${-d.a}. EF = ${sg(d.g)} + ${-d.f}.</p>`,
      solution: d => `<p>AB = ${d.b} + ${-d.a} = <b>${d.b - d.a}</b>. CD = ${sg(d.e)} + ${-d.c} = <b>${d.e - d.c}</b>. EF = ${sg(d.g)} + ${-d.f} = <b>${d.k}</b>.</p>`,
      victoire: 'Dans le coffre : un gros aimant et le plan de la roue. Voilà le truc !', apres: 'Le coffre est ouvert. L’aimant est dans ta poche.'
    },
    {
      id: 'boniments', ch: 18, titre: 'Le portrait bavard', partie: 'Vrai ou boniment ? Les trois chapitres',
      tirage: R => ({ L: R.melange(BONIMENTS.flatMap(B => { const v = R.un(B.filter(b => b[1])), f = R.un(B.filter(b => !b[1])); return [v, f]; })).slice(0, 6) }),
      consigne: 'Le portrait du Truqueur ne peut pas s’empêcher de parler. Pour chaque phrase, réponds : vrai, ou boniment ?',
      rendu(ctx) { const { d, ok } = ctx, o = ['vrai', 'boniment']; choix(ctx, d.L.map(l => [l[0], o, l[1] ? o[0] : o[1]]), 'Lui clouer le bec', () => ok('Le portrait devient tout rouge… et se tait enfin.'), i => d.L[i][1] ? 'Une phrase vraie peut aussi sortir de la bouche d’un menteur.' : 'Cherche un exemple qui le contredit.'); },
      rappel: '<p><b>Relatifs</b> : soustraire, c’est ajouter l’opposé. Une distance est toujours positive.</p><p><b>Parallélogramme</b> : même milieu pour les diagonales, aire = base × hauteur.</p><p><b>Probabilités</b> : entre 0 et 1. Une roue ou un dé n’a pas de mémoire.</p>',
      pouce: d => `<p>Il y a ${d.L.filter(l => l[1]).length} phrases vraies et ${d.L.filter(l => !l[1]).length} boniments.</p>`,
      solution: d => `<p>${d.L.map(l => `${l[0]} <b>${l[1] ? 'Vrai' : 'Boniment'}</b>. ${l[2]}`).join('<br>')}</p>`,
      victoire: 'Silence, enfin. Même peint, il est fatigant.', apres: 'Le portrait boude.'
    },
    /* ================= La roue du Truqueur ================= */
    {
      id: 'finale', ch: 18, titre: 'La roue du Grand Truqueur', partie: 'Fabriquer une roue honnête',
      tirage: R => { const [a, b, r, o] = R.un([[[2, 3], [1, 4], 8, 3], [[3, 4], [1, 6], 9, 2], [[1, 2], [1, 3], 6, 4], [[1, 2], [5, 12], 6, 5], [[1, 3], [1, 2], 4, 6]]); return { a, b, r, o, n: 12 - r - o }; },
      consigne: d => h('span', { html: `L’aimant est retiré. Repeins les 12 secteurs pour que P(rouge) = ${frac(...d.a)} et P(or) = ${frac(...d.b)}. Le reste sera noir. Avec rouge ou or, tu gagnes !` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.s = etat.s || Array(12).fill('x'); let pot = 'r', angle = 0, tourne = false; const fig = div('', 'figure roue-finale'), droite = h('div', { class: 'zone' }); zone.append(h('div', { class: 'deux large' }, fig, droite));
        const nbC = c => etat.s.filter(x => x === c).length, peindre = () => { fig.innerHTML = svg('-160 -172 320 336', E.dessinRoue(0, 0, 130, etat.s, angle, 'finale'), 'Roue de 12 secteurs'); if (!etat.p) fig.querySelectorAll('[data-s]').forEach(g => { g.setAttribute('tabindex', 0); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Secteur ${+g.dataset.s + 1} : ${ROUE[etat.s[g.dataset.s]][0]}`); }); };
        const tourner = () => { droite.replaceChildren(pas(`Ta roue est honnête, et tu as ${12 - d.n} chances sur 12 de gagner. Lance-la !`)); const res = p('', 'gros'), b = bouton('Lancer la roue', async () => { if (tourne) return; tourne = true; b.disabled = true; res.textContent = ''; const k = Math.floor(Math.random() * 12), but = Math.ceil((angle + 1) / 360) * 360 + 1440 - (k + .5) * 30 + (Math.random() - .5) * 20; E.bruitage('roue'); const g = fig.querySelector('.disque'); g.style.transition = calme() ? 'none' : 'transform 4s cubic-bezier(.15,.6,.15,1)'; void g.getBoundingClientRect(); g.style.transform = `rotate(${but}deg)`; angle = but; await new Promise(f => setTimeout(f, DUREE(4200))); tourne = false; if (!fig.isConnected) return; const c = etat.s[k]; if (c === 'n') { E.bruitage('perdu'); b.disabled = false; res.textContent = 'Noir !'; return E.dire('Le Truqueur sautille de joie. Pas de panique : c’est le hasard, pas une triche. Ta roue n’a pas de mémoire, relance-la !'); } E.etat().detail.peinte = etat.s.slice(); ok(`${c === 'r' ? 'Rouge' : 'Or'} ! Tu as gagné, et cette fois sans tricher.`); }); droite.append(res, b); E.typo(droite); };
        const questions = () => { const c = [nb('Probabilité de noir', { large: 4 }), nb('Probabilité de gagner', { large: 4 })]; droite.replaceChildren(pas('Le Truqueur exige de connaître tes chances.'), h('div', { class: 'probas' }, h('div', { style: '--c:#8d7fb0' }, h('b', {}, 'P(noir)'), '=', c[0].el), h('div', { style: '--c:#ffc93c' }, h('b', {}, 'P(gagner)'), '=', c[1].el))); valider(droite, c, [d.n / 12, 1 - d.n / 12], 'Annoncer', () => { etat.q = 1; garder(); bien('Il avale sa salive. À toi de jouer !'); tourner(); }, r => non(r[0] ? 'Gagner est le contraire de noir : 1 − P(noir).' : 'Combien de secteurs noirs sur 12 ?')); };
        const pots = () => { const b = [['r', 'Rouge'], ['o', 'Or'], ['n', 'Noir']].map(([c, n]) => h('button', { class: 'tuile pot', type: 'button', style: `--c:${ROUE[c][1]}`, onclick: () => { pot = c; U.sound('pop'); maj(); } })), maj = () => b.forEach((e, i) => { const c = 'ron'[i]; e.setAttribute('aria-pressed', String(pot === c)); e.innerHTML = `<i></i>${['Rouge', 'Or', 'Noir'][i]} <small>${nbC(c)}</small>`; }); maj(); toucher(fig, '[data-s]', g => { if (etat.p) return; const i = +g.dataset.s; etat.s[i] = pot; U.sound('pop'); garder(); peindre(); maj(); const n = fig.querySelector(`[data-s="${i}"]`); if (n) n.focus({ preventScroll: true }); });
          droite.append(pas('Choisis un pot de peinture, puis touche les secteurs de la roue.'), h('div', { class: 'pots' }, ...b), bouton('La roue est prête', () => { if (nbC('x')) return E.dire(`Il reste ${nbC('x')} secteur${s_(nbC('x'))} à peindre.`); if (nbC('r') !== d.r) return non(`Rouge : combien de secteurs sur 12 pour faire ${d.a[0]}/${d.a[1]} ? Partage 12 en ${d.a[1]}.`); if (nbC('o') !== d.o) return non(`Or : combien de secteurs sur 12 pour faire ${d.b[0]}/${d.b[1]} ?`); etat.p = 1; garder(); peindre(); bien('Belle roue !'); questions(); })); };
        peindre(); if (etat.q) tourner(); else if (etat.p) questions(); else pots();
      },
      rappel: `<p>Avec 12 secteurs identiques, ${frac(3, 4)} de la roue, c’est 12 ÷ 4 × 3 = 9 secteurs.</p><p>La somme des probabilités de toutes les issues vaut 1. P(non A) = 1 − P(A).</p>`,
      pouce: d => `<p>Rouge : 12 ÷ ${d.a[1]}${d.a[0] > 1 ? ` × ${d.a[0]}` : ''}. Or : 12 ÷ ${d.b[1]}${d.b[0] > 1 ? ` × ${d.b[0]}` : ''}.</p>`,
      solution: d => `<p>Rouge : <b>${d.r} secteurs</b>. Or : <b>${d.o} secteurs</b>. Noir : <b>${d.n} secteur${s_(d.n)}</b>.<br>P(noir) = <b>${frac(d.n, 12)}</b> et P(gagner) = <b>${frac(12 - d.n, 12)}</b>.</p>`,
      victoire: 'Le chapeau du Truqueur s’envole…', apres: 'La roue est honnête.'
    }
  ];

  /* ---------- Le début : une roue où l’on ne gagne jamais ---------- */
  const LIEUX = ['manege', 'tour', 'glaces', 'stands', 'roulotte'], ici = () => E.etat().lieu, reste = l => (EPREUVES[l] || []).filter(z => !FAIT(z)), fini = l => FAIT('fini-' + l);
  const roueTruquee = () => {
    let n = 0, angle = 22.5; const fig = div(svg('-160 -172 320 336', E.dessinRoue(0, 0, 130, E.TRUQUEE, angle), 'Roue à huit secteurs, quatre rouges et quatre noirs'), 'figure roue-finale'), msg = p('« Quatre rouges, quatre noirs : une chance sur deux ! Rouge, et tu repars avec un nounours. Ton ami Biscotte a déjà posé la patte dessus… »', 'consigne'), sc = h('div', { class: 'scores' }), droite = h('div', { class: 'zone' });
    const DIT = ['« Noir ! Pas de chance. Allez, retente, c’est gratuit ! »', '« Encore noir ? Oh, quel dommage. Une dernière ? »', '« Noir, noir, noir ! Trois fois perdu. Et chez moi, quand on perd… on reste ! »'];
    const b = bouton('Lancer la roue', async () => { if (n > 2) { E.fermer(); await E.cine({ id: 'sortilege' }); E.marquer('roue-truquee'); E.dessiner(); E.ambiance(); E.noter('regles', 'Le petit train', '<p>La fête est une droite graduée, et le manège est à 0. Pour aller dans un lieu nouveau, joue des tickets : leur somme doit faire exactement le bon trajet.</p><p>Tour (+5), Palais des glaces (−8) et stands (−3) : dans l’ordre que tu veux. Libère les visiteurs changés en bois.</p>'); return E.dire('Biscotte est changé en bois ! Je suis Cavale, jument de bois de ce manège depuis cent ans. Cette roue est truquée, j’en suis sûre. Prends le petit train, à droite : il faut démonter ses tours un par un, avant l’aube !'); }
      b.disabled = true; E.bruitage('roue'); const g = fig.querySelector('.disque'), k = [1, 5, 3][n]; angle = Math.ceil((angle + 1) / 360) * 360 + 1440 - (k + .5) * 45 + [-14, 12, -17][n]; g.style.transition = calme() ? 'none' : 'transform 3.4s cubic-bezier(.15,.6,.15,1)'; void g.getBoundingClientRect(); g.style.transform = `rotate(${angle}deg)`; await new Promise(f => setTimeout(f, DUREE(3600))); if (!fig.isConnected) return; E.bruitage('perdu'); msg.innerHTML = DIT[n]; sc.append(h('i', {}, '✕')); n++; b.disabled = false; if (n > 2) b.textContent = 'Comment ça, on reste ?'; });
    droite.append(msg, sc, b); E.fenetre('La roue de la chance', 'Entrée gratuite, parole de Truqueur', h('div', { class: 'corps' }, h('div', { class: 'deux large' }, fig, droite)), 'e-chance');
  };

  /* ---------- Le petit train : on joue des tickets de nombres relatifs ---------- */
  const NOM = { manege: 'le manège', tour: 'la Tour du Grand Frisson', glaces: 'le Palais des glaces', stands: 'l’allée des stands', roulotte: 'la roulotte du Truqueur' }, COURT = { manege: 'Manège', tour: 'Tour', glaces: 'Glaces', stands: 'Stands', roulotte: 'Roulotte' };
  const payant = l => l === 'manege' ? fini('roulotte') && !FAIT('trajet-manege') : !FAIT('trajet-' + l), secret = l => l === 'roulotte' && !(fini('tour') && fini('glaces') && fini('stands'));
  const nbTrajets = () => LIEUX.filter(l => FAIT('trajet-' + l)).length;
  const parties = (n, k, d = 0) => k ? Array.from({ length: n - d }, (_, i) => parties(n, k - 1, d + i + 1).map(r => [d + i, ...r])).flat() : [[]];
  const tickets = (but, k) => { const D = ABSCISSES[but] - ABSCISSES[ici()], n = k < 2 ? 2 : 3, sous = k >= 3, R = E.hasard(E.etat().mission * 53 + k * 1009 + (D + 20) * 17); for (;;) { const t = Array.from({ length: n - 1 }, () => R.ent(1, 9) * R.un([1, -1])), z = D - somme(t); if (!z || Math.abs(z) > 9 || t.includes(z) || new Set(t).size < t.length) continue; if (t.concat(z).every(x => x > 0) || t.concat(z).every(x => x < 0)) { if (R.ent(0, 2)) continue; } const L = [...t, z]; while (L.length < n + 2) { const x = R.ent(2, 9) * R.un([1, -1]); if (!L.includes(x)) L.push(x); } if (parties(L.length, n).filter(c => somme(c.map(i => L[i])) === D).length !== 1) continue; const M = R.melange(L), q = sous ? M.map((x, i) => i % 2 ? 1 : 0) : M.map(() => 0); return { D, n, T: M.map((x, i) => ({ x, moins: q[i] })) }; } };
  const ecrit = t => t.moins ? `− ${par(-t.x)}` : `+ ${par(t.x)}`;
  const AXE = { x: n => 360 + n * 27.5, y: 150 };
  const ICONES = { manege: '<path d="M-15-4L0-18 15-4Z" fill="#e5374a"/><path d="M-12-4v16M12-4v16M0-4v16" stroke="#ffc93c" stroke-width="3"/><path d="M-16 12h32" stroke="#ffc93c" stroke-width="5"/>', tour: '<path d="M-8 14V-10h16v24M-8-2L8 6M8-2L-8 6" stroke="#c9cfe0" stroke-width="3" fill="none"/><path d="M-13-10L0-20 13-10Z" fill="#e5374a"/>', glaces: '<path d="M-7-15h20l-7 28h-20z" fill="#9fd6ee" stroke="#ffc93c" stroke-width="4"/>', stands: '<path d="M-13-12h26l4 11h-34z" fill="#e5374a"/><path d="M-5-12h10l1 11H-6z" fill="#fff4dc"/><path d="M-13 0v13h26V0" stroke="#ffc93c" stroke-width="3.5" fill="none"/>', roulotte: '<path d="M-15-8q15-12 30 0v16h-30z" fill="#45c4b6"/><circle cx="-8" cy="10" r="5" fill="#ffc93c"/><circle cx="8" cy="10" r="5" fill="#ffc93c"/><rect x="-5" y="-5" width="10" height="8" fill="#2a1550"/>' };
  const plan = () => {
    if (!FAIT('roue-truquee')) { E.dire('Ne pars pas tout de suite ! Biscotte veut tenter sa chance à la roue.'); return; }
    let but = null, main = [], J = null, occupe = false; const dep = ABSCISSES[ici()], fig = div('', 'figure plan-train'), bas = h('div', { class: 'zone' }), msg = h('p', { class: 'message', role: 'status' });
    const peindre = (arcs = '') => { fig.innerHTML = svg('0 0 720 230', `<rect width="720" height="230" rx="16" fill="url(#g-ciel)"/><rect y="150" width="720" height="80" fill="#2a1a45"/>` + seg([16, AXE.y], [704, AXE.y], '#c9cfe0', 6) + Array.from({ length: 25 }, (_, i) => { const n = i - 12, x = AXE.x(n); return seg([x, AXE.y - 7], [x, AXE.y + 9], n ? '#c9cfe0' : '#ffc93c', n ? 3 : 5) + (n % 2 && Math.abs(n) !== 5 && Math.abs(n) !== 3 && n !== 9 ? '' : tx(x, AXE.y + 32, sg(n), 17, Object.values(ABSCISSES).includes(n) ? '#ffc93c' : '#a794c4')); }).join('')
      + LIEUX.map(l => { const x = AXE.x(ABSCISSES[l]), c = secret(l), moi = l === ici(); return `<g class="station ${but === l ? 'choisie' : ''}" data-l="${l}" role="button" tabindex="0" aria-label="${c ? 'Station inconnue' : COURT[l]}, abscisse ${ABSCISSES[l]}"><rect x="${x - 34}" y="26" width="68" height="118" rx="12" fill="transparent"/><path d="M${x} 92V${AXE.y}" stroke="#ffc93c" stroke-width="4"/><circle cx="${x}" cy="66" r="29" fill="${moi ? '#4a2f7a' : '#1d1233'}" stroke="${fini(l) ? '#5fe3a5' : '#ffc93c'}" stroke-width="5"/>${c ? tx(x, 77, '?', 32, '#ffc93c') : `<g transform="translate(${x} 68)">${ICONES[l]}</g>`}${tx(x, 24, c ? '' : COURT[l], 18, '#fff')}</g>`; }).join('') + arcs + `<g class="loco" style="transform:translate(${AXE.x(dep)}px,${AXE.y + 2}px)"><g transform="translate(6 0)">${E.dessinTrain('', .22)}</g></g>`, 'Plan de la fête : une droite graduée de −12 à +12'); };
    const suivre = (x, doux) => fig.scrollTo({ left: x / 720 * fig.scrollWidth - fig.clientWidth / 2, behavior: doux && !calme() ? 'smooth' : 'auto' }); // petit écran : la vue suit le train
    const calcul = () => [h('span', { class: 'gros' }, sg(dep)), ...main.map(i => h('span', { class: 'gros' }, ecrit(J.T[i]))), h('span', { class: 'gros' }, main.length < J.n ? '…' : '= ?')];
    const choisir = () => { const e = E.etat(); J = tickets(but, nbTrajets()); main = [];
      const c = h('div', { class: 'calcul-train' }), L = h('div', { class: 'tickets' }, ...J.T.map((t, i) => h('button', { class: 'ticket', type: 'button', onclick: () => { if (occupe) return; main = main.includes(i) ? main.filter(x => x !== i) : main.length < J.n ? [...main, i] : main; U.sound('pop'); maj(); } }, h('small', {}, 'TICKET'), h('b', {}, ecrit(t))))), maj = () => { [...L.children].forEach((b, i) => b.setAttribute('aria-pressed', String(main.includes(i)))); c.replaceChildren(...calcul()); };
      const go = bouton('En voiture !', async () => { if (occupe) return; if (main.length < J.n) { msg.className = 'message'; msg.textContent = `Choisis ${J.n} tickets.`; return; } occupe = true; const ch = main.map(i => J.T[i].x); await rouler(ch); const fin = dep + somme(ch); if (!fig.isConnected) return; if (fin === ABSCISSES[but]) { E.marquer('trajet-' + but); return partir(but); }
        e.erreurs.voyage = (e.erreurs.voyage || 0) + 1; U.sound('bad'); E.perdre(15); msg.className = 'message non'; msg.textContent = `Le train s’arrête à ${sg(fin)}, en rase campagne. Retour au départ !${e.erreurs.voyage > 1 ? ` De ${sg(dep)} à ${sg(ABSCISSES[but])}, il faut ${J.D > 0 ? 'avancer' : 'reculer'} de ${Math.abs(J.D)}.` : ''}`; await new Promise(f => setTimeout(f, DUREE(1500))); occupe = false; if (!fig.isConnected) return; main = []; peindre(); maj(); });
      bas.replaceChildren(pas(`De ${sg(dep)} à ${sg(ABSCISSES[but])} : choisis ${J.n} tickets dont la somme fait exactement le trajet.${J.T.some(t => t.moins) ? ' Attention, certains se soustraient !' : ''}`), L, c, go); maj(); E.typo(bas); montrer(bas); };
    const rouler = async ch => { let x = dep, arcs = ''; const COL = ['#ffc93c', '#7fe7ff', '#ff7eb6']; E.bruitage('roule'); for (let i = 0; i < ch.length; i++) { const a = AXE.x(x), z = Math.max(-12.6, Math.min(12.6, x + ch[i])), b = AXE.x(z), y = AXE.y + 42 + i * 13; arcs += `<path d="M${a} ${y}H${b}" stroke="${COL[i]}" stroke-width="6" stroke-linecap="round"/><path d="M${b} ${y}l${ch[i] > 0 ? -11 : 11}-8v16z" fill="${COL[i]}"/>`; peindre(arcs); const g = fig.querySelector('.loco'); if (!calme()) { g.style.transform = `translate(${a}px,${AXE.y + 2}px)`; void g.getBoundingClientRect(); g.style.transition = 'transform .85s ease-in-out'; } g.style.transform = `translate(${b}px,${AXE.y + 2}px)`; suivre(b, true); x += ch[i]; await new Promise(f => setTimeout(f, DUREE(950))); if (!fig.isConnected) return; } };
    const partir = l => { E.fermer(); E.bruitage('tchou'); E.aller(l, true); E.dire(LIEU[l][1]()); };
    toucher(fig, '.station', g => { if (occupe) return; const l = g.dataset.l; U.sound('pop'); if (l === ici()) { msg.className = 'message'; msg.textContent = 'Tu es déjà ici.'; return; } if (secret(l)) { msg.className = 'message'; msg.textContent = 'Le brouillard cache cette station. Libère d’abord la tour, le palais et les stands.'; return; } if (!payant(l)) return partir(l); but = l; msg.textContent = ''; peindre(); choisir(); });
    bas.append(pas(`Le train est à ${sg(dep)}. Touche la station où tu veux aller.${LIEUX.some(l => l !== ici() && !payant(l)) ? ' Les lieux déjà visités sont gratuits.' : ''}${innerWidth < 660 ? ' Fais glisser le plan pour tout voir.' : ''}`));
    E.fenetre('Le petit train', `Départ : ${NOM[ici()]}, station ${sg(dep)}`, h('div', { class: 'corps' }, fig, bas, msg), 'e-train'); peindre(); suivre(AXE.x(dep));
  };

  /* ---------- Suites : trois épreuves réussies libèrent un visiteur ---------- */
  const LIBRE = {
    tour: 'Rosalie gigote et redevient elle-même ! Elle a tout entendu : « Le Truqueur garde un secret dans sa roulotte. »',
    glaces: 'Hublot secoue ses plumes : il n’est plus en bois ! « Hou… La roulotte est au bout des rails, côté positif. »',
    stands: 'Barnabé barrit de joie ! « J’ai vu le Truqueur cacher un gros aimant. Il n’oublie rien, et moi non plus. »',
    roulotte: 'Pic éternue et retrouve ses piquants ! Tu as l’aimant et le plan de la roue. Retourne au manège, à 0, et prends le Truqueur à son propre jeu.'
  };
  const avancer = async id => { const l = LIEUX.find(a => (EPREUVES[a] || []).includes(id)), n = reste(l).length, e = ENIGMES.find(q => q.id === id); if (n || fini(l)) return E.dire(`${e.victoire} Encore ${n} épreuve${s_(n)} ici.`); await E.cine({ id: 'libere-' + l }); E.marquer('fini-' + l); E.dessiner(); const ouvert = l !== 'roulotte' && !secret('roulotte'); E.noter('libre-' + l, { tour: 'Rosalie', glaces: 'Hublot', stands: 'Barnabé', roulotte: 'L’aimant' }[l], `<p>${LIBRE[l]}</p>`); E.dire(LIBRE[l] + (ouvert ? ' Regarde, le brouillard se lève sur le plan du petit train : la roulotte est à +9 !' : '')); };
  ENIGMES.forEach(e => { e.suite = () => e.id === 'finale' ? E.cine({ id: 'fete' }).then(() => { E.marquer('tous'); E.gagner(); }) : avancer(e.id); });

  /* ---------- Les découvertes ---------- */
  const img = n => `<img src="${E.IMG[n]}" alt="">`, FICHES = {
    ferris: ['La première grande roue', 'Chicago, 1893', img('ferris'), 'L’ingénieur George Ferris l’a construite pour une exposition universelle. Elle mesurait environ 80 m de haut.', 'Elle avait 36 cabines, et chacune pouvait accueillir jusqu’à 60 personnes. Combien de passagers en tout ? 36 × 60 = 2 160 !'],
    dettes: ['Dettes et fortunes', 'Brahmagupta, Inde, an 628', svg('0 0 128 96', E.dessinDettes, 'Fortunes et dettes'), 'Ce mathématicien indien est l’un des premiers à avoir écrit des règles de calcul avec des nombres négatifs.', 'Il appelait les nombres positifs des « fortunes » et les négatifs des « dettes ». Une dette plus une dette, c’est une plus grosse dette !'],
    kerrich: ['La pièce de John Kerrich', 'Danemark, années 1940', svg('0 0 120 92', E.dessinPiece, 'Une pièce'), 'Retenu prisonnier pendant la guerre, ce mathématicien a lancé une pièce 10 000 fois, en notant chaque résultat.', 'Il a obtenu 5 067 fois « face ». La fréquence est 0,5067 : tout près de la probabilité, 0,5.'],
    pantographe: ['Le pantographe', 'Christoph Scheiner, vers 1603', svg('0 0 132 96', E.dessinPanto, 'Un pantographe'), 'Cet instrument recopie un dessin en plus grand ou en plus petit.', 'Son secret : un parallélogramme articulé. Quand il s’ouvre ou se ferme, ses côtés opposés restent parallèles.'],
    galton: ['La planche de Galton', 'Francis Galton, vers 1873', svg('0 0 138 262', E.dessinGalton(0, 0), 'Une planche à clous'), 'Chaque bille rebondit sur des clous, à gauche ou à droite, au hasard. On ne peut pas prévoir où elle tombera.', 'Mais avec des centaines de billes, on obtient toujours la même forme de cloche : au milieu, il y a plus de chemins possibles.'],
    de20: ['Un dé à vingt faces', 'Égypte, il y a environ 2 000 ans', img('de20'), 'Ce dé du Metropolitan Museum de New York porte une lettre grecque sur chaque face.', 'Ses vingt faces sont des triangles équilatéraux. S’il est bien équilibré, chaque face a une chance sur vingt de sortir.'],
    aventure: ['La Diseuse de bonne aventure', 'Georges de La Tour, vers 1630', img('aventure'), 'Pendant qu’une vieille femme lui prédit son avenir, ce jeune homme se fait voler. Cherche les mains des trois complices !', 'Personne ne lit l’avenir. Mais avec les probabilités, on peut mesurer ses chances.'],
    parade: ['Parade de cirque', 'Georges Seurat, 1887-1888', img('parade'), 'Le soir, des musiciens jouent devant un cirque forain de Paris pour attirer les clients.', 'Seurat peignait avec des milliers de petits points de couleur, et construisait ses tableaux avec des lignes et des rectangles.'],
    osselet: ['L’osselet', 'Grèce, environ 200 ans avant notre ère', img('osselet'), 'Celui-ci est en verre. D’habitude, c’était un petit os de mouton ou de chèvre, lancé comme un dé.', 'Il peut se poser sur quatre côtés, mais ils ne sont pas pareils : les quatre issues ne sont pas équiprobables.'],
    lettre: ['Les lettres de Pascal et Fermat', 'France, 1654', svg('0 0 92 78', E.dessinLettre, 'Une vieille lettre'), 'Un joueur demande à Blaise Pascal comment partager une mise quand une partie est interrompue. Pascal en parle par lettres à Pierre de Fermat.', 'En cherchant la réponse, les deux mathématiciens posent les bases du calcul des probabilités.']
  };
  const nbF = () => Object.keys(FICHES).filter(f => FAIT('f-' + f)).length, NF = Object.keys(FICHES).length, nbB = () => [1, 2, 3, 4, 5].filter(i => FAIT('ballon' + i)).length;
  const fiche = id => () => { const [n, d, im, a, b] = FICHES[id]; E.marquer('f-' + id); if (id === 'galton') E.bruitage('billes'); else U.sound('pop'); E.fenetre(n, d, h('div', { class: 'corps fiche-savoir' }, div(im), h('div', {}, p(a), p(b), p(`Découvertes : ${nbF()} sur ${NF}`, 'petit'))), 'e-fiche'); };
  const eclate = n => () => { E.bruitage('pop'); E.marquer('ballon' + n); const g = document.querySelector(`.scene [data-z="ballon${n}"]`), fin = () => { E.dessiner(); E.dire(nbB() === 5 ? 'Paf ! Les cinq ballons ont éclaté. Le Truqueur va être furieux.' : `Paf ! Ballons éclatés : ${nbB()} sur 5.`); }; if (g && !calme()) { g.style.transformBox = 'fill-box'; g.style.transformOrigin = '50% 30%'; g.animate([{ transform: 'none' }, { transform: 'scale(1.7)', opacity: 0 }], { duration: 160 }).onfinish = fin; } else fin(); };

  /* ---------- Carnet de cours : un onglet par chapitre ---------- */
  const bloc = (t, ...L) => `<div class="bloc"><b>${t}</b>${L.map(l => `<p>${l}</p>`).join('')}</div>`;
  const COURS = [
    ['Relatifs', 'Additionner et soustraire les nombres relatifs', bloc('Même signe', 'On garde le signe et on additionne les distances à zéro.', '(−6) + (−9) = −15') + bloc('Signes contraires', 'On prend le signe du nombre le plus loin de zéro, et on soustrait.', '(+3) + (−8) = −5') + bloc('Soustraire', 'Soustraire un nombre, c’est ajouter son opposé.', '(−5) − (−8) = (−5) + (+8) = +3') + bloc('Distance', 'Le plus grand moins le plus petit : A(−4) et B(3), AB = 3 − (−4) = 7.')],
    ['Parallélogramme', 'Connaître le parallélogramme', bloc('Propriétés', 'Côtés opposés parallèles et de même longueur. Angles opposés égaux. Deux angles qui se suivent : 180° en tout. Les diagonales ont le même milieu.') + bloc('Cas particuliers', 'Diagonales de même longueur, ou un angle droit : rectangle.', 'Diagonales perpendiculaires, ou deux côtés consécutifs égaux : losange.', 'Les deux à la fois : carré.') + bloc('Aire', 'Aire = base × hauteur. Le côté penché ne sert pas.')],
    ['Probabilités', 'S’initier aux probabilités', bloc('L’échelle', '0 : impossible. 1 : certain. Une probabilité est toujours entre les deux.') + bloc('Calculer', `Si toutes les issues ont la même chance : P = ${frac('issues favorables', 'total des issues')}.`, `3 secteurs rouges sur 8 : P(rouge) = ${frac(3, 8)}.`) + bloc('Contraire', `P(pas rouge) = 1 − ${frac(3, 8)} = ${frac(5, 8)}.`) + bloc('Fréquence', 'Quand on répète un grand nombre de fois, la fréquence se rapproche de la probabilité.')]
  ];
  const cours = () => { let n = { glaces: 1, stands: 2, roulotte: 1, manege: fini('roulotte') ? 2 : 0 }[ici()] || 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: `onglet o${i}`, onclick: () => { n = i; U.sound('pop'); peindre(); } }, t)), peindre = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = `page o${n}`; page.innerHTML = `<h3>${COURS[n][1]}</h3>${COURS[n][2]}`; E.typo(page); }; peindre(); E.fenetre('Carnet de cours', 'Gratuit, à toute heure', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* Bandeau : les visiteurs à libérer */
  const AMIS = [['cochon', 'Rosalie', 'fini-tour'], ['hibou', 'Hublot', 'fini-glaces'], ['elephant', 'Barnabé', 'fini-stands'], ['herisson', 'Pic', 'fini-roulotte'], ['chien', 'Biscotte', 'finale']];
  const bandeau = el => { const cle = AMIS.map(a => +FAIT(a[2])).join('') + +FAIT('roue-truquee'); if (el.dataset.k === cle) return; el.dataset.k = cle; el.className = 'pieces amis'; el.replaceChildren(...(FAIT('roue-truquee') ? AMIS.map(([n, nom, f]) => h('span', { class: 'ami' + (FAIT(f) ? ' libre' : ''), title: `${nom} : ${FAIT(f) ? 'libre' : 'en bois'}`, role: 'img', 'aria-label': `${nom}, ${FAIT(f) ? 'libre' : 'en bois'}` }, h('img', { src: E.IMG[n], alt: '' }))) : [])); };

  /* ---------- Les lieux ---------- */
  const TITRE = { jetons: 'le pousse-jetons', manettes: 'le pupitre des manettes', chute: 'la nacelle', miroir: 'le miroir brisé', grille: 'la grille articulée', galerie: 'les faux reflets', canards: 'les canards', loterie: 'la roue aux lots', des: 'les trois dés', bache: 'la bâche', guirlande: 'le coffre', boniments: 'le portrait bavard' };
  const LIEU = {
    manege: ['La place du manège', () => !FAIT('roue-truquee') ? 'Quelle belle fête ! Et l’entrée est gratuite. Biscotte a repéré la roue de la chance, à gauche : touche-la.' : fini('roulotte') ? 'Voilà le Truqueur et sa roue. Tu as l’aimant dans la poche : touche la roue, et joue !' : 'Le manège est éteint, et Biscotte ne bouge plus. Le petit train t’attend, à droite.'],
    tour: ['La Tour du Grand Frisson', () => reste('tour').length ? 'La Tour du Grand Frisson. Elle monte au ciel et descend sous terre : au-dessous du sol, les étages sont négatifs.' : 'La tour brille de mille feux. Tout va bien ici.'],
    glaces: ['Le Palais des glaces', () => reste('glaces').length ? 'Le Palais des glaces ! Ne te fie à aucun reflet. Ici, tout est parallélogramme.' : 'Les miroirs ne mentent plus.'],
    stands: ['L’allée des stands', () => reste('stands').length ? 'L’allée des stands. Trois jeux de hasard, et au moins une tricherie…' : 'Les stands sont devenus honnêtes. Quel changement !'],
    roulotte: ['La roulotte du Truqueur', () => reste('roulotte').length ? 'Chut ! Nous sommes chez lui. Trouve comment il truque sa roue, avant qu’il ne revienne.' : 'Il n’a plus de secret pour nous. Filons au manège !']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const jouer = (z, f, t) => () => { if (E.musique(z, f)) { E.marquer('m-' + z); E.dire(t); } else E.dire(U.muted ? 'Le son est coupé : remets-le avec le bouton en haut.' : 'La musique s’arrête. Touche encore pour la relancer.'); };
  const jouet = (b, t) => () => { E.bruitage(b); E.dire(t); }, roueG = () => !FAIT('roue-truquee') ? roueTruquee() : fini('roulotte') ? E.ouvrir('finale') : (U.sound('pop'), E.dire('Quatre rouges, quatre noirs, et pourtant toujours noir… Il y a un truc ! Cherche des preuves dans la fête.'));
  const visiteur = (l, a, b) => dit(() => fini(l) ? b : `${a} Il reste : ${reste(l).map(z => TITRE[z]).join(', ')}.`);
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/5e/ch${num}` });
  const ballon = n => ({ ['ballon' + n]: eclate(n) });

  E.demarrer({
    id: '5e-p5', titre: 'La Fête du Grand Truqueur', sur: 'Escape game de maths · 5e, période 5', minutes: 30, depart: 'manege', retour: '../../index.html#/5e', pieces: [],
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Lampions', numero: 'Numéro de billet', partie: 'Billet', commencer: 'Entrer dans la fête', reprendre: 'Retourner à la fête', nouvelle: 'Nouveau billet', fin: 'gagnant', jauge: 'Aube', reserve: 'Temps avant l’aube', secours: 'Aube', apres: 'après le lever du jour', carnet: 'Carnet', but: 'But', bientot: 'Le ciel pâlit ! Plus que 5 minutes avant l’aube. Les rappels de cours sont gratuits.', vide: 'Le coq a chanté ! La fête commence à s’effacer. Continue vite, on peut encore sauver tout le monde !' },
    histoire: ['Cette nuit, une fête foraine est apparue dans le pré. L’entrée est gratuite. Louche, non ?', 'Son patron, le Grand Truqueur, change les perdants en animaux de manège. Et à sa roue, on perd toujours. Démonte ses tours et bats-le avant l’aube, sinon la fête s’envolera avec tes amis !'],
    affiche: E.affiche, guide: { nom: 'Cavale', img: E.IMG.cheval }, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }],
    fond: S => !S.faits['roue-truquee'] ? 'fete' : S.lieu === 'manege' ? (S.faits['fini-roulotte'] ? 'duel' : 'nuit') : S.faits['fini-' + S.lieu] ? 'fete' : S.lieu,
    objectif: () => `${!FAIT('roue-truquee') ? 'Tenter ta chance à la roue.' : fini('roulotte') ? 'Retourner au manège (station 0) et battre le Truqueur à sa roue.' : !secret('roulotte') ? 'Fouiller la roulotte du Truqueur, à la station +9.' : `Prendre le petit train et libérer les visiteurs de la tour (+5), du palais (−8) et des stands (−3).`} Tu es ici : ${LIEU[ici()][0]}. Découvertes : ${nbF()} sur ${NF}. Ballons éclatés : ${nbB()} sur 5.`,
    lignes: () => [['Découvertes', `${nbF()} sur ${NF}`], ['Ballons éclatés', `${nbB()} sur 5`]],
    parcours: `<p>Le début est une roue où l’on perd toujours (elle est truquée : rien à trouver). Ensuite, l’élève se déplace en petit train sur une droite graduée : chaque nouveau trajet demande 2 ou 3 tickets dont la somme est « arrivée − départ ». Tour (+5, ch. 16), Palais des glaces (−8, ch. 17) et stands (−3, ch. 18) se font dans n’importe quel ordre ; puis la roulotte (+9) et la roue finale (0). À la roue finale, le lancer est vraiment dû au hasard : en cas de noir, on relance. ${NF} découvertes et 5 ballons sont facultatifs.</p>`,
    lieux: Object.fromEntries(LIEUX.map(l => [l, { nom: LIEU[l][0], parole: LIEU[l][1], decor: E.DECORS[l] }])),
    zones: {
      manege: { 'roue-geante': roueG, croc: dit(() => !FAIT('roue-truquee') ? 'Le Grand Truqueur : « Approchez, approchez ! Chez moi, tout le monde peut gagner. Enfin… en théorie. »' : fini('roulotte') ? 'Le Grand Truqueur : « Tu veux rejouer ? Avec plaisir ! Je ne perds jamais. » Touche la roue.' : 'Le Grand Truqueur : « Truquée, ma roue ? Prouve-le ! »'), biscotte: dit('Biscotte est en bois, de la truffe à la queue. Tiens bon, on va te sortir de là !'), biscotte2: dit('Biscotte : « La roue ! La roue ! On y va ? »'), orgue: jouer('orgue', 'foraine/danube.mp3', 'Un limonaire, le grand orgue des manèges. Il joue Le Beau Danube bleu, une valse de Johann Strauss fils (1866).'), train: plan, popcorn: jouet('popcorn', 'Pop, pop, pop ! Sucré ou salé ?'), 't-ferris': fiche('ferris'), ...ballon(1) },
      tour: { jetons: O('jetons'), manettes: O('manettes'), chute: O('chute'), rosalie: visiteur('tour', 'Rosalie courait vers la sortie quand le sort l’a figée.', 'Rosalie : « Plus jamais je ne joue contre un crocodile. »'), 't-dettes': fiche('dettes'), 't-kerrich': fiche('kerrich'), train: plan, ...ballon(2) },
      glaces: { miroir: O('miroir'), grille: O('grille'), galerie: O('galerie'), hublot: visiteur('glaces', 'Hublot est tout raide, et son chapeau aussi.', 'Hublot : « J’ai passé la nuit à me regarder. Quel bel oiseau ! »'), 't-pantographe': fiche('pantographe'), train: plan, ...ballon(3) },
      stands: { canards: O('canards'), loterie: O('loterie'), des: O('des'), barnabe: visiteur('stands', 'Barnabé pèse encore plus lourd, en bois.', 'Barnabé : « Je me souviendrai de toi. Je me souviens de tout. »'), piano: jouer('piano', 'foraine/cancan.mp3', 'Un orgue de Barbarie. On tourne la manivelle, et il joue le galop d’Orphée aux Enfers, de Jacques Offenbach (1858) : c’est le fameux cancan !'), barbe: jouet('pop', 'Une barbe à papa plus grosse que ta tête. Ça colle aux doigts !'), 't-galton': fiche('galton'), 't-de20': fiche('de20'), train: plan, ...ballon(4) },
      roulotte: { bache: O('bache'), guirlande: O('guirlande'), boniments: O('boniments'), pic: visiteur('roulotte', 'Pic s’était caché ici. Mauvaise idée.', 'Pic : « Atchoum ! C’est fou, la poussière de bois. »'), 't-aventure': fiche('aventure'), 't-parade': fiche('parade'), 't-osselet': fiche('osselet'), 't-lettre': fiche('lettre'), train: plan, ...ballon(5) }
    },
    chapitres: [ch(16, 'Additionner et soustraire les nombres relatifs'), ch(17, 'Connaître le parallélogramme'), ch(18, 'S’initier aux probabilités')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Détrousseurs de truqueurs', mot: 'pas un seul de ses tours ne vous a échappé.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Rois de la fête', mot: 'tout le monde est libre, et la fête est à vous.' },
      { si: b => b.reste > 0, nom: 'Chanceux et courageux', mot: 'le Truqueur est battu, avec un peu d’aide.' },
      { si: () => true, nom: 'Sauveteurs de l’aube', mot: 'il était moins une, mais personne ne finira en bois.' }
    ]
  });
})(window.MJ);
