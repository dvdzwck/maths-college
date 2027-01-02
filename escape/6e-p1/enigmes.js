/* Le Réveil de la cité d’Ys · 6e, période 1 (chapitres 1 à 4).
   On pilote un sous-marin (mer.js) autour d’une cité engloutie. Quatre quartiers, trois énigmes chacun, dans l’ordre que l’on veut ; un quartier terminé réveille sa cloche
   et ajoute un instrument à la musique. Les quatre cloches ouvrent le Beffroi. Nombres entiers = ch. 1 (Archives), points et droites = ch. 2 (Dôme), multiples et diviseurs = ch. 3 (Halle),
   droites parallèles et perpendiculaires = ch. 4 (Écluses). Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, fr } = E, FAIT = E.fait, IMG = E.IMG, Q = E.QUARTIERS, Mer = E.Mer;
  /* ---------- Bande-son (outils sons-ys.py et sons-ys-melange.py) ---------- */
  E.bruits({ porte: 'ys/sas.mp3', alerte: 'ys/sonar.mp3', plongee: 'ys/plongee.mp3', sonar: 'ys/sonar.mp3', perle1: 'ys/perle1.mp3', perle2: 'ys/perle2.mp3', perle3: 'ys/perle3.mp3', perle4: 'ys/perle4.mp3', perle5: 'ys/perle5.mp3', perle6: 'ys/perle6.mp3', cloche1: 'ys/cloche1.mp3', cloche2: 'ys/cloche2.mp3', cloche3: 'ys/cloche3.mp3', cloche4: 'ys/cloche4.mp3', archives: 'ys/archives.mp3', boulier: 'ys/boulier.mp3', pierre: 'ys/pierre.mp3', meduses: 'ys/meduses.mp3', rayon: 'ys/rayon.mp3', prisme: 'ys/prisme.mp3', nacelles: 'ys/nacelles.mp3', filet: 'ys/filet.mp3', perles: 'ys/perles.mp3', ecluse: 'ys/ecluse.mp3', pont: 'ys/pont.mp3', gravure: 'ys/gravure.mp3', chaine: 'ys/chaine.mp3', remontee: 'ys/remontee.mp3', moteur: 'ys/moteur.mp3' });
  E.familles({ goutte: 'ys/f-goutte.mp3', coquille: 'ys/f-coquille.mp3', nacre: 'ys/f-nacre.mp3' });
  /* La même musique s’enrichit d’un instrument à chaque quartier réveillé ; une autre, plus tendue, pour les cinq dernières minutes */
  E.fonds({ fond0: ['ys/fond0.mp3', 32, .3], fond1: ['ys/fond1.mp3', 32, .3], fond2: ['ys/fond2.mp3', 32, .3], fond3: ['ys/fond3.mp3', 32, .3], fond4: ['ys/fond4.mp3', 32, .3], tension: ['ys/fond-tension.mp3', 32, .32] });
  const fond = S => S.reste <= 300 && S.reste > 0 ? 'tension' : 'fond' + Mer.reveils();
  const MORCEAUX = { lyre: 'ys/greensleeves.mp3', orgue: 'ys/toccata.mp3', carillon: 'ys/carillon.mp3', boite: 'ys/boite.mp3' };

  /* ---------- Petits outils ---------- */
  const div = (html, cl = '') => h('div', { class: cl, html }), lg = (...c) => h('p', {}, ...c), s_ = n => n > 1 ? 's' : '';
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-family="Baloo 2,sans-serif" font-weight="700" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#7fdcff', w = 5, plus = '') => `<path d="M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const vers = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const long = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
  /* La droite (ab), ou la demi-droite [ab), prolongée bien au-delà du dessin */
  const droite = (a, b, c, w, demi = false, plus = '') => { const l = 1400 / long(a, b); return seg(demi ? a : vers(a, b, -l), vers(a, b, l), c, w, plus); };
  const croix = (p, n, c = '#ffe9a8', d = [0, -18]) => `<path d="M${p[0] - 8} ${p[1] - 8}l16 16m0-16l-16 16" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>` + tx(p[0] + d[0], p[1] + d[1], n, 30, c, 'middle', 'stroke="#061f2e" stroke-width="7" paint-order="stroke"');
  const astre = (p, c = '#ffb65c', r = 1.5) => `<path transform="translate(${p[0]} ${p[1]}) scale(${r})" d="M0-10L2.9-3.4 10-2.8 4.6 1.8 6.2 8.8 0 5-6.2 8.8-4.6 1.8-10-2.8-2.9-3.4Z" fill="${c}" stroke="#3a1a08" stroke-width="1.4"/>`;
  const touche = (i, p, nom, dessin, pris, r = 30) => `<g class="pt-c ${pris ? 'pris' : ''}" data-p="${i}" role="button" tabindex="0" aria-label="${nom}"><circle class="zone-p" cx="${p[0]}" cy="${p[1]}" r="${r}"/>${dessin}</g>`;
  const surPoint = (el, f) => { el.addEventListener('click', e => { const g = e.target.closest('[data-p]'); if (g) f(Number(g.dataset.p)); }); el.addEventListener('keydown', e => { const g = e.target.closest('[data-p]'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const i = Number(g.dataset.p); f(i); el.querySelector(`[data-p="${i}"]`)?.focus(); } }); };
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }; zone.append(bouton(texte, v)); cs.forEach(c => c.i.addEventListener('keydown', e => { if (e.key === 'Enter') v(); })); };
  /* Une énigme en plusieurs temps : chaque étape reçoit sa boîte et « suite(message) » ; on reprend à la bonne étape */
  const etapes = ({ zone, etat, garder, bien, ok }, L) => { etat.i = etat.i || 0; const boite = h('div', { class: 'zone' }); zone.append(boite); const va = () => { boite.replaceChildren(); L[etat.i](boite, t => { if (etat.i === L.length - 1) return ok(t); etat.i++; delete etat.w; garder(); bien(t); va(); E.typo(boite); }); }; va(); };
  /* Des lignes de choix : [intitulé, options, bonne réponse] ; un nouveau choix remplace le dernier */
  const choix = ({ etat, garder, non }, zone, lignes, bt, fin, aide) => {
    const c = etat.w = etat.w || {}, g = h('div', { class: 'choix-lignes' });
    const B = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); g.append(h('div', {}, h('span', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => B.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    zone.append(g, bouton(bt, () => {
      if (lignes.some((_, i) => !c[i])) return E.dire('Il reste une ligne sans réponse.');
      const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) return fin();
      f.forEach(i => { const e = B[i][lignes[i][1].indexOf(c[i])]; e.setAttribute('aria-pressed', 'false'); e.classList.add('faux'); delete c[i]; }); garder(); non(`${f.length} ligne${s_(f.length)} à revoir. ${aide}`);
    }));
  };
  const melNoms = (R, n) => R.melange('ABCDEFGHKLMNPRST'.split('')).slice(0, n);

  /* Nombres en lettres (orthographe de 1990), jusqu’à 999 999 */
  const U20 = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf'.split(' '), DIZ = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
  const deux = (n, fin) => { if (n < 20) return U20[n]; if (n >= 80) return n === 80 ? `quatre-vingt${fin ? 's' : ''}` : `quatre-vingt-${U20[n - 80]}`; const d = n >= 60 ? 6 : Math.floor(n / 10), r = n - d * 10; return !r ? DIZ[d] : r === 1 || r === 11 ? `${DIZ[d]}-et-${U20[r]}` : `${DIZ[d]}-${U20[r]}`; };
  const trois = (n, fin) => { const c = Math.floor(n / 100), r = n % 100; if (!c) return deux(r, fin); const t = c === 1 ? 'cent' : `${U20[c]}-cent${fin && !r ? 's' : ''}`; return r ? `${t}-${deux(r, fin)}` : t; };
  const lettres = n => { const k = Math.floor(n / 1000), u = n % 1000; return [k ? k === 1 ? 'mille' : trois(k, false) + '-mille' : '', u || !k ? trois(u, true) : ''].filter(Boolean).join('-'); };

  /* ---------- Figures ---------- */
  /* Carte de lumière : (AB) et (CD) se coupent en I, E est sur (AB) après B */
  /* Point d’intersection exact des droites (ab) et (cd) : toujours le calculer, ne jamais le placer à l’œil */
  const inter = (a, b, c, d) => { const u = [b[0] - a[0], b[1] - a[1]], v = [d[0] - c[0], d[1] - c[1]], t = ((c[0] - a[0]) * v[1] - (c[1] - a[1]) * v[0]) / (u[0] * v[1] - u[1] * v[0]); return vers(a, b, t); };
  const carte = d => { const m = p => d.m ? [620 - p[0], p[1]] : p, A = m([90, 282]), B = m([400, 127]), F = vers(A, B, 1.35), G = m([120, 70]), K = m([431, 346]), I = inter(A, B, G, K); return { A, B, I, F, G, K }; };
  const ciel = (n, W = 620, H = 350) => { const g = E.hasard(n * 31 + 7); return Array.from({ length: 34 }, (_, i) => `<circle cx="${g.ent(4, W - 4)}" cy="${g.ent(4, H - 4)}" r="${1 + i % 3 * .7}" fill="#9fd8f0" opacity=".3"/>`).join(''); };
  const angle = (p, u, v, c = '#ff8f7d', t = 24) => `<path d="M${p[0] + u[0] * t} ${p[1] + u[1] * t}l${v[0] * t} ${v[1] * t}l${-u[0] * t} ${-u[1] * t}" fill="none" stroke="${c}" stroke-width="4"/>`;
  /* Étoiles alignées : trois points alignés exactement parmi sept, les autres nettement à côté */
  const constellation = R => {
    const haut = (a, b, c) => { const l = Math.max(long(a, b), long(b, c), long(a, c)); return Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) / l; };
    for (let t = 0; ; t++) {
      const a = [R.ent(50, 190), R.ent(50, 300)], b = [R.ent(430, 570), R.ent(50, 300)], P = [a, vers(a, b, R.un([.38, .5, .62])), b];
      for (let j = 0; P.length < 7 && j < 90; j++) { const q = [R.ent(45, 575), R.ent(45, 305)]; if (P.some(p => long(p, q) < 82)) continue; let bon = true; for (let x = 0; x < P.length && bon; x++) for (let y = 0; y < x; y++) if (haut(P[x], P[y], q) < 34) { bon = false; break; } if (bon) P.push(q); }
      if (P.length === 7 || t > 200) { const o = R.melange(P.map((_, i) => i)); return { P: o.map(i => P[i].map(Math.round)), bon: [0, 1, 2].map(i => o.indexOf(i)).sort() }; }
    }
  };
  /* Directions du pont sur le quadrillage, dans l’ordre où il tourne */
  const DIRS = [[1, 0], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [0, 1], [-1, 3], [-1, 2], [-2, 3], [-1, 1], [-3, 2], [-2, 1], [-3, 1]];
  const avance = ([x, y]) => { const a = y < 0 || (y === 0 && x < 0) ? [-x, -y] : [x, y]; return !a[1] ? 'horizontale' : !a[0] ? 'verticale' : `${Math.abs(a[0])} carreau${Math.abs(a[0]) > 1 ? 'x' : ''} vers la ${a[0] > 0 ? 'droite' : 'gauche'} pour ${a[1]} carreau${a[1] > 1 ? 'x' : ''} vers le haut`; };
  const PAR = '//', PER = '⊥', rel = { '//': 'parallèles', '⊥': 'perpendiculaires' };
  const LOIS = ['Si deux droites sont parallèles à une même droite, alors elles sont parallèles.', 'Si deux droites sont perpendiculaires à une même droite, alors elles sont parallèles.', 'Si deux droites sont parallèles, toute perpendiculaire à l’une est perpendiculaire à l’autre.'];

  /* Quand un quartier a ses trois énigmes, sa cloche se réveille */
  const REVEIL = { archives: ['Les Archives sont réveillées ! La première voix revient dans la musique de la cité. Écoute bien.', 'archives'], etoiles: ['Le Dôme brille de nouveau ! Un instrument de plus rejoint la musique.', 'etoiles'], halle: ['La Halle rouvre ses étals ! La musique de la cité s’enrichit encore.', 'halle'], ecluses: ['L’eau court à nouveau dans les canaux ! La musique grandit.', 'ecluses'] };
  const suite = q => async () => { if (!E.eveille(q) || FAIT('cl-' + q)) return E.dire(E.eveille(q) ? REVEIL[q][0] : conseilLieu(q)); E.marquer('cl-' + q); await E.cine({ id: 'c-' + q }); const n = Mer.reveils(); E.dire(REVEIL[q][0] + (n === 4 ? ' Les quatre cloches sonnent : le Beffroi est ouvert !' : ` ${n} cloche${s_(n)} sur 4. Ressors par le sas.`)); E.noter('cl-' + q, 'Cloche réveillée', `<p>${NOMS[q]} : ses trois énigmes sont réussies.</p>`); };
  const reste = q => Q[q].filter(i => !FAIT(i));
  const AIDE = { registre: 'Le grand registre attend une réponse, sur son pupitre.', boulier: 'Le boulier géant est encore mélangé, à gauche.', rois: 'Les cinq rois ne sont pas dans l’ordre, à droite.', figure: 'La carte de lumière est éteinte, à gauche.', faisceaux: 'Le projecteur du milieu ne sait plus quoi éclairer.', alignes: 'Le miroir des étoiles cherche un alignement, à droite.', nacelles: 'Les bulles-ascenseurs sont à l’arrêt, à gauche.', filets: 'Les filets à numéros sont vides, au milieu.', collier: 'L’atelier de colliers a besoin de toi, à droite.', plan: 'Lis le plan des canaux, à gauche.', pont: 'Le pont mobile est de travers. Tourne-le !', lois: 'Les tables de la loi ne sont pas finies, à droite.' };
  const conseilLieu = q => { const r = reste(q); return r.length ? AIDE[r[0]] : 'Tout est réveillé ici. Ressors par le sas, en bas à gauche.'; };
  const NOMS = { archives: 'Les Archives', etoiles: 'Le Dôme des étoiles', halle: 'La Halle aux perles', ecluses: 'Les Écluses' };

  const ENIGMES = [
    /* ================= La plongée ================= */
    {
      id: 'plongee', ch: 1, titre: 'Ordre de plongée', partie: 'Écrire un nombre en chiffres',
      tirage: R => ({ p: [R.ent(1, 7) * 100 + R.un([71, 75, 80, 91, 96]), (R.ent(1, 2) * 1000) + R.un([8, 17, 40, 62, 85]), R.ent(3, 8) * 1000 + R.ent(1, 9) * 100 + R.un([70, 78, 84, 92, 97])] }),
      consigne: 'Le capitaine dicte trois paliers de plongée, en mètres. Règle les molettes pour écrire chaque nombre en chiffres.',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx, R = ['milliers', 'centaines', 'dizaines', 'unités'];
        etapes(ctx, d.p.map((n, i) => (box, suite) => {
          const w = etat.w = etat.w || [0, 0, 0, 0], o = w.map(() => h('output', {})), peindre = () => o.forEach((e, j) => { e.textContent = w[j]; }), t = (j, k) => { w[j] = (w[j] + k) % 10; U.sound('pop'); garder(); peindre(); };
          box.append(h('p', { class: 'etapes' }, `Palier ${i + 1} sur 3`), h('p', { class: 'ordre' }, `« Descendez à ${lettres(n)} mètre${s_(n)} ! »`), h('div', { class: 'molettes' }, ...R.map((r, j) => h('div', { class: 'mol' }, h('button', { class: 'tuile', type: 'button', 'aria-label': r + ' : plus', onclick: () => t(j, 1) }, '▲'), o[j], h('button', { class: 'tuile', type: 'button', 'aria-label': r + ' : moins', onclick: () => t(j, 9) }, '▼'), h('small', {}, r)))),
            bouton('Régler le ballast', () => { const v = Number(w.join('')); if (v === n) return suite([`${fr(n)} m, c’est noté. Palier suivant.`, `${fr(n)} m, parfait. Dernier palier.`, `${fr(n)} m : cap sur la cité ! Accroche-toi…`][i]); non(`Tu as écrit ${fr(v)}. Cherche d’abord les milliers, puis les centaines. Une place sans rien prend un zéro.`); })); peindre();
        }));
      },
      rappel: '<p>Chaque chiffre a une place : milliers, centaines, dizaines, unités. S’il n’y a rien à une place, on écrit <b>0</b>.</p><p>« deux-mille-cinq » s’écrit 2 005. « soixante-dix-huit » s’écrit 78, « quatre-vingt-douze » s’écrit 92.</p>',
      pouce: d => `<p>${d.p.map((n, i) => `Palier ${i + 1} : ${Math.floor(n / 1000)} millier${s_(Math.floor(n / 1000))} et ${Math.floor(n / 100) % 10} centaine${s_(Math.floor(n / 100) % 10)}.`).join('<br>')}</p>`,
      solution: d => `<p>${d.p.map((n, i) => `Palier ${i + 1} : <b>${fr(n)}</b>`).join(' · ')}</p>`,
      suite: () => { E.aller('mer', true); E.dire('Nous y voilà. Touche l’eau pour piloter. Quatre quartiers dorment : réveille-les dans l’ordre que tu veux ! Le bouton « Sonar » montre où ils sont.'); },
      victoire: 'Plongée ! Plongée !', apres: 'Les paliers sont réglés.'
    },
    /* ================= Les Archives : nombres entiers ================= */
    {
      id: 'registre', ch: 1, titre: 'Le grand registre', partie: 'Chiffre des…, nombre de…',
      tirage: R => { const c = R.melange([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 5); return { n: Number(c.join('')) }; },
      consigne: 'Le trésor de la cité est inscrit au registre. Attention : le « chiffre des centaines » et le « nombre de centaines », ce n’est pas pareil !',
      rendu({ d, zone, ok, non }) {
        const n = d.n, c = [nb('Chiffre des centaines'), nb('Nombre de centaines'), nb('Chiffre des dizaines'), nb('Nombre de milliers')], v = [Math.floor(n / 100) % 10, Math.floor(n / 100), Math.floor(n / 10) % 10, Math.floor(n / 1000)];
        zone.append(h('p', { class: 'grand-nb' }, `${fr(n)} perles`), h('div', { class: 'questions' }, lg('Son chiffre des centaines est', c[0].el), lg('Son nombre de centaines est', c[1].el), lg('Son chiffre des dizaines est', c[2].el), lg('Son nombre de milliers est', c[3].el)));
        valider(zone, c, v, 'Tourner la page', () => ok('Dame Cistude applaudit de ses deux nageoires. La page est juste !'), r => non(!r[1] || !r[3] ? 'Pour un « nombre de… », garde tous les chiffres jusqu’à cette place. Exemple : dans 5 432, il y a 54 centaines.' : 'Un « chiffre des… », c’est un seul chiffre, à sa place.'));
      },
      rappel: '<p>Dans 5 432 : le <b>chiffre</b> des centaines est 4, mais le <b>nombre</b> de centaines est 54, car 5 432 = 54 × 100 + 32.</p>',
      pouce: d => `<p>Cache les deux derniers chiffres de ${fr(d.n)} : il reste le nombre de centaines. Cache les trois derniers : il reste le nombre de milliers.</p>`,
      solution: d => `<p>${fr(d.n)} : chiffre des centaines <b>${Math.floor(d.n / 100) % 10}</b>, nombre de centaines <b>${Math.floor(d.n / 100)}</b>, chiffre des dizaines <b>${Math.floor(d.n / 10) % 10}</b>, nombre de milliers <b>${Math.floor(d.n / 1000)}</b>.</p>`,
      suite: suite('archives'), victoire: 'Le registre se remet à écrire tout seul.', apres: 'Le registre raconte mille ans d’histoire. Et beaucoup de factures d’algues.'
    },
    {
      id: 'boulier', ch: 1, titre: 'Le boulier géant', partie: 'Décomposer un nombre entier',
      tirage: R => { const a = [R.ent(2, 7), R.ent(11, 17), R.ent(1, 9)], b = [R.ent(1, 8), R.ent(11, 19), R.ent(1, 9)]; return { L: [[`${a[0]} milliers, ${a[1]} centaines et ${a[2]} unités`, a[0] * 1000 + a[1] * 100 + a[2]], [`${b[1]} dizaines, ${b[0]} milliers et ${b[2]} unités`, b[0] * 1000 + b[1] * 10 + b[2]]] }; },
      consigne: 'Place les boules pour former le nombre demandé. Une tige porte 9 boules au maximum : il faudra faire des échanges !',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx, N = ['milliers', 'centaines', 'dizaines', 'unités'];
        etapes(ctx, d.L.map(([t, n], i) => (box, suite) => {
          const w = etat.w = etat.w || [0, 0, 0, 0], col = N.map(() => h('div', { class: 'col' })), v = N.map(() => h('b', {})), g = (j, k) => { const x = w[j] + k; if (x > 9) return E.dire('Cette tige est pleine. Dix boules d’ici valent une boule de la tige à sa gauche.'); if (x < 0) return; w[j] = x; U.sound('pop'); garder(); peindre(); };
          const peindre = () => w.forEach((x, j) => { col[j].replaceChildren(...Array.from({ length: x }, () => h('i', {}))); v[j].textContent = x; });
          box.append(h('p', { class: 'etapes' }, `Nombre ${i + 1} sur 2`), h('p', { class: 'ordre' }, t), h('div', { class: 'boulier' }, ...N.map((m, j) => h('div', { class: 'tige' }, col[j], v[j], h('small', {}, m), h('div', { class: 'rangee' }, h('button', { class: 'tuile', type: 'button', 'aria-label': 'Retirer : ' + m, onclick: () => g(j, -1) }, '−'), h('button', { class: 'tuile', type: 'button', 'aria-label': 'Ajouter : ' + m, onclick: () => g(j, 1) }, '+'))))),
            bouton('Secouer le boulier', () => { const x = Number(w.join('')); if (x === n) return suite(i ? `${fr(n)} ! Le boulier claque des boules de joie.` : `Oui, ${fr(n)}. Encore un !`); non(`Ton boulier affiche ${fr(x)}. ${i ? '10 dizaines = 1 centaine.' : '10 centaines = 1 millier.'}`); })); peindre();
        }));
      },
      rappel: '<p>10 unités = 1 dizaine, 10 dizaines = 1 centaine, 10 centaines = 1 millier.</p><p>Exemple : 2 milliers et 13 centaines = 2 000 + 1 300 = 3 300.</p>',
      pouce: d => `<p>${d.L.map(([t, n]) => { const m = t.match(/(\d+) (centaines|dizaines)/), k = m[2] === 'centaines' ? 100 : 10; return `${m[1]} ${m[2]} = ${fr(m[1] * k)}.`; }).join('<br>')}</p>`,
      solution: d => `<p>${d.L.map(([t, n]) => `${t} = <b>${fr(n)}</b>`).join('<br>')}</p>`,
      suite: suite('archives'), victoire: 'Le boulier compte de nouveau, et sans calculatrice.', apres: 'Le boulier est réglé. Ne souffle pas dessus.'
    },
    {
      id: 'rois', ch: 1, titre: 'Le mur des cinq rois', partie: 'Ranger des nombres entiers',
      tirage: R => { const [a, b, c] = R.melange([1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 3), P = [[a, 0, b, c, 0], [a, 0, b, 0, c], [a, b, 0, c, 0], [a, b, 0, 0, c], [a, 0, c, b, 0], [a, b, c, 0, 0], [a, 0, 0, b, c]].map(t => Number(t.join(''))); return { L: R.melange([...R.melange(P).slice(0, 4), 9000 + b * 100 + c * 10]) }; },
      consigne: 'Chaque roi porte son nombre de sujets. Touche-les du plus petit royaume au plus grand, pour les ranger dans l’ordre croissant.',
      rendu({ d, zone, etat, ok, non, garder }) {
        const w = etat.w = etat.w || [], bon = [...d.L].sort((a, b) => a - b), haut = h('div', { class: 'rois' }), bas = h('div', { class: 'rois' });
        const peindre = faux => { haut.replaceChildren(...d.L.map(n => h('button', { class: 'roi', type: 'button', disabled: w.includes(n) || null, onclick: () => { w.push(n); U.sound('pop'); garder(); peindre(); } }, h('img', { src: IMG.caryatide, alt: '' }), fr(n)))); bas.replaceChildren(...[0, 1, 2, 3, 4].map(i => w[i] == null ? h('div', { class: 'roi vide' }, ['le plus petit', '2e', '3e', '4e', 'le plus grand'][i]) : h('button', { class: 'roi' + (faux && w[i] !== bon[i] ? ' faux' : ''), type: 'button', 'aria-label': 'Retirer ' + fr(w[i]), onclick: () => { w.splice(i, 1); U.sound('pop'); garder(); peindre(); } }, fr(w[i])))); };
        zone.append(haut, h('p', { class: 'etapes' }, 'Touche un nombre déjà posé pour le retirer.'), bas, bouton('Poser les couronnes', () => { if (w.length < 5) return E.dire('Il manque des rois dans la rangée du bas.'); if (w.every((n, i) => n === bon[i])) return ok('Les cinq rois retrouvent leur place. L’ordre règne enfin !'); peindre(true); non('Compte d’abord les chiffres, puis compare-les un par un en partant de la gauche.'); })); peindre();
      },
      rappel: '<p>Le nombre qui a le plus de chiffres est le plus grand. S’ils en ont autant, on compare les chiffres un par un, <b>en partant de la gauche</b>.</p><p>Exemple : 40 205 &lt; 40 250, car 0 dizaine &lt; 5 dizaines. Croissant : du plus petit au plus grand.</p>',
      pouce: d => { const s = [...d.L].sort((a, b) => a - b); return `<p>Un seul nombre n’a que 4 chiffres : ${fr(s[0])} est le plus petit. Le plus grand est ${fr(s[4])}.</p>`; },
      solution: d => `<p><b>${[...d.L].sort((a, b) => a - b).map(fr).join(' &lt; ')}</b></p>`,
      suite: suite('archives'), victoire: 'Les couronnes redescendent sur les bonnes têtes.', apres: 'Les rois sont rangés. Ils font semblant de ne pas être contents.'
    },
    /* ================= Le Dôme : points et droites ================= */
    {
      id: 'figure', ch: 2, titre: 'La carte de lumière', partie: 'Appartenir ou ne pas appartenir',
      tirage: R => { const n = melNoms(R, 6), [A, B, C, D, I, F] = n; const T = [[`${F} … [${A}${B}]`, '∉'], [`${F} … [${A}${B})`, '∈'], R.un([[`${I} … (${C}${D})`, '∈'], [`${I} … [${A}${B}]`, '∈']]), R.un([[`${C} … (${A}${B})`, '∉'], [`${F} … [${B}${A})`, '∉']])]; return { n, m: R.ent(0, 1), T: R.melange(T), X: [[...R.melange([F, B, C])].slice(0, 2), I] }; },
      consigne: 'Deux rayons de lumière se croisent. Complète avec ∈ (« appartient à ») ou ∉ (« n’appartient pas à »).',
      rendu(ctx) {
        const { d, zone, ok } = ctx, [A, B, C, D, I, F] = d.n, c = carte(d), g = h('div', { class: 'zone' });
        zone.append(h('div', { class: 'deux large' }, div(svg('0 0 620 370', ciel(3, 620, 370) + droite(c.A, c.B, '#ffcf6b', 5) + droite(c.G, c.K, '#7af5ee', 5) + croix(c.A, A) + croix(c.B, B, undefined, [0, -20]) + croix(c.F, F, undefined, [0, -20]) + croix(c.G, C, undefined, [28, -10]) + croix(c.K, D, undefined, [30, -8]) + croix(c.I, I, '#fff', [0, -22]), 'Deux droites sécantes et six points'), 'figure'), g));
        choix(ctx, g, [...d.T.map(([t, r]) => [t, ['∈', '∉'], r]), [`(${A}${B}) et (${C}${D}) se coupent en`, [...d.X[0], I].sort(), I]], 'Allumer la carte', () => ok('La carte de lumière s’allume. On voit toute la cité !'), 'Le crochet « [ » arrête la ligne, la parenthèse « ( » la laisse continuer.');
      },
      rappel: '<p>(AB) est la <b>droite</b> : elle continue des deux côtés. [AB] est le <b>segment</b> : il s’arrête en A et en B. [AB) est la <b>demi-droite</b> d’origine A : elle s’arrête en A et continue après B.</p><p>∈ se lit « appartient à », ∉ se lit « n’appartient pas à ».</p>',
      pouce: d => `<p>Le point ${d.n[5]} est sur la droite (${d.n[0]}${d.n[1]}), mais au-delà de ${d.n[1]} : il n’est donc pas sur le segment.</p>`,
      solution: d => `<p>${d.T.map(([t, r]) => t.replace('…', `<b>${r}</b>`)).join('<br>')}<br>Les deux droites se coupent en <b>${d.n[4]}</b>.</p>`,
      suite: suite('etoiles'), victoire: 'La carte du Dôme est rallumée.', apres: 'La carte de lumière scintille. Les deux rayons sont sécants.'
    },
    {
      id: 'alignes', ch: 2, titre: 'Le miroir des étoiles', partie: 'Points alignés, droites sécantes',
      tirage: R => ({ C: [constellation(R), constellation(R)], m: R.ent(0, 1), v: R.ent(0, 1), n: melNoms(R, 4), o: R.melange([0, 1, 2, 3]) }),
      consigne: 'Le miroir ne s’éclaire que si l’on vise juste. Fie-toi à ton œil, ou pose une règle sur l’écran !',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx;
        const ronde = k => (box, suite) => {
          const C = d.C[k], w = etat.w = etat.w || [], fig = div('', 'figure'), peindre = () => { fig.innerHTML = svg('0 0 620 350', ciel(k + 5) + C.P.map((p, i) => touche(i, p, 'Étoile ' + (i + 1), astre(p, w.includes(i) ? '#fff3b0' : '#ffa94d', 1.7), w.includes(i))).join(''), 'Sept étoiles'); }; peindre();
          surPoint(fig, i => { if (w.includes(i)) w.splice(w.indexOf(i), 1); else { if (w.length === 3) w.shift(); w.push(i); } U.sound('pop'); garder(); peindre(); });
          box.append(h('p', { class: 'etapes' }, `Miroir ${k + 1} sur 3 : touche les trois étoiles alignées.`), fig, bouton('Viser', () => { if (w.length < 3) return E.dire('Il faut choisir trois étoiles.'); if ([...w].sort().every((x, i) => x === C.bon[i])) return suite('Alignées ! Une même droite passe par ces trois étoiles.'); non('Une droite ne peut pas passer par ces trois étoiles-là. Cherche encore.'); }));
        };
        const f = p => [d.m ? 620 - p[0] : p[0], d.v ? 350 - p[1] : p[1]], [A, B, C, D] = [[60, 300], [200, 250], [80, 60], [200, 87]].map(f), X = [inter([60, 300], [200, 250], [80, 60], [200, 87]), [356, 194], [330, 116], [505, 226]].map(f);
        etapes(ctx, [ronde(0), ronde(1), (box, suite) => {
          const fig = div('', 'figure'); const peindre = () => { fig.innerHTML = svg('0 0 620 350', ciel(9) + seg(A, B, '#ffcf6b', 5) + seg(C, D, '#7af5ee', 5) + [A, B, C, D].map((p, i) => croix(p, d.n[i], undefined, [0, d.v === (i < 2 ? 1 : 0) ? 42 : -18])).join('') + d.o.map((k, i) => touche(k, X[k], 'Étoile ' + (i + 1), astre(X[k], etat.w === k ? '#fff3b0' : '#ffa94d', 1.7), etat.w === k)).join(''), 'Deux segments à prolonger et quatre étoiles'); }; peindre();
          surPoint(fig, k => { etat.w = k; U.sound('pop'); garder(); peindre(); });
          box.append(h('p', { class: 'etapes' }, `Miroir 3 sur 3 : touche l’étoile où se coupent les droites (${d.n[0]}${d.n[1]}) et (${d.n[2]}${d.n[3]}).`), fig, bouton('Viser', () => { if (etat.w == null) return E.dire('Choisis d’abord une étoile.'); if (etat.w === 0) return suite('En plein dans le mille ! Les deux droites sont sécantes en ce point.'); etat.w = null; peindre(); non('Une droite ne s’arrête pas au bout du trait : prolonge les deux, et cherche l’étoile qui est sur les deux à la fois.'); }));
        }]);
      },
      rappel: '<p>Des points sont <b>alignés</b> s’ils sont sur une même droite.</p><p>Deux droites <b>sécantes</b> se coupent en un seul point : leur point d’intersection. Une droite est illimitée, on peut toujours prolonger son tracé.</p>',
      pouce: () => '<p>Pose le bord d’une feuille sur l’écran et fais-le glisser d’une étoile à l’autre.</p>',
      solution: d => `<p>${d.C.map((C, k) => `Miroir ${k + 1} (étoiles jointes) :${svg('0 0 620 350', `<rect width="620" height="350" rx="14" fill="#061f2e"/>` + seg(C.P[C.bon[0]], C.P[C.bon[1]], '#6ff0b0', 4) + seg(C.P[C.bon[1]], C.P[C.bon[2]], '#6ff0b0', 4) + C.P.map(p => astre(p, '#ffa94d', 1.7)).join(''), 'Solution', 'sol-fig')}`).join('')}Miroir 3 : l’étoile située sur les deux droites prolongées, du côté ${d.m ? 'gauche' : 'droit'}, ${d.v ? 'la plus basse des deux' : 'la plus haute des deux'}.</p>`,
      suite: suite('etoiles'), victoire: 'Les méduses-lanternes se remettent à danser.', apres: 'Le miroir reflète une constellation : la Grande Sardine.'
    },
    {
      id: 'faisceaux', ch: 2, titre: 'Le projecteur', partie: 'Droite, demi-droite, segment, milieu',
      tirage: R => { const n = melNoms(R, 3), [a, b, c] = R.melange(n), e = melNoms(R, 8).filter(x => !n.includes(x)).slice(0, 3); return { n, L: R.melange([['demi', a, b], ['droite', b, c], ['demi', c, a]]).concat([['segment', a, c]]), e, x: R.ent(6, 12), m: R.ent(0, 1) }; },
      consigne: 'Le projecteur obéit aux notations de géométrie. Choisis le type de rayon, puis touche deux points, dans le bon ordre.',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx, P = [[130, 250], [300, 90], [490, 230]], NT = { segment: 'Segment', droite: 'Droite', demi: 'Demi-droite' };
        const tour = k => (box, suite) => {
          const [ty, a, b] = d.L[k], w = etat.w = etat.w || { p: [] }, fig = div('', 'figure'), B = Object.keys(NT).map(t => h('button', { class: 'tuile', type: 'button', onclick: () => { w.t = t; U.sound('pop'); garder(); peindre(); } }, NT[t]));
          const peindre = () => { B.forEach((e, i) => e.setAttribute('aria-pressed', String(Object.keys(NT)[i] === w.t))); let g = ''; if (w.t && w.p.length === 2) { const [p, q] = w.p.map(i => P[i]); g = ['rgba(255,233,168,.3)', '#ffe9a8'].map((c, i) => w.t === 'segment' ? seg(p, q, c, i ? 5 : 18) : droite(p, q, c, i ? 5 : 18, w.t === 'demi')).join(''); } fig.innerHTML = svg('0 0 620 330', ciel(k + 12, 620, 330) + g + P.map((p, i) => touche(i, p, 'Point ' + d.n[i], croix(p, d.n[i] + '', w.p.includes(i) ? '#fff' : '#ffe9a8', [0, i === 1 ? -20 : 44]), w.p.includes(i))).join(''), 'Trois points'); };
          surPoint(fig, i => { if (w.p.includes(i)) w.p = w.p.filter(x => x !== i); else w.p = w.p.length === 2 ? [i] : [...w.p, i]; U.sound('pop'); garder(); peindre(); });
          box.append(h('p', { class: 'etapes' }, `Rayon ${k + 1} sur 4`), h('p', { class: 'ordre' }, `Éclaire ${note(d.L[k])}`), h('div', { class: 'lasers' }, ...B), fig, bouton('Lancer la lumière', () => {
            if (!w.t || w.p.length < 2) return E.dire('Choisis le type de rayon, puis deux points.'); const [p, q] = w.p.map(i => d.n[i]);
            if (w.t !== ty) return non(`${note([ty, a, b])} n’est pas ${{ segment: 'un segment', droite: 'une droite', demi: 'une demi-droite' }[w.t]}. Regarde les crochets et les parenthèses.`);
            if (p === a && q === b || ty !== 'demi' && p === b && q === a) return suite('Lumière ! Le rayon est parfait.'); non(ty === 'demi' && p === b && q === a ? `Presque : l’origine de ${note([ty, a, b])} est ${a}. Touche ${a} en premier.` : 'Ce ne sont pas les bons points.');
          })); peindre();
        };
        etapes(ctx, [0, 1, 2, 3].map(tour).concat((box, suite) => {
          const [A, B, M] = d.e, c = [nb('Première longueur', { unite: 'm' }), nb('Deuxième longueur', { unite: 'm' })], x = d.x;
          box.append(h('p', { class: 'etapes' }, `Dernier réglage : ${M} est le milieu du segment [${A}${B}].`), div(svg('0 0 620 120', seg([60, 60], [560, 60], '#7af5ee', 5) + [185, 435].map(z => seg([z - 8, 46], [z - 2, 74], '#ff8f7d', 4) + seg([z + 2, 46], [z + 8, 74], '#ff8f7d', 4)).join('') + croix([60, 60], A) + croix([560, 60], B) + croix([310, 60], M), 'Un segment et son milieu, deux longueurs égales codées'), 'figure'),
            h('div', { class: 'questions' }, lg(`Si ${A}${B} = ${2 * x} m, alors ${A}${M} =`, c[0].el), lg(`Si ${M}${B} = ${x + 3} m, alors ${A}${B} =`, c[1].el)));
          valider(box, c, [x, 2 * (x + 3)], 'Fixer le projecteur', () => suite('Réglage parfait. Le projecteur balaie tout le ciel du Dôme !'), () => non('Le milieu partage le segment en deux longueurs égales.'));
        }));
      },
      rappel: '<p>[AB] : segment d’extrémités A et B. (AB) : droite passant par A et B. [AB) : demi-droite d’<b>origine A</b> passant par B. Attention, [AB) et [BA) sont différentes !</p><p>M est le <b>milieu</b> de [AB] si M est sur [AB] et si MA = MB.</p>',
      pouce: d => `<p>Un crochet, c’est un arrêt. Dans ${note(d.L.find(l => l[0] === 'demi'))}, le rayon s’arrête en ${d.L.find(l => l[0] === 'demi')[1]} : c’est l’origine, à toucher en premier.</p>`,
      solution: d => `<p>${d.L.map(l => `${note(l)} : <b>${{ segment: 'segment', droite: 'droite', demi: 'demi-droite' }[l[0]]}</b>, ${l[1]} puis ${l[2]}`).join('<br>')}<br>${d.e[0]}${d.e[2]} = <b>${d.x} m</b> et ${d.e[0]}${d.e[1]} = <b>${2 * (d.x + 3)} m</b>.</p>`,
      suite: suite('etoiles'), victoire: 'Le projecteur éclaire la mer jusqu’au large.', apres: 'Le projecteur tourne lentement. Ne regarde pas la lampe en face.'
    },
    /* ================= La Halle : multiples et diviseurs ================= */
    {
      id: 'nacelles', ch: 3, titre: 'Les bulles-ascenseurs', partie: 'Division euclidienne',
      tirage: R => { const b = R.ent(4, 9), q = R.ent(4, 9), r = R.ent(1, b - 1), b2 = R.un([3, 4, 5, 6, 8].filter(x => x !== b)), q2 = R.ent(4, 9), r2 = R.ent(1, b2 - 1); return { b, q, r, b2, q2, r2 }; },
      consigne: 'Les poissons voyagent dans des bulles. Il faut les répartir sans se tromper.',
      rendu(ctx) {
        const { d, non } = ctx, n = d.b * d.q + d.r, n2 = d.b2 * d.q2 + d.r2;
        etapes(ctx, [(box, suite) => {
          const c = [nb('Quotient'), nb('Reste')]; box.append(h('p', { class: 'ordre' }, `${n} poissons. Une bulle emporte exactement ${d.b} poissons.`), h('div', { class: 'questions' }, lg('On remplit', c[0].el, 'bulles complètes.'), lg('Il reste', c[1].el, `poisson(s) sur le quai.`), lg(`${n} = ${d.b} × quotient + reste`)));
          valider(box, c, [d.q, d.r], 'Gonfler les bulles', () => suite(`${n} = ${d.b} × ${d.q} + ${d.r}. Exact !`), r => non(r[0] ? `Le reste, c’est ${n} − ${d.b} × ${d.q}.` : `Dans la table de ${d.b}, cherche le plus grand produit qui ne dépasse pas ${n}.`));
        }, (box, suite) => {
          const c = nb('Nombre de bulles'); box.append(h('p', { class: 'ordre' }, `${n2} crevettes arrivent. Une bulle peut en porter ${d.b2} au maximum.`), h('div', { class: 'questions' }, lg('Pour emmener toutes les crevettes, il faut au moins', c.el, 'bulles.')));
          valider(box, [c], [d.q2 + 1], 'Faire monter', () => suite('Tout le monde monte ! Personne ne reste sur le quai.'), () => non(E.egal(c.v, d.q2) ? `Avec ${d.q2} bulles, il reste ${d.r2} crevette${s_(d.r2)} sur le quai !` : `Commence par la division euclidienne de ${n2} par ${d.b2}.`));
        }]);
      },
      rappel: '<p>Division euclidienne de 38 par 5 : 38 = 5 × 7 + 3. Le <b>quotient</b> est 7 et le <b>reste</b> est 3. Le reste est toujours plus petit que le diviseur.</p>',
      pouce: d => `<p>${d.b} × ${d.q} = ${d.b * d.q}. Pour les crevettes : ${d.b2} × ${d.q2} = ${d.b2 * d.q2}, et il en reste encore.</p>`,
      solution: d => `<p>${d.b * d.q + d.r} = ${d.b} × <b>${d.q}</b> + <b>${d.r}</b>. Puis ${d.b2 * d.q2 + d.r2} = ${d.b2} × ${d.q2} + ${d.r2} : il faut <b>${d.q2 + 1}</b> bulles.</p>`,
      suite: suite('halle'), victoire: 'Les bulles-ascenseurs repartent vers la surface.', apres: 'Les bulles montent et descendent. Prochain départ dans deux secondes.'
    },
    {
      id: 'filets', ch: 3, titre: 'Les filets à numéros', partie: 'Critères de divisibilité',
      tirage: R => { const x = () => R.ent(1, 9) * 100 + R.ent(1, 9) * 10, t = u => { const a = new Set(); while (a.size < 2) a.add(x() + R.un(u)); return [...a]; }; const N = R.melange([t([2, 4, 6, 8]), t([5]), t([0]), t([1, 3, 7, 9])].flat()); const T = []; for (const m of [0, 0, 0, 1, 1, 2]) { let k; do { k = R.ent(102, 987); } while (k % 3 !== m || T.includes(k)); T.push(k); } return { N, T: R.melange(T) }; },
      consigne: 'Aide Homardin à trier ses poissons. Chaque numéro va dans un seul filet.',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx, F = [['divisible par 2,', 'mais pas par 5'], ['divisible par 5,', 'mais pas par 2'], ['divisible', 'par 2 et par 5'], ['ni par 2,', 'ni par 5']], va = n => n % 10 === 0 ? 2 : n % 5 === 0 ? 1 : n % 2 === 0 ? 0 : 3, IM = ['idole', 'ange', 'bleu'];
        etapes(ctx, [(box, suite) => {
          const w = etat.w = etat.w || {}; let pris = null; const haut = h('div', { class: 'poissons' }), bas = h('div', { class: 'filets' });
          const peindre = () => { haut.replaceChildren(...d.N.filter(n => w[n] == null).map(n => h('button', { class: 'poisson', type: 'button', 'aria-pressed': String(pris === n), onclick: () => { pris = pris === n ? null : n; U.sound('pop'); peindre(); } }, h('img', { src: IMG[IM[d.N.indexOf(n) % 3]], alt: '' }), String(n)))); bas.replaceChildren(...F.map((f, i) => h('button', { class: 'filet-b', type: 'button', onclick: () => { if (pris == null) { const L = d.N.filter(n => w[n] === i); if (L.length) { delete w[L.at(-1)]; U.sound('pop'); garder(); peindre(); } else E.dire('Touche d’abord un poisson, puis son filet.'); return; } w[pris] = i; pris = null; U.sound('pop'); garder(); peindre(); } }, h('span', {}, f[0], h('br'), f[1]), h('div', {}, ...d.N.filter(n => w[n] === i).map(n => h('span', {}, String(n))))))); };
          box.append(h('p', { class: 'etapes' }, 'Touche un poisson, puis un filet. Touche un filet sans rien tenir pour relâcher son dernier poisson.'), haut, bas, bouton('Remonter les filets', () => { if (d.N.some(n => w[n] == null)) return E.dire('Il reste des poissons à ranger.'); const f = d.N.filter(n => w[n] !== va(n)); if (!f.length) return suite('Huit poissons bien rangés ! Une dernière pêche…'); f.forEach(n => { delete w[n]; }); garder(); peindre(); non(`${f.length} poisson${s_(f.length)} s’échappe${f.length > 1 ? 'nt' : ''}. Regarde bien le chiffre des unités.`); })); peindre();
        }, (box, suite) => {
          const w = etat.w = etat.w || [], g = h('div', { class: 'poissons' }), bon = d.T.filter(n => n % 3 === 0), peindre = () => g.replaceChildren(...d.T.map((n, i) => h('button', { class: 'poisson', type: 'button', 'aria-pressed': String(w.includes(n)), onclick: () => { if (w.includes(n)) w.splice(w.indexOf(n), 1); else w.push(n); U.sound('pop'); garder(); peindre(); } }, h('img', { src: IMG[IM[i % 3]], alt: '' }), String(n)))); peindre();
          box.append(h('p', { class: 'etapes' }, 'Touche les trois poissons dont le numéro est divisible par 3.'), g, bouton('Lancer le filet', () => { if (!w.length) return E.dire('Choisis des poissons.'); if (w.length === 3 && w.every(n => bon.includes(n))) return suite('Belle pêche ! Homardin en claque des pinces.'); non(w.length !== 3 ? 'Il en faut exactement trois. Additionne les chiffres de chaque numéro.' : 'Additionne les chiffres : la somme doit être dans la table de 3.'); }));
        }]);
      },
      rappel: '<p>Un nombre est divisible <b>par 2</b> si son chiffre des unités est 0, 2, 4, 6 ou 8 ; <b>par 5</b> si c’est 0 ou 5 ; <b>par 10</b> si c’est 0.</p><p>Il est divisible <b>par 3</b> si la somme de ses chiffres est divisible par 3. Exemple : 174, car 1 + 7 + 4 = 12.</p>',
      pouce: d => `<p>Un nombre qui finit par 0 est divisible par 2 et par 5. Pour 3 : ${d.T.slice(0, 2).map(n => `${n} donne ${[...String(n)].join(' + ')} = ${[...String(n)].reduce((a, b) => a + Number(b), 0)}`).join(' ; ')}.</p>`,
      solution: d => { const f = t => `<b>${d.N.filter(t).join(', ')}</b>`; return `<p>Par 2, pas par 5 : ${f(n => n % 2 === 0 && n % 5)}<br>Par 5, pas par 2 : ${f(n => n % 2 && n % 5 === 0)}<br>Par 2 et par 5 : ${f(n => n % 10 === 0)}<br>Ni l’un ni l’autre : ${f(n => n % 2 && n % 5)}<br>Divisibles par 3 : <b>${d.T.filter(n => n % 3 === 0).join(', ')}</b></p>`; },
      suite: suite('halle'), victoire: 'Les filets sont pleins de poissons ravis d’être bien rangés.', apres: 'Les poissons sont triés. Ils jouent aux cartes.'
    },
    {
      id: 'collier', ch: 3, titre: 'L’atelier de colliers', partie: 'Diviseurs communs',
      tirage: R => { const [a, b] = R.un([[12, 18], [16, 24], [20, 30], [18, 24], [18, 27], [12, 20], [24, 36], [30, 18]]), g = (x, y) => y ? g(y, x % y) : x; return { a, b, g: g(a, b), D: Array.from({ length: 12 }, (_, i) => i + 1).filter(n => a % n === 0 && b % n === 0), m: R.un([[4, 6, 12], [3, 4, 12], [6, 9, 18], [4, 10, 20], [6, 8, 24]]) }; },
      consigne: d => `Il y a ${d.a} perles blanches et ${d.b} perles roses. On veut des colliers tous identiques, sans qu’il reste une seule perle.`,
      rendu(ctx) {
        const { d, etat, garder, non } = ctx;
        etapes(ctx, [(box, suite) => {
          const w = etat.w = etat.w || [], T = Array.from({ length: 12 }, (_, i) => i + 1), B = T.map(n => h('button', { class: 'tuile', type: 'button', onclick: () => { if (w.includes(n)) w.splice(w.indexOf(n), 1); else w.push(n); U.sound('pop'); garder(); peindre(); } }, String(n))), peindre = () => B.forEach((b, i) => b.setAttribute('aria-pressed', String(w.includes(T[i])))); peindre();
          box.append(h('p', { class: 'etapes' }, `Combien de colliers peut-on faire ? Allume tous les diviseurs communs à ${d.a} et ${d.b}.`), h('div', { class: 'nombres' }, ...B), bouton('Vérifier', () => { const x = w.find(n => !d.D.includes(n)); if (x) return non(`${x} ne convient pas : ${d.a % x ? `${d.a} n’est pas divisible par ${x}` : `${d.b} n’est pas divisible par ${x}`}.`); if (w.length < d.D.length) return non(w.length ? 'C’est juste, mais il en manque. Essaie les nombres dans l’ordre : 1, 2, 3…' : 'Allume au moins un nombre.'); suite('Tu les as tous ! Passons à la fabrication.'); }));
        }, (box, suite) => {
          const c = [nb('Nombre de colliers'), nb('Perles blanches'), nb('Perles roses')]; box.append(h('div', { class: 'questions' }, lg('On veut le plus grand nombre de colliers possible. Cela fait', c[0].el, 'colliers.'), lg('Dans chaque collier :', c[1].el, 'perles blanches et', c[2].el, 'perles roses.')));
          valider(box, c, [d.g, d.a / d.g, d.b / d.g], 'Enfiler les perles', () => suite('De vrais bijoux ! Reste à livrer la commande.'), r => non(r[0] ? 'Partage les perles de chaque couleur entre tous les colliers.' : `Les diviseurs communs sont ${d.D.join(', ')}. Lequel est le plus grand ?`));
        }, (box, suite) => {
          const [p, q, m] = d.m, c = nb('Jours'); box.append(h('div', { class: 'questions' }, h('p', {}, `Deux marchands passent aujourd’hui. L’un revient tous les ${p} jours, l’autre tous les ${q} jours.`), lg('Ils seront de nouveau là ensemble dans', c.el, 'jours, au plus tôt.')));
          valider(box, [c], [m], 'Noter la livraison', () => suite(`${m} est le premier multiple commun à ${p} et ${q}. Colliers livrés !`), () => non(`Écris les multiples de ${q}, et arrête-toi au premier qui est aussi dans la table de ${p}.`));
        }]);
      },
      rappel: '<p>3 est un <b>diviseur</b> de 12, et 12 est un <b>multiple</b> de 3, car 12 = 3 × 4.</p><p>Diviseurs de 10 : 1, 2, 5, 10. Diviseurs de 15 : 1, 3, 5, 15. Leurs diviseurs communs sont 1 et 5.</p>',
      pouce: d => `<p>Diviseurs de ${d.a} : ${Array.from({ length: d.a }, (_, i) => i + 1).filter(n => d.a % n === 0).join(', ')}. Garde ceux qui divisent aussi ${d.b}.</p>`,
      solution: d => `<p>Diviseurs communs : <b>${d.D.join(', ')}</b>. <b>${d.g}</b> colliers de <b>${d.a / d.g}</b> blanches et <b>${d.b / d.g}</b> roses. Les marchands : dans <b>${d.m[2]}</b> jours.</p>`,
      suite: suite('halle'), victoire: 'Les colliers brillent sur l’étal.', apres: 'Les colliers sont vendus. Les huîtres réclament leur part.'
    },
    /* ================= Les Écluses : parallèles et perpendiculaires ================= */
    {
      id: 'plan', ch: 4, titre: 'Le plan des canaux', partie: 'Positions relatives de deux droites',
      tirage: R => ({ a: R.un([-18, -11, 12, 19]), n: R.melange([1, 2, 3, 4]), o: R.un([38, 44, 50]), q: R.melange([0, 1, 2, 3]), h: R.melange(['H', 'K', 'L']) }),
      consigne: 'Écume a besoin de connaître ses canaux. Sers-toi du codage : un petit carré rouge signale un angle droit.',
      rendu(ctx) {
        const { d, non } = ctx, rot = (x, y, a = d.a) => { const t = a * Math.PI / 180; return [310 + x * Math.cos(t) - y * Math.sin(t), 185 + x * Math.sin(t) + y * Math.cos(t)]; }, u = a => [Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180)];
        const nom = i => `(d<sub>${d.n[i]}</sub>)`, O = ['parallèles', 'perpendiculaires', 'sécantes, pas perpendiculaires'];
        const et = (p, i, c) => `<g>${tx(p[0], p[1], `(d<tspan font-size="20" dy="7">${d.n[i]}</tspan><tspan dy="-7">)</tspan>`, 29, c, 'middle', 'stroke="#061f2e" stroke-width="8" paint-order="stroke"')}</g>`;
        etapes(ctx, [(box, suite) => {
          /* d0 et d1 perpendiculaires à d2 ; d3 oblique */
          const A = rot(-120, 70), B = rot(90, 70), ob = d.a - d.o, v0 = u(d.a + 90), v2 = u(d.a), pl = (p, v) => [p, [p[0] + v[0] * 100, p[1] + v[1] * 100]], D3 = pl(rot(95, -40), u(ob));
          const fig = svg('0 0 620 370', droite(...pl(A, v0), '#7fdcff', 6) + droite(...pl(B, v0), '#7fdcff', 6) + droite(...pl(A, v2), '#ffcf6b', 6) + droite(...D3, '#b6f08a', 6) + angle(A, v2, [-v0[0], -v0[1]]) + angle(B, v2, [-v0[0], -v0[1]]) + et(rot(-148, -112), 0, '#bfeeff') + et(rot(62, -118), 1, '#bfeeff') + et(rot(215, 104), 2, '#ffe3a0') + et(rot(128 + 65 / Math.tan(d.o * Math.PI / 180), -105), 3, '#d9ffb8'), 'Quatre canaux, deux angles droits codés');
          const L = [[`${nom(0)} et ${nom(2)}`, O, O[1]], [`${nom(0)} et ${nom(1)}`, O, O[0]], [`${nom(1)} et ${nom(3)}`, O, O[2]], [`${nom(2)} et ${nom(3)}`, O, O[2]]], z = h('div', { class: 'zone' });
          box.append(div(fig, 'figure'), z); choix(ctx, z, d.q.map(i => L[i]), 'Valider le plan', () => suite('Le plan est lu. Il faut maintenant amarrer la barque.'), 'Deux droites perpendiculaires à une même droite sont parallèles. Deux droites non parallèles sont sécantes.');
        }, (box, suite) => {
          const v = u(d.a), w = u(d.a - 90), G = rot(-40, 90), P = [G[0] + w[0] * 190, G[1] + w[1] * 190], X = [-120, 0, 130].map(t => [G[0] + v[0] * t, G[1] + v[1] * t]);
          box.append(h('p', { class: 'etapes' }, 'La barque est au point P. Quel est le plus court chemin pour rejoindre le quai (d) ?'), div(svg('0 0 620 370', droite(G, [G[0] + v[0] * 100, G[1] + v[1] * 100], '#ffcf6b', 7) + X.map(x => seg(P, x, '#7fdcff', 4, 'stroke-dasharray="10 9"')).join('') + angle(G, v, w) + croix(P, 'P', '#fff') + X.map((x, i) => croix(x, d.h[i], undefined, [0, 44])).join('') + tx(rot(215, 78)[0], rot(215, 78)[1], '(d)', 29, '#ffe3a0'), 'Trois chemins du point P à la droite (d)'), 'figure'),
            h('div', { class: 'lasers' }, ...[...d.h].sort().map(n => h('button', { class: 'tuile', type: 'button', onclick: () => n === d.h[1] ? suite('Oui ! Le plus court chemin est perpendiculaire au quai. L’eau revient !') : non(`[P${n}] penche : il est plus long. Cherche l’angle droit.`) }, `[P${n}]`))));
        }]);
      },
      rappel: '<p>Deux droites <b>sécantes</b> se coupent en un point. Si elles forment un angle droit, elles sont <b>perpendiculaires</b> (⊥). Deux droites qui ne sont pas sécantes sont <b>parallèles</b> (//).</p><p>La <b>distance</b> d’un point à une droite se mesure le long de la perpendiculaire.</p>',
      pouce: d => `<p>Les canaux (d<sub>${d.n[0]}</sub>) et (d<sub>${d.n[1]}</sub>) font tous les deux un angle droit avec (d<sub>${d.n[2]}</sub>).</p>`,
      solution: d => { const n = i => `(d<sub>${d.n[i]}</sub>)`; return `<p>${n(0)} et ${n(2)} : <b>perpendiculaires</b><br>${n(0)} et ${n(1)} : <b>parallèles</b><br>${n(1)} et ${n(3)}, ${n(2)} et ${n(3)} : <b>sécantes, pas perpendiculaires</b><br>Plus court chemin : <b>[P${d.h[1]}]</b></p>`; },
      suite: suite('ecluses'), victoire: 'Les vannes s’ouvrent : l’eau coule dans les canaux.', apres: 'Le plan est clair. L’eau suit les lignes.'
    },
    {
      id: 'pont', ch: 4, titre: 'Le pont mobile', partie: 'Tracer une perpendiculaire, une parallèle',
      tirage: R => ({ v: R.melange([[3, 1], [2, 1], [1, 2], [-2, 1], [-3, 1], [-1, 2], [3, 2], [-3, 2]]).slice(0, 2) }),
      consigne: 'Fais tourner le pont autour de son pivot doré. Sers-toi du quadrillage comme d’une équerre.',
      rendu(ctx) {
        const { d, etat, garder, non } = ctx, u = 34, G = ([x, y]) => [310 + x * u, 187 - y * u], gr = Array.from({ length: 19 }, (_, i) => seg([4 + i * u, 0], [4 + i * u, 374], '#1f5a70', 1.5)).join('') + Array.from({ length: 12 }, (_, i) => seg([0, i * u], [620, i * u], '#1f5a70', 1.5)).join('');
        etapes(ctx, [0, 1].map(k => (box, suite) => {
          const v = d.v[k], n = Math.abs(v[0]) > Math.abs(v[1]) ? [0, 2] : [v[1] > 0 ? 3 : -3, 0], B = k ? n : [0, 0], w = etat.w = etat.w || { a: k ? 8 : 0 }, fig = div('', 'figure'), q = k ? [B[0] - n[0] * 1.5, B[1] - n[1] * 1.5].map(Math.round) : [0, 0], D0 = k ? q : [0, 0];
          const peindre = () => { const a = DIRS[w.a], p = G(B), e = 150 / Math.hypot(...a) / u, b1 = G([B[0] + a[0] * e, B[1] + a[1] * e]), b2 = G([B[0] - a[0] * e, B[1] - a[1] * e]); fig.innerHTML = svg('0 0 620 374', gr + droite(G(D0), G([D0[0] + v[0], D0[1] + v[1]]), '#7fdcff', 7) + [-1, 0, 1].map(i => { const z = G([D0[0] + v[0] * i, D0[1] + v[1] * i]); return `<circle cx="${z[0]}" cy="${z[1]}" r="6" fill="#d9f6ff"/>`; }).join('') + seg(b1, b2, '#5d3d12', 22) + seg(b1, b2, '#d79a52', 15) + seg(b1, b2, '#ffe0ac', 2.5) + `<circle cx="${p[0]}" cy="${p[1]}" r="12" fill="#f2c14e" stroke="#5d3d12" stroke-width="4"/>`, 'Le canal et le pont sur un quadrillage'); };
          const t = s => { w.a = (w.a + s + DIRS.length) % DIRS.length; U.sound('pop'); garder(); peindre(); }; peindre();
          box.append(h('p', { class: 'etapes', html: k ? 'Position 2 sur 2 : place le pont (marron) <b>parallèle</b> au canal (bleu).' : 'Position 1 sur 2 : place le pont (marron) <b>perpendiculaire</b> au canal (bleu).' }), fig, h('div', { class: 'reglage' }, h('button', { class: 'tuile', type: 'button', 'aria-label': 'Tourner vers la gauche', onclick: () => t(1) }, '↺'), h('span', {}, 'Tourner'), h('button', { class: 'tuile', type: 'button', 'aria-label': 'Tourner vers la droite', onclick: () => t(-1) }, '↻')),
            bouton('Bloquer le pont', () => { const a = DIRS[w.a], bon = k ? a[0] * v[1] - a[1] * v[0] === 0 : a[0] * v[0] + a[1] * v[1] === 0; if (bon) return suite(k ? 'Le pont longe le canal : les bateaux passent !' : 'Angle droit ! Les piétons traversent. Et maintenant, laissons passer les bateaux.'); non(k ? 'Les deux droites finiraient par se couper. Compte les carreaux : elles doivent avancer et monter pareil.' : 'L’angle n’est pas droit. Compte les carreaux du canal, puis échange : ce qui avançait doit monter.'); }));
        }));
      },
      rappel: '<p>Sur un quadrillage, une droite qui avance de 3 carreaux et monte de 1 est <b>parallèle</b> à toute droite qui avance de 3 et monte de 1.</p><p>Elle est <b>perpendiculaire</b> à une droite qui avance de 1 et <b>descend</b> de 3.</p>',
      pouce: d => `<p>Le premier canal va de ${avance(d.v[0])}. Le second va de ${avance(d.v[1])} : le pont doit faire pareil.</p>`,
      solution: d => `<p>Position 1, perpendiculaire : le pont va de <b>${avance([-d.v[0][1], d.v[0][0]])}</b>.<br>Position 2, parallèle : le pont va de <b>${avance(d.v[1])}</b>.</p>`,
      suite: suite('ecluses'), victoire: 'Le pont mobile pivote sans grincer, ou presque.', apres: 'Le pont est en place. Poids maximal : une baleine.'
    },
    {
      id: 'lois', ch: 4, titre: 'Les tables de la loi', partie: 'Propriétés des parallèles et perpendiculaires',
      tirage: R => { const t = melNoms(R, 1) && R.melange(['a', 'b', 'c', 'e', 'f', 'g']), D = (i) => `(${t[i]})`, [a, b, c, e] = [0, 1, 2, 3].map(D); return { L: R.melange([[`${a} // ${b} et ${b} // ${c}`, a, c, PAR, 0], [`${a} ⊥ ${b} et ${c} ⊥ ${b}`, a, c, PAR, 1], [`${a} // ${b} et ${c} ⊥ ${a}`, c, b, PER, 2]]), F: R.un([[`${a} ⊥ ${b}, ${b} // ${c} et ${c} ⊥ ${e}`, a, e, PAR], [`${a} // ${b}, ${b} ⊥ ${c} et ${c} // ${e}`, a, e, PER]]), k: R.ent(0, 2) }; },
      consigne: 'Les lois des canaux sont à moitié effacées. Fais un petit croquis au brouillon, puis complète avec // (parallèles) ou ⊥ (perpendiculaires).',
      rendu(ctx) {
        const { d, ok } = ctx, O = [PAR, PER], li = ([t, a, b, r]) => [`Si ${t},<br>alors ${a} … ${b}`, O, r];
        etapes(ctx, [(box, suite) => choix(ctx, box, [...d.L, d.F].map(li), 'Graver', () => suite('Gravé dans le marbre ! Il manque une dernière ligne.'), 'Trace les droites une par une sur un brouillon, avec ton équerre.'),
          (box, suite) => { const l = d.L[d.k]; box.append(h('p', { class: 'ordre' }, `Si ${l[0]}, alors ${l[1]} ${l[3]} ${l[2]}.`), h('p', { class: 'etapes' }, 'Quelle loi permet de l’affirmer ?'), h('div', { class: 'zone lois' }, ...LOIS.map((t, i) => h('button', { class: 'tuile loi', type: 'button', onclick: () => i === l[4] ? suite('La loi est la loi. Les tables sont complètes !') : ctx.non('Regarde les deux conditions : des parallèles, ou des perpendiculaires ?') }, t)))); }]);
      },
      rappel: `<p>${LOIS.map((t, i) => `<b>${i + 1}.</b> ${t}`).join('</p><p>')}</p>`,
      pouce: d => `<p>Avance pas à pas pour la quatrième ligne : trouve d’abord la relation entre ${d.F[1]} et la troisième droite, puis avec ${d.F[2]}.</p>`,
      solution: d => `<p>${[...d.L, d.F].map(l => `Si ${l[0]}, alors ${l[1]} <b>${l[3]}</b> ${l[2]}`).join('<br>')}<br>Loi : <b>${LOIS[d.L[d.k][4]]}</b></p>`,
      suite: suite('ecluses'), victoire: 'Les lettres d’or brillent sur les deux tables.', apres: 'Les lois sont gravées. Article 1 : ne pas courir au bord du canal.'
    },
    /* ================= Le Beffroi ================= */
    {
      id: 'beffroi', ch: 1, titre: 'Le nom de la Grande Cloche', partie: 'Portrait d’un nombre : les quatre chapitres réunis',
      besoin: () => Mer.reveils() === 4 ? null : `Les plaques sont muettes. Chaque cloche de quartier donne un indice : ${Mer.reveils()} sur 4 pour l’instant.`,
      tirage: R => {
        const t = R.ent(0, 1), z = R.ent(0, 1), u = R.ent(0, 1), c = R.ent(3, 9), mi = t ? 4 : 1, di = z ? 2 : 1, un = u ? 5 : 0, n = mi * 1000 + c * 100 + di * 10 + un, N = (a, b, e, f) => a * 1000 + b * 100 + e * 10 + f;
        const X = new Set([N(5 - mi, c, di, un), N(mi, c === 9 ? 8 : c + 1, di, un), N(mi, c, 3 - di, un), N(mi, c, di, 5 - un), N(mi, c, di, un + 2), N(mi, di, c, un), N(c, mi, di, un), N(mi, c - 1, 3 - di, un)]); X.delete(n);
        return { n, P: R.melange([n, ...R.melange([...X]).slice(0, 7)]), I: [`Mon chiffre des centaines est ${c}.`, z ? 'Mon chiffre des dizaines est le nombre d’extrémités d’un segment.' : 'Mon chiffre des dizaines est le nombre de milieux d’un segment.', u ? 'Je suis divisible par 5, mais pas par 2.' : 'Je suis divisible par 2 et par 5.', t ? 'Mon chiffre des milliers est le nombre d’angles droits que forment deux droites perpendiculaires.' : 'Mon chiffre des milliers est le nombre de points communs à deux droites sécantes.'] };
      },
      consigne: 'Chaque cloche réveillée murmure un indice. Une seule des huit plaques les respecte tous.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.b = etat.b || []; const B = d.P.map(n => h('button', { class: 'tuile', type: 'button', onclick: () => { etat.w = n; U.sound('pop'); garder(); peindre(); } }, fr(n))), peindre = () => B.forEach((b, i) => { b.setAttribute('aria-pressed', String(etat.w === d.P[i])); b.classList.toggle('barree', etat.b.includes(d.P[i])); b.disabled = etat.b.includes(d.P[i]); }); peindre();
        zone.append(h('div', { class: 'indices' }, ...d.I.map((t, i) => h('p', {}, h('span', { html: petite(true) }), h('span', {}, t)))), h('div', { class: 'plaques8' }, ...B), bouton('Sonner la Grande Cloche', () => { if (etat.w == null) return E.dire('Choisis une plaque.'); if (etat.w === d.n) return ok(`${fr(d.n)} ! C’est son nom. La Grande Cloche se réveille !`); etat.b.push(etat.w); etat.w = null; garder(); peindre(); non('La cloche fait « cloc ». Vérifie les quatre indices, un par un.'); }));
      },
      rappel: '<p>Milliers, centaines, dizaines, unités : place chaque indice au bon endroit.</p><p>Un segment a deux extrémités et un seul milieu. Deux droites sécantes ont un seul point commun. Deux droites perpendiculaires forment quatre angles droits.</p>',
      pouce: d => `<p>Son chiffre des milliers est ${Math.floor(d.n / 1000)} et son chiffre des unités est ${d.n % 10}.</p>`,
      solution: d => `<p>La plaque <b>${fr(d.n)}</b>.</p>`,
      suite: () => { E.noter('beffroi', 'La Grande Cloche', '<p>Son nom est retrouvé. Il reste à briser les quatre chaînes qui retiennent la cité, avec le grand treuil.</p>'); E.dire('Elle est réveillée ! Mais quatre chaînes retiennent encore la cité au fond. Vite, au grand treuil, à droite !'); },
      victoire: 'DONNNG ! Tu as senti le sol trembler ?', apres: 'La Grande Cloche est réveillée. Il reste les quatre chaînes : touche le grand treuil.'
    },
    {
      id: 'chaines', ch: 0, titre: 'Les quatre chaînes', partie: 'Dernière ligne droite : une question par chapitre',
      besoin: () => FAIT('beffroi') ? null : 'Le treuil est bloqué tant que la Grande Cloche dort.',
      tirage: R => {
        const m = R.ent(2, 8), z = R.un([6, 7, 8]), n = m * 1000 + z, [A, B] = melNoms(R, 2), k = R.un([[24, 6, [5, 7, 9]], [36, 9, [5, 7, 8]], [42, 7, [4, 5, 9]], [30, 5, [4, 7, 8]]]), c = R.melange(['a', 'b', 'c']).map(x => `(${x})`);
        return { Q: [[`« ${lettres(n)} » s’écrit…`, R.melange([fr(n), fr(m * 1000 + z * 10), fr(m * 1000 + z * 100), fr(m * 100 + z)]), fr(n)], [`La demi-droite d’origine ${A} qui passe par ${B} se note…`, R.melange([`[${A}${B})`, `[${B}${A})`, `(${A}${B})`, `[${A}${B}]`]), `[${A}${B})`], [`Lequel est un diviseur de ${k[0]} ?`, R.melange([k[1], ...k[2]]).map(String), String(k[1])], [`${c[0]} ⊥ ${c[1]} et ${c[2]} ⊥ ${c[1]}. Alors ${c[0]} et ${c[2]} sont…`, ['parallèles', 'perpendiculaires'], 'parallèles']] };
      },
      consigne: 'Une bonne réponse, une chaîne brisée. À la quatrième, la cité remonte !',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; const M = h('div', { class: 'chaines4', role: 'img', 'aria-label': 'Quatre chaînes' }), q = h('p', { class: 'ordre' }), g = h('div', { class: 'lasers grandes' });
        const peindre = () => { M.replaceChildren(...[0, 1, 2, 3].map(i => h('span', { class: i < etat.i ? 'rompue' : '' }, i < etat.i ? '✓' : String(i + 1)))); const [t, O, r] = d.Q[Math.min(3, etat.i)]; q.textContent = t; g.replaceChildren(...O.map(o => h('button', { class: 'tuile', type: 'button', onclick: e => { if (o !== r) { e.currentTarget.classList.add('faux'); return non('La chaîne tient bon. Réfléchis, puis recommence.'); } etat.i++; garder(); if (etat.i === 4) { M.children[3].className = 'rompue'; M.children[3].textContent = '✓'; return ok('CLANG ! La dernière chaîne est brisée. Accroche-toi !'); } E.bruitage('chaine'); bien('CLANG ! Une chaîne de moins.'); peindre(); E.typo(zone); } }, o))); };
        zone.append(M, q, g); peindre();
      },
      rappel: '<p>Relis le bouton « Cours », en haut : il y a un onglet par chapitre.</p>',
      pouce: () => '<p>« mille » se place devant trois chiffres. L’origine d’une demi-droite est du côté du crochet. Un diviseur donne un reste nul.</p>',
      solution: d => `<p>${d.Q.map(([t, , r]) => `${t} <b>${r}</b>`).join('<br>')}</p>`,
      suite: async () => { const S = E.etat(); await E.cine({ id: 'remontee' }); S.fini = true; E.gagner(); E.musique('fin', 'ys/matin.mp3'); },
      victoire: 'Les chaînes cèdent ! Ça remonte !', apres: 'Les chaînes sont brisées.'
    }
  ];
  const note = ([t, a, b]) => t === 'segment' ? `[${a}${b}]` : t === 'droite' ? `(${a}${b})` : `[${a}${b})`;
  const petite = or => `<svg viewBox="-34 -4 68 84" aria-hidden="true"><path d="M-10 10a10 10 0 1 1 20 0M0 8q24 2 24 32 0 16 8 24H-32q8-8 8-24 0-30 24-32z" fill="${or ? '#f2c14e' : '#3f8296'}" stroke="#08202c" stroke-width="4"/><circle cy="70" r="7" fill="${or ? '#c98a2c' : '#2a5c6c'}" stroke="#08202c" stroke-width="3"/></svg>`;

  /* ---------- Fiches : savants, œuvres, inventions, bêtes et bâtiments ---------- */
  const FICHES = {
    hypatie: ['Hypatie', 'Vers 360 – 415 · mathématicienne et astronome d’Alexandrie', 'hypatie', 'Elle enseigne les mathématiques et l’astronomie dans la plus savante des villes antiques, et l’on vient de loin pour l’écouter. Alexandrie aussi a ses quartiers engloutis : des plongeurs explorent encore ses palais. Ce portrait est imaginé, personne ne connaît son visage.', 'Une savante et les nombres'],
    verne: ['Jules Verne', '1828 – 1905 · écrivain français', 'verne', 'Dans « Vingt mille lieues sous les mers », le capitaine Nemo parcourt les océans à bord du Nautilus. Les 20 000 lieues sont la longueur du voyage, pas la profondeur ! Avec des lieues de 4 km, cela fait 80 000 km : deux fois le tour de la Terre.', 'Un roman et les grands nombres'],
    rose: ['La rose des vents', 'Sur les cartes marines depuis le Moyen Âge', 'rose', 'L’axe nord-sud et l’axe ouest-est sont deux droites perpendiculaires. Elles se coupent au centre et forment quatre angles droits. Les marins s’en servent pour garder leur cap.', 'Droites perpendiculaires'],
    anticythere: ['La machine d’Anticythère', 'Grèce, environ 100 ans avant J.-C.', 'anticythere', 'Des pêcheurs d’éponges l’ont trouvée en 1901, dans une épave. Ses roues dentées en bronze prédisaient la position de la Lune et les éclipses. Combien de dents par roue ? Les savants grecs ont choisi chaque nombre avec soin, grâce aux multiples et aux diviseurs.', 'Une invention et les diviseurs'],
    nautile: ['Le nautile', 'Un animal presque inchangé depuis très longtemps', 'nautile', 'Sa coquille est une spirale découpée en petites chambres. Il en ajoute une à chaque étape de sa croissance, et y fait varier la quantité d’eau pour monter ou descendre, exactement comme les ballasts d’un sous-marin.', 'Nature et géométrie'],
    archimede: ['Archimède', 'Vers 287 – 212 avant J.-C. · savant de Syracuse', 'archimede', '« Donnez-moi un point d’appui, et je soulèverai le monde », aurait-il dit en parlant du levier. Il a aussi compris pourquoi les bateaux flottent, et inventé une façon d’écrire des nombres assez grands pour compter les grains de sable de l’Univers !', 'Un savant et les grands nombres'],
    orgue: ['L’orgue à eau', 'Inventé par Ctésibios d’Alexandrie, au 3e siècle avant J.-C.', ['ecluses', '1322 240 250 480'], 'C’est l’ancêtre de tous les orgues : le poids de l’eau pousse l’air dans les tuyaux. Plus un tuyau est long, plus la note est grave. Un tuyau deux fois plus long donne la même note, une octave plus bas. Touche l’instrument pour l’écouter.', 'Une invention et les rapports de nombres'],
    scaphandre: ['Le scaphandre à casque', 'Mis au point vers 1837 par Augustus Siebe', 'scaphandre', 'L’air arrive de la surface par un tuyau. Le plongeur porte des semelles de plomb pour ne pas remonter. Et il ne remonte pas d’un coup : il s’arrête à des paliers, à des profondeurs précises, comme toi pendant ta plongée.', 'Une invention et les nombres'],
    porte: ['La porte d’écluse', 'Un dessin attribué à Léonard de Vinci, vers 1490', ['ecluses', '640 350 320 200'], 'Les deux battants se ferment en formant une pointe tournée vers l’eau. Plus l’eau pousse, plus la porte se serre ! Cinq siècles plus tard, on construit encore les écluses de cette façon.', 'Une invention et les angles'],
    cloches: ['Marin Mersenne et les cloches', '1588 – 1648 · savant français', ['beffroi', '640 130 320 350'], 'Ce religieux étudiait la musique avec des nombres : longueur des cordes, poids des cloches… Il cherchait aussi des nombres premiers, qui n’ont que deux diviseurs : 1 et eux-mêmes. Ceux qui portent son nom font partie des plus grands que l’on connaisse.', 'Musique et diviseurs'],
    serpent: ['Le grand serpent de mer', 'D’après Olaus Magnus, 16e siècle', 'serpent', 'Ce savant suédois dessine en 1539 une immense carte des mers du Nord, pleine de monstres. Ses lecteurs y croyaient ! Certains serpents de mer étaient peut-être des régalecs : ces longs poissons peuvent dépasser 8 mètres.', 'Cartes et légendes'],
    carte: ['Mappemonde en deux cercles', 'Carte ancienne', 'carte', 'Cherche la ligne droite au milieu : c’est l’équateur. Au sud, un continent géant est inventé, « Terra Australis Incognita », la terre inconnue du Sud. Sur un globe, les lignes qui ne se rencontrent jamais s’appellent justement… des parallèles !', 'Cartes et droites parallèles'],
    aurige: ['L’aurige de Delphes', 'Statue grecque en bronze, vers 475 avant J.-C.', 'aurige', 'Ce conducteur de char a dormi plus de deux mille ans sous la terre avant d’être découvert, en 1896. Beaucoup d’autres bronzes antiques ont été sauvés par la mer : ils attendaient dans des épaves.', 'Une œuvre antique']
  };
  const nbF = () => E.etat().objets.filter(o => /^f-/.test(o)).length, TF = Object.keys(FICHES).length;
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.a('f-' + id)) E.etat().objets.push('f-' + id);
    const vue = typeof im === 'string' ? `<img src="${IMG[im]}" alt="${nom}">` : E.DECORS[im[0]]().replace('viewBox="0 0 1600 900" role="group"', `viewBox="${im[1]}" preserveAspectRatio="xMidYMid slice" role="img"`).replace(/ (data-z|tabindex)="[^"]*"| role="button"/g, '').replace(/k-nuit/g, 'k-nuit2').replace(/id="faisceau"/g, '');
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne' }, t), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche notée : ${nom}. ${nbF()} sur ${TF}.`);
  };
  const MUS = { lyre: 'La lyre joue « Greensleeves », une chanson anglaise du 16e siècle.', orgue: 'L’orgue joue la Toccata en ré mineur, attribuée à Jean-Sébastien Bach.', carillon: 'Le carillon joue « Frère Jacques », en canon.', boite: 'La boîte à musique joue « Ah ! vous dirai-je, maman », que Mozart a rendue célèbre.' };
  const jouer = id => () => { const oui = E.musique(id, MORCEAUX[id]); E.dire(oui ? MUS[id] + ' Touche encore pour l’arrêter.' : 'Le silence revient.'); };

  /* ---------- Carnet de cours : un onglet par chapitre ---------- */
  const COURS = [['Nombres entiers', 'Nombres entiers', ['plongee', 'registre', 'boulier', 'rois']], ['Points et droites', 'Points, droites et segments', ['figure', 'faisceaux', 'alignes']], ['Multiples', 'Multiples et diviseurs', ['nacelles', 'filets', 'collier']], ['Parallèles', 'Droites parallèles et perpendiculaires', ['plan', 'pont', 'lois']]];
  const cours = () => { let n = Math.max(0, ['archives', 'etoiles', 'halle', 'ecluses'].indexOf(E.etat().lieu)); const page = h('div', { class: 'page' }), on = COURS.map(([t], i) => h('button', { type: 'button', role: 'tab', class: 'onglet o' + i, onclick: () => { n = i; U.sound('pop'); p(); } }, t)), p = () => { on.forEach((b, i) => b.setAttribute('aria-selected', String(i === n))); page.className = 'page o' + n; page.replaceChildren(h('h3', {}, COURS[n][1]), ...COURS[n][2].map(id => { const e = ENIGMES.find(q => q.id === id); return h('div', { class: 'bloc' }, h('b', {}, e.partie), h('div', { html: e.rappel })); })); E.typo(page); page.scrollTop = 0; };
    p(); E.fenetre('Carnet de cours', '', h('div', { class: 'corps cours' }, h('div', { class: 'onglets', role: 'tablist' }, ...on), page), 'e-cours'); };

  /* ---------- Le bandeau : profondeur, cloches, perles ---------- */
  const bandeau = (el, S) => {
    const n = Mer.nbPerles(), cle = Object.keys(Q).map(q => +E.eveille(q)).join('') + n; if (el.dataset.cle === cle && el.childElementCount) return; el.dataset.cle = cle; el.className = 'pieces bord';
    el.replaceChildren(h('span', { class: 'prof-m', title: 'Profondeur' }, fr(Mer.profondeur()) + ' m'), ...Object.keys(Q).map(q => h('span', { class: 'cl' + (E.eveille(q) ? ' eue' : ''), title: `${NOMS[q]} : ${E.eveille(q) ? 'cloche réveillée' : 'la cloche dort'}`, html: petite(E.eveille(q)) })), h('span', { class: 'nb-p', title: 'Perles chantantes' }, h('img', { src: IMG.perle, alt: 'Perles chantantes' }), `${n}/6`));
  };

  /* ---------- Les lieux ---------- */
  const neuf = l => !E.vu(l) || !E.etat().vus['d-' + l];
  const dejaVu = l => { E.etat().vus['d-' + l] = 1; };
  const accueil = (q, t) => () => { if (neuf(q)) { dejaVu(q); return t; } return E.eveille(q) ? 'Tout est réveillé ici. Touche le sas, en bas à gauche, pour repartir.' : conseilLieu(q); };
  const LIEUX = {
    mer: ['La mer', () => !FAIT('plongee') ? 'Je suis Sa Majesté Pince Ier, roi d’Ys. Ma cité dort au fond de la mer depuis mille ans ! Prépare la plongée, moussaillon.' : conseilMer()],
    archives: ['Les Archives', accueil('archives', 'Les Archives ! Dame Cistude, la tortue, garde ici tous les nombres du royaume. Éclaire la salle en touchant les objets.')],
    etoiles: ['Le Dôme des étoiles', accueil('etoiles', 'Le Dôme des étoiles ! D’ici, on regardait le ciel à travers l’eau. Maître Hippolyte cherche sa lumière.')],
    halle: ['La Halle aux perles', accueil('halle', 'La Halle aux perles ! Le plus grand marché sous la mer. Homardin a perdu le fil de ses comptes.')],
    ecluses: ['Les Écluses', accueil('ecluses', 'Les Écluses ! C’est ici que l’eau entre et sort de la cité. Écume, la dauphine, ne sait plus où donner de la nageoire.')],
    beffroi: ['Le Beffroi', () => { const n = Mer.reveils(); return n < 4 ? `Mon beffroi, et mon trône. La Grande Cloche dort encore : il me faut les quatre cloches de quartier. Nous en avons ${n}.` : !FAIT('beffroi') ? 'Les quatre cloches sonnent ! Retrouve maintenant le nom de la Grande Cloche, sur les plaques.' : 'Brise les quatre chaînes avec le grand treuil, à droite !'; }],
    epave: ['L’Épave', () => 'Un vieux galion… Octavie, la pieuvre, garde un coffre fermé par six serrures rondes. Rondes comme des perles.']
  };
  const conseilMer = () => { const n = Mer.reveils(), p = Mer.nbPerles(); return n === 4 ? 'Les quatre cloches sonnent ! Cap sur le Beffroi, au centre de la cité.' : n ? `${n} cloche${s_(n)} sur 4. ${['', 'La cité s’éclaire un peu.', 'On y voit déjà mieux !', 'Plus qu’un quartier à réveiller.'][n]}${p && p < 6 ? ` Perles : ${p} sur 6.` : ''}` : 'Quatre quartiers dorment : les Archives, la Halle, les Écluses et le Dôme. Choisis ton cap !'; };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const Z = o => ({ mer: () => E.aller('mer'), ...o });
  const coffre = async () => {
    if (FAIT('tresor')) return dit('Le coffre est vide. Il reste un peu de sable et un ticket de caisse en or.')();
    const n = Mer.nbPerles(); if (n < 6) { U.sound('bad'); return E.dire(`Six serrures rondes… Il faut six perles chantantes, cachées dans la mer. Tu en as ${n}.`); }
    E.marquer('tresor'); E.etat().objets.push('sceptre'); E.dessiner(); await E.cine({ id: 'coffre' }); E.dire('Les six perles chantent et le coffre s’ouvre : le trident du roi ! Rapporte-le à Pince Ier, au Beffroi.'); E.noter('sceptre', 'Le trident du roi', '<p>Trouvé dans l’épave. À rendre à Sa Majesté, au Beffroi.</p>');
  };
  const trone = () => { if (E.a('sceptre') && !FAIT('sceptre')) { E.marquer('sceptre'); E.bruitage('cloche2'); E.dessiner(); E.regagner(120); return E.dire('Mon trident ! Mille ans que je me grattais le dos avec une fourchette. Tiens, je retiens la marée : deux minutes de plus pour toi !'); } dit(() => FAIT('sceptre') ? 'Je te nomme chevalier de l’Ordre de la Pince. C’est très rare. Enfin, depuis mille ans, oui.' : LIEUX.beffroi[1]() + ' Et si tu croisais mon trident dans une épave…')(); };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/6e/ch${String(num).padStart(2, '0')}` });

  E.demarrer({
    id: '6e-p1', titre: 'Le Réveil de la cité d’Ys', sur: 'Escape game de maths · 6e, période 1', minutes: 30, depart: 'mer', retour: '../../index.html#/6e',
    mots: { equipe: 'Nom d’équipage', exemple: 'Les Bigorneaux', numero: 'Numéro de plongée', partie: 'Plongée', commencer: 'Embarquer', reprendre: 'Reprendre la plongée', nouvelle: 'Nouvelle plongée', fin: 'réussie', jauge: 'Marée', reserve: 'Temps avant la grande marée', secours: 'Sursis', apres: 'grande marée dépassée', carnet: 'Journal de bord', but: 'Mission', bientot: 'La grande marée arrive dans 5 minutes ! Les rappels de cours sont gratuits.', vide: 'La grande marée est là ! Je tiens la cité de mes deux pinces. Continue, mais fais vite !' },
    histoire: ['Une vieille légende bretonne raconte que la cité d’Ys a disparu sous les vagues. Elle n’est pas détruite : elle dort.', 'À bord de ton sous-marin, explore la mer et réveille les quatre quartiers. Quand leurs cloches sonneront, la cité pourra remonter. Il reste 30 minutes avant la grande marée !'],
    affiche: E.affiche, guide: { nom: 'Sa Majesté Pince Ier', img: IMG.roi }, pieces: [], piste: bandeau, enigmes: ENIGMES, fond, outils: [{ nom: 'Sonar', f: Mer.sonar }, { nom: 'Cours', f: cours }],
    objectif: () => `Réveiller les quatre quartiers (trois énigmes chacun), puis le Beffroi. Cloches : ${Mer.reveils()} sur 4. ${Object.keys(Q).filter(q => E.vu(q) && reste(q).length).map(q => `${NOMS[q]} : encore ${reste(q).length}.`).join(' ')} Perles chantantes : ${Mer.nbPerles()} sur 6. Fiches : ${nbF()} sur ${TF}.`,
    lignes: () => [['Perles chantantes', `${Mer.nbPerles()} sur 6`], ['Fiches trouvées', `${nbF()} sur ${TF}`], ['Trident du roi', FAIT('sceptre') ? 'rendu' : 'perdu en mer']],
    parcours: `<p>L’élève pilote un sous-marin. Après la plongée, les quatre quartiers se font dans n’importe quel ordre, avec trois énigmes chacun : les Archives (nombres entiers), le Dôme des étoiles (points et droites), la Halle aux perles (multiples et diviseurs), les Écluses (parallèles et perpendiculaires). Les quatre cloches ouvrent le Beffroi, au centre. Facultatif : ${TF} fiches, et six perles cachées dans la mer, à porter à l’épave, au fond à droite, puis au roi.</p>`,
    lieux: Object.fromEntries(Object.keys(LIEUX).map(l => [l, { nom: LIEUX[l][0], parole: LIEUX[l][1], decor: l === 'mer' ? Mer.decor : () => E.DECORS[l]() }])),
    zones: {
      mer: { plongee: O('plongee'), ...Object.fromEntries(['archives', 'halle', 'beffroi', 'ecluses', 'etoiles', 'epave'].map(q => [q, () => Mer.accoster(q)])), ...Object.fromEntries([0, 1, 2, 3, 4, 5].map(i => ['p' + i, () => Mer.vers(i)])) },
      archives: Z({ registre: O('registre'), boulier: O('boulier'), rois: O('rois'), lyre: jouer('lyre'), tortue: dit(() => `Dame Cistude : « J’ai 140 ans, je compte lentement, mais juste. ${conseilLieu('archives')} »`), 't-hypatie': fiche('hypatie'), 't-verne': fiche('verne') }),
      etoiles: Z({ figure: O('figure'), faisceaux: O('faisceaux'), alignes: O('alignes'), hippo: dit(() => `Maître Hippolyte : « Je dors debout, c’est pratique pour un astronome. ${conseilLieu('etoiles')} »`), 't-rose': fiche('rose'), 't-anticythere': fiche('anticythere') }),
      halle: Z({ nacelles: O('nacelles'), filets: O('filets'), collier: O('collier'), homard: dit(() => `Homardin : « Chez moi, tout est frais, surtout l’eau ! ${conseilLieu('halle')} »`), 't-nautile': fiche('nautile'), 't-archimede': fiche('archimede') }),
      ecluses: Z({ plan: O('plan'), pont: O('pont'), lois: O('lois'), orgue: jouer('orgue'), dauphin: dit(() => `Écume : « Ki-ki-kiii ! Pardon, l’émotion. ${conseilLieu('ecluses')} »`), 't-orgue': fiche('orgue'), 't-scaphandre': fiche('scaphandre'), 't-porte': fiche('porte') }),
      beffroi: Z({ beffroi: O('beffroi'), chaines: O('chaines'), carillon: jouer('carillon'), trone, 't-cloches': fiche('cloches') }),
      epave: Z({ coffre, boite: jouer('boite'), pieuvre: dit(() => FAIT('tresor') ? 'Octavie : « Huit bras, et pas un seul pour m’aider à ranger ce coffre. »' : 'Octavie : « Six perles chantent dans la mer. Passe dessus avec ton sous-marin, elles te suivront. »'), 't-serpent': fiche('serpent'), 't-carte': fiche('carte'), 't-aurige': fiche('aurige') })
    },
    chapitres: [ch(1, 'Nombres entiers'), ch(2, 'Points et droites'), ch(3, 'Multiples et diviseurs'), ch(4, 'Parallèles et perpendiculaires')],
    rangs: [
      { si: b => b.reste > 480 && b.err <= 6 && !b.sol, nom: 'Légendes d’Ys', mot: 'la cité portera votre nom sur la grande place.' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Capitaines des profondeurs', mot: 'la cité est remontée avant la grande marée.' },
      { si: b => b.reste > 0, nom: 'Explorateurs des abysses', mot: 'la cité revoit le soleil, avec un peu d’aide.' },
      { si: () => true, nom: 'Sauveurs de dernière minute', mot: 'le roi a tenu la cité de ses deux pinces, et vous avez fini le travail.' }
    ]
  });
})(window.MJ);
