/* Paradoxe à l’Observatoire · 3e, période 3 (progression de David : janvier-février, chapitres 9 à 13).
   Le même observatoire à trois époques (1889, 2027, 2189) : une montre permet de changer d’époque sur place, et ce que l’on répare dans le passé
   change le présent et le futur. Fonctions affines = ch. 9, équations = ch. 10, réciproque de Thalès = ch. 11, homothéties = ch. 12, Scratch (si… alors) = ch. 13.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, frac = U.frac, C = E.COUL, { script, condition } = MJ.Scr;
  /* Tous les sons sont faits pour ce jeu (outil sons-paradoxe.py) : bruitages, et deux familles de clics et de réponses par époque */
  E.bruits({ montre: 'paradoxe/montre.mp3', linteau: 'paradoxe/echafaudage.mp3', arbre: 'paradoxe/chene.mp3', coffre: 'paradoxe/coffre.mp3', forge: 'paradoxe/forge.mp3', lunette: 'paradoxe/lunette.mp3', ordi: 'paradoxe/ordinateur.mp3', charge: 'paradoxe/recharge.mp3', rayons: 'paradoxe/rayons.mp3', serre: 'paradoxe/serre.mp3', robot: 'paradoxe/robot.mp3', etoiles: 'paradoxe/etoiles.mp3', noyau: 'paradoxe/noyau.mp3', poser: 'paradoxe/piece.mp3', minuit: 'paradoxe/minuit.mp3', paradoxe: 'paradoxe/egare.mp3', saut: 'paradoxe/epoque.mp3', porte1: 'paradoxe/porte-1889.mp3', porte2: 'paradoxe/porte-2027.mp3', porte3: 'paradoxe/porte-2189.mp3', arrivee1: 'paradoxe/arrivee-1889.mp3', arrivee3: 'paradoxe/arrivee-2189.mp3', alerte: 'paradoxe/alerte.mp3' });
  const FAM = { 1: ['horlogerie', 'atelier'], 2: ['clavier', 'pluie'], 3: ['verre', 'orbite'] };
  E.familles({ horlogerie: 'paradoxe/f-horlogerie.mp3', atelier: 'paradoxe/f-atelier.mp3', clavier: 'paradoxe/f-clavier.mp3', pluie: 'paradoxe/f-pluie.mp3', verre: 'paradoxe/f-verre.mp3', orbite: 'paradoxe/f-orbite.mp3' }, () => FAM[E.etat() ? E.etat().lieu.at(-1) : 2]);
  /* Fond sonore : la musique de l’époque mêlée à l’ambiance du lieu, et une musique de tension pendant les cinq dernières minutes (outil film-paradoxe.py) */
  E.fonds({ nuit: ['paradoxe/fond-nuit.mp3', 48 * 60 / 92, 1], horloges: ['paradoxe/fond-horloges.mp3', 48 * 60 / 92, 1], pluie: ['paradoxe/fond-pluie.mp3', 32 * 60 / 63, 1], dedans: ['paradoxe/fond-dedans.mp3', 32 * 60 / 63, 1], vent: ['paradoxe/fond-vent.mp3', 32 * 60 / 54, 1], oiseaux: ['paradoxe/fond-oiseaux.mp3', 32 * 60 / 54, 1], machines: ['paradoxe/fond-machines.mp3', 32 * 60 / 54, 1], tension: ['paradoxe/fond-tension.mp3', 64 * 60 / 126, .9] });
  const fond = S => S.reste <= 300 && S.reste > 0 ? 'tension' : { parc1: 'nuit', atelier1: 'horloges', coupole1: 'nuit', parc2: 'pluie', atelier2: 'dedans', coupole2: 'pluie', parc3: FAIT('serre') ? 'oiseaux' : 'vent', atelier3: 'machines', coupole3: FAIT('serre') ? 'machines' : 'vent' }[S.lieu];
  const MORCEAUX = { piano: 'paradoxe/gymnopedie.mp3', guitare: 'paradoxe/canon.mp3', harpe: 'paradoxe/prelude.mp3' };
  const div = (html, cl = '') => h('div', { class: cl, html });
  const V = s => `<i class="var">${s}</i>`, x = V('x'), s_ = n => n > 1 ? 's' : '', fr = E.fr;
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#7cc6ff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const pt = (p, c, r = 8) => `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${c}" stroke="#0d0a1c" stroke-width="3"/>`;
  const nb = (label, o = {}) => champ({ label, large: 2, ...o });
  const code = (...p) => h('div', { class: 'code' }, ...p.map(q => typeof q === 'string' ? h('span', { html: q }) : q.el));
  /* Vérifie des champs numériques : vides → rappel gratuit ; sinon chaque champ se colore */
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  const ax = a => (a === 1 ? '' : a === -1 ? '−' : fr(a)) + x, sg = n => n < 0 ? `− ${-n}` : `+ ${n}`;
  /* Des lignes de choix : [intitulé, options, bonne réponse] */
  const choix = ({ zone, etat, garder, non }, lignes, bt, fin, aide, cle = 'c') => {
    etat[cle] = etat[cle] || {}; const c = etat[cle], g = h('div', { class: 'choix-lignes' });
    const L = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); g.append(h('div', {}, h('span', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => L.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    const go = bouton(bt, () => { if (lignes.some((_, i) => !c[i])) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) return fin(() => { go.remove(); g.querySelectorAll('button').forEach(b => { b.disabled = true; }); }); f.forEach(i => { const k = lignes[i][1].indexOf(c[i]); L[i][k].classList.add('faux'); L[i][k].setAttribute('aria-pressed', 'false'); delete c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${aide}`); });
    zone.append(g, go);
  };

  /* ---------- Repère : f(x) = ax + b ---------- */
  const repere = (X, Y, { ux = 78, uy = 24, px = 1, py = 2, nx, ny }) => { const o = [64, 24 + Y * uy], W = 64 + X * ux + 60, H = o[1] + 54, P = (a, b) => [o[0] + a * ux, o[1] - b * uy]; let g = '';
    for (let i = 0; i <= X; i += px) g += seg(P(i, 0), P(i, Y), '#4f5f86', 1.5) + tx(P(i, 0)[0], o[1] + 26, i, 19, '#c9d6ee'); for (let j = py; j <= Y; j += py) g += seg(P(0, j), P(X, j), '#4f5f86', 1.5) + tx(o[0] - 12, P(0, j)[1] + 6, j, 19, '#c9d6ee', 'end');
    g += seg(P(0, 0), P(X + .4, 0), '#fff', 3) + seg(P(0, 0), P(0, Y + .5), '#fff', 3) + tx(P(X, 0)[0] + 4, o[1] + 48, nx, 18, '#ffe3a0', 'end') + tx(o[0] + 10, 18, ny, 18, '#ffe3a0', 'start'); return { W, H, P, g, X, Y }; };
  const droite = (r, a, b, c) => { const xm = a > 0 ? Math.min(r.X, (r.Y - b) / a) : r.X; return seg(r.P(0, b), r.P(xm, a * xm + b), c, 5); };

  /* ---------- Thalès : triangle « emboîté » et « papillon » (croquis, pas à l’échelle) ---------- */
  const qt = (a, b) => frac(a, b);

  const ind = n => `<tspan font-size="17" dy="6">${n}</tspan>`;

  const ENIGMES = [
    /* ================= 1. La montre (2027, coupole) ================= */
    {
      id: 'montre', ch: 9, titre: 'La montre temporelle', partie: 'Image et antécédent par une fonction affine',
      tirage: R => { const a = R.ent(2, 5), b = R.ent(1, 9), [p, q] = distincts(R, 2, 2, 8); return { a, b, p, q }; },
      consigne: d => h('span', { html: `Quand on tourne la couronne de ${x} crans, l’aiguille avance de ${V('f')}(${x}) minutes, avec <b>${V('f')}(${x}) = ${d.a}${x} + ${d.b}</b>. Complète le réglage.` }),
      rendu({ d, zone, ok, non }) {
        const c = [nb('Image de 0'), nb('Image de ' + d.p), nb('Antécédent')], f = k => d.a * k + d.b;
        zone.append(h('div', { class: 'defile' }, h('table', {}, h('tr', {}, h('th', { html: `Crans : ${x}` }), h('td', {}, '0'), h('td', {}, String(d.p)), h('td', {}, c[2].el)), h('tr', {}, h('th', { html: `Minutes : ${V('f')}(${x})` }), h('td', {}, c[0].el), h('td', {}, c[1].el), h('td', {}, String(f(d.q)))))));
        valider(zone, c, [d.b, f(d.p), d.q], 'Remonter la montre', () => ok('Tic, tac… La montre repart !'), r => non(!r[0] || !r[1] ? `Pour une image, remplace x par le nombre de crans : ${d.a} × … + ${d.b}.` : `Pour l’antécédent, cherche le nombre de crans qui donne ${f(d.q)}.`));
      },
      rappel: `<p>Une <b>fonction affine</b> s’écrit ${V('f')}(${x}) = ${V('ax')} + ${V('b')}. Si ${V('b')} = 0, elle est <b>linéaire</b>.</p><p>Image de 5 par ${V('f')}(${x}) = 2${x} + 1 : 2 × 5 + 1 = 11. Antécédent de 7 : 2${x} + 1 = 7, donc ${x} = 3.</p>`,
      pouce: d => `<p>${V('f')}(${d.p}) = ${d.a} × ${d.p} + ${d.b}. Pour l’antécédent : ${d.a}${x} + ${d.b} = ${d.a * d.q + d.b}, donc ${d.a}${x} = ${d.a * d.q}.</p>`,
      solution: d => `<p>${V('f')}(0) = <b>${d.b}</b>. ${V('f')}(${d.p}) = <b>${d.a * d.p + d.b}</b>. L’antécédent de ${d.a * d.q + d.b} est <b>${d.q}</b>.</p>`,
      victoire: 'La montre marche ! Touche « 1889 », en haut de l’écran, pour remonter le temps.', apres: 'La montre est à ton poignet. Change d’époque avec les boutons du haut.'
    },
    /* ================= 1889 ================= */
    {
      id: 'echafaudage', ch: 11, titre: 'L’échafaudage du portique', partie: 'Réciproque du théorème de Thalès',
      /* Deux poutres, l’une après l’autre ; n = [AB ÷ AM, AC ÷ AN] : des quotients 1/2, 1/3 ou 1/4, lisibles sur la figure */
      tirage: R => { const [AB, AC] = R.un([[12, 24], [24, 12]]), [n, f] = R.un([[[[4, 3], [2, 2]], 0], [[[3, 4], [2, 2]], 0], [[[4, 4], [2, 3]], 1], [[[4, 4], [3, 2]], 1]]); return { AB, AC, n, f }; },
      consigne: () => 'Le portique est un triangle ABC. Ses deux poutres doivent être parallèles à (BC). Contrôle-les : compare le quotient de gauche et celui de droite.',
      rendu({ d, zone, ok, non, bien, etat, garder }) {
        etat.fait = etat.fait || 0; const A = [330, 34], B = [150, 330], K = [510, 330], JAUNE = '#ffd166', BLEU = '#7cc6ff', P = ['parallèle', 'pas parallèle'];
        const sur = (Q, k, e = 0) => { const l = Math.hypot(Q[0] - A[0], Q[1] - A[1]), s = Q === B ? -1 : 1; return [A[0] + (Q[0] - A[0]) * k + s * e * (Q[1] - A[1]) / l, A[1] + (Q[1] - A[1]) * k - s * e * (Q[0] - A[0]) / l]; };
        const nomme = (i, j) => (j ? 'N' : 'M') + ind(i + 1), html = (i, j) => `A${j ? 'N' : 'M'}<sub>${i + 1}</sub>`, fig = div('', 'figure'), droite = h('div', { class: 'plaque methode' });
        /* i : poutre contrôlée ; parts : montre combien de fois AM tient dans AB ; droit : poutre réparée */
        const dessin = (i, parts, droit, cherche) => { const n = d.n.map((q, j) => droit && j === d.f ? [q[0], q[0]] : q);
          const cote = (Q, j, c) => { const k = 1 / n[i][j], L = [d.AB, d.AC][j], an = j ? 'start' : 'end', t = (k, e, v, cl, z) => { const q = sur(Q, k, e); return tx(q[0], q[1] + 8, v, z, cl, an); }; return seg(sur(Q, 0, 66), sur(Q, 1, 66), '#cfd6e6', 2) + [0, 1].map(v => seg(sur(Q, v, 59), sur(Q, v, 73), '#cfd6e6', 2)).join('') + t(.62, 88, `${L} dm`, '#fff', 25) + seg(A, sur(Q, k), c, 10) + t(k / 2, 16, cherche && j ? '?' : L / n[i][j], c, 27) + (parts ? Array.from({ length: n[i][j] - 1 }, (_, v) => seg(sur(Q, (v + 1) * k, -13), sur(Q, (v + 1) * k, 13), c, 4)).join('') : ''); };
          fig.innerHTML = svg('20 4 620 362', `<path d="M${A}L${B}L${K}Z" fill="#e9b44c" opacity=".12"/>` + seg(A, B, '#e9d2a0', 5) + seg(A, K, '#e9d2a0', 5) + seg(B, K, '#e9d2a0', 9) + n.map((q, j) => j === i ? '' : seg(sur(B, 1 / q[0]), sur(K, 1 / q[1]), '#b99a6a', 6, 'opacity=".45"')).join('') + seg(sur(B, 1 / n[i][0]), sur(K, 1 / n[i][1]), '#fff', 9) + cote(B, 0, JAUNE) + cote(K, 1, BLEU) + [[B, 0], [K, 1]].map(([Q, j]) => { const q = sur(Q, 1 / n[i][j], -18); return tx(q[0], q[1] + 30, nomme(i, j), 24, '#fff', j ? 'end' : 'start'); }).join('') + tx(A[0], 24, 'A', 26) + tx(B[0] - 4, 360, 'B', 26) + tx(K[0] + 4, 360, 'C', 26), `Triangle ABC, poutre ${i + 1} : ${d.AB / n[i][0]} dm sur ${d.AB} à gauche, ${cherche ? 'longueur cherchée' : d.AC / n[i][1] + ' dm'} sur ${d.AC} à droite`); };
        const egal = (a, b, num, L, c, cl) => h('div', { class: 'ligne ' + cl }, h('span', { html: `${qt(a, b)} = ${qt(num, L)} =` }), h('span', { class: 'frac' }, h('span', {}, '1'), h('span', {}, c.el)));
        const controle = i => { const [m, n] = d.n[i], c = [nb('Dénominateur du quotient de gauche'), nb('Dénominateur du quotient de droite')]; let rep = null; dessin(i, i === 0);
          const bt = P.map(p => h('button', { class: 'tuile', type: 'button', 'aria-pressed': 'false', onclick: () => { rep = p; U.sound('pop'); bt.forEach((e, j) => e.setAttribute('aria-pressed', String(P[j] === p))); } }, p)), t = h('p', { class: 'etapes' }, i ? 'À ton tour : combien de fois AM tient dans AB ?' : 'Compte les parts sur chaque côté.');
          const v = () => { const r = verifier(c, [m, n]); if (!r) return; if (!r.every(Boolean)) { dessin(i, true); return non('Compte les parts : si la petite longueur tient 2 fois dans la grande, le quotient est 1/2.'); } if (!rep) return E.dire('Les quotients sont justes. Sont-ils égaux ? Choisis ta conclusion.'); if (rep !== P[m === n ? 0 : 1]) return non(m === n ? 'Les deux quotients sont égaux : pense à la réciproque.' : 'Les deux quotients sont différents : la poutre ne peut pas être parallèle.'); etat.fait = i + 1; garder(); bien(m === n ? 'Quotients égaux : parallèle, d’après la réciproque de Thalès.' : 'Quotients différents : pas parallèle, d’après la contraposée.'); suite(); };
          droite.replaceChildren(h('h3', {}, `Poutre ${i + 1} sur 2`), t, egal(html(i, 0), 'AB', d.AB / m, d.AB, c[0], 'gauche'), egal(html(i, 1), 'AC', d.AC / n, d.AC, c[1], 'droit'), h('p', {}, 'Donc la poutre est :'), h('div', { class: 'ligne' }, ...bt), bouton('Vérifier la poutre', v)); E.entree(droite, v); };
        const repare = () => { const i = d.f, m = d.n[i][0], c = nb('Nouvelle longueur', { unite: 'dm' }); dessin(i, false, false, true); droite.replaceChildren(h('h3', {}, `Répare la poutre ${i + 1}`), h('p', { class: 'etapes', html: `À gauche, le quotient est ${qt(1, m)}. Il faut le même à droite.` }), h('div', { class: 'ligne droit' }, h('span', { html: `${html(i, 1)} = ${d.AC} ÷ ${m} =` }), c.el)); valider(droite, [c], [d.AC / m], 'Fixer la poutre', () => { dessin(i, true, true); ok('La poutre est d’aplomb. Le portique tiendra des siècles !'); }, () => non(`Partage AC = ${d.AC} dm en ${m} parts égales.`)); };
        const suite = () => { etat.fait < 2 ? controle(etat.fait) : repare(); E.typo(droite); };
        zone.append(h('div', { class: 'deux thales' }, fig, droite)); suite();
      },
      rappel: `<p>A, M, B et A, N, C sont alignés dans le même ordre. On calcule séparément ${qt('AM', 'AB')} et ${qt('AN', 'AC')}.</p><p>Quotients égaux : (MN) et (BC) sont parallèles, c’est la <b>réciproque</b> du théorème de Thalès.<br>Quotients différents : elles ne sont pas parallèles, c’est la <b>contraposée</b>.</p><p>Exemple : ${qt(5, 10)} = ${qt(1, 2)}, car 5 tient 2 fois dans 10.</p>`,
      pouce: d => `<p>Poutre 1 : ${d.AB / d.n[0][0]} tient ${d.n[0][0]} fois dans ${d.AB}, donc le quotient de gauche est ${qt(1, d.n[0][0])}. Fais pareil à droite, puis compare.</p>`,
      solution: d => `<p>${d.n.map(([m, n], i) => `Poutre ${i + 1} : ${qt(d.AB / m, d.AB)} = <b>${qt(1, m)}</b> et ${qt(d.AC / n, d.AC)} = <b>${qt(1, n)}</b>, ${m === n ? '<b>parallèle</b>' : '<b>pas parallèle</b>'}`).join('<br>')}<br>Correction : AN<sub>${d.f + 1}</sub> = ${d.AC} ÷ ${d.n[d.f][0]} = <b>${d.AC / d.n[d.f][0]} dm</b>.</p>`,
      victoire: 'Le portique est solide. En 2027, il ne se sera donc jamais effondré : l’atelier est ouvert !', apres: 'Le portique est droit comme un i.'
    },
    {
      id: 'arbre', ch: 9, titre: 'Le chêne de l’avenir', partie: 'Représentation graphique d’une fonction affine',
      tirage: R => { const a = R.ent(1, 3), b = R.ent(1, 4), p = R.ent(1, 2), q = a * (p + 2) + b > 14 ? p + 1 : p + R.ent(1, 2); return { a, b, p, q }; },
      consigne: d => h('span', { html: `La hauteur du chêne est ${V('h')}(${x}) = ${V('ax')} + ${V('b')}, en mètres, après ${x} dizaines d’années. Règle l’eau (${V('a')}) et le terreau (${V('b')}) pour que la droite passe par les deux étoiles.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.a = etat.a || (d.a === 1 ? 2 : 1); etat.b = etat.b == null ? 0 : etat.b; const r = repere(5, 14, { ux: 88, uy: 20, nx: 'dizaines d’années', ny: 'hauteur (m)' }), fig = div('', 'figure'), bas = h('div', { class: 'zone' }); let fini = false;
        const et = (p, c) => `<path transform="translate(${p}) scale(1.5)" d="M0-9L2.6-3 9-2.6 4 1.6 5.6 8 0 4.4-5.6 8-4 1.6-9-2.6-2.6-3Z" fill="${c}" stroke="#0d0a1c" stroke-width="1.5"/>`;
        const val = { a: h('output', { class: 'val' }), b: h('output', { class: 'val' }) }, eq = h('div', { class: 'code' });
        const peindre = () => { fig.innerHTML = svg(`0 0 ${r.W} ${r.H}`, r.g + droite(r, etat.a, etat.b, '#63e6a0') + [d.p, d.q].map(k => et(r.P(k, d.a * k + d.b), '#ffd24f')).join(''), 'Repère avec la droite réglable et deux étoiles'); val.a.textContent = etat.a; val.b.textContent = etat.b; eq.innerHTML = `${V('h')}(${x}) = ${ax(etat.a)}${etat.b ? ' + ' + etat.b : ''}`; };
        const regle = (k, t, mn, mx) => h('div', { class: 'pas' }, h('span', { html: t }), ...[-1, 1].map(s => h('button', { class: 'tuile', type: 'button', 'aria-label': (s < 0 ? 'Diminuer ' : 'Augmenter ') + k, onclick: () => { if (fini) return; etat[k] = Math.max(mn, Math.min(mx, etat[k] + s)); U.sound('pop'); garder(); peindre(); } }, s < 0 ? '−' : '+')).flatMap((b, i) => i ? [val[k], b] : [b]));
        const suite = () => { fini = true; bt.remove(); const c = nb('Hauteur', { unite: 'm' }); bas.append(h('p', { class: 'etapes', html: `Quelle sera la hauteur du chêne dans 10 dizaines d’années ?` }), h('div', { class: 'ligne' }, h('span', { html: `${V('h')}(10) =` }), c.el)); valider(bas, [c], [10 * d.a + d.b], 'Planter', () => ok('Le chêne est bien parti !'), () => non(`Remplace x par 10 : ${d.a} × 10 + ${d.b}.`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        const bt = bouton('Vérifier la droite', () => { if (etat.a === d.a && etat.b === d.b) { etat.ok = true; garder(); bien('La droite passe par les deux étoiles.'); suite(); } else non(etat.a !== d.a ? 'La pente ne va pas : regarde de combien on monte entre les deux étoiles.' : 'La pente est bonne. Déplace maintenant la droite avec b.'); });
        zone.append(h('div', { class: 'deux large' }, fig, h('div', { class: 'zone' }, eq, regle('a', `Eau ${V('a')}`, 0, 5), regle('b', `Terreau ${V('b')}`, 0, 8), bt)), bas); peindre(); if (etat.ok) suite();
      },
      rappel: `<p>La représentation graphique de ${V('f')}(${x}) = ${V('ax')} + ${V('b')} est une droite.</p><p>${V('b')} est l’<b>ordonnée à l’origine</b> : la droite coupe l’axe vertical à la hauteur ${V('b')}. ${V('a')} est le <b>coefficient directeur</b> : quand ${x} augmente de 1, ${V('f')}(${x}) augmente de ${V('a')}.</p>`,
      pouce: d => `<p>Les étoiles sont en (${d.p} ; ${d.a * d.p + d.b}) et (${d.q} ; ${d.a * d.q + d.b}). Quand ${x} augmente de ${d.q - d.p}, la hauteur augmente de ${d.a * (d.q - d.p)}.</p>`,
      solution: d => `<p>${V('a')} = <b>${d.a}</b> et ${V('b')} = <b>${d.b}</b> : ${V('h')}(${x}) = ${ax(d.a)} + ${d.b}. Puis ${V('h')}(10) = <b>${10 * d.a + d.b} m</b>.</p>`,
      victoire: 'Plantation réussie. Va voir ce que ce chêne est devenu en 2027 !', apres: 'Le petit chêne pousse. Il lui faut juste un siècle ou deux.'
    },
    {
      id: 'coffre', ch: 10, titre: 'Le coffre de l’horlogère', partie: 'Équations du premier degré',
      tirage: R => { const [p, q, r] = distincts(R, 3, 2, 9), a = R.ent(2, 5), b = R.ent(1, 9), c = R.ent(1, 3), e = c + R.ent(1, 3), g = R.ent(1, 5), k = R.ent(2, 4), m = R.ent(1, 4); return { s: [p, q, r], a, b, c, e, g, k, m }; },
      consigne: 'Chaque molette du coffre attend la solution d’une équation. Résous-les de tête, puis tourne les molettes.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.m = etat.m || [0, 0, 0]; const o = [0, 1, 2].map(() => h('output', { class: 'molette' })), L = [0, 1, 2].map(i => h('div', { class: 'molette-bloc' }, h('div', { class: 'code', html: eqs(d)[i] }), h('button', { class: 'tuile', type: 'button', 'aria-label': `Molette ${i + 1} : plus`, onclick: () => t(i, 1) }, '▲'), o[i], h('button', { class: 'tuile', type: 'button', 'aria-label': `Molette ${i + 1} : moins`, onclick: () => t(i, 9) }, '▼')));
        const peindre = () => o.forEach((e, i) => { e.textContent = etat.m[i]; e.classList.remove('faux'); }), t = (i, n) => { etat.m[i] = (etat.m[i] + n) % 10; U.sound('pop'); garder(); peindre(); };
        zone.append(h('div', { class: 'molettes' }, ...L), bouton('Ouvrir le coffre', () => { const f = [0, 1, 2].filter(i => etat.m[i] !== d.s[i]); if (!f.length) return ok('Clac, clac, clac. Le coffre s’ouvre !'); f.forEach(i => o[i].classList.add('faux')); non(`${f.length} molette${s_(f.length)} à revoir. Vérifie ta solution : remplace x dans l’équation.`); })); peindre();
      },
      rappel: `<p>Une égalité reste vraie si on ajoute, soustrait, multiplie ou divise les deux membres par un même nombre (non nul pour la division).</p><p>Exemple : 5${x} − 3 = 2${x} + 9. On retire 2${x} : 3${x} − 3 = 9. On ajoute 3 : 3${x} = 12. Donc ${x} = 4.</p>`,
      pouce: d => `<p>Molette 1 : retire ${d.b} des deux côtés. Molette 2 : retire d’abord ${ax(d.c)} des deux côtés. Molette 3 : divise les deux membres par ${d.k}.</p>`,
      solution: d => `<p>${eqs(d).map((e, i) => `${e} : ${x} = <b>${d.s[i]}</b>`).join('<br>')}</p>`,
      victoire: 'Le coffre contenait le plan du rouage de 1889. Porte-le à la table du pantographe !', apres: 'Le coffre est ouvert. Le plan du rouage est sur la table à dessin.'
    },
    {
      id: 'pantographe', ch: 12, titre: 'Le pantographe', partie: 'Effets d’une homothétie',
      besoin: () => FAIT('coffre') ? null : 'La table est prête, mais le plan du rouage est enfermé dans le coffre.',
      tirage: R => { const k = R.ent(2, 5), r = R.ent(2, 4), l = R.ent(5, 9), an = R.un([30, 40, 60, 72]), s = R.un([2, 3, 4, 10]); return { k, r, l, an, s }; },
      consigne: d => `Le pantographe agrandit un dessin : c’est une homothétie. Le rayon du rouage passe de ${d.r} cm à ${d.r * d.k} cm. Complète la fiche de fabrication.`,
      rendu({ d, zone, ok, non }) {
        const dent = (cx, cy, r, n, c) => { let p = ''; for (let i = 0; i < n * 4; i++) { const a = (i + .5) * Math.PI * 2 / (n * 4), q = i % 4 < 2 ? r * 1.2 : r * .95; p += `${i ? 'L' : 'M'}${(cx + q * Math.cos(a)).toFixed(1)} ${(cy + q * Math.sin(a)).toFixed(1)}`; } return `<path d="${p}Z" fill="${c}" stroke="#0d0a1c" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="${r * .3}" fill="#0d0a1c"/>` + seg([cx, cy], [cx + r * .95, cy], '#0d0a1c', 4); };
        const O = [36, 196], a = [156, 156], b = [444, 128];
        zone.append(div(svg('0 0 620 290', seg(O, [600, 20], '#8ec9ff', 2, 'stroke-dasharray="7 7"') + seg(O, [600, 262], '#8ec9ff', 2, 'stroke-dasharray="7 7"') + pt(O, '#ff6b57') + tx(O[0], O[1] + 34, 'O', 26) + dent(...a, 32, 8, '#8ec9ff') + dent(...b, 96, 8, '#e9b44c') + tx(a[0], a[1] + 72, d.r + ' cm', 23, '#cfe6ff') + tx(b[0], b[1] + 146, d.r * d.k + ' cm', 23, '#ffe3a0'), 'Un petit rouage et son image agrandie, depuis le centre O'), 'figure'));
        const c = [nb('Rapport'), nb('Longueur de la dent', { unite: 'mm' }), nb('Angle', { unite: '°' }), nb('Aire', { unite: 'cm²', large: 3 })];
        const li = (t, a, e) => h('tr', {}, h('th', { html: t }), h('td', {}, a), h('td', {}, e));
        zone.append(h('div', { class: 'ligne' }, 'Rapport de l’homothétie :', c[0].el), h('div', { class: 'defile' }, h('table', {}, li('', 'Plan', 'Rouage'), li('Longueur d’une dent', `${d.l} mm`, c[1].el), li('Angle entre deux dents', `${d.an}°`, c[2].el), li('Aire d’une dent', `${d.s} cm²`, c[3].el))));
        valider(zone, c, [d.k, d.l * d.k, d.an, d.s * d.k * d.k], 'Tailler le rouage', () => ok('Le rouage de 1889 sort de l’atelier, tout doré.'), r => non(!r[0] ? `Par quel nombre multiplie-t-on ${d.r} pour obtenir ${d.r * d.k} ?` : !r[1] ? 'Les longueurs sont multipliées par le rapport.' : !r[2] ? 'Une homothétie garde la forme : les angles ne changent pas.' : 'L’aire n’est pas multipliée par le rapport, mais par le carré du rapport.'));
      },
      rappel: `<p>Dans une homothétie de rapport ${V('k')} (positif) : les longueurs sont multipliées par ${V('k')}, les aires par ${V('k')}², les volumes par ${V('k')}³.</p><p>Les <b>angles</b> et le parallélisme sont conservés.</p>`,
      pouce: d => `<p>${V('k')} = ${d.r * d.k} ÷ ${d.r} = ${d.k}. Pour l’aire, multiplie par ${d.k}² = ${d.k * d.k}.</p>`,
      solution: d => `<p>Rapport : <b>${d.k}</b>. Dent : ${d.l} × ${d.k} = <b>${d.l * d.k} mm</b>. Angle : <b>${d.an}°</b>. Aire : ${d.s} × ${d.k * d.k} = <b>${d.s * d.k * d.k} cm²</b>.</p>`,
      gain: () => E.prendre('rouage'), victoire: 'Tu as le rouage de 1889 ! C’est la première pièce de la grande horloge.', apres: 'Le rouage est taillé. Il attend l’horloge de 2027.'
    },
    {
      id: 'lunette', ch: 12, titre: 'La grande lunette', partie: 'Homothétie de rapport négatif',
      tirage: R => { const k = R.ent(2, 5), m = R.ent(2, 3), t = R.ent(3, 9); return { k, m, t }; },
      consigne: d => h('span', { html: `La lumière passe par le centre O de la lentille. Sur la plaque photo, le croissant devient son image par une homothétie de centre O. Place la plaque pour que le rapport soit <b>−${d.k}</b>.` }),
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.p = etat.p || 1; const u = 30, O = [130, 130], fig = div('', 'figure'), H = 22, cur = h('input', { type: 'range', min: 1, max: 16, step: 1, value: etat.p, 'aria-label': 'Distance de la plaque', class: 'glisse' }), bas = h('div', { class: 'zone' });
        const fleche = (X, l, c) => seg([X, O[1] + l * .4], [X, O[1] - l], c, 7) + `<path d="M${X - 10} ${O[1] - l + Math.sign(l) * 12}L${X} ${O[1] - l - Math.sign(l) * 4}L${X + 10} ${O[1] - l + Math.sign(l) * 12}" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
        const peindre = () => { const p = etat.p, hi = H * p / d.m, X = O[0] + p * u, M = O[0] - d.m * u; fig.innerHTML = svg('0 0 640 262', seg([10, O[1]], [630, O[1]], '#5e7199', 2) + Array.from({ length: 17 }, (_, i) => seg([O[0] + i * u, O[1] - 4], [O[0] + i * u, O[1] + 4], '#8ea0bd', 2)).join('') + seg([M, O[1] - H], [X, O[1] + hi], '#ffe3a0', 2, 'stroke-dasharray="6 6"') + seg([M, O[1] + H * .4], [X, O[1] - hi * .4], '#ffe3a0', 2, 'stroke-dasharray="6 6"') + `<ellipse cx="${O[0]}" cy="${O[1]}" rx="9" ry="52" fill="#8ec9ff" opacity=".7" stroke="#fff" stroke-width="2"/>` + tx(O[0], O[1] + 82, 'O', 26) + fleche(M, H, '#8ec9ff') + tx(M, O[1] - 38, 'M', 24, '#8ec9ff') + `<rect x="${X + 8}" y="18" width="9" height="224" rx="3" fill="#c9a06a"/>` + fleche(X, -hi, '#ffcf7a') + tx(X + (p > 14 ? -24 : 34), O[1] + Math.min(hi, 90) + 4, 'M′', 24, '#ffcf7a') + tx((M + O[0]) / 2, O[1] + 46, `OM = ${d.m}`, 20, '#8ec9ff', 'end') + tx(p > 10 ? 400 : 620, 36, `OM′ = ${p}`, 28, '#ffcf7a', 'end'), 'Le croissant M à gauche de la lentille O, son image renversée M prime à droite'); };
        const suite = () => { bt.remove(); cur.disabled = true; const c = nb('Taille sur la plaque', { unite: 'mm' }); choixLigne(bas, 'Par rapport au croissant, son image est…', ['à l’endroit', 'à l’envers'], 'à l’envers', etat, garder); bas.append(h('div', { class: 'ligne' }, `Le croissant mesure ${d.t} mm. Son image mesure`, c.el)); valider(bas, [c], [d.t * d.k], 'Poser la lentille', () => etat.sens === 'à l’envers' ? ok('L’image est parfaitement nette.') : non('Regarde la flèche : un rapport négatif retourne la figure.'), () => non(`Une longueur reste positive : multiplie ${d.t} par ${d.k}.`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        const bt = bouton('Vérifier la plaque', () => { if (etat.p === d.k * d.m) { etat.ok = true; garder(); bien(`OM′ = ${d.k} × OM, de l’autre côté de O : le rapport est −${d.k}.`); suite(); } else non(`Il faut OM′ = ${d.k} × OM. Ici OM = ${d.m}.`); });
        cur.addEventListener('input', () => { etat.p = Number(cur.value); garder(); peindre(); }); zone.append(fig, cur, bt, bas); peindre(); if (etat.ok) suite();
      },
      rappel: `<p>Homothétie de centre O et de rapport ${V('k')} : si ${V('k')} est <b>négatif</b>, M′ est sur la droite (OM), <b>de l’autre côté</b> de O, et OM′ = (−${V('k')}) × OM. La figure est retournée.</p><p>Exemple : ${V('k')} = −3 et OM = 2 donnent OM′ = 6.</p>`,
      pouce: d => `<p>OM′ = ${d.k} × ${d.m}. Place la plaque à cette distance.</p>`,
      solution: d => `<p>OM′ = ${d.k} × ${d.m} = <b>${d.k * d.m}</b>. L’image est <b>à l’envers</b> et mesure ${d.t} × ${d.k} = <b>${d.t * d.k} mm</b>.</p>`,
      victoire: 'La lunette est terminée. Elle sera donc encore là en 2027, dans la coupole !', apres: 'La grande lunette fonctionne. On voit les cratères de la Lune.'
    },
    /* ================= 2027 ================= */
    {
      id: 'ordinateur', ch: 10, titre: 'Le mot de passe', partie: 'Équation produit nul',
      tirage: R => { const [p, q, r, s, t] = distincts(R, 5, 1, 9); return { p, q, r, s, t, m: R.ent(2, 5), n: R.ent(2, 3) }; },
      consigne: 'Le mot de passe est formé des solutions de trois équations. Pour chacune, allume toutes ses solutions, et seulement elles.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; let pris = []; const S = nuls(d), eq = h('div', { class: 'code' }), no = h('p', { class: 'etapes' }), L = Array.from({ length: 19 }, (_, i) => i - 9), B = L.map(v => h('button', { class: 'tuile', type: 'button', onclick: () => { pris = pris.includes(v) ? pris.filter(w => w !== v) : [...pris, v]; U.sound('pop'); peindre(); } }, fr(v)));
        const peindre = () => { no.textContent = `Équation ${etat.i + 1} sur 3`; eq.innerHTML = S[etat.i][0]; B.forEach((b, j) => b.setAttribute('aria-pressed', String(pris.includes(L[j])))); };
        zone.append(no, eq, h('div', { class: 'clavier' }, ...B), bouton('Valider', () => { const bon = S[etat.i][1]; if (!pris.length) return E.dire('Allume au moins un nombre.'); if (pris.length === bon.length && bon.every(v => pris.includes(v))) { etat.i++; pris = []; if (etat.i === 3) { etat.i = 2; return ok('Mot de passe accepté. L’ordinateur se réveille !'); } garder(); bien('Correct ! Équation suivante.'); peindre(); return; } non(pris.length < 2 && bon.length === 2 ? 'Il manque une solution : chaque facteur peut être nul.' : pris.some(v => bon.includes(-v)) ? 'Attention au signe : remplace x par ton nombre, la parenthèse doit donner 0.' : 'Écris « premier facteur = 0 » ou « deuxième facteur = 0 ».'); })); peindre();
      },
      rappel: `<p>Un produit de facteurs est nul si, et seulement si, <b>au moins un</b> de ses facteurs est nul.</p><p>Exemple : (${x} − 6)(${x} + 1) = 0 équivaut à ${x} − 6 = 0 ou ${x} + 1 = 0. Les solutions sont 6 et −1.</p>`,
      pouce: d => `<p>Équation 1 : ${x} − ${d.p} = 0 ou ${x} + ${d.q} = 0. Équation 2 : ${d.m}${x} = 0 ou ${x} − ${d.r} = 0.</p>`,
      solution: d => `<p>${nuls(d).map(([e, s]) => `${e} : solutions <b>${s.map(fr).join(' et ')}</b>`).join('<br>')}</p>`,
      victoire: 'L’ordinateur est allumé. Il commande la station de recharge, juste à côté.', apres: 'L’ordinateur tourne. Il ronfle un peu.'
    },
    {
      id: 'batterie', ch: 9, titre: 'La station de recharge', partie: 'Fonctions linéaires et affines',
      besoin: () => FAIT('ordinateur') ? null : 'La station est commandée par l’ordinateur. Il faut d’abord l’allumer.',
      tirage: R => { const a = R.ent(5, 9), c = R.ent(1, 3), n = R.ent(2, 6); return { a, c, n, b: (a - c) * n }; },
      consigne: d => h('span', { html: `Pour atteindre 2189, la montre doit être rechargée. Après ${x} minutes, le panneau solaire donne <b>${V('f')}(${x}) = ${d.a}${x}</b> % et la vieille pile donne <b>${V('g')}(${x}) = ${ax(d.c)} + ${d.b}</b> %.` }),
      rendu(ctx) {
        const { d, zone, etat, garder, bien, ok, non } = ctx, N = ['linéaire', 'affine, pas linéaire'], bas = h('div', { class: 'zone' });
        const suite2 = () => { bas.replaceChildren(h('p', { class: 'etapes' }, `Après ${d.n} minutes, quelle source passe devant ?`), h('div', { class: 'ligne' }, ...['Le panneau solaire', 'La vieille pile'].map((t, i) => h('button', { class: 'tuile', type: 'button', onclick: () => i ? non(`Regarde les coefficients : ${d.a} % par minute contre ${d.c} % par minute.`) : ok('Panneau branché. La montre est chargée à bloc !') }, t)))); };
        const suite = fige => { if (fige) fige(); const c = [nb('Nombre de minutes', { unite: 'min' }), nb('Charge', { unite: '%' })]; bas.append(h('div', { class: 'questions' }, h('p', {}, 'Les deux charges sont égales au bout de', c[0].el), h('p', {}, 'La charge commune est alors', c[1].el))); valider(bas, c, [d.n, d.a * d.n], 'Calculer', () => { etat.ok2 = true; garder(); bien('Exact !'); suite2(); E.typo(bas); }, r => non(!r[0] ? `Résous ${d.a}x = ${d.c === 1 ? '' : d.c}x + ${d.b}.` : `Remplace x par ${d.n} dans f(x) ou dans g(x).`)); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        choix(ctx, [[`La fonction ${V('f')} est`, N, N[0]], [`La fonction ${V('g')} est`, N, N[1]]], 'Brancher', fige => { etat.ok = true; garder(); bien('Oui ! Cherche maintenant quand les deux charges sont égales.'); suite(fige); }, 'Une fonction linéaire s’écrit ax, sans rien ajouter.');
        zone.append(bas); if (etat.ok) { zone.querySelectorAll('.choix-lignes button').forEach(b => { b.disabled = true; }); zone.querySelector(':scope > .btn').remove(); etat.ok2 ? suite2() : suite(); }
      },
      rappel: `<p>${V('f')}(${x}) = ${V('ax')} est une fonction <b>linéaire</b> : situation de proportionnalité. ${V('f')}(${x}) = ${V('ax')} + ${V('b')} est une fonction <b>affine</b>.</p><p>Pour savoir quand deux fonctions sont égales, on résout l’équation ${V('f')}(${x}) = ${V('g')}(${x}).</p>`,
      pouce: d => `<p>${d.a}${x} = ${ax(d.c)} + ${d.b}. On retire ${ax(d.c)} : ${d.a - d.c}${x} = ${d.b}.</p>`,
      solution: d => `<p>${V('f')} est <b>linéaire</b>, ${V('g')} est <b>affine, pas linéaire</b>. ${d.a - d.c}${x} = ${d.b}, donc ${x} = <b>${d.n} min</b>. Charge : ${d.a} × ${d.n} = <b>${d.a * d.n} %</b>. Ensuite, <b>le panneau solaire</b> passe devant.</p>`,
      victoire: 'La montre est rechargée : tu peux aller en 2189 !', apres: 'La station ronronne. La montre est pleine.'
    },
    {
      id: 'rayons', ch: 11, titre: 'Les rayons croisés', partie: 'Réciproque et contraposée de Thalès (papillon)',
      besoin: () => FAIT('lunette') ? null : 'Le banc optique est vide : il reçoit sa lumière de la grande lunette, et elle n’a jamais été finie. Il faudrait régler ça… en 1889.',
      tirage: R => { const [k, k2] = R.melange([.1, .2, .5]), l = R.un([[10, 20], [20, 10]]), faux = R.un([0, 1]); const B = [0, 1].map(i => { const r1 = i ? k2 : k, r2 = i === faux ? (i ? k : k2) : r1; return { OC: l[i % 2], OD: l[(i + 1) % 2], r1, r2, p: i !== faux }; }); return { B }; },
      consigne: 'Deux rayons se croisent au centre O de chaque lentille. A, O, C et B, O, D sont alignés. Calcule les quotients, puis dis si les filtres [AB] et [CD] sont parallèles. Les longueurs sont en centimètres.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.r = etat.r || [null, null]; etat.ok = etat.ok || [false, false]; const P = ['parallèles', 'pas parallèles'];
        const bloc = (b, i) => { const OA = Math.round(b.OC * b.r1), OB = Math.round(b.OD * b.r2), c = [nb('OA sur OC', { large: 3 }), nb('OB sur OD', { large: 3 })], O = [150, 95], A = [62, 44], B = [62, 146], k = 1.75, K = [O[0] + (O[0] - A[0]) * k, O[1] + (O[1] - A[1]) * k], D = [O[0] + (O[0] - B[0]) * k, O[1] + (O[1] - B[1]) * k];
          const bt = P.map(p => h('button', { class: 'tuile', type: 'button', onclick: () => { etat.r[i] = p; U.sound('pop'); garder(); peindre(); } }, p)), peindre = () => bt.forEach((e, j) => e.setAttribute('aria-pressed', String(etat.r[i] === P[j])));
          const go = bouton('Vérifier', () => { const r = verifier(c, [b.r1, b.r2]); if (!r) return; if (!r.every(Boolean)) return non('Divise la petite longueur par la grande. Exemple : 3 ÷ 10 = 0,3.'); if (!etat.r[i]) return E.dire('Les quotients sont justes. Que peux-tu conclure ?'); if (etat.r[i] !== P[b.p ? 0 : 1]) return non(b.p ? 'Les quotients sont égaux et les points sont dans le même ordre : pense à la réciproque.' : 'Les quotients sont différents : les droites ne peuvent pas être parallèles.'); etat.ok[i] = true; garder(); figer(); if (etat.ok.every(Boolean)) ok('Les deux bancs sont réglés. Un cristal de quartz s’allume !'); else bien(b.p ? 'Oui, d’après la réciproque du théorème de Thalès.' : 'Oui, d’après la contraposée du théorème de Thalès.'); });
          const figer = () => { c.forEach((e, j) => { e.i.value = fr([b.r1, b.r2][j]); e.marque(true); }); bt.forEach(e => { e.disabled = true; }); go.remove(); };
          const el = h('div', { class: 'plaque' }, div(svg('20 -16 330 224', seg(A, K, '#ff6b57', 4) + seg(B, D, '#ff6b57', 4) + seg(A, B, '#8ec9ff', 8) + seg(K, D, '#8ec9ff', 8) + pt(O, '#ffe3a0', 7) + tx(A[0] - 16, A[1] + 4, 'A', 24) + tx(B[0] - 16, B[1] + 12, 'B', 24) + tx(K[0] + 18, K[1] + 8, 'C', 24) + tx(D[0] + 18, D[1] + 8, 'D', 24) + tx(O[0], O[1] - 14, 'O', 24) + tx(114, 62, OA, 21, '#ffe3a0') + tx(112, 142, OB, 21, '#ffe3a0') + tx(232, 128, b.OC, 21, '#ffe3a0', 'end') + tx(232, 76, b.OD, 21, '#ffe3a0', 'end'), `Papillon : OA = ${OA}, OC = ${b.OC}, OB = ${OB}, OD = ${b.OD}`)), h('div', { class: 'ligne' }, h('span', { html: `${frac('OA', 'OC')} =` }), c[0].el), h('div', { class: 'ligne' }, h('span', { html: `${frac('OB', 'OD')} =` }), c[1].el), h('div', { class: 'ligne' }, ...bt), go); peindre(); if (etat.ok[i]) figer(); return el; };
        zone.append(h('div', { class: 'plaques' }, ...d.B.map(bloc)));
      },
      rappel: `<p>A, O, C et B, O, D sont alignés dans le même ordre. Si ${frac('OA', 'OC')} = ${frac('OB', 'OD')}, alors (AB) et (CD) sont parallèles (<b>réciproque</b>).</p><p>Si ${frac('OA', 'OC')} ≠ ${frac('OB', 'OD')}, alors (AB) et (CD) ne sont pas parallèles (<b>contraposée</b>).</p>`,
      pouce: d => `<p>Premier banc : ${Math.round(d.B[0].OC * d.B[0].r1)} ÷ ${d.B[0].OC} et ${Math.round(d.B[0].OD * d.B[0].r2)} ÷ ${d.B[0].OD}. Compare les deux résultats.</p>`,
      solution: d => `<p>${d.B.map((b, i) => `Banc ${i + 1} : ${frac('OA', 'OC')} = <b>${fr(b.r1)}</b> et ${frac('OB', 'OD')} = <b>${fr(b.r2)}</b> : <b>${b.p ? 'parallèles' : 'pas parallèles'}</b>`).join('<br>')}</p>`,
      gain: () => E.prendre('quartz'), victoire: 'Tu as le quartz de 2027 ! Deuxième pièce de la grande horloge.', apres: 'Les rayons sont réglés. Jolie lumière, non ?'
    },
    /* ================= 2189 ================= */
    {
      id: 'serre', ch: 13, titre: 'Le programme de la serre', partie: 'Écrire des conditions en Scratch',
      besoin: () => !FAIT('arbre') ? 'La terre est morte et il n’y a plus une seule graine sur Terre. Un chêne en donnerait… s’il avait été planté en 1889.' : !E.fait('semis') ? 'La serre est vide. Il lui faut une graine vivante : prends un gland sur le grand chêne de 2027, puis plante-le ici.' : null,
      tirage: R => ({ T: 5 * R.ent(5, 6), H: 10 * R.ent(3, 5), L: 10 * R.ent(1, 2), m: R.ent(2, 8), M: 40, o: R.melange([0, 1, 2, 3, 4, 5]) }),
      consigne: d => h('div', { class: 'regles' }, h('p', {}, 'Le gland est planté. Place la bonne condition dans chaque bloc « si » :'), h('ul', {}, h('li', {}, `le toit s’ouvre s’il fait plus de ${d.T} °C ;`), h('li', {}, `l’arrosage démarre si la terre est sèche (humidité de moins de ${d.H} %) et s’il fait nuit (lumière de moins de ${d.L} %) ;`), h('li', {}, `l’alarme sonne s’il fait moins de ${d.m} °C ou plus de ${d.M} °C.`))),
      rendu({ d, zone, etat, ok, non, garder }) {
        const K = conds(d), T = d.o.map(i => K[i]); etat.r = etat.r || [null, null, null]; let main = null; const prog = h('div', { class: 'prog' });
        const tu = d.o.map(i => h('button', { class: 'hexa', type: 'button', html: condition(K[i]), onclick: () => { main = main === i ? null : i; U.sound('pop'); peindre(); } }));
        const A = ['ouvrir le toit', 'arroser', 'sonner l’alarme'], trou = j => `<button type="button" class="creux" data-j="${j}" aria-label="Condition ${j + 1}">${etat.r[j] == null ? '<span class="sb-h sb-hvide">?</span>' : condition(K[etat.r[j]])}</button>`;
        const peindre = () => { prog.innerHTML = script([{ op: 'drapeau' }, ...A.map((a, j) => ({ op: 'si', c: `<!-- -->${trou(j)}`, corps: [{ op: 'bloc', nom: a }] }))]); prog.classList.toggle('vise', main != null);
          prog.querySelectorAll('.creux').forEach(b => b.addEventListener('click', () => { const j = Number(b.dataset.j); if (main == null) { if (etat.r[j] != null) { etat.r[j] = null; U.sound('pop'); garder(); peindre(); } else E.dire('Choisis d’abord une condition.'); return; } etat.r = etat.r.map(v => v === main ? null : v); etat.r[j] = main; main = null; U.sound('pop'); garder(); peindre(); })); tu.forEach((b, n) => { b.setAttribute('aria-pressed', String(main === d.o[n])); b.classList.toggle('pris', etat.r.includes(d.o[n])); }); };
        zone.append(h('div', { class: 'deux large blocs' }, prog, h('div', { class: 'palette' }, ...tu)), bouton('Lancer le programme', () => { if (etat.r.some(v => v == null)) return E.dire('Il reste un bloc « si » sans condition.'); const f = [0, 1, 2].filter(j => etat.r[j] !== j); if (!f.length) return ok('Le toit s’ouvre, l’eau coule : le gland germe !'); const j = f[0]; f.forEach(k => { etat.r[k] = null; }); garder(); peindre(); non(j === 0 ? '« Plus de » s’écrit avec le signe >.' : j === 1 ? 'Pour arroser, les deux conditions doivent être vraies en même temps : « et ».' : 'Pour l’alarme, une seule des deux conditions suffit : « ou ».'); })); peindre();
      },
      rappel: '<p>Une <b>condition</b> est vraie ou fausse. Le bloc « si … alors » n’exécute les instructions que si elle est vraie.</p><p>« A <b>et</b> B » est vraie quand les deux sont vraies. « A <b>ou</b> B » est vraie quand au moins une est vraie.</p>',
      pouce: () => '<p>Toit : une seule comparaison, avec &gt;. Arrosage : terre sèche <b>et</b> nuit. Alarme : trop froid <b>ou</b> trop chaud.</p>',
      solution: d => `<p>${conds(d).slice(0, 3).map((c, i) => `${['Toit', 'Arrosage', 'Alarme'][i]} : <b>${texte(c)}</b>`).join('<br>')}</p>`,
      victoire: 'Le parc reverdit et l’air revient ! L’énergie aussi : quelqu’un vient de se réveiller dans la coupole de 2189.', apres: 'La serre respire. Tout pousse.'
    },
    {
      id: 'robot', ch: 13, titre: 'R‑01, le robot gardien', partie: 'Lire un programme : si… alors… sinon',
      besoin: () => FAIT('serre') ? null : 'R‑01 dort : il n’a plus d’énergie. Il faudrait ranimer la serre du parc, en 2189.',
      tirage: R => { const a = 10 * R.ent(2, 4), b = a + 10 * R.ent(2, 4); return { a, b, L: R.melange([a - R.ent(1, 9), a, a + R.ent(1, 9), b, b + R.ent(1, 9)]).slice(0, 5) }; },
      consigne: 'R‑01 contrôle les visiteurs avec ce programme. Que dit-il pour chaque valeur de la variable « énergie » ?',
      rendu(ctx) {
        const { d, ok } = ctx, dire = t => ({ op: 'dire', n: t }), v = { v: 'énergie' }, N = ['Vert', 'Orange', 'Rouge'];
        ctx.zone.append(h('div', { class: 'deux large' }, div(script([{ op: 'drapeau' }, { op: 'sinon', c: { cmp: [v, '>', d.b] }, corps: [dire('Vert')], autre: [{ op: 'sinon', c: { cmp: [v, '>', d.a] }, corps: [dire('Orange')], autre: [dire('Rouge')] }] }]), 'prog'), h('div', { class: 'zone', id: 'rep-robot' })));
        choix({ ...ctx, zone: ctx.zone.querySelector('#rep-robot') }, d.L.map(n => [`énergie = ${n}`, N, N[n > d.b ? 0 : n > d.a ? 1 : 2]]), 'Répondre au robot', () => ok('« Identité confirmée. Bienvenue, gardien du temps. »'), `Teste d’abord « énergie > ${d.b} ». Si c’est faux, passe dans « sinon ».`);
      },
      rappel: '<p>Avec « si … alors … <b>sinon</b> », le programme exécute toujours une seule des deux parties : la première si la condition est vraie, la deuxième si elle est fausse.</p><p>Attention : « 20 &gt; 20 » est <b>faux</b>.</p>',
      pouce: d => `<p>Pour énergie = ${d.a}, « ${d.a} &gt; ${d.b} » est faux, puis « ${d.a} &gt; ${d.a} » est faux aussi.</p>`,
      solution: d => `<p>${d.L.map(n => `énergie = ${n} : <b>${n > d.b ? 'Vert' : n > d.a ? 'Orange' : 'Rouge'}</b>`).join('<br>')}</p>`,
      victoire: 'R‑01 te fait confiance : il allume le planétarium et déverrouille l’atelier de 2189.', apres: '« Bip. Gardien du temps reconnu. Passez une excellente éternité. »'
    },
    {
      id: 'etoiles', ch: 12, titre: 'La constellation', partie: 'Construire l’image d’un triangle par une homothétie',
      besoin: () => FAIT('robot') ? null : 'Le planétarium est hors ligne. Seul R‑01 peut l’allumer.',
      tirage: R => { let T; const ok = ([a, b, c]) => Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) >= 2, p = () => [R.ent(-3, 3), R.ent(-2, 2)]; do T = [p(), p(), p()]; while (!ok(T) || T.some(q => !q[0] && !q[1]) || T.some(([a, b]) => T.some(([c, e]) => c === -a && e === -b || c === 2 * a && e === 2 * b))); return { T, K: [2, R.un([-1, -2])] }; },
      consigne: 'La carte du ciel de 2189 est une image de celle d’aujourd’hui par une homothétie de centre O. Touche la grille pour placer A′, puis B′, puis C′.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.t = etat.t || 0; etat.n = etat.n || 0; const u = 44, X = (a, b) => [310 + a * u, 206 - b * u], N = ['A', 'B', 'C'], fig = div('', 'figure ciel'), info = h('p', { class: 'etapes' }); let clics = 0;
        const peindre = () => { const k = d.K[etat.t], im = d.T.map(([a, b]) => [a * k, b * k]); let g = ''; for (let i = -6; i <= 6; i++) g += seg(X(i, -4), X(i, 4), '#4a5a8a', 1.5); for (let j = -4; j <= 4; j++) g += seg(X(-6, j), X(6, j), '#4a5a8a', 1.5);
          g += `<path d="M${d.T.map(p => X(...p)).join('L')}Z" fill="#8ec9ff" opacity=".22"/>` + d.T.map((p, i) => seg(X(...p), X(...d.T[(i + 1) % 3]), '#8ec9ff', 4)).join('') + d.T.map((p, i) => i <= etat.n ? seg(X(0, 0), X(...im[i]).map((v, j) => i < etat.n ? v : X(0, 0)[j]), '#ffe3a0', 2, 'stroke-dasharray="6 6"') : '').join('') + im.slice(0, etat.n).map((p, i) => i ? seg(X(...im[i - 1]), X(...p), '#ffcf7a', 4) : '').join('');
          for (let i = -6; i <= 6; i++) for (let j = -4; j <= 4; j++) g += `<g class="noeud" data-p="${i},${j}"><circle cx="${X(i, j)[0]}" cy="${X(i, j)[1]}" r="21" fill="transparent"/><circle class="pp" cx="${X(i, j)[0]}" cy="${X(i, j)[1]}" r="6" fill="#fff" opacity="0"/></g>`;
          const lettre = (p, t, c) => pt(X(...p), c, 9) + tx(X(...p)[0] + 17, X(...p)[1] - 12, t, 24, c, 'middle', 'stroke="#0d0a1c" stroke-width="5" paint-order="stroke"'); g += `<g pointer-events="none">${lettre([0, 0], 'O', '#ff6b57') + d.T.map((p, i) => lettre(p, N[i], '#8ec9ff')).join('') + im.slice(0, etat.n).map((p, i) => lettre(p, N[i] + '′', '#ffcf7a')).join('')}</g>`;
          fig.innerHTML = svg('20 0 580 412', g, `Grille avec O et le triangle ABC : ${d.T.map((p, i) => `${N[i]} à ${p[0]} carreaux vers la droite et ${p[1]} vers le haut de O`).join(', ')}`); info.innerHTML = `Carte ${etat.t + 1} sur 2 · rapport <b>${fr(k)}</b> · place <b>${N[etat.n]}′</b>`; E.typo(info); };
        fig.addEventListener('click', e => { const g = e.target.closest('.noeud'); if (!g) return; const [a, b] = g.dataset.p.split(',').map(Number), k = d.K[etat.t], p = d.T[etat.n]; if (a === p[0] * k && b === p[1] * k) { U.sound('good'); etat.n++; if (etat.n === 3) { if (etat.t === 1) { peindreFin(); return ok('La constellation est alignée.'); } etat.t = 1; etat.n = 0; garder(); bien(`Première carte terminée. Le nouveau rapport est ${fr(d.K[1])}.`); return peindre(); } garder(); return peindre(); }
          non(k < 0 && a * p[0] + b * p[1] > 0 ? 'Rapport négatif : l’image est de l’autre côté de O.' : a * p[1] === b * p[0] ? `Bonne droite, mais la distance à O doit être multipliée par ${Math.abs(k)}.` : `Compte les carreaux de O à ${N[etat.n]}, puis multiplie-les par ${fr(k)}.`); });
        const peindreFin = () => { const t = etat.n; etat.n = 2; peindre(); etat.n = t; }; zone.append(info, fig); peindre();
      },
      rappel: `<p>Image de M par l’homothétie de centre O et de rapport ${V('k')} : O, M et M′ sont alignés.</p><p>Si ${V('k')} = 2, M′ est deux fois plus loin, du <b>même côté</b>. Si ${V('k')} = −1, M′ est à la même distance, de l’<b>autre côté</b> : c’est une symétrie centrale.</p>`,
      pouce: d => `<p>Carte 1 : pour aller de O à A, on avance de ${fr(d.T[0][0])} vers la droite et de ${fr(d.T[0][1])} vers le haut. Double ces deux nombres. (Un nombre négatif : vers la gauche ou vers le bas.)</p>`,
      solution: d => d.K.map((k, i) => `<p>Carte ${i + 1}, rapport ${fr(k)}, en partant de O (carreaux vers la droite ; vers le haut) : ${d.T.map((p, j) => `${'ABC'[j]}′ <b>(${fr(p[0] * k)} ; ${fr(p[1] * k)})</b>`).join(', ')}.</p>`).join(''),
      victoire: 'Les étoiles sont à leur place. Le noyau quantique de l’atelier, en 2189, peut redémarrer.', apres: 'La carte du ciel est juste.'
    },
    {
      id: 'noyau', ch: 10, titre: 'Le noyau quantique', partie: 'Factoriser par un facteur commun',
      besoin: () => FAIT('etoiles') ? null : 'Le noyau se règle sur les étoiles. La carte du planétarium n’est pas encore alignée.',
      tirage: R => { const a = R.ent(3, 7), b = R.ent(2, 6), c = R.ent(2, 9), m = R.ent(2, 4), n = R.ent(2, 5), [p, q, r] = distincts(R, 3, 1, 5); return { a, b, c, m, n, p, q, r, o: R.melange([0, 1, 2, 3]), o2: R.melange([0, 1, 2, 3, 4, 5]) }; },
      consigne: 'Relie chaque expression à sa forme factorisée. Deux formes sont fausses. Touche une expression, puis sa forme factorisée.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const [G, D] = facts(d); etat.f = etat.f || []; let main = null; const g = d.o.map(i => h('button', { class: 'tuile', type: 'button', html: G[i], onclick: () => { main = main === i ? null : i; U.sound('pop'); peindre(); } })), r = d.o2.map(i => h('button', { class: 'tuile', type: 'button', html: D[i], onclick: () => { if (main == null) return E.dire('Touche d’abord une expression, à gauche.'); if (main === i) { etat.f.push(i); main = null; garder(); peindre(); if (etat.f.length === 4) ok('Les quatre anneaux tournent ensemble : le noyau est stable !'); else bien('Anneau stabilisé !'); } else { main = null; peindre(); non('Développe la forme choisie : retrouves-tu l’expression de gauche ?'); } } }));
        const sv = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), box = h('div', { class: 'tuyaux' }, h('div', {}, ...g), h('div', { class: 'droite' }, ...r)); box.prepend(sv);
        const tracer = () => { const b = box.getBoundingClientRect(); sv.innerHTML = etat.f.map(i => { const p = g[d.o.indexOf(i)].getBoundingClientRect(), q = r[d.o2.indexOf(i)].getBoundingClientRect(), y1 = p.top + p.height / 2 - b.top, y2 = q.top + q.height / 2 - b.top, x1 = p.right - b.left, x2 = q.left - b.left; return `<path d="M${x1} ${y1}C${x1 + 40} ${y1} ${x2 - 40} ${y2} ${x2} ${y2}" fill="none" stroke="#c58bff" stroke-width="7" stroke-linecap="round"/>`; }).join(''); };
        const peindre = () => { g.forEach((b, n) => { const i = d.o[n]; b.setAttribute('aria-pressed', String(main === i)); b.disabled = etat.f.includes(i); b.classList.toggle('ok', etat.f.includes(i)); }); r.forEach((b, n) => { const i = d.o2[n]; b.disabled = etat.f.includes(i); b.classList.toggle('ok', etat.f.includes(i)); }); requestAnimationFrame(tracer); };
        zone.append(box); peindre(); new ResizeObserver(tracer).observe(box);
      },
      rappel: `<p>Factoriser, c’est écrire sous la forme d’un produit : ${V('ka')} + ${V('kb')} = ${V('k')}(${V('a')} + ${V('b')}).</p><p>Exemples : 6${x} + 15 = 3(2${x} + 5) ; ${x}² − 7${x} = ${x}(${x} − 7) ; (${x} + 1)(${x} + 2) + 4(${x} + 1) = (${x} + 1)(${x} + 6).</p>`,
      pouce: d => `<p>${facts(d)[0][0]} : le facteur commun est ${d.a}. ${facts(d)[0][1]} : le facteur commun est ${x}. Dans la plus longue, le facteur commun est (${x} + ${d.p}).</p>`,
      solution: d => `<p>${facts(d)[0].map((e, i) => `${e} = <b>${facts(d)[1][i]}</b>`).join('<br>')}</p>`,
      gain: () => E.prendre('cristal'), victoire: 'Tu as le cristal de 2189 ! C’est la troisième pièce. Retourne à la grande horloge, en 2027.', apres: 'Le noyau tourne rond.'
    },
    /* ================= La grande horloge ================= */
    {
      id: 'finale', ch: 13, titre: 'La grande horloge', partie: 'Boucle et condition en Scratch',
      besoin: () => { const m = ['rouage', 'quartz', 'cristal'].filter(p => !FAIT('mis-' + p)); return m.length ? `Il manque ${m.length} pièce${s_(m.length)} sous le cadran : ${m.map(p => PIECES[p]).join(', ')}.` : null; },
      tirage: R => { let d; do { const s = R.ent(1, 6), b = R.ent(7, 10), p = R.ent(3, 5), q = R.ent(2, 6); let v = s; const L = []; for (let i = 0; i < 4; i++) { v = v < b ? v + p : v - q; L.push(v); } d = { s, b, p, q, L }; } while (d.L[3] < 1 || d.L[3] > 12 || d.L.some(v => v < 0 || v === d.b) || [d.s, ...d.L.slice(0, 3)].filter(v => v >= d.b).length < 1); return d; },
      consigne: () => h('span', { html: `Les trois pièces sont en place. Ce programme règle l’heure des trois siècles. Écris la valeur de ${x} après chaque tour de boucle.` }),
      rendu({ d, zone, ok, non }) {
        const X = { v: 'x' }, c = d.L.map((_, i) => nb(`Valeur après le tour ${i + 1}`));
        zone.append(h('div', { class: 'deux large' }, div(script([{ op: 'drapeau' }, { op: 'mettre', v: 'x', n: d.s }, { op: 'repeter', n: 4, corps: [{ op: 'sinon', c: { cmp: [X, '<', d.b] }, corps: [{ op: 'ajouter', v: 'x', n: d.p }], autre: [{ op: 'ajouter', v: 'x', n: -d.q }] }] }, { op: 'dire', n: X }]), 'prog'), h('div', { class: 'zone' }, h('table', {}, h('tr', {}, h('th', {}, 'Tour'), h('th', { html: x })), h('tr', {}, h('td', {}, 'Départ'), h('td', {}, String(d.s))), ...c.map((e, i) => h('tr', {}, h('td', {}, String(i + 1)), h('td', {}, e.el)))))));
        valider(zone, c, d.L, 'Remettre le temps en marche', () => ok(`Il est ${d.L[3]} heure${s_(d.L[3])} à toutes les époques. Les trois siècles battent ensemble !`), r => { const i = r.indexOf(false), av = i ? d.L[i - 1] : d.s; non(`Tour ${i + 1} : avant ce tour, x = ${av}. La condition « ${av} < ${d.b} » est-elle vraie ?`); });
      },
      rappel: '<p>À chaque tour de boucle, on teste la condition avec la valeur <b>actuelle</b> de la variable. Si elle est vraie, on fait la première partie, sinon la deuxième.</p><p>« ajouter −3 » revient à soustraire 3.</p>',
      pouce: d => `<p>Départ : ${x} = ${d.s}. « ${d.s} &lt; ${d.b} » est ${d.s < d.b ? `vraie : on ajoute ${d.p}` : `fausse : on soustrait ${d.q}`}. On obtient ${d.L[0]}, puis on recommence.</p>`,
      solution: d => `<p>${x} vaut ${d.s}, puis <b>${d.L.join('</b>, <b>')}</b>.</p>`,
      victoire: 'Écoute… Elle sonne !', apres: 'La grande horloge est repartie.'
    }
  ];
  function eqs(d) { const [p, q, r] = d.s; return [`${d.a}${x} + ${d.b} = ${d.a * p + d.b}`, `${ax(d.e)} + ${d.g} = ${ax(d.c)} + ${(d.e - d.c) * q + d.g}`, `${d.k}(${x} + ${d.m}) = ${d.k * (r + d.m)}`]; }
  function nuls(d) { return [[`(${x} − ${d.p})(${x} + ${d.q}) = 0`, [d.p, -d.q]], [`${d.m}${x}(${x} − ${d.r}) = 0`, [0, d.r]], [`(${d.n}${x} − ${d.n * d.s})(${x} + ${d.t}) = 0`, [d.s, -d.t]]]; }
  function conds(d) { const t = { v: 'température' }, hu = { v: 'humidité' }, l = { v: 'lumière' }, c = (a, o, b) => ({ cmp: [a, o, b] }); return [c(t, '>', d.T), { et: [c(hu, '<', d.H), c(l, '<', d.L)] }, { ou: [c(t, '<', d.m), c(t, '>', d.M)] }, c(t, '<', d.T), { ou: [c(hu, '<', d.H), c(l, '<', d.L)] }, { et: [c(t, '<', d.m), c(t, '>', d.M)] }]; }
  function texte(c) { return c.cmp ? `${c.cmp[0].v} ${c.cmp[1] === '<' ? '&lt;' : '&gt;'} ${c.cmp[2]}` : (c.et || c.ou).map(texte).join(c.et ? ' et ' : ' ou '); }
  function facts(d) { const s = d.q + d.r; return [[`${d.a}${x} + ${d.a * d.b}`, `${x}² + ${d.c}${x}`, `${d.m}${x}² + ${d.m * d.n}${x}`, `(${x} + ${d.p})(${x} + ${d.q}) + ${d.r}(${x} + ${d.p})`], [`${d.a}(${x} + ${d.b})`, `${x}(${x} + ${d.c})`, `${d.m}${x}(${x} + ${d.n})`, `(${x} + ${d.p})(${x} + ${s})`, `${d.a}(${x} + ${d.a * d.b})`, `${x}(${x}² + ${d.c})`]]; }
  function choixLigne(zone, t, opts, bon, etat, garder) { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', onclick: () => { etat.sens = o; U.sound('pop'); garder(); p(); } }, o)), p = () => b.forEach((e, i) => e.setAttribute('aria-pressed', String(etat.sens === opts[i]))); p(); zone.append(h('div', { class: 'ligne' }, t, ...b)); }

  /* ---------- Les époques : trois boutons dans le bandeau du haut ---------- */
  const PIECES = { rouage: 'le rouage de 1889', quartz: 'le quartz de 2027', cristal: 'le cristal de 2189' }, AN = { 1: 1889, 2: 2027, 3: 2189 };
  const ep = l => Number(l.at(-1)), base = l => l.slice(0, -1), ici = () => E.etat().lieu, ouvert = n => n === 2 || (n === 1 ? FAIT('montre') : FAIT('batterie'));
  /* Où se trouve chaque énigme, et quand elle devient faisable */
  const OU = { montre: ['coupole2', () => true], echafaudage: ['parc1', () => FAIT('montre')], arbre: ['parc1', () => FAIT('montre')], coffre: ['atelier1', () => FAIT('montre')], pantographe: ['atelier1', () => FAIT('coffre')], lunette: ['coupole1', () => FAIT('montre')], ordinateur: ['atelier2', () => FAIT('echafaudage')], batterie: ['atelier2', () => FAIT('ordinateur')], rayons: ['coupole2', () => FAIT('lunette')], serre: ['parc3', () => FAIT('semis')], robot: ['coupole3', () => FAIT('serre')], etoiles: ['coupole3', () => FAIT('robot')], noyau: ['atelier3', () => FAIT('etoiles')], finale: ['atelier2', () => ['rouage', 'quartz', 'cristal'].every(p => E.a(p) || FAIT('mis-' + p))] };
  const dispo = n => Object.entries(OU).filter(([id, [l, si]]) => !FAIT(id) && ep(l) === n && si()).map(([id]) => id);
  const ferme = l => l === 'atelier2' && !FAIT('echafaudage') ? 'En 2027, l’atelier est sous les gravats : le portique s’est effondré il y a longtemps. Et si on l’empêchait de tomber, en 1889 ?' : l === 'atelier3' && !FAIT('robot') ? 'L’atelier de 2189 est verrouillé. R‑01, le robot de la coupole, a la clé.' : null;
  const cadenas = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 9V6a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="3" y="9" width="14" height="9" rx="2" fill="currentColor"/></svg>';
  let joue = null;
  const bandeau = el => {
    if (joue !== E.joue) { joue = E.joue; if (!E.occupe()) return E.dessiner(); } // les notes disparaissent à la fin du morceau
    let b = document.querySelector('.epoques'); const n = ep(ici()), sig = n + [1, 2, 3].map(i => ouvert(i) + ':' + dispo(i).length).join(); if (b && b.dataset.sig === sig) return;
    const neuf = h('div', { class: 'epoques', role: 'group', 'aria-label': 'Changer d’époque', 'data-sig': sig }, ...[1, 2, 3].map(i => { const k = dispo(i).length, o = ouvert(i); return h('button', { type: 'button', class: 'ep e' + i, 'aria-pressed': String(i === n), 'aria-label': `${AN[i]}${o ? k ? `, ${k} énigme${s_(k)} à faire` : '' : ', époque verrouillée'}`, onclick: () => sauter(i) }, h('b', {}, String(AN[i])), o ? k ? h('i', {}, String(k)) : null : h('span', { html: cadenas })); }));
    if (b) b.replaceWith(neuf); else el.before(neuf);
  };
  const sauter = n => {
    if (E.occupe()) return; const l = ici(); if (n === ep(l)) return E.dire(`Tu es déjà en ${AN[n]}.`);
    if (!ouvert(n)) { U.sound('bad'); return E.dire(n === 1 ? 'La montre est arrêtée, sous sa cloche de verre. Il faut d’abord la remonter.' : 'La montre n’a plus assez d’énergie pour aller en 2189. Il faut la recharger dans l’atelier de 2027.'); }
    const c = base(l) + n, f = ferme(c); if (f) { U.sound('bad'); return E.dire(f + ' Change d’époque depuis un autre endroit.'); }
    E.bruitage('saut'); const calme = matchMedia('(prefers-reduced-motion: reduce)').matches, arr = n < ep(l);
    if (!calme) { const v = div(`<svg viewBox="-200 -200 400 400">${E.horloge(0, 0, 150, n, [12, 0])}</svg>`, 'vortex' + (arr ? ' arriere' : '')); document.querySelector('#escape').append(v); setTimeout(() => v.remove(), 1100); }
    setTimeout(() => { if (ici() !== l) return; E.aller(c, true); E.changerFamille(); if (n !== 2 && !FAIT('venu' + n)) { E.marquer('venu' + n); setTimeout(() => { if (ep(ici()) === n) E.bruitage('arrivee' + n); }, 1300); } E.dire(LIEUX[c][1]()); }, calme ? 0 : 420);
  };

  /* ---------- Les instruments : ils jouent vraiment ---------- */
  const MUS = { piano: 'Erik Satie, « Gymnopédie no 1 », 1888. Une musique toute neuve, en 1889 !', guitare: 'Johann Pachelbel, « Canon », vers 1690. Les mêmes huit notes de basse reviennent en boucle.', harpe: 'Jean-Sébastien Bach, « Prélude en do majeur », 1722. Encore joué en 2189 !' };
  const jouer = id => () => {
    if (U.muted) return E.dire('Le son est coupé : remets-le avec le bouton du haut-parleur pour écouter.');
    const oui = E.musique(id, MORCEAUX[id]); E.dessiner(); E.dire(oui ? MUS[id] + ' Touche encore l’instrument pour l’arrêter.' : 'Le silence revient.');
  };

  /* ---------- Fiches : savants, œuvres, inventions et bâtiments ---------- */
  const br = '#5a2f16', PAGE = `<svg class="page-algebre" viewBox="0 0 260 270" role="img" aria-label="Un carré de côté x complété par deux rectangles de largeur 5 et un petit carré">${[[40, 40, 110, 110, '#d8a95a'], [150, 40, 62, 110, '#e7c98c'], [40, 150, 110, 62, '#e7c98c']].map(([a, b, w, k, c]) => `<rect x="${a}" y="${b}" width="${w}" height="${k}" fill="${c}" stroke="${br}" stroke-width="3"/>`).join('')}<rect x="150" y="150" width="62" height="62" fill="none" stroke="#b5432e" stroke-width="3" stroke-dasharray="7 5"/>${[[95, 103, 'x²'], [181, 103, '5x'], [95, 190, '5x'], [95, 30, 'x'], [181, 30, '5'], [24, 103, 'x'], [24, 190, '5']].map(([a, b, t]) => tx(a, b, t, 24, br, 'middle', 'font-family="Georgia,serif" font-style="italic"')).join('')}${tx(181, 189, '25', 24, '#b5432e', 'middle', 'font-family="Georgia,serif"')}${tx(130, 250, 'x² + 10x = 39', 25, br, 'middle', 'font-family="Georgia,serif" font-style="italic"')}</svg>`;
  const FICHES = {
    galilee: ['Galilée', '1564 – 1642 · savant italien', 'galilee', 'En 1609, il tourne une lunette vers la Lune et découvre des montagnes. Il calcule leur hauteur avec un triangle rectangle, grâce aux sommets encore éclairés dans la zone d’ombre.', 'Lunette et géométrie'],
    newton: ['Isaac Newton', '1642 – 1727 · mathématicien et physicien anglais', 'newton', 'Vers 1668, il construit le premier télescope à miroir. Ses cours d’algèbre, publiés en 1707, apprennent à traduire un problème en équation, comme on traduit une phrase dans une autre langue.', 'Équations'],
    solide: ['Le rhombicuboctaèdre', 'Dessiné par Léonard de Vinci, vers 1498', 'solide', 'Ce solide a 26 faces : 18 carrés et 8 triangles. Léonard de Vinci l’a dessiné « évidé » pour un livre de mathématiques de son ami Luca Pacioli, afin de montrer aussi les arêtes cachées.', 'Art et géométrie'],
    pantographe: ['Le pantographe', 'Invention de Christoph Scheiner, 1603', ['atelier1', '1160 146 218 226'], 'Quatre barres articulées forment un parallélogramme. Quand une pointe suit un dessin, le crayon en trace une copie agrandie ou réduite. C’est exactement une homothétie, dont le centre est la pointe fixe.', 'Une invention et les homothéties'],
    algebre: ['Le livre qui a inventé l’algèbre', 'Al-Khwarizmi, Bagdad, vers 820', PAGE, 'Le mot « algèbre » vient du titre de son livre : « al-jabr » veut dire « remettre en place ». Il ajoute un même nombre aux deux membres d’une équation, comme toi. Et de son nom vient le mot « algorithme » ! Le dessin montre comment il résolvait x² + 10x = 39 : en complétant un carré.', 'Équations et algorithmes'],
    vapeur: ['Le régulateur de la machine à vapeur', 'Mis au point par James Watt, 1788', 'vapeur', 'Deux boules tournent avec la machine. Si elle va trop vite, alors elles s’écartent et ferment l’arrivée de vapeur. Sinon, elles retombent et la rouvrent. Un « si… alors… sinon » en métal, bien avant les ordinateurs.', 'Une invention et les conditions'],
    eiffel: ['La tour Eiffel', 'Paris, 1889', 'eiffel', 'Construite en un peu plus de deux ans pour l’Exposition universelle, elle mesurait alors 312 m avec son drapeau. Les noms de 72 savants y sont gravés, dont Cauchy, Fourier et Laplace. Aucun nom de femme : Sophie Germain, mathématicienne, avait été oubliée.', 'Un bâtiment et les mathématiciens'],
    verriere: ['Le palais de verre', 'Crystal Palace de Joseph Paxton, Londres, 1851', ['parc1', '1206 430 360 300'], 'Paxton, jardinier, savait construire des serres. Il imagine un palais immense fait de pièces de fer et de verre toutes pareilles, fabriquées d’avance : il est monté en quelques mois. Une même forme répétée, à différentes échelles.', 'Un bâtiment'],
    cadran: ['Le cadran solaire', 'Connu depuis l’Antiquité', 'cadran', 'L’ombre tourne et donne l’heure. On raconte que Thalès, vers 600 avant J.-C., a mesuré la grande pyramide avec son ombre et celle d’un bâton : les rayons du soleil sont parallèles, donc les longueurs sont proportionnelles.', 'Une invention et le théorème de Thalès'],
    noether: ['Emmy Noether', '1882 – 1935 · mathématicienne allemande', 'noether', 'En 1918, elle démontre un théorème immense : si les lois de la physique sont les mêmes hier, aujourd’hui et demain, alors l’énergie se conserve. Elle a pourtant enseigné des années sans être payée, parce qu’elle était une femme.', 'Algèbre et temps'],
    hopper: ['Grace Hopper', '1906 – 1992 · informaticienne américaine', 'hopper', 'En 1952, elle crée l’un des premiers compilateurs : un programme qui traduit des mots en langage machine. En 1947, son équipe trouve un papillon de nuit coincé dans un ordinateur, et le colle dans le journal de bord : « premier vrai cas de bug ».', 'Programmation'],
    enigma: ['La machine Enigma', 'Machine à chiffrer allemande, années 1920 à 1945', 'enigma', 'Après les premiers succès de mathématiciens polonais, Alan Turing et son équipe conçoivent une machine qui teste des réglages à toute vitesse : si un réglage mène à une contradiction, alors il est rejeté. Leur travail a aidé à raccourcir la guerre.', 'Conditions et logique'],
    vague: ['La Grande Vague de Kanagawa', 'Katsushika Hokusai, vers 1831', 'vague', 'Regarde l’écume : les petites griffes ressemblent à la grande vague, en réduction. Au fond, le mont Fuji, plus haut sommet du Japon, paraît minuscule. Tout est une question d’échelle et de distance.', 'Art, agrandissements et réductions'],
    phonographe: ['Le phonographe', 'Invention de Thomas Edison, 1877', 'phonographe', 'Une aiguille grave les vibrations du son sur un cylindre, puis les relit. À l’Exposition universelle de 1889, des milliers de visiteurs font la queue pour entendre une voix enregistrée, pour la première fois de leur vie.', 'Une invention'],
    hublot: ['Le télescope spatial Hubble', 'Mis en orbite en 1990', 'hublot', 'Au début, ses images étaient floues : le bord de son miroir de 2,4 m était trop plat de deux millièmes de millimètre. En 1993, des astronautes sont allés corriger sa vue dans l’espace. Même un tout petit écart compte !', 'Une invention et la précision']
  };
  const nbFiches = () => E.etat().objets.filter(o => /^f-/.test(o)).length;
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    const vue = im === PAGE ? PAGE : typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : E.DECORS[im[0]]().replace('viewBox="0 0 1600 900" role="group"', `viewBox="${im[1]}" preserveAspectRatio="xMidYMid slice" role="img"`).replace(/ (data-z|tabindex)="[^"]*"| role="button"/g, '');
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbFiches()} sur ${Object.keys(FICHES).length}.`);
  };

  /* ---------- Les objets égarés dans le temps (facultatif) ---------- */
  const EGARES = { telephone: 'Un téléphone portable en 1889 ! Le tout premier appel depuis un portable date de 1973. Je le renvoie chez lui.', drone: 'Un drone en 1889 ? Le premier avion à moteur ne décollera qu’en 1903 ! Retour à l’envoyeur.', casque: 'Un casque de légionnaire ! L’Empire romain d’Occident est tombé en 476. Son propriétaire doit le chercher.', trice: 'Un bébé tricératops ! Les siens ont disparu il y a 66 millions d’années. Allez, petit, rentre à la maison.', grandbi: 'Un grand-bi ! Ces vélos étaient à la mode vers 1880. Trois siècles de retard, il est temps de rentrer.', machine: 'Une machine à écrire, en 2189 ! On en vendait depuis les années 1870. Quelqu’un attend sûrement la fin de sa lettre.' };
  const nbEgares = () => E.etat().objets.filter(o => /^a-/.test(o)).length, TOT = Object.keys(EGARES).length;
  const egare = id => () => { E.bruitage('paradoxe'); const g = document.querySelector(`.scene [data-z="a-${id}"]`), fin = () => { E.prendre('a-' + id); E.dessiner(); E.dire(`${EGARES[id]} Objets égarés renvoyés : ${nbEgares()} sur ${TOT}.`); }; if (!g || matchMedia('(prefers-reduced-motion: reduce)').matches) return fin(); g.style.pointerEvents = 'none'; g.style.transformBox = 'fill-box'; g.style.transformOrigin = 'center'; g.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(1.2) rotate(40deg)', offset: .3 }, { transform: 'scale(0) rotate(720deg)', opacity: 0 }], { duration: 800, easing: 'ease-in', fill: 'forwards' }).onfinish = fin; };

  /* ---------- Le cours : un carnet, un onglet par chapitre ---------- */
  const COURS = [
    ['Fonctions', 'Fonctions affines et linéaires', ['montre', 'arbre', 'batterie']],
    ['Équations', 'Équations, produit nul et factorisation', ['coffre', 'ordinateur', 'noyau']],
    ['Thalès', 'Réciproque du théorème de Thalès', ['echafaudage', 'rayons']],
    ['Homothéties', 'Homothéties', ['lunette', 'etoiles', 'pantographe']],
    ['Scratch', 'Instructions conditionnelles', ['serre', 'robot', 'finale']]
  ];
  const cours = () => { let n = 0; const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', 'Gratuit, à relire quand tu veux', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- Les lieux ---------- */
  const conseil = () => {
    const l = ici(), L = dispo(ep(l)), la = L.filter(i => OU[i][0] === l); const QUOI = { montre: 'Ma vieille montre est sous la cloche de verre. Remonte-la !', echafaudage: 'L’échafaudage, devant la porte de l’atelier, n’a pas l’air bien droit…', arbre: 'Ce petit chêne mérite un bon départ. Règle l’eau et le terreau.', coffre: 'Capucine a oublié la combinaison de son coffre. Les équations la donnent.', pantographe: 'Le plan est sorti du coffre : direction la table à dessin.', lunette: 'Il manque la lentille, au bout de la grande lunette.', ordinateur: 'Le vieil ordinateur attend un mot de passe.', batterie: 'La station de recharge est prête. Branche ta montre !', rayons: 'Le banc optique reçoit enfin de la lumière. À gauche !', serre: 'Le gland est planté. La serre a besoin d’un programme.', robot: 'R‑01 est réveillé. Il pose toujours les mêmes questions.', etoiles: 'Le planétarium est allumé, au centre.', noyau: 'Le noyau quantique peut redémarrer.', finale: 'Tu as tout ! Pose les pièces sous le cadran de l’horloge.' };
    if (la.length) return QUOI[la[0]];
    if (L.length) return `Il reste quelque chose à faire en ${AN[ep(l)]}, ${NOMS[base(OU[L[0]][0])]}.`;
    if (FAIT('arbre') && !FAIT('semis') && !E.a('gland')) return 'Le chêne a grandi ! En 2027, dans le parc, il y a sûrement un gland à ramasser.';
    if (E.a('gland') && ouvert(3)) return 'Tu as un gland. La serre de 2189 est vide : touche le gland dans ton sac, puis la serre.';
    const n = [1, 2, 3].find(i => dispo(i).length && ouvert(i)); return n ? `Rien de plus à faire ici pour l’instant. Essaie en ${AN[n]}, ${NOMS[base(OU[dispo(n)[0]][0])]}.` : 'Regarde bien autour de toi : les objets qui tremblent n’ont rien à faire à cette époque.';
  };
  const NOMS = { parc: 'dans le parc', atelier: 'dans l’atelier', coupole: 'dans la coupole' };
  const LIEUX = {
    coupole2: ['La coupole, 2027', () => Object.keys(E.etat().vus).length < 2 ? 'Je suis Philéas. J’ai 150 ans, et j’ai tout vu ici. À minuit, la grande horloge s’est arrêtée, et les siècles se sont mélangés ! Prends ma montre, à droite.' : 'La coupole de 2027. Il pleut par le toit, comme d’habitude.'],
    parc2: ['Le parc, 2027', () => FAIT('echafaudage') ? 'Regarde : le portique est debout ! Le passé a changé, et le présent aussi.' : 'Le parc de 2027. L’entrée de l’atelier s’est écroulée il y a longtemps.'],
    atelier2: ['L’atelier, 2027', () => 'L’atelier de 2027, et la grande horloge. Il lui manque trois pièces : une par siècle.'],
    parc1: ['Le parc, 1889', () => '1889 ! J’avais douze ans, à l’époque. Admire la tour Eiffel, elle vient d’ouvrir.'],
    atelier1: ['L’atelier, 1889', () => 'Voici Capucine, la meilleure horlogère de Paris. Et voici moi, en plus petit.'],
    coupole1: ['La coupole, 1889', () => FAIT('lunette') ? 'La grande lunette est finie. Quel ciel !' : 'La grande lunette est en construction. Il manque la lentille.'],
    parc3: ['Le parc, 2189', () => FAIT('serre') ? 'Quel bonheur : l’herbe a repoussé, et le vieux chêne aussi !' : '2189. J’ai 312 ans, et plus rien ne pousse. Même le chêne n’a pas tenu.'],
    atelier3: ['L’atelier, 2189', () => 'L’atelier du futur. Le noyau quantique alimentait tout le site.'],
    coupole3: ['La coupole, 2189', () => FAIT('serre') ? 'La coupole de 2189. Tiens, R‑01 est réveillé.' : 'La coupole de 2189. Il fait sombre : plus d’énergie, et le robot dort.']
  };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const va = l => () => { const f = ferme(l); if (f) { U.sound('bad'); return E.dire(f); } E.aller(l, true); E.bruitage('porte' + ep(l)); E.dire(LIEUX[l][1]()); };
  const Z = (n, o) => ({ phileas: dit(conseil), parc: va('parc' + n), atelier: va('atelier' + n), coupole: va('coupole' + n), ...o });
  const SAC = { gland: { nom: 'le gland' }, rouage: { nom: PIECES.rouage }, quartz: { nom: PIECES.quartz }, cristal: { nom: PIECES.cristal } }; Object.keys(SAC).forEach(k => { SAC[k].img = E.icone(k); });
  const poser = p => { E.jeter(p); E.marquer('mis-' + p); E.bruitage('poser'); E.dessiner(); const r = ['rouage', 'quartz', 'cristal'].filter(q => !FAIT('mis-' + q)); E.dire(r.length ? `En place ! Il manque encore ${r.map(q => PIECES[q]).join(' et ')}.` : 'Les trois pièces sont en place ! Touche la grande horloge.'); };
  const horloge = () => E.ouvrir('finale');
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch${String(num).padStart(2, '0')}` });
  ENIGMES.find(e => e.id === 'finale').suite = () => { E.cine({ id: 'minuit' }).then(E.gagner); };
  ENIGMES.find(e => e.id === 'montre').suite = () => E.noter('montre', 'La montre', '<p>Elle change d’époque sans changer de lieu : 1889, 2027 ou 2189, en haut de l’écran. Un chiffre indique combien d’énigmes sont prêtes à cette époque.</p>');

  E.demarrer({
    id: '3e-p3', titre: 'Paradoxe à l’Observatoire', sur: 'Escape game de maths · 3e, période 3', minutes: 30, depart: 'coupole2', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Aiguilles', numero: 'Numéro de paradoxe', partie: 'Paradoxe', commencer: 'Entrer dans l’observatoire', reprendre: 'Reprendre la partie', nouvelle: 'Nouveau paradoxe', fin: 'résolu', jauge: 'Minuit', reserve: 'Temps avant minuit', secours: 'Sursis', apres: 'minuit dépassé', carnet: 'Carnet', but: 'But', bientot: 'Plus que 5 minutes avant minuit ! Les rappels de cours sont gratuits.', vide: 'Minuit ! Je retiens les aiguilles de toutes mes forces. Continue, mais fais vite.' },
    histoire: ['Ce soir, la grande horloge de l’observatoire s’est arrêtée, et trois siècles se sont mélangés : 1889, 2027 et 2189.', 'Une montre te permet de passer de l’un à l’autre. Ce que tu répares dans le passé change le présent et le futur. Retrouve les trois pièces de l’horloge avant minuit !'],
    affiche: E.affiche, guide: { nom: 'Philéas', img: E.IMG.phileas }, pieces: [], sac: SAC, piste: bandeau, enigmes: ENIGMES, outils: [{ nom: 'Cours', f: cours }], fond,
    passages: z => ['parc', 'atelier', 'coupole'].includes(z),
    utiliser: (l, z, o) => {
      if (l === 'parc3' && z === 'serre' && o === 'gland') { E.jeter('gland'); E.marquer('semis'); E.bruitage('arbre'); E.dessiner(); E.dire('Le gland est planté. Il ne reste plus qu’à programmer la serre : touche-la encore.'); return true; }
      if (l === 'atelier2' && (z === 'pieces' || z === 'horloge') && PIECES[o]) { poser(o); return true; }
      return false;
    },
    objectif: () => `Trouver les trois pièces de la grande horloge (le rouage de 1889, le quartz de 2027, le cristal de 2189) et la remettre en marche dans l’atelier de 2027. Tu es ici : ${LIEUX[ici()][0]}. Fiches : ${nbFiches()} sur ${Object.keys(FICHES).length}. Objets égarés renvoyés : ${nbEgares()} sur ${TOT}.`,
    lignes: () => [['Fiches trouvées', `${nbFiches()} sur ${Object.keys(FICHES).length}`], ['Objets égarés renvoyés', `${nbEgares()} sur ${TOT}`]],
    parcours: `<p>Trois lieux (parc, atelier, coupole) à trois époques. Ordre conseillé : la montre (coupole, 2027) ; en 1889, l’échafaudage et le chêne (parc), le coffre puis le pantographe (atelier), la lunette (coupole) ; en 2027, l’ordinateur puis la station de recharge (atelier), les rayons (coupole), le gland sur le grand chêne (parc) ; en 2189, la serre (y planter le gland), le robot puis la constellation (coupole), le noyau (atelier) ; enfin les trois pièces et la grande horloge, en 2027. ${Object.keys(FICHES).length} fiches et ${TOT} objets égarés sont facultatifs.</p>`,
    lieux: Object.fromEntries(Object.keys(LIEUX).map(l => [l, { nom: LIEUX[l][0], parole: LIEUX[l][1], decor: () => { setTimeout(() => { const p = document.querySelector('.hud .pieces'); if (p) { bandeau(p); document.body.dataset.ep = ep(ici()); } }, 0); return E.DECORS[l](); } }])),
    zones: {
      parc1: Z(1, { echafaudage: O('echafaudage'), arbre: O('arbre'), 't-eiffel': fiche('eiffel'), 't-verriere': fiche('verriere'), 't-cadran': fiche('cadran'), 'a-telephone': egare('telephone') }),
      parc2: Z(2, { chene: () => { if (E.a('gland') || FAIT('semis')) return dit('Ce chêne a 138 ans. Il est magnifique.')(); E.prendre('gland'); E.dessiner(); E.dire('Un beau gland bien mûr ! Garde-le : en 2189, les graines vivantes ont disparu.'); }, 't-cadran': fiche('cadran') }),
      parc3: Z(3, { serre: O('serre'), 't-cadran': fiche('cadran'), 'a-grandbi': egare('grandbi') }),
      atelier1: Z(1, { coffre: O('coffre'), pantographe: O('pantographe'), piano: jouer('piano'), chevre: dit(() => !FAIT('coffre') ? 'Capucine : « J’ai rangé le plan du rouage dans le coffre, et j’ai oublié le code. Il reste mes équations… »' : !FAIT('pantographe') ? 'Capucine : « Le plan ! Agrandis-le au pantographe, et je taille le rouage. »' : 'Capucine : « Ce rouage tournera encore dans trois cents ans, parole d’horlogère. »'), 't-vapeur': fiche('vapeur'), 't-solide': fiche('solide'), 't-pantographe': fiche('pantographe'), 't-algebre': fiche('algebre') }),
      atelier2: Z(2, { ordinateur: O('ordinateur'), batterie: O('batterie'), horloge, pieces: horloge, guitare: jouer('guitare'), 't-noether': fiche('noether'), 't-hopper': fiche('hopper'), 't-enigma': fiche('enigma'), 'a-casque': egare('casque') }),
      atelier3: Z(3, { noyau: O('noyau'), harpe: jouer('harpe'), horloge3: dit('Ce n’est qu’un hologramme. La vraie horloge est dans l’atelier de 2027.'), 'a-machine': egare('machine') }),
      coupole1: Z(1, { lunette: O('lunette'), 't-galilee': fiche('galilee'), 't-newton': fiche('newton'), 't-phonographe': fiche('phonographe'), 'a-drone': egare('drone') }),
      coupole2: Z(2, { montre: O('montre'), rayons: O('rayons'), blaireau: dit(() => !FAIT('lunette') ? 'Blaise, le gardien : « Il y avait une lunette prévue ici, paraît-il. On ne l’a jamais terminée, en 1889. Quel gâchis ! »' : 'Blaise, le gardien : « C’est drôle, j’ai l’impression que cette lunette a toujours été là… »'), 't-vague': fiche('vague'), 'a-trice': egare('trice') }),
      coupole3: Z(3, { robot: O('robot'), etoiles: O('etoiles'), 't-hublot': fiche('hublot') })
    },
    chapitres: [ch(9, 'Fonctions affines et linéaires'), ch(10, 'Équations'), ch(11, 'Réciproque de Thalès'), ch(12, 'Homothéties'), ch(13, 'Scratch : si… alors')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Maîtres du temps', mot: 'trois siècles vous disent merci.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Gardiens de l’horloge', mot: 'tout est rentré dans l’ordre avant minuit.' },
      { si: b => b.reste > 0, nom: 'Voyageurs du temps', mot: 'le paradoxe est résolu, avec un peu d’aide.' },
      { si: () => true, nom: 'Sauveurs de minuit passé', mot: 'Philéas a retenu les aiguilles, et vous avez fini le travail.' }
    ]
  });
})(window.MJ);
