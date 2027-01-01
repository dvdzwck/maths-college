/* La Nuit des tableaux gris · 6e, période 4 (chapitres 13 à 16) : unités = ch. 13, symétrie axiale = ch. 14, fractions = ch. 15, aires et périmètres = ch. 16.
   Grisaille, le raton laveur, a lavé sept tableaux célèbres. L’élève est tombé dans la Grande Vague : il passe de tableau en tableau en repeignant des taches
   avec la bonne couleur (trouvée ou mélangée), leur rend leurs couleurs, puis sort dans la salle du musée pour un duel de peinture.
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg } = E, FAIT = E.fait, C = E.COUL, TAB = E.TABLEAUX, fr = E.fr, frac = U.frac;
  /* Bande-son faite pour ce jeu (outil sons-tableaux.py) : chaque tableau a sa musique, étouffée tant qu’il est gris, entière quand ses couleurs reviennent */
  E.bruits(Object.fromEntries(['porte', 'traversee', 'vagues', 'etiquettes', 'moisson', 'pousse', 'melange', 'etang', 'verse', 'cartes', 'jungle', 'fleurs', 'miroir', 'archet', 'encadre', 'rire', 'eponge', 'coasse', 'promenade', 'tictac'].map(n => [n === 'tictac' ? 'alerte' : n, `tableaux/${n}.mp3`])));
  E.familles({ pinceau: 'tableaux/f-pinceau.mp3', parquet: 'tableaux/f-parquet.mp3', cadre: 'tableaux/f-cadre.mp3' });
  E.fonds({
    vague: ['tableaux/fond-vague.mp3', 48.16, .3], 'gris-vague': ['tableaux/gris-vague.mp3', 48.16, .42], ble: ['tableaux/fond-ble.mp3', 30.24, .3], 'gris-ble': ['tableaux/gris-ble.mp3', 30.24, .42],
    nympheas: ['tableaux/fond-nympheas.mp3', 48, .32], 'gris-nympheas': ['tableaux/gris-nympheas.mp3', 48, .42], aiguiere: ['tableaux/fond-aiguiere.mp3', 25.92, .3], 'gris-aiguiere': ['tableaux/gris-aiguiere.mp3', 25.92, .42],
    cartes: ['tableaux/fond-cartes.mp3', 45.12, .28], 'gris-cartes': ['tableaux/gris-cartes.mp3', 45.12, .42], danse: ['tableaux/fond-danse.mp3', 35.52, .28], 'gris-danse': ['tableaux/gris-danse.mp3', 35.52, .42],
    lion: ['tableaux/fond-lion.mp3', 42.24, .28], 'gris-lion': ['tableaux/gris-lion.mp3', 42.24, .42], salle: ['tableaux/fond-salle.mp3', 32, .32], duel: ['tableaux/fond-duel.mp3', 20.8, .6]
  });
  /* L’élève peut écrire l’unité : « 1,5 L », « 20 mL », « 36 m² »… */
  const lireBrut = E.lire; E.lire = s => lireBrut(String(s || '').replace(/\s*(mm|cm|dm|dam|hm|km|m|mg|cg|dg|kg|hg|g|t|ml|cl|dl|hl|l|litres?|m[èe]tres?)(²|2)?\s*$/i, ''));
  const div = (html, cl = '') => h('div', { class: cl, html }), s_ = n => n > 1 ? 's' : '';
  const tx = (a, b, t, s = 26, c = '#fff', an = 'middle', plus = '') => `<text x="${a}" y="${b}" text-anchor="${an}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const seg = (a, b, c = '#ffe3a0', w = 4, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" ${plus}/>`;
  const nb = (label, o = {}) => champ({ label, large: 3, ...o });
  const verifier = (cs, vs) => { if (cs.some(c => !c.v.trim())) { E.dire('Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };
  const valider = (zone, cs, vs, texte, oui, non) => { const v = () => { const r = verifier(cs, vs); if (r) r.every(Boolean) ? oui() : non(r); }, b = bouton(texte, v); zone.append(b); E.entree(zone, v); return b; };
  /* Fraction à écrire : numérateur sur dénominateur ; toute écriture égale est acceptée */
  const champFrac = label => { const a = champ({ label: label + ', numérateur', large: 2 }), b = champ({ label: label + ', dénominateur', large: 2 }); return { el: h('span', { class: 'champ-frac' }, a.i, h('i', {}), b.i), vide: () => !a.v.trim() || !b.v.trim(), vaut: (n, d) => { const x = E.lire(a.v), y = E.lire(b.v); return x != null && !!y && Math.abs(x / y - n / d) < 1e-9; }, marque(ok) { a.marque(ok); b.marque(ok); } }; };
  const distincts = (R, n, a, b) => R.melange(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);
  const pgcd = (a, b) => b ? pgcd(b, a % b) : a, simple = (n, d) => { const g = pgcd(n, d); return d / g === 1 ? String(n / g) : frac(n / g, d / g); };
  /* Des lignes de choix : [intitulé, options, bonne réponse] */
  const choix = ({ zone, etat, garder, non }, lignes, bt, fin, aide) => {
    etat.c = etat.c || {}; const c = etat.c, g = h('div', { class: 'choix-lignes' });
    const Q = lignes.map(([t, opts], i) => { const b = opts.map(o => h('button', { class: 'tuile', type: 'button', html: o, onclick: () => { c[i] = o; U.sound('pop'); garder(); peindre(); } })); g.append(h('div', {}, h('span', { html: t }), h('div', { class: 'barre' }, ...b))); return b; });
    const peindre = () => Q.forEach((b, i) => b.forEach((e, j) => { e.classList.remove('faux'); e.setAttribute('aria-pressed', String(c[i] === lignes[i][1][j])); })); peindre();
    const go = bouton(bt, () => { if (lignes.some((_, i) => c[i] == null)) return E.dire('Il reste une ligne sans réponse.'); const f = lignes.map((l, i) => c[i] !== l[2] ? i : -1).filter(i => i >= 0); if (!f.length) return fin(() => { go.remove(); g.querySelectorAll('button').forEach(b => { b.disabled = true; }); }); f.forEach(i => { const k = lignes[i][1].indexOf(c[i]); Q[i][k].classList.add('faux'); Q[i][k].setAttribute('aria-pressed', 'false'); delete c[i]; }); garder(); non(`${f.length} réponse${s_(f.length)} à revoir. ${aide}`); });
    zone.append(g, go);
  };
  /* Après l’animation, la couleur reste : on redessine, et Camaïeu commente */
  const gain = (id, ...objets) => () => { E.attente = id; objets.forEach(E.prendre); };
  const suite = (id, t) => () => { E.attente = null; E.dessiner(); const l = E.etat().lieu; let m = t || ENIGMES.find(e => e.id === id).victoire; if (TAB[l] && E.fini(l)) { E.bruitage('rire'); m += E.nbFinis() === 7 ? ' Les sept tableaux sont sauvés ! Ouvre la galerie, le bouton qui brille : la sortie vers le musée est là.' : ` Tableau terminé ! Encore ${7 - E.nbFinis()} à sauver.` + (quitter(l) ? ' ' + ailleurs(l) : ''); } E.dire(m); };

  /* ---------- Figures ---------- */
  const FORMES = { carré: [4, '<path d="M-46-46H46V46H-46Z"/>'], rectangle: [2, '<path d="M-58-34H58V34H-58Z"/>'], losange: [2, '<path d="M0-56L36 0 0 56-36 0Z"/>'], 'triangle équilatéral': [3, '<path d="M0-52L52 38H-52Z"/>'], 'triangle isocèle': [1, '<path d="M0-58L30 46H-30Z"/>'], parallélogramme: [0, '<path d="M-26-34H62L26 34H-62Z"/>'], cercle: ['infini', '<circle r="48"/>'], cœur: [1, '<path d="M0 50C-76-4-48-56-16-46-4-42 0-32 0-26 0-32 4-42 16-46 48-56 76-4 0 50Z"/>'] };
  const forme = n => svg('-70 -66 140 132', `<g fill="#ffcf2e" stroke="#fff" stroke-width="4" stroke-linejoin="round">${FORMES[n][1]}</g>`, n, 'forme');

  const MESURES = [ // ordres de grandeur : [début, valeur, options, bonne unité, type]
    ['Le mont Fuji : altitude', '3 776', ['cm', 'm', 'km'], 'm', 'L'], ['Une barque : longueur', '12', ['cm', 'm', 'km'], 'm', 'L'], ['L’image que tu vois : largeur', '38', ['mm', 'cm', 'm'], 'cm', 'L'], ['Une goutte d’écume : largeur', '5', ['mm', 'm', 'km'], 'mm', 'L'],
    ['Un rameur : masse', '65', ['g', 'kg', 't'], 'kg', 'M'], ['Un poisson pêché : masse', '800', ['mg', 'g', 'kg'], 'g', 'M'], ['La barque chargée : masse', '2', ['g', 'kg', 't'], 't', 'M'],
    ['Une tasse de thé : contenance', '20', ['mL', 'cL', 'L'], 'cL', 'C'], ['Un seau : contenance', '10', ['mL', 'cL', 'L'], 'L', 'C'], ['Une petite cuillère : contenance', '5', ['mL', 'cL', 'L'], 'mL', 'C']];
  const kg = (v, u) => u === 'kg' ? `${fr(v)} kg` : `${U.dec(v * 1000)} g`;
  const RECT = [[6, 4], [8, 3], [5, 4], [6, 2], [6, 3], [5, 3], [7, 4], [9, 2], [6, 5], [8, 2]];
  const PAIRES = [ // bataille de fractions : [gauche, droite, pourquoi]
    [[3, 7], [5, 7], 'Même dénominateur : on compare 3 et 5.'], [[7, 9], [4, 9], 'Même dénominateur : on compare 7 et 4.'], [[5, 8], [7, 8], 'Même dénominateur : on compare 5 et 7.'],
    [[9, 10], [6, 5], '9/10 est plus petit que 1, 6/5 est plus grand que 1.'], [[7, 4], [5, 6], '7/4 est plus grand que 1, 5/6 est plus petit que 1.'], [[2, 3], [9, 8], '2/3 est plus petit que 1, 9/8 est plus grand que 1.'],
    [[1, 2], [3, 4], '1/2 = 2/4, et 2 quarts, c’est moins que 3 quarts.'], [[3, 4], [5, 8], '3/4 = 6/8, et 6 huitièmes, c’est plus que 5 huitièmes.'], [[2, 3], [5, 6], '2/3 = 4/6, et 4 sixièmes, c’est moins que 5 sixièmes.'], [[3, 5], [7, 10], '3/5 = 6/10, et 6 dixièmes, c’est moins que 7 dixièmes.'],
    [[1, 2], [4, 8], '1/2 = 4/8 : on a multiplié en haut et en bas par 4.'], [[2, 3], [6, 9], '2/3 = 6/9 : on a multiplié en haut et en bas par 3.'], [[3, 4], [9, 12], '3/4 = 9/12 : on a multiplié en haut et en bas par 3.'], [[10, 15], [2, 3], '10/15 = 2/3 : on a divisé en haut et en bas par 5.'], [[4, 5], [8, 10], '4/5 = 8/10 : on a multiplié en haut et en bas par 2.']];
  const R1 = {
    unites: '<p>Pour passer à une unité <b>plus petite</b>, on multiplie par 10, 100 ou 1 000. Pour passer à une unité <b>plus grande</b>, on divise.</p>',
    sym: '<p>A′ est le symétrique de A par rapport à une droite si cette droite coupe [AA′] <b>en son milieu</b> et à <b>angle droit</b> : même distance, de l’autre côté. Un point sur l’axe est son propre symétrique.</p>',
    aire: '<p><b>Périmètre</b> : la longueur du tour (en m, cm…). Rectangle : 2 × (longueur + largeur).</p><p><b>Aire</b> : la place à l’intérieur (en m², cm²…). Rectangle : longueur × largeur.</p>'
  };

  const ENIGMES = [
    /* ================= La Grande Vague ================= */
    {
      id: 'etiquettes', ch: 13, titre: 'Les étiquettes effacées', partie: 'Choisir une unité',
      tirage: R => R.melange([...['L', 'M', 'C'].flatMap(t => R.melange(MESURES.map((m, i) => i).filter(i => MESURES[i][4] === t)).slice(0, t === 'C' ? 1 : 2))]),
      consigne: 'Grisaille a lavé les unités sur les étiquettes du tableau ! Redonne à chaque mesure l’unité qui convient.',
      rendu(ctx) { choix(ctx, ctx.d.map(i => { const [t, v, o, b] = MESURES[i]; return [`${t} : <b>${v} …</b>`, o, b]; }), 'Recoller les étiquettes', () => ctx.ok('Toutes les étiquettes sont justes : le mont Fuji reprend ses couleurs !'), 'Compare avec un objet que tu connais.'); },
      rappel: '<p><b>Repères.</b> Longueurs : épaisseur d’une pièce, 2 mm ; largeur d’un doigt, 1 cm ; hauteur d’une porte, 2 m.</p><p>Masses : un trombone, 1 g ; un litre d’eau, 1 kg ; une voiture, 1 t. Contenances : une petite cuillère, 5 mL ; un verre, 20 cL ; un seau, 10 L.</p>',
      pouce: () => '<p>Essaie chaque unité dans ta tête : un rameur de 65 g serait plus léger qu’une pomme, et un rameur de 65 t plus lourd que dix éléphants !</p>',
      solution: d => `<p>${d.map(i => `${MESURES[i][0]} : ${MESURES[i][1]} <b>${MESURES[i][3]}</b>`).join('<br>')}</p>`,
      gain: gain('etiquettes'), suite: suite('etiquettes'), victoire: 'Les étiquettes sont justes. Maintenant, aidons les pêcheurs à ranger leurs caisses !', apres: 'Le mont Fuji mesure 3 776 m. C’est écrit, et c’est juste !'
    },
    {
      id: 'barques', ch: 13, titre: 'Les trois barques', partie: 'Convertir des masses',
      besoin: () => FAIT('etiquettes') ? null : 'Les caisses ont des masses, mais les étiquettes sont effacées. Commence par celles du mont Fuji.',
      tirage: R => { const P = R.melange([[4, 6], [7, 3], [2, 8], [9, 1]]).slice(0, 3); return { k: R.melange(P.flatMap(([a, b], i) => i % 2 ? [[a, 'g'], [b, 'kg']] : [[a, 'kg'], [b, 'g']])), P }; },
      consigne: 'Chaque barque doit porter exactement 10 kg, avec deux caisses. Touche une caisse, puis la barque où la poser. Pour t’aider : 1 kg = 1 000 g.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.b = etat.b || d.k.map(() => -1); let main = null; const quai = h('div', { class: 'quai' }), bar = h('div', { class: 'barques' });
        const cs = (i, dans) => h('button', { class: 'tuile caisse', type: 'button', 'aria-pressed': String(main === i), onclick: e => { e.stopPropagation(); if (dans) { etat.b[i] = -1; main = null; } else main = main === i ? null : i; U.sound('pop'); garder(); peindre(); } }, kg(...d.k[i]));
        const poser = j => { if (main == null) return E.dire('Touche d’abord une caisse sur le quai.'); if (etat.b.filter(x => x === j).length > 1) return E.dire('Cette barque a déjà deux caisses. Touche une caisse pour la retirer.'); etat.b[main] = j; main = null; U.sound('pop'); garder(); peindre(); };
        const peindre = (faux = []) => { quai.replaceChildren(...d.k.map((_, i) => i).filter(i => etat.b[i] < 0).map(i => cs(i)), etat.b.every(x => x >= 0) ? h('span', { class: 'etapes' }, 'Le quai est vide. Vérifie les barques !') : ''); bar.replaceChildren(...[0, 1, 2].map(j => h('div', { class: 'barque' + (faux.includes(j) ? ' faux' : '') }, h('div', { class: 'pont' }, ...d.k.map((_, i) => i).filter(i => etat.b[i] === j).map(i => cs(i, true))), h('button', { class: 'coque', type: 'button', onclick: () => poser(j) }, `Barque ${j + 1}`)))); E.typo(zone); };
        zone.append(quai, bar, bouton('Prendre la mer', () => { if (etat.b.some(x => x < 0)) return E.dire('Il reste des caisses sur le quai.'); const f = [0, 1, 2].filter(j => Math.abs(d.k.reduce((s, [v], i) => s + (etat.b[i] === j ? v : 0), 0) - 10) > 1e-9); if (!f.length) return ok('10 kg partout : les barques filent sous la vague !'); peindre(f); non(`${f.length} barque${s_(f.length)} mal chargée${s_(f.length)}. Écris toutes les masses en kg.`); })); peindre();
      },
      rappel: '<p>1 kg = 1 000 g. Pour ajouter des masses, on les écrit d’abord <b>dans la même unité</b>.</p><p>Exemple : 5 000 g = 5 kg.</p>',
      pouce: d => `<p>En kg, les caisses pèsent : ${d.k.map(([v]) => fr(v)).join(' ; ')}. Cherche les paires qui font 10.</p>`,
      solution: d => `<p>${d.P.map(([a, b]) => `${[a, b].map(v => kg(...d.k.find(k => k[0] === v))).join(' et ')} : ${fr(a)} + ${fr(b)} = <b>10 kg</b>`).join('<br>')}</p>`,
      gain: gain('barques', 'tube-bleu'), suite: suite('barques'), victoire: 'Hokusai te donne son tube de bleu ! Prends-le dans ta palette, puis touche la tache qui goutte en bleu, dans le ciel.', apres: 'Les barques sont bien chargées : elles passeront sous la vague.'
    },
    /* ================= Le Champ de blé ================= */
    {
      id: 'champ', ch: 16, titre: 'Le champ du peintre', partie: 'Périmètre et aire du rectangle et du carré',
      tirage: R => { const [L0, l] = R.un([[9, 6], [8, 5], [10, 7], [12, 5], [9, 4], [11, 6], [10, 4]]); return { L0, l, c: R.ent(4, 9) }; },
      consigne: d => `Le champ de blé est un rectangle de ${d.L0} m sur ${d.l} m. À côté, le potager est un carré\u00a0: il faut ${4 * d.c} m de corde pour en faire le tour.`,
      rendu({ d, zone, ok, non }) {
        const k = 22, w = d.L0 * k, hh = d.l * k, c = d.c * 15, y = 30;
        zone.append(div(svg(`0 0 ${w + c + 190} ${Math.max(hh, c) + 80}`, `<rect x="40" y="${y}" width="${w}" height="${hh}" fill="#d9a520" stroke="#fff2c4" stroke-width="5"/>` + Array.from({ length: d.L0 * 2 - 1 }, (_, i) => `<path d="M${52 + i * 11} ${y + 12 + i * 37 % (hh - 34)}q4 9 0 18" stroke="#8a5f0c" stroke-width="3" fill="none"/>`).join('') + tx(40 + w / 2, y + hh + 32, d.L0 + ' m', 25) + tx(40 + w + 34, y + hh / 2 + 8, d.l + ' m', 25) + `<rect x="${w + 130}" y="${y}" width="${c}" height="${c}" fill="#4f8f3d" stroke="#d9f2b8" stroke-width="5"/>` + tx(w + 130 + c / 2, y + c / 2 + 12, '?', 36) + tx(w + 130 + c / 2, y + c + 32, `tour : ${4 * d.c} m`, 23), 'Un champ rectangulaire et un potager carré'), 'figure'));
        const q = [nb('Périmètre du champ', { unite: 'm' }), nb('Aire du champ', { unite: 'm²' }), nb('Côté du carré', { unite: 'm' }), nb('Aire du carré', { unite: 'm²' })], li = (t, c) => h('p', {}, h('span', {}, t), c.el);
        zone.append(h('div', { class: 'questions' }, li('Corde pour faire le tour du champ :', q[0]), li('Surface de blé à moissonner :', q[1]), li('Côté du potager :', q[2]), li('Aire du potager :', q[3])));
        valider(zone, q, [2 * (d.L0 + d.l), d.L0 * d.l, d.c, d.c * d.c], 'Lancer la moisson', () => ok('Tout est juste. Le blé redevient doré !'), r => non(!r[0] ? 'Le tour du rectangle : n’oublie aucun des quatre côtés.' : !r[1] ? 'Aire du rectangle : longueur × largeur.' : !r[2] ? 'Le carré a quatre côtés égaux : partage le tour en 4.' : 'Aire du carré : côté × côté.'));
      },
      rappel: R1.aire + '<p>Carré de côté c : périmètre 4 × c, aire c × c.</p>',
      pouce: d => `<p>Champ : tour = 2 × (${d.L0} + ${d.l}), surface = ${d.L0} × ${d.l}. Potager : côté = ${4 * d.c} ÷ 4.</p>`,
      solution: d => `<p>Champ : périmètre <b>${2 * (d.L0 + d.l)} m</b>, aire <b>${d.L0 * d.l} m²</b>. Potager : côté <b>${d.c} m</b>, aire <b>${d.c * d.c} m²</b>.</p>`,
      gain: () => { E.attente = 'champ'; if (FAIT('cypres')) E.prendre('tube-jaune'); }, suite: () => suite('champ', FAIT('cypres') ? T_JAUNE : null)(), victoire: 'Le blé est doré ! Les cyprès, eux, sont encore tout gris.', apres: 'Le champ est mesuré et moissonné.'
    },
    {
      id: 'cypres', ch: 13, titre: 'Du plus petit au plus grand', partie: 'Comparer des longueurs',
      tirage: R => { const b = R.ent(5, 8); return R.melange([[b, 0], [b + R.ent(1, 3) / 10, 2], [b + R.ent(5, 8) / 10, 1], [b + 1, 0]]); },
      consigne: 'Grisaille a repeint tous les cyprès à la même taille. Touche-les du plus petit au plus grand pour qu’ils reprennent leur vraie hauteur. Pour t’aider : 1 m = 10 dm = 100 cm.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.o = etat.o || []; const g = h('div', { class: 'cypres' }), rang = d.map((_, i) => i).sort((a, b) => d[a][0] - d[b][0]);
        const peindre = () => { g.replaceChildren(...d.map((v, i) => { const p = etat.o.indexOf(i), H = p < 0 ? 120 : 88 + p * 34; return h('button', { class: 'cypres-un' + (p >= 0 ? ' pris' : ''), type: 'button', 'aria-label': `Cyprès de ${haut(v)}${p >= 0 ? ', place ' + (p + 1) : ''}`, onclick: () => { if (p >= 0) return; if (rang[etat.o.length] !== i) return non('Il y a un cyprès plus petit. Écris toutes les hauteurs en cm.'); etat.o.push(i); U.sound('pop'); garder(); peindre(); if (etat.o.length === 4) ok('Dans l’ordre ! Les cyprès reprennent leur taille et leur vert profond.'); } }, div(svg(`0 0 90 200`, `<path d="M45 ${196 - H}C62 ${196 - H * .6} 74 ${196 - H * .3} 62 190H28C16 ${196 - H * .3} 28 ${196 - H * .6} 45 ${196 - H}Z" fill="${p < 0 ? '#7b817e' : '#1f5a35'}" stroke="${p < 0 ? '#c8ccca' : '#9be08a'}" stroke-width="3"/><path d="M45 ${210 - H}q-8 40 0 ${H - 40}M38 ${226 - H}q-8 40 2 ${H * .5}M54 ${226 - H}q8 40-2 ${H * .5}" stroke="${p < 0 ? '#5f6562' : '#3c8a4a'}" stroke-width="3" fill="none"/>`)), h('b', {}, haut(v))); })); E.typo(g); };
        zone.append(g); peindre();
      },
      rappel: R1.unites + '<p>1 m = 10 dm = 100 cm = 1 000 mm. Pour comparer des longueurs, on les écrit <b>dans la même unité</b>.</p>',
      pouce: d => `<p>En cm : ${d.map(v => `${haut(v)} = ${Math.round(v[0] * 100)} cm`).join(' ; ')}.</p>`,
      solution: d => `<p>${d.slice().sort((a, b) => a[0] - b[0]).map(haut).join(' &lt; ')}</p>`,
      gain: () => { E.attente = 'cypres'; if (FAIT('champ')) E.prendre('tube-jaune'); }, suite: () => suite('cypres', FAIT('champ') ? T_JAUNE : null)(), victoire: 'Les cyprès ont retrouvé leur taille. Il reste le champ de blé à mesurer.', apres: 'Les cyprès se balancent, chacun à sa taille.'
    },
    /* ================= Les mélanges ================= */
    {
      id: 'vert', ch: 15, titre: 'Mélange : le vert', partie: 'Fraction d’une quantité',
      tirage: R => { const [a, b] = R.un([[2, 3], [3, 4], [1, 4], [2, 5], [3, 5], [1, 3]]); return { a, b, q: b * R.ent(3, b === 5 ? 6 : 9) }; },
      consigne: d => h('span', { html: `Recette du vert des feuillages : ${frac(d.a, d.b)} de jaune, et le reste en bleu. Prépare <b>${d.q} mL</b> de vert.` }),
      rendu({ d, zone, ok, non }) {
        const w = 420 / d.b, j = nb('Jaune', { unite: 'mL' }), b = nb('Bleu', { unite: 'mL' });
        zone.append(div(svg('0 0 460 120', Array.from({ length: d.b }, (_, i) => `<rect x="${20 + i * w}" y="20" width="${w}" height="56" fill="${i < d.a ? C.jaune : C.bleu}" stroke="#1b1420" stroke-width="3"/>`).join('') + seg([20, 92], [440, 92], '#fff', 3) + tx(230, 117, `${d.q} mL en tout`, 22), `Une bande partagée en ${d.b} parts égales, ${d.a} en jaune`), 'figure'), h('div', { class: 'ligne' }, 'Jaune :', j.el, 'Bleu :', b.el));
        valider(zone, [j, b], [d.q / d.b * d.a, d.q - d.q / d.b * d.a], 'Mélanger', () => ok('Un beau vert de printemps !'), r => non(!r[0] ? `Partage d’abord ${d.q} en ${d.b} parts égales.` : `Le bleu, c’est le reste : les deux font ${d.q} mL.`));
      },
      rappel: `<p>Prendre ${frac(2, 3)} de 12 : on partage 12 en 3 parts égales (12 ÷ 3 = 4), puis on en prend 2 (2 × 4 = 8).</p>`,
      pouce: d => `<p>Une part : ${d.q} ÷ ${d.b} = ${d.q / d.b} mL. Il y a ${d.a} part${s_(d.a)} de jaune.</p>`,
      solution: d => `<p>Jaune : ${d.q} ÷ ${d.b} × ${d.a} = <b>${d.q / d.b * d.a} mL</b>. Bleu : ${d.q} − ${d.q / d.b * d.a} = <b>${d.q - d.q / d.b * d.a} mL</b>.</p>`,
      gain: () => E.prendre('tube-vert'), victoire: 'Tu as du vert ! Touche le tube vert, puis la tache qui goutte en vert.', apres: 'Le vert est déjà dans ta palette.'
    },
    {
      id: 'orange', ch: 15, titre: 'Mélange : l’orange', partie: 'Additionner des fractions',
      tirage: R => { const [b, n, a, c] = R.un([[2, 8, 1, 3], [4, 8, 1, 3], [4, 8, 1, 5], [5, 10, 2, 3], [3, 6, 1, 1], [2, 10, 1, 3], [4, 12, 1, 5], [3, 9, 1, 4]]); return { b, n, a, c }; },
      consigne: d => h('span', { html: `Dans le pot, verse ${frac(d.a, d.b)} de rouge et ${frac(d.c, d.n)} de jaune. On complète avec de l’huile pour remplir le pot.` }),
      rendu({ d, zone, ok, non }) {
        const k = d.n / d.b, s = d.a * k + d.c, H = 190 / d.n, p = champFrac('Peinture'), r = champFrac('Huile');
        zone.append(div(svg('0 0 300 250', `<path d="M70 26V226q0 12 14 12H216q14 0 14-12V26" fill="#ffffff14" stroke="#fff" stroke-width="5"/>` + `<rect x="73" y="${236 - d.a * k * H}" width="154" height="${d.a * k * H}" fill="${C.rouge}"/><rect x="73" y="${236 - s * H}" width="154" height="${d.c * H}" fill="${C.jaune}"/>` + Array.from({ length: d.n }, (_, i) => seg([73, 236 - i * H], [i % k ? 92 : 112, 236 - i * H], '#fff', 2.5)).join('') + tx(268, 60, 'huile ?', 20) + tx(36, 240 - d.a * k * H / 2, 'rouge', 20), `Un pot gradué en ${d.n} parts : rouge, jaune, puis huile`), 'figure moyenne'));
        zone.append(h('div', { class: 'questions' }, h('p', { class: 'grand' }, h('span', { html: `Peinture : ${frac(d.a, d.b)} + ${frac(d.c, d.n)} =` }), p.el), h('p', { class: 'grand' }, h('span', { html: 'Huile : 1 − … =' }), r.el)));
        const v = () => { if (p.vide() || r.vide()) return E.dire('Il reste une case vide.'); const x = p.vaut(s, d.n), y = r.vaut(d.n - s, d.n); p.marque(x); r.marque(y); x && y ? ok('Le pot est plein, et l’orange est éclatant !') : non(!x ? `Écris d’abord ${d.a}/${d.b} avec le dénominateur ${d.n}.` : 'Le pot entier, c’est 1. Enlève la part de peinture.'); };
        zone.append(bouton('Mélanger', v)); E.entree(zone, v);
      },
      rappel: `<p>Pour additionner des fractions, il faut <b>le même dénominateur</b> : ${frac(1, 2)} + ${frac(1, 4)} = ${frac(2, 4)} + ${frac(1, 4)} = ${frac(3, 4)}.</p><p>1 = ${frac(4, 4)}, donc 1 − ${frac(3, 4)} = ${frac(1, 4)}.</p>`,
      pouce: d => `<p>${frac(d.a, d.b)} = ${frac(d.a * d.n / d.b, d.n)}. Ajoute ensuite les numérateurs.</p>`,
      solution: d => { const s = d.a * d.n / d.b + d.c; return `<p>Peinture : ${frac(d.a * d.n / d.b, d.n)} + ${frac(d.c, d.n)} = <b>${frac(s, d.n)}</b>. Huile : 1 − ${frac(s, d.n)} = <b>${frac(d.n - s, d.n)}</b>.</p>`; },
      gain: () => E.prendre('tube-orange'), victoire: 'Tu as de l’orange ! Il y a une tache orange chez les joueurs de cartes.', apres: 'L’orange est déjà dans ta palette.'
    },
    {
      id: 'rose', ch: 15, titre: 'Mélange : le rose', partie: 'Multiplier une fraction par un entier',
      tirage: R => { const [a, b, n] = R.un([[1, 2, 5], [1, 2, 3], [1, 2, 7], [1, 4, 6], [1, 4, 2], [3, 4, 2], [3, 2, 3]]); return { a, b, n }; },
      consigne: d => h('span', { html: `Pour peindre un tutu, il faut ${frac(d.a, d.b)} L de rose. La classe a <b>${d.n} danseuses</b>.` }),
      rendu({ d, zone, ok, non }) {
        const t = x => `<g transform="translate(${x} 20)"><path d="M0 40C-8 20-8 8 0 4 8 8 8 20 0 40Z" fill="#fff"/><path d="M0 34Q-46 52-40 74Q-20 66-12 76Q0 66 12 76Q22 66 40 74Q46 52 0 34Z" fill="#ffc3d4" stroke="#fff" stroke-width="3"/></g>`, f = champFrac('Quantité totale'), c = nb('Nombre décimal', { unite: 'L' });
        zone.append(div(svg(`0 0 ${d.n * 92 + 10} 110`, Array.from({ length: d.n }, (_, i) => t(50 + i * 92)).join(''), `${d.n} tutus`), 'figure'), h('div', { class: 'questions' }, h('p', { class: 'grand' }, h('span', { html: `${d.n} × ${frac(d.a, d.b)} =` }), f.el, h('span', {}, '='), c.el), h('p', { class: 'etapes' }, 'Écris une fraction, puis un nombre à virgule (ou un entier).')));
        const v = () => { if (f.vide() || !c.v.trim()) return E.dire('Il reste une case vide.'); const x = f.vaut(d.n * d.a, d.b), y = E.egal(c.v, d.n * d.a / d.b); f.marque(x); c.marque(y); x && y ? ok('Juste ce qu’il faut de rose pour toute la classe !') : non(!x ? 'On multiplie seulement le numérateur par l’entier.' : `Fais la division : ${d.n * d.a} ÷ ${d.b}.`); };
        zone.append(bouton('Mélanger', v)); E.entree(zone, v);
      },
      rappel: `<p>On multiplie le numérateur par l’entier : 3 × ${frac(2, 7)} = ${frac(6, 7)}.</p><p>Une fraction est un quotient : ${frac(3, 2)} = 3 ÷ 2 = 1,5. À savoir : ${frac(1, 2)} = 0,5 ; ${frac(1, 4)} = 0,25 ; ${frac(3, 4)} = 0,75.</p>`,
      pouce: d => `<p>${d.n} × ${d.a} = ${d.n * d.a}, et le dénominateur reste ${d.b}.</p>`,
      solution: d => `<p>${d.n} × ${frac(d.a, d.b)} = <b>${frac(d.n * d.a, d.b)}</b> = <b>${fr(d.n * d.a / d.b)} L</b>.</p>`,
      gain: () => E.prendre('tube-rose'), victoire: 'Tu as du rose ! La tache rose est chez la femme à l’aiguière.', apres: 'Le rose est déjà dans ta palette.'
    },
    /* ================= Le Pont japonais ================= */
    {
      id: 'etang', ch: 14, titre: 'Le miroir de l’étang', partie: 'Symétrique d’un point',
      tirage: R => { const x = distincts(R, 5, 1, 9), y = R.melange([0, 1, 2, 3, R.ent(1, 3)]); return x.map((a, i) => [a, y[i]]); },
      consigne: 'La ligne blanche est le bord de l’eau : c’est un axe de symétrie. Touche les croisements où doivent apparaître les reflets des cinq fleurs.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.r = etat.r || []; const k = 52, X = a => 20 + a * k, Y = b => 196 - b * k, fig = div('', 'figure grille');
        const fleur = (a, b, c, o = 1) => `<g transform="translate(${X(a)} ${Y(b)}) scale(1 ${b < 0 ? -1 : 1})" opacity="${o}"><ellipse cy="6" rx="19" ry="8" fill="#2f7a4a" stroke="#0d2b1a" stroke-width="2"/>${[-50, -25, 0, 25, 50].map(r => `<ellipse cy="-9" rx="5.5" ry="12" fill="${c}" stroke="#7a2c4c" stroke-width="1.3" transform="rotate(${r})"/>`).join('')}</g>`;
        const peindre = (faux = []) => { fig.innerHTML = svg('0 0 560 392', `<rect width="560" height="196" rx="10" fill="#27452f"/><rect y="196" width="560" height="196" rx="10" fill="#1f4c5e"/>` + Array.from({ length: 11 }, (_, i) => seg([X(i), 20], [X(i), 372], '#ffffff2e', 1.5)).join('') + Array.from({ length: 7 }, (_, i) => seg([20, Y(i - 3)], [540, Y(i - 3)], '#ffffff2e', 1.5)).join('') + seg([6, 196], [554, 196], '#fff', 5) + d.map(([a, b]) => fleur(a, b, '#ffd0de')).join('') + etat.r.map(([a, b]) => fleur(a, b || -0.001, faux.some(f => f[0] === a && f[1] === b) ? '#ff5a4a' : '#9fd8ff', .95)).join('') + Array.from({ length: 9 }, (_, i) => [0, -1, -2, -3].map(b => `<circle class="croix" data-p="${i + 1},${b}" tabindex="0" role="button" aria-label="Colonne ${i + 1}, ${b ? -b + ' sous l’eau' : 'sur le bord de l’eau'}" cx="${X(i + 1)}" cy="${Y(b)}" r="24" fill="transparent"/>`).join('')).join(''), 'Étang quadrillé, avec cinq fleurs au-dessus de l’axe'); };
        const poser = e => { const c = e.target.closest('.croix'); if (!c) return; const [a, b] = c.dataset.p.split(',').map(Number), i = etat.r.findIndex(r => r[0] === a && r[1] === b); i < 0 ? etat.r.push([a, b]) : etat.r.splice(i, 1); U.sound('pop'); garder(); peindre(); const n = fig.querySelector(`[data-p="${a},${b}"]`); if (e.type === 'keydown') n.focus(); };
        fig.addEventListener('click', poser); fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poser(e); } });
        zone.append(fig, h('p', { class: 'etapes' }, 'Attention : une fleur est posée juste sur l’axe. Où est son reflet ? Touche une deuxième fois pour enlever une fleur.'), bouton('Regarder dans l’eau', () => { if (etat.r.length < 5) return E.dire(`Il faut cinq reflets. Tu en as placé ${etat.r.length}.`); const faux = etat.r.filter(([a, b]) => !d.some(f => f[0] === a && f[1] === (-b || 0))); if (!faux.length && etat.r.length === 5) return ok('Chaque fleur a son reflet, exactement en face !'); peindre(faux); non('Les reflets rouges sont mal placés : compte les carreaux jusqu’à l’axe, puis autant de l’autre côté.'); })); peindre();
      },
      rappel: R1.sym, pouce: d => `<p>Une fleur à 2 carreaux au-dessus de l’axe a son reflet à 2 carreaux en dessous, dans la même colonne. Celle qui est sur l’axe ne bouge pas.</p>`,
      solution: d => `<p>${d.slice().sort((a, b) => a[0] - b[0]).map(([a, b]) => `colonne ${a} : ${b ? `<b>${b} carreau${b > 1 ? 'x' : ''} sous l’axe</b>` : '<b>sur l’axe</b>'}`).join('<br>')}</p>`,
      gain: gain('etang'), suite: suite('etang'), victoire: 'L’étang est redevenu un miroir ! Deux taches s’ouvrent à toi : une bleue et une jaune. Choisis ton chemin.', apres: 'Chaque nénuphar a son reflet.'
    },
    /* ================= La Femme à l’aiguière ================= */
    {
      id: 'aiguiere', ch: 13, titre: 'L’aiguière d’argent', partie: 'Convertir des contenances',
      tirage: R => { const [s, x] = R.un([[[50, 30, 20], [60, 90, 10]], [[60, 30, 10], [80, 50, 90]], [[40, 50, 10], [70, 80, 20]], [[70, 20, 10], [60, 50, 90]], [[20, 40, 40], [70, 90, 50]]]), u = R.melange([0, 1, 0]), w = R.melange([0, 1, 1]); return { s, v: R.melange([...s.map((c, i) => [c, u[i]]), ...x.map((c, i) => [c, w[i]])]) }; },
      consigne: 'L’aiguière doit contenir exactement 1 L d’eau. Choisis les récipients à verser. Pour t’aider : 1 L = 100 cL = 1 000 mL.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || []; const fig = div('', 'figure moyenne'), g = h('div', { class: 'verres' });
        const eau = n => { const H = Math.min(170, n / 100 * 140); fig.innerHTML = svg('0 0 300 236', `<path d="M92 40L70 26 104 24H200L196 200q-2 22-24 22H128q-22 0-24-22Z" fill="#ffffff12" stroke="#dfe6ec" stroke-width="5" stroke-linejoin="round"/><path d="M200 54q52 4 46 62t-48 52" fill="none" stroke="#dfe6ec" stroke-width="9" stroke-linecap="round"/>${H ? `<path d="M104 ${218 - H}H197L195 200q-2 19-23 19H128q-20 0-22-19Z" fill="#6fb9ee" opacity=".85"/>` : ''}${n > 100 ? '<path d="M70 26q-30 60-22 170" stroke="#6fb9ee" stroke-width="12" fill="none" stroke-linecap="round"/>' : ''}${seg([104, 78], [198, 78], '#ffcf2e', 4, 'stroke-dasharray="9 8"')}${tx(150, 68, '1 L', 24, '#ffcf2e')}`, 'Une aiguière avec un repère à 1 litre'); };
        const peindre = () => g.replaceChildren(...d.v.map((v, i) => h('button', { class: 'tuile verre', type: 'button', 'aria-pressed': String(etat.p.includes(i)), onclick: () => { etat.p = etat.p.includes(i) ? etat.p.filter(x => x !== i) : [...etat.p, i]; eau(0); U.sound('pop'); garder(); peindre(); } }, cont(v, i)))), total = () => etat.p.reduce((s, i) => s + d.v[i][0], 0);
        zone.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, g, bouton('Verser', () => { if (!etat.p.length) return E.dire('Choisis au moins un récipient.'); const n = total(); eau(n); if (n === 100) return ok('Pile au repère ! Pas une goutte de trop.'); non(n > 100 ? 'Ça déborde ! Il y a trop d’eau.' : 'Il manque de l’eau pour arriver au repère.'); })))); peindre(); eau(0);
      },
      rappel: R1.unites + '<p class="c-big">1 L = 10 dL = 100 cL = 1 000 mL</p>',
      pouce: d => `<p>1 L = 100 cL. En cL, les récipients contiennent : ${d.v.map(v => v[0]).join(' ; ')}.</p>`,
      solution: d => { const r = d.s.slice(), v = d.v.filter(([c]) => { const k = r.indexOf(c); if (k < 0) return false; r.splice(k, 1); return true; }); return `<p>Une solution : ${v.map(w => `<b>${cont(w)}</b>`).join(' + ')}, soit ${v.map(w => w[0]).join(' + ')} = 100 cL = 1 L.</p>`; },
      gain: gain('aiguiere', 'tube-blanc'), suite: suite('aiguiere'), victoire: 'Vermeer te donne son blanc. Blanc et rouge, ça ferait du rose, non ?', apres: 'L’aiguière est remplie, pile à 1 L.'
    },
    /* ================= Les Joueurs de cartes ================= */
    {
      id: 'bataille', ch: 15, titre: 'La bataille de fractions', partie: 'Comparer des fractions, fractions égales',
      tirage: R => R.melange([R.un([0, 1, 2]), R.un([3, 4, 5]), ...R.melange([6, 7, 8, 9]).slice(0, 2), ...R.melange([10, 11, 12, 13, 14]).slice(0, 2)]).map(i => R.ent(0, 1) ? [PAIRES[i][1], PAIRES[i][0], PAIRES[i][2]] : PAIRES[i]),
      consigne: 'À chaque tour, la plus grande fraction gagne. Si les deux cartes valent le même nombre, il y a bataille. Gagne les six tours !',
      rendu({ d, zone, etat, ok, bien, non, garder }) {
        etat.t = etat.t || 0; const g = h('div', { class: 'tapis' }), info = h('p', { class: 'etapes' });
        const carte = (f, c, v, n) => h('button', { class: 'carte-jeu ' + c, type: 'button', 'aria-label': `${f[0]} sur ${f[1]} est la plus grande`, onclick: () => dire(v), html: `<small>${n}</small>${frac(f[0], f[1])}<small>${n}</small>` });
        const dire = v => { const [a, b, t] = d[etat.t], s = Math.sign(a[0] * b[1] - b[0] * a[1]); if (v !== s) return non(t); etat.t++; garder(); if (etat.t === 6) { g.replaceChildren(); info.textContent = ''; return ok('Six tours gagnés ! Le joueur au chapeau te salue.'); } bien(t); peindre(); };
        const peindre = () => { const [a, b] = d[etat.t]; info.textContent = `Tour ${etat.t + 1} sur 6`; g.replaceChildren(carte(a, 'r', 1, '♥'), h('button', { class: 'tuile egal', type: 'button', onclick: () => dire(0) }, '=', h('small', {}, 'bataille')), carte(b, 'n', -1, '♠')); };
        zone.append(info, g); peindre();
      },
      rappel: `<p><b>Même dénominateur</b> : la plus grande fraction a le plus grand numérateur. Sinon, on les écrit avec le même dénominateur : ${frac(2, 3)} = ${frac(4, 6)}.</p><p>Une fraction est plus grande que 1 si son numérateur est plus grand que son dénominateur.</p>`,
      pouce: () => `<p>Regarde d’abord si une carte dépasse 1. Sinon, multiplie en haut et en bas pour obtenir le même dénominateur.</p>`,
      solution: d => `<p>${d.map(([a, b]) => `${frac(...a)} ${['&lt;', '=', '&gt;'][Math.sign(a[0] * b[1] - b[0] * a[1]) + 1]} ${frac(...b)}`).join(' &nbsp; ; &nbsp; ')}</p>`,
      gain: gain('bataille', 'tube-rouge'), suite: suite('bataille'), victoire: 'Tu as gagné le tube de rouge ! Avec du jaune ou du blanc, il y a de beaux mélanges à faire.', apres: 'Les joueurs recomptent leurs points. Tu les as battus à plate couture.'
    },
    /* ================= La Classe de danse ================= */
    {
      id: 'miroir', ch: 14, titre: 'Le reflet de la danseuse', partie: 'Figures symétriques et propriétés',
      tirage: R => ({ o: R.melange([0, 1, 2, 3]), b: R.ent(4, 9) * 10, a: R.un([35, 40, 50, 65, 70]), m: R.ent(2, 6) }),
      consigne: 'Quatre miroirs, un seul dit la vérité. Dans quel miroir voit-on le vrai reflet de la danseuse ?',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        const W = 200, img = t => `<svg x="0" y="0" width="86" height="150" viewBox="795 225 400 560" preserveAspectRatio="xMidYMid slice"><image href="${E.IMG.danse}" width="1600" height="900"/></svg>`, vue = k => svg('0 0 200 190', `<rect width="200" height="190" rx="8" fill="#2c1b12"/><g transform="translate(6 30)">${img()}</g>` + [`<g transform="translate(194 30) scale(-1 1)">${img()}</g>`, `<g transform="translate(108 30)">${img()}</g>`, `<g transform="translate(108 180) scale(1 -1)">${img()}</g>`, `<svg x="108" y="0" width="86" height="190"><g transform="translate(86 62) scale(-1 1)">${img()}</g></svg>`][k] + seg([100, 4], [100, 186], '#9fe0ff', 5), 'Une danseuse à gauche du miroir, une image à droite');
        const g = h('div', { class: 'miroirs' }, ...d.o.map((k, i) => h('button', { class: 'tuile', type: 'button', 'aria-label': 'Miroir ' + (i + 1), html: vue(k) + `<b>Miroir ${i + 1}</b>`, onclick: () => { if (etat.ok) return; if (k) return non(['', 'Ici, l’image a seulement glissé : elle n’est pas retournée.', 'Ici, la tête est en bas !', 'Elle est bien retournée, mais pas exactement en face.'][k]); etat.ok = true; garder(); bien('C’est bien son reflet !'); etape(); } }))), bas = h('div', { class: 'zone' });
        const etape = () => { g.querySelectorAll('button').forEach((b, i) => { b.disabled = true; b.setAttribute('aria-pressed', String(!d.o[i])); }); const q = [nb('Bras', { unite: 'cm' }), nb('Angle', { unite: '°' }), nb('Distance', { unite: 'm' })], li = (t, c) => h('p', {}, h('span', {}, t), c.el); bas.append(h('div', { class: 'questions' }, li(`Son bras mesure ${d.b} cm. Le bras de son reflet :`, q[0]), li(`Ses jambes forment un angle de ${d.a}°. Celles du reflet :`, q[1]), li(`Elle est à ${d.m} m du miroir. Distance entre elle et son reflet :`, q[2]))); valider(bas, q, [d.b, d.a, 2 * d.m], 'Lever le rideau', () => ok('Le miroir brille, et la danseuse salue !'), r => non(!r[0] || !r[1] ? 'La symétrie axiale ne change ni les longueurs, ni les angles.' : 'Le reflet est aussi loin du miroir qu’elle, mais de l’autre côté.')); E.typo(bas); bas.scrollIntoView({ block: 'nearest' }); };
        zone.append(g, bas); if (etat.ok) etape();
      },
      rappel: '<p>Deux figures sont symétriques par rapport à une droite si elles se superposent quand on <b>plie</b> le long de cette droite. L’image est <b>retournée</b>, et juste en face.</p><p>La symétrie axiale conserve les <b>longueurs</b>, les <b>angles</b>, les <b>aires</b> et les périmètres.</p>',
      pouce: d => '<p>Imagine que tu plies le long du miroir bleu : les deux danseuses doivent se superposer. Pour la distance, compte l’aller jusqu’au miroir, puis autant derrière.</p>',
      solution: d => `<p>C’est le <b>miroir ${d.o.indexOf(0) + 1}</b>. Bras : <b>${d.b} cm</b>. Angle : <b>${d.a}°</b>. Distance : ${d.m} + ${d.m} = <b>${2 * d.m} m</b>.</p>`,
      gain: gain('miroir'), suite: suite('miroir'), victoire: 'Le grand miroir est tout propre, et cette fois c’est une bonne nouvelle !', apres: 'Le miroir renvoie la bonne image.'
    },
    {
      id: 'violon', ch: 15, titre: 'Les fractions qui chantent', partie: 'Fractions sur une demi-droite graduée',
      tirage: R => ({ q: R.melange([[1, 2], [2, 3], [3, 4], [5, 6], [1, 3], [1, 4]]).slice(0, 3), r: R.un([2, 3, 4, 8, 9, 10]) }),
      consigne: 'La corde du violon est graduée de 0 à 1. Pose le doigt à l’endroit demandé : chaque bonne place fait chanter une note.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.n = etat.n || 0; const X = i => 40 + i * 54, fig = div('', 'figure'), q = h('div', { class: 'code' }), bas = h('div', { class: 'zone' }); let pose = null;
        const peindre = () => { const fin = etat.n >= 3; fig.innerHTML = svg('0 0 728 170', `<path d="M10 66q-8 34 0 40H718V66Z" fill="#2a1710" stroke="#8a5a32" stroke-width="4"/>` + seg([40, 86], [688, 86], '#f4e3b8', 6) + Array.from({ length: 13 }, (_, i) => seg([X(i), i % 12 ? 72 : 60], [X(i), i % 12 ? 100 : 112], '#fff', i % 12 ? 3 : 6)).join('') + tx(40, 142, '0', 28) + tx(688, 142, '1', 28) + d.q.slice(0, etat.n).map(([a, b]) => `<circle cx="${X(12 * a / b)}" cy="86" r="11" fill="#6fe3b4" stroke="#0d2b1a" stroke-width="3"/>`).join('') + (pose != null ? `<circle cx="${X(pose)}" cy="86" r="14" fill="#ffcf2e" stroke="#1b1420" stroke-width="3"/>` : '') + (fin ? `<path d="M${X(d.r)} 62l-13-24h26Z" fill="#ff9dbb"/>` + tx(X(d.r), 30, 'A', 28, '#ff9dbb') : Array.from({ length: 13 }, (_, i) => `<rect class="doigt" data-i="${i}" tabindex="0" role="button" aria-label="Graduation ${i} sur 12" x="${X(i) - 27}" y="40" width="54" height="90" fill="transparent"/>`).join('')), 'Une corde graduée en 12 parts égales entre 0 et 1'); q.innerHTML = fin ? '' : `Note ${etat.n + 1} sur 3 : pose le doigt à ${frac(...d.q[etat.n])}`; };
        const jouer = e => { const r = e.target.closest('.doigt'); if (!r) return; const i = Number(r.dataset.i), [a, b] = d.q[etat.n]; pose = i; corde(i / 12); if (i * b !== 12 * a) { peindre(); return non(`Partage la corde en ${b} parts égales : une part, c’est ${12 / b} graduation${s_(12 / b)}.`); } etat.n++; pose = null; garder(); peindre(); msg(); };
        const msg = () => { if (etat.n < 3) return bien('La note est juste !'); bien('Trois notes parfaites. Une dernière : où est le doigt du musicien ?'); derniere(); };
        const derniere = () => { const f = champFrac('Abscisse de A'); bas.append(h('div', { class: 'ligne grand' }, h('span', {}, 'Le point A est à'), f.el, h('span', {}, 'de la corde.'))); const v = () => { if (f.vide()) return E.dire('Il reste une case vide.'); const x = f.vaut(d.r, 12); f.marque(x); x ? ok('Le violoniste retrouve sa valse !') : non('Compte les graduations depuis 0. L’unité est partagée en 12.'); }; bas.append(bouton('Jouer la note', v)); E.entree(bas, v); bas.scrollIntoView({ block: 'nearest' }); };
        fig.addEventListener('click', jouer); fig.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); jouer(e); } });
        zone.append(q, fig, bas); peindre(); if (etat.n >= 3) derniere();
      },
      rappel: `<p>Pour placer ${frac(3, 4)}, on partage l’unité en <b>4 parts égales</b> et on en compte <b>3</b> depuis 0.</p><p>Ici l’unité est partagée en 12 : un quart, c’est 12 ÷ 4 = 3 graduations.</p>`,
      pouce: d => `<p>${d.q.map(([a, b]) => `${frac(1, b)} : ${12 / b} graduation${s_(12 / b)}`).join(' ; ')}.</p>`,
      solution: d => `<p>${d.q.map(([a, b]) => `${frac(a, b)} : graduation <b>${12 * a / b}</b>`).join(' ; ')}. Le point A : <b>${frac(d.r, 12)}</b> = ${simple(d.r, 12)}.</p>`,
      gain: gain('violon'), suite: suite('violon'), victoire: 'Le violon est accordé. Touche le violoniste : il joue pour toi !', apres: ''
    },
    /* ================= Le Repas du lion ================= */
    {
      id: 'graines', ch: 14, titre: 'Les fleurs fermées', partie: 'Axes de symétrie des figures usuelles',
      tirage: R => R.melange(['carré', ...R.melange(['rectangle', 'losange']).slice(0, 1), ...R.melange(['triangle équilatéral', 'parallélogramme']), R.un(['triangle isocèle', 'cœur', 'cercle'])]),
      consigne: 'Chaque bourgeon s’ouvre si tu trouves combien d’axes de symétrie a la figure.',
      rendu(ctx) { const o = ['0', '1', '2', '3', '4', 'infini']; choix(ctx, ctx.d.map(n => [forme(n) + `<small>${n}</small>`, o, String(FORMES[n][0])]), 'Ouvrir les fleurs', () => ctx.ok('Toute la jungle fleurit !'), 'Imagine que tu plies la figure en deux.'); },
      rappel: '<p>Une droite est un axe de symétrie si, en pliant le long d’elle, les deux parties se superposent.</p><p>Triangle isocèle : 1 ; rectangle : 2 ; losange : 2 (ses diagonales) ; triangle équilatéral : 3 ; carré : 4 ; cercle : une infinité. Les diagonales d’un rectangle ne sont <b>pas</b> des axes.</p>',
      pouce: () => '<p>Essaie de plier verticalement, horizontalement, puis selon les diagonales. Compte seulement les plis qui marchent.</p>',
      solution: d => `<p>${d.map(n => `${n} : <b>${FORMES[n][0]}</b>`).join(' ; ')}</p>`,
      gain: gain('graines'), suite: suite('graines'), victoire: 'Les fleurs sont ouvertes ! Le lion aimerait bien retrouver sa clairière.', apres: 'Les fleurs sont grandes ouvertes.'
    },
    {
      id: 'clairiere', ch: 16, titre: 'La clairière du lion', partie: 'Aire par découpage, périmètre',
      tirage: R => { const [A, B, c, e] = R.un([[8, 5, 3, 2], [9, 6, 4, 3], [7, 6, 2, 4], [10, 5, 4, 3], [8, 7, 3, 4], [9, 5, 4, 2], [7, 5, 3, 2], [10, 6, 5, 2]]); return { A, B, c, e }; },
      consigne: 'Le lion veut couvrir sa clairière de mousse, puis l’entourer d’une liane. Découpe la figure en deux rectangles.',
      rendu({ d, zone, ok, non }) {
        const k = 32, x = 56, y = 40, X = a => x + a * k, Y = b => y + b * k, { A, B, c, e } = d, fig = div('', 'figure'); let coupe = 0;
        const peindre = () => { fig.innerHTML = svg(`0 0 ${A * k + 130} ${B * k + 90}`, `<path d="M${X(0)} ${Y(0)}H${X(A - c)}V${Y(e)}H${X(A)}V${Y(B)}H${X(0)}Z" fill="#3c8a4a" stroke="#d9f2b8" stroke-width="5"/>` + Array.from({ length: 26 }, (_, i) => { const u = i * .618 % 1 * A, v = i * .755 % 1 * B; return u > A - c - 2 && v < e + .5 || u > A - .4 || v < .3 || u < .3 ? '' : `<path d="M${X(u)} ${Y(v)}l5-9 5 9" stroke="#8fdc7a" stroke-width="2.5" fill="none"/>`; }).join('') + (coupe === 1 ? seg([X(A - c), Y(e)], [X(A - c), Y(B)], '#ffcf2e', 4, 'stroke-dasharray="10 8"') : coupe === 2 ? seg([X(0), Y(e)], [X(A - c), Y(e)], '#ffcf2e', 4, 'stroke-dasharray="10 8"') : '') + tx(X((A - c) / 2), y - 12, `${A - c} m`, 23) + tx(X(0) - 30, Y(B / 2) + 8, `${B} m`, 23) + tx(X(A / 2), Y(B) + 32, `${A} m`, 23) + tx(X(A) + 32, Y((B + e) / 2) + 8, `${B - e} m`, 23) + tx(X(A - c) - 30, Y(e / 2) + 8, `${e} m`, 23) + tx(X(A - c / 2), Y(e) - 10, `${c} m`, 23), 'Une clairière en forme de L, avec ses mesures'); };
        const a = nb('Aire', { unite: 'm²' }), p = nb('Périmètre', { unite: 'm' });
        zone.append(fig, h('div', { class: 'ligne' }, h('button', { class: 'btn clair', type: 'button', onclick: () => { coupe = coupe % 2 + 1; U.sound('pop'); peindre(); } }, 'Montrer une découpe')), h('div', { class: 'questions' }, h('p', {}, h('span', {}, 'Mousse à poser (aire) :'), a.el), h('p', {}, h('span', {}, 'Liane tout autour (périmètre) :'), p.el))); peindre();
        valider(zone, [a, p], [A * B - c * e, 2 * (A + B)], 'Installer le lion', () => ok('Le lion s’étire sur la mousse. Il ronronne presque !'), r => non(!r[0] ? 'Calcule l’aire de chaque rectangle, puis ajoute-les.' : 'Fais tout le tour : il y a six côtés à ajouter.'));
      },
      rappel: R1.aire + '<p>Pour une figure compliquée, on la <b>découpe</b> en rectangles et on ajoute les aires. Le périmètre, lui, se calcule seulement sur le tour.</p>',
      pouce: ({ A, B, c, e }) => `<p>Par exemple : un rectangle de ${A - c} m sur ${B} m, et un autre de ${c} m sur ${B - e} m. Les six côtés : ${A - c}, ${e}, ${c}, ${B - e}, ${A} et ${B}.</p>`,
      solution: ({ A, B, c, e }) => `<p>Aire : ${A - c} × ${B} + ${c} × ${B - e} = ${(A - c) * B} + ${c * (B - e)} = <b>${A * B - c * e} m²</b>. Périmètre : <b>${2 * (A + B)} m</b>.</p>`,
      gain: gain('clairiere'), suite: suite('clairiere'), victoire: 'La clairière est prête, et le lion aussi.', apres: 'Le lion fait la sieste sur sa mousse. Chut.'
    },
    /* ================= La salle du musée ================= */
    {
      id: 'cadre', ch: 16, titre: 'Le cadre de la grande toile', partie: 'Ne pas confondre aire et périmètre',
      tirage: R => R.un(RECT),
      consigne: ([a, b]) => `La fiche de l’encadreur dit : toile de ${a * b} dm², entourée de ${2 * (a + b)} dm de baguette dorée. Règle la longueur et la largeur de la toile.`,
      rendu({ d: [a, b], zone, etat, ok, non, garder }) {
        etat.L = etat.L || 4; etat.l = etat.l || 1; const fig = div('', 'figure'), o = { L: h('output', { class: 'val' }), l: h('output', { class: 'val' }) };
        const peindre = () => { const k = 26, w = etat.L * k, hh = etat.l * k, x = 170 - w / 2, y = 130 - hh / 2; fig.innerHTML = svg('0 0 340 262', `<rect x="${x - 9}" y="${y - 9}" width="${w + 18}" height="${hh + 18}" fill="#e5b65a" stroke="#5d3a10" stroke-width="2"/><rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#f4f1e8"/>` + Array.from({ length: etat.L - 1 }, (_, i) => seg([x + (i + 1) * k, y], [x + (i + 1) * k, y + hh], '#c9c2ae', 1.5)).join('') + Array.from({ length: etat.l - 1 }, (_, i) => seg([x, y + (i + 1) * k], [x + w, y + (i + 1) * k], '#c9c2ae', 1.5)).join(''), `Une toile de ${etat.L} dm sur ${etat.l} dm`); o.L.textContent = etat.L + ' dm'; o.l.textContent = etat.l + ' dm'; };
        const regle = (k, t) => h('div', { class: 'pas' }, h('span', {}, t), ...[-1, 1].map(s => h('button', { class: 'tuile', type: 'button', 'aria-label': `${t} : ${s < 0 ? 'moins' : 'plus'}`, onclick: () => { etat[k] = Math.max(1, Math.min(9, etat[k] + s)); U.sound('pop'); garder(); peindre(); } }, s < 0 ? '−' : '+')).flatMap((b, i) => i ? [o[k], b] : [b]));
        zone.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, regle('L', 'Longueur'), regle('l', 'Largeur'), bouton('Clouer le cadre', () => { const A = etat.L * etat.l, P = 2 * (etat.L + etat.l); if (A === a * b && P === 2 * (a + b)) return ok('Clac ! Le cadre est parfaitement ajusté.'); non(A === a * b ? 'L’aire est bonne, mais pas la longueur de baguette.' : P === 2 * (a + b) ? 'La longueur de baguette est bonne, mais pas l’aire.' : 'Ni l’aire ni le périmètre ne conviennent encore.'); })))); peindre();
      },
      rappel: R1.aire + '<p>Deux rectangles peuvent avoir le même périmètre et des aires différentes : vérifie les deux !</p>',
      pouce: ([a, b]) => `<p>Longueur + largeur = ${2 * (a + b)} ÷ 2 = ${a + b}. Cherche deux nombres dont la somme est ${a + b} et le produit ${a * b}.</p>`,
      solution: ([a, b]) => `<p><b>${a} dm</b> sur <b>${b} dm</b> : ${a} × ${b} = ${a * b} et 2 × (${a} + ${b}) = ${2 * (a + b)}.</p>`,
      victoire: 'Le cadre est posé ! Il ne reste que Grisaille et sa grande toile blanche. Touche la toile pour le défier.', apres: 'Le cadre doré brille.'
    },
    {
      id: 'duel', ch: 16, titre: 'Le duel de peinture', partie: 'Toute la période, en calcul rapide',
      besoin: () => FAIT('cadre') ? null : 'La toile n’a plus de cadre. Ramasse les baguettes dorées, devant elle.',
      tirage: R => ({ g: R.ent(1, 1e6) }),
      consigne: 'Chaque bonne réponse peint deux morceaux du tableau. Mais Grisaille en lave un toutes les huit secondes ! À 8 et à 16 morceaux, la peinture sèche : il ne peut plus l’effacer.',
      rendu({ d, zone, ok }) {
        const N = 24, R = E.hasard(d.g + Math.floor(Math.random() * 1e6)), ordre = R.melange(Array.from({ length: N }, (_, i) => i)); let n = 4, sec = 0, t = null, q = null, lance = false, pret = true;
        const mur = h('div', { class: 'mur-duel' }, ...Array.from({ length: N }, (_, i) => h('i', { style: `background-image:url(${E.IMG.jatte});background-position:${i % 6 * 20}% ${Math.floor(i / 6) * 33.333}%` })), h('img', { class: 'laveur', src: E.IMG.grisaille, alt: '' })), barre = h('p', { class: 'etapes' }), enonce = h('div', { class: 'code' }), rep = h('div', { class: 'trois' });
        const montrer = () => { ordre.forEach((c, i) => mur.children[c].classList.toggle('peint', i < n)); barre.textContent = `${n} morceaux peints sur ${N}`; };
        const poser = () => { q = question(R); enonce.innerHTML = q.q; rep.replaceChildren(...R.melange([q.r, ...q.f]).map(x => h('button', { class: 'tuile', type: 'button', html: x, onclick: e => jouer(x, e.currentTarget) }))); E.typo(enonce); E.typo(rep); };
        const jouer = (x, b) => { if (!pret) return; if (x === q.r) { n = Math.min(N, n + 2); sec = n >= 16 ? 16 : n >= 8 ? 8 : 0; U.sound('good'); montrer(); if (n === N) { arret(); enonce.textContent = ''; rep.replaceChildren(); return ok('La toile est entièrement peinte ! Grisaille lâche son éponge…'); } poser(); } else { U.sound('bad'); n = Math.max(sec, n - 1); montrer(); b.classList.add('faux'); pret = false; enonce.innerHTML = `${q.q.replace('…', `<b class="juste">${q.r}</b>`)}`; E.typo(enonce); setTimeout(() => { pret = true; if (enonce.isConnected && lance) poser(); }, 1700); } };
        const laver = () => { if (!enonce.isConnected) return arret(); if (document.hidden || n <= sec) return; n--; E.bruitage('eponge'); mur.lastChild.classList.remove('lave'); void mur.offsetWidth; mur.lastChild.classList.add('lave'); montrer(); };
        const arret = () => { clearInterval(t); lance = false; E.duel = false; E.ambiance(); };
        const go = bouton('Commencer le duel', () => { lance = true; go.remove(); poser(); t = setInterval(laver, 8000); E.duel = true; E.ambiance(); }); zone.append(mur, barre, enonce, rep, go); montrer();
      },
      rappel: '<p>1 m = 100 cm ; 1 kg = 1 000 g ; 1 L = 100 cL. Le symétrique est à la même distance, de l’autre côté.</p><p>Aire du rectangle : longueur × largeur. Périmètre : le tour.</p>',
      pouce: () => '<p>Réponds tranquillement : une erreur coûte un morceau de toile, alors qu’une seconde de réflexion ne coûte rien.</p>',
      solution: () => '<p>Les questions changent à chaque fois. Il faut peindre 24 morceaux : deux par bonne réponse, un de moins par erreur et un de moins toutes les huit secondes. Dès 8 puis 16 morceaux, la peinture est sèche.</p>',
      gain: () => { E.attente = 'duel'; }, suite: () => { E.attente = null; E.dessiner(); fin(); }, victoire: 'Regarde Grisaille !', apres: ''
    }
  ];
  const T_JAUNE = 'Van Gogh te donne son jaune ! Il y a une tache verte ici. Et si tu mélangeais deux couleurs ? Touche « Mélanger », à côté de tes couleurs.';
  function haut([m, u]) { return [`${fr(m)} m`, `${fr(Math.round(m * 100) / 10)} dm`, `${Math.round(m * 100)} cm`][u]; }
  function cont([c, u]) { return u ? `${c * 10} mL` : `${c} cL`; }
  /* Questions du duel : { q, r, f } */
  function question(R) {
    const u = (v, x) => `${fr(v)} ${x}`, a = R.ent(2, 9), b = R.ent(2, 9), n = R.ent(2, 9);
    const K = [
      () => ({ q: `${a} m = … cm`, r: fr(a * 100), f: [fr(a * 10), fr(a * 1000)] }), () => ({ q: `${a * 1000} g = … kg`, r: fr(a), f: [fr(a * 10), fr(a * 100)] }), () => ({ q: `${a} L = … cL`, r: fr(a * 100), f: [fr(a * 10), fr(a * 1000)] }), () => ({ q: `${a * 10} mm = … cm`, r: fr(a), f: [fr(a * 100), fr(a / 10)] }), () => ({ q: `Un verre contient environ 20 …`, r: 'cL', f: ['mL', 'L'] }), () => ({ q: `Une porte mesure environ 2 …`, r: 'm', f: ['cm', 'km'] }),
      () => ({ q: `A est à ${a} cm de l’axe. AA′ = … cm`, r: fr(2 * a), f: [fr(a), fr(2 * a + 2)] }), () => ({ q: `Un segment de ${n} cm. Son symétrique : … cm`, r: fr(n), f: [fr(2 * n), fr(n + 1)] }), () => ({ q: 'Axes de symétrie d’un carré : …', r: '4', f: ['2', '1'] }), () => ({ q: 'Axes de symétrie d’un rectangle : …', r: '2', f: ['4', '1'] }),
      () => { const d = R.un([2, 3, 4, 5]); return { q: `${frac(1, d)} de ${d * n} = …`, r: fr(n), f: [fr(n + d), fr(n * d - d === n ? n + 1 : n * d - d)] }; }, () => { const d = R.ent(5, 9), x = R.ent(1, 2), y = R.ent(1, 2); return { q: `${frac(x, d)} + ${frac(y, d)} = …`, r: frac(x + y, d), f: [frac(x + y, 2 * d), frac(x + y + 1, d)] }; }, () => R.un([{ q: `${frac(1, 2)} = …`, r: '0,5', f: ['1,2', '0,2'] }, { q: `${frac(3, 4)} = …`, r: '0,75', f: ['3,4', '0,34'] }, { q: `${frac(1, 4)} = …`, r: '0,25', f: ['1,4', '0,4'] }]),
      () => ({ q: `Rectangle ${a + 1} m sur ${b} m. Aire : … m²`, r: fr((a + 1) * b), f: [fr(2 * (a + 1 + b)), fr((a + 1) * b + 2)] }), () => ({ q: `Carré de côté ${a} cm. Périmètre : … cm`, r: fr(4 * a), f: [fr(a * a === 4 * a ? 2 * a : a * a), fr(4 * a + 2)] })];
    let x; do { x = R.un(K)(); } while (x.f.includes(x.r) || x.f[0] === x.f[1] || x.q === question.avant); question.avant = x.q; return x;
  }
  /* Une corde pincée, accordée sur la longueur choisie (la corde vibre sur cette fraction) */
  function corde(p) {
    if (U.muted || !p) return;
    try {
      const A = corde.c = corde.c || new (window.AudioContext || window.webkitAudioContext)(), N = Math.round(A.sampleRate * p / 220), n = Math.round(A.sampleRate * 1.3), B = A.createBuffer(1, n, A.sampleRate), y = B.getChannelData(0);
      for (let i = 0; i < n; i++) y[i] = i <= N ? (Math.random() * 2 - 1) * .5 : .498 * (y[i - N] + y[i - N - 1]);
      for (let i = 0; i < 2000; i++) y[n - 1 - i] *= i / 2000;
      const s = A.createBufferSource(), g = A.createGain(), q = A.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 2600; g.gain.value = .5; s.buffer = B; s.connect(q).connect(g).connect(A.destination); s.start();
    } catch (e) { /* pas de son */ }
  }

  /* ---------- Fiches à découvrir : tableaux, savants, inventions ---------- */
  const FICHES = {
    hokusai: ['La Grande Vague de Kanagawa', 'Katsushika Hokusai, Japon, vers 1831', ['vague', '300 60 1000 760'], 'Tout au fond, ce petit triangle, c’est le mont Fuji : 3 776 m ! Il paraît minuscule car il est très loin. Hokusai utilise une couleur toute neuve, le bleu de Prusse, inventé par hasard à Berlin au début des années 1700 : on voulait fabriquer du rouge ! L’image mesure seulement 26 cm sur 38 cm.', 'Un tableau, une invention et les longueurs'],
    vangogh: ['Champ de blé avec cyprès', 'Vincent van Gogh, 1889', ['ble', '500 0 1100 800'], 'Van Gogh peint ce champ en Provence, en plein vent. Regarde les nuages : ils tournent comme de l’eau dans un évier. Des physiciens ont comparé les tourbillons de ses ciels aux vrais mouvements de l’air.', 'Un tableau et la science du vent'],
    tubes: ['Le tube de peinture', 'Invention de John Goffe Rand, 1841', ['ble', '0 300 800 600'], 'Avant, les peintres gardaient leurs couleurs dans des vessies de porc, qui séchaient ou éclataient. En 1841, l’Américain John Goffe Rand invente le tube en étain, avec un bouchon. On peut enfin peindre dehors toute la journée, comme Monet et Van Gogh.', 'Une invention et les contenances'],
    monet: ['Le Pont japonais', 'Claude Monet, 1899', ['nympheas', '200 0 1100 850'], 'Monet n’a pas seulement peint ce jardin : il l’a fait creuser chez lui, à Giverny, avec son étang, son pont et ses nénuphars. Il a peint ses reflets des centaines de fois. Quand l’eau est calme, le bord de l’étang est un axe de symétrie.', 'Un jardin et la symétrie axiale'],
    vermeer: ['La Jeune Femme à l’aiguière', 'Johannes Vermeer, vers 1662', ['aiguiere', '300 0 1000 800'], 'On connaît moins de quarante tableaux de Vermeer. Son bleu vient d’une pierre précieuse, le lapis-lazuli, broyée en poudre. Elle venait d’Afghanistan et coûtait très cher. Une aiguière est un pichet à eau, posé dans son bassin.', 'Un tableau et les contenances'],
    mappe: ['Mesurer un pays avec des triangles', 'Willebrord Snell, Pays-Bas, vers 1615', ['aiguiere', '1000 0 600 330'], 'Comment mesurer la distance entre deux villes sans dérouler un ruban de 100 km ? Snell, un mathématicien des Pays-Bas, a relié les clochers par des triangles. Il mesurait une petite distance, puis des angles, et calculait tout le reste. Grâce à cette idée, les cartes sont devenues précises.', 'Un mathématicien et les longueurs'],
    cezanne: ['Les Joueurs de cartes', 'Paul Cézanne, vers 1891', ['cartes', '300 100 1000 780'], 'Ces joueurs sont des paysans de la région d’Aix-en-Provence. Cézanne conseillait de peindre la nature avec des formes simples : le cylindre, la sphère et le cône. Cherche-les dans les chapeaux et les manches !', 'Un tableau et les solides'],
    degas: ['La Classe de danse', 'Edgar Degas, vers 1870', ['danse', '350 50 1000 750'], 'Ce tableau est minuscule : environ 20 cm sur 27 cm, moins qu’une feuille de ton classeur. Dans les salles de danse, un grand miroir permet de vérifier que chaque geste est bien symétrique.', 'Un tableau et la symétrie axiale'],
    affiche: ['Les fractions qui chantent', 'L’école de Pythagore, il y a 2 500 ans', ['danse', '120 330 460 420'], `Si une corde vibre sur la moitié de sa longueur, on entend la même note, plus aiguë. Sur ${frac(2, 3)} ou ${frac(3, 4)} de la corde, les notes sonnent bien ensemble. On raconte que Pythagore et ses élèves ont découvert ainsi que la musique est faite de fractions.`, 'Des mathématiciens et les fractions'],
    rousseau: ['Le Repas du lion', 'Henri Rousseau, vers 1907', ['lion', '400 200 1000 690'], 'Rousseau n’a jamais vu la jungle : il n’a jamais quitté la France ! Il dessinait les plantes et les animaux au Jardin des plantes, à Paris. Ses fleurs sont plus grandes que son lion. Dans le vrai tableau, le lion dévore un jaguar. Ici, les hautes herbes cachent son repas.', 'Un tableau et les proportions'],
    lavoisier: ['Marie-Anne et Antoine Lavoisier', 'Peints par Jacques-Louis David, 1788', 'lavoisier', 'Antoine Lavoisier pesait tout, avant et après chaque expérience : c’est l’un des pères de la chimie. Il a participé à la création du système métrique. On a choisi le kilogramme pour qu’un litre d’eau pèse 1 kg. Marie-Anne dessinait les appareils et traduisait les livres savants.', 'Des scientifiques, les masses et les contenances'],
    melencolia: ['Melencolia I', 'Albrecht Dürer, 1514', 'melencolia', 'Cette gravure est remplie de mathématiques : une sphère, un solide mystérieux, un compas, une balance. En haut à droite, un carré de nombres : chaque ligne, chaque colonne et chaque diagonale fait 34 ! En bas de ce carré, on lit 15 et 14 : la date, 1514.', 'Un artiste mathématicien'],
    jatte: ['Étude pour « Un dimanche à la Grande Jatte »', 'Georges Seurat, 1884', 'jatte', 'Seurat ne mélange pas ses couleurs sur la palette : il pose des milliers de petites touches côte à côte, et c’est ton œil qui fait le mélange. Il s’est inspiré des travaux du chimiste Eugène Chevreul. Les écrans d’aujourd’hui font pareil, avec des points rouges, verts et bleus.', 'Un tableau et une invention']
  };
  const nbFiches = () => E.etat().objets.filter(o => /^f-/.test(o)).length;
  const fiche = id => () => {
    const [nom, sur, im, t, lien] = FICHES[id]; U.sound('pop'); if (!E.etat().objets.includes('f-' + id)) E.etat().objets.push('f-' + id);
    const vue = typeof im === 'string' ? `<img src="${E.IMG[im]}" alt="${nom}">` : `<svg viewBox="${im[1]}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${nom}"><image href="${E.IMG[im[0]]}" width="1600" height="900"/></svg>`;
    E.fenetre(nom, sur, h('div', { class: 'corps fiche-savoir' }, h('div', { html: vue }), h('div', {}, h('p', { class: 'consigne', html: t }), h('p', { class: 'lien' }, lien), h('div', {}, bouton('Continuer', E.fermer)))), 'e-fiche'); E.dire(`Fiche trouvée : ${nom}. ${nbFiches()} sur ${Object.keys(FICHES).length}.`);
  };

  /* ---------- Carnet de cours : un onglet par chapitre ---------- */
  const COURS = [
    [13, 'Unités', 'Unités de longueur, de masse et de contenance', `<p>Chaque unité vaut <b>10 fois</b> l’unité juste à sa droite.</p><table><tr><th>km</th><th>hm</th><th>dam</th><th>m</th><th>dm</th><th>cm</th><th>mm</th></tr><tr><th>kg</th><th>hg</th><th>dag</th><th>g</th><th>dg</th><th>cg</th><th>mg</th></tr><tr><td></td><th>hL</th><th>daL</th><th>L</th><th>dL</th><th>cL</th><th>mL</th></tr></table><p>1 t = 1 000 kg.</p>${R1.unites}<p>Pour comparer ou ajouter, on écrit tout <b>dans la même unité</b> : 3,2 m = 320 cm.</p>`],
    [14, 'Symétrie', 'Symétrie axiale', `<p>Deux figures sont symétriques par rapport à une droite si elles se <b>superposent</b> quand on plie le long de cette droite.</p>${R1.sym}<p>La symétrie axiale conserve les longueurs, les angles, les aires et les périmètres.</p><p><b>Axes</b> : triangle isocèle 1, rectangle 2, losange 2, triangle équilatéral 3, carré 4, cercle une infinité.</p>`],
    [15, 'Fractions', 'Nombres en écriture fractionnaire', `<p>Dans ${frac(3, 8)}, on partage en 8 parts égales (<b>dénominateur</b>) et on en prend 3 (<b>numérateur</b>).</p><p><b>Égales</b> : ${frac(3, 5)} = ${frac(6, 10)}, on multiplie en haut et en bas par le même nombre.</p><p><b>Comparer, ajouter</b> : avec le même dénominateur. ${frac(1, 2)} + ${frac(1, 4)} = ${frac(2, 4)} + ${frac(1, 4)} = ${frac(3, 4)}.</p><p><b>Fraction d’une quantité</b> : ${frac(2, 3)} de 12, c’est 12 ÷ 3 × 2 = 8.</p><p><b>Par un entier</b> : 3 × ${frac(2, 7)} = ${frac(6, 7)}.</p>`],
    [16, 'Aires', 'Aires et périmètres', `${R1.aire}<p>Carré de côté c : périmètre 4 × c, aire c × c.</p><p>1 m² = 100 dm² ; 1 dm² = 100 cm².</p><p>Figure compliquée : on la découpe en rectangles et on ajoute les aires.</p>`]];
  const cours = () => { U.sound('pop'); const page = h('div', { class: 'cours-page' }), tabs = h('div', { class: 'cours-onglets', role: 'tablist' }, ...COURS.map(([n, c], i) => h('button', { type: 'button', role: 'tab', onclick: () => voir(i) }, h('b', {}, String(n)), ' ' + c))); const voir = i => { [...tabs.children].forEach((b, j) => b.setAttribute('aria-selected', String(i === j))); page.innerHTML = `<h3>${COURS[i][2]}</h3>${COURS[i][3]}`; E.typo(page); }; voir(0); E.fenetre('Carnet de cours', 'Gratuit, à ouvrir quand tu veux', h('div', { class: 'corps cours' }, tabs, page), 'e-cours'); };

  /* ---------- Voyages, palette et mélanges ---------- */
  const voyager = async vers => { E.fermer(); E.vers = vers; if (TAB[vers]) await E.cine({ id: 'traversee' }); else E.bruitage('traversee'); E.aller(vers, true); E.dire(LIEUX[vers].parole()); };
  const NOMC = { bleu: 'bleu', jaune: 'jaune', vert: 'vert', rouge: 'rouge', blanc: 'blanc', orange: 'orange', rose: 'rose' };
  const PASS = { vague: { ble: [1260, 250, 'bleu'] }, ble: { nympheas: [470, 590, 'vert'] }, nympheas: { aiguiere: [230, 400, 'bleu'], cartes: [1360, 420, 'jaune'] }, aiguiere: { danse: [440, 720, 'rose'] }, cartes: { lion: [1420, 250, 'orange'] } };
  const FEM = { bleu: 'bleues', jaune: 'jaunes', vert: 'vertes', orange: 'orange', rose: 'roses' };
  const passer = (l, v) => () => { if (FAIT('p-' + v)) return voyager(v); const c = PASS[l][v][2]; U.sound('pop'); E.dire(E.a('tube-' + c) ? `Il en coule encore des gouttes ${FEM[c]}. Prends le tube ${c} dans ta palette, puis touche la tache.` : ['vert', 'orange', 'rose'].includes(c) ? `Une tache délavée ! Il en coule des gouttes ${FEM[c]}. Tu n’as pas cette couleur, mais on peut peut-être la mélanger.` : `Grisaille a lavé ce coin du tableau. Il en coule encore des gouttes ${FEM[c]}. Il faudrait la bonne couleur.`); };
  const utiliser = (l, z, o) => { if (!z.startsWith('p-') || FAIT(z)) return false; const v = z.slice(2), [x, y, c] = PASS[l][v]; if (o !== 'tube-' + c) { U.sound('bad'); E.dire(`Ce n’est pas la bonne couleur : les gouttes sont ${FEM[c]}.`); return true; } E.marquer(z); E.tache = [x, y, c]; E.dessiner(); (async () => { await E.cine({ id: 'passage' }); voyager(v); })(); return true; };
  const MELANGES = { 'bleu+jaune': 'vert', 'jaune+rouge': 'orange', 'blanc+rouge': 'rose' };
  const AUTRES = { 'bleu+rouge': 'du violet', 'blanc+bleu': 'du bleu clair', 'blanc+jaune': 'du jaune pâle' };
  const melanger = () => {
    U.sound('pop'); const tubes = ['bleu', 'jaune', 'rouge', 'blanc', 'vert', 'orange', 'rose'].filter(c => E.a('tube-' + c)); if (tubes.length < 2) return E.dire(tubes.length ? 'Il faut au moins deux couleurs pour faire un mélange.' : 'Ta palette est vide. Trouve d’abord des tubes de couleur.');
    let pris = []; const g = h('div', { class: 'palette' }), msg = h('p', { class: 'message', role: 'status' });
    const peindre = () => g.replaceChildren(...tubes.map(c => h('button', { class: 'tuile pot', type: 'button', 'aria-pressed': String(pris.includes(c)), style: `--c:${C[c]}`, onclick: () => { pris = pris.includes(c) ? pris.filter(x => x !== c) : [...pris, c].slice(-2); U.sound('pop'); peindre(); } }, h('i', {}), c)));
    const go = bouton('Mélanger', () => { if (pris.length < 2) { msg.textContent = 'Choisis deux couleurs.'; return; } const k = pris.slice().sort().join('+'), m = MELANGES[k]; if (!m) { U.sound('bad'); msg.textContent = AUTRES[k] ? `Cela donne ${AUTRES[k]}. C’est joli, mais aucune tache n’en a besoin.` : 'Cela donne une sorte de marron. Essaie deux autres couleurs.'; return; } if (FAIT(m)) { msg.textContent = `Tu as déjà du ${m}.`; return; } E.ouvrir(m); });
    E.fenetre('La palette', 'Choisis deux couleurs à mélanger', h('div', { class: 'corps' }, h('div', { class: 'zone' }, g, go), msg), 'e-palette'); peindre();
  };
  /* Passage vers le tableau v : où il se trouve, s’il reste à ouvrir */
  const source = v => Object.keys(PASS).find(l => PASS[l][v]), aOuvrir = () => Object.keys(TAB).filter(v => !E.vu(v) && E.vu(source(v)));
  const melangePret = () => Object.entries(MELANGES).some(([k, m]) => !FAIT(m) && k.split('+').every(c => E.a('tube-' + c)));
  const quitter = l => l !== 'salle' && E.fini(l) && !Object.keys(PASS[l] || {}).some(v => !E.vu(v));
  const ailleurs = l => { const v = aOuvrir().find(v => source(v) !== l); if (v) return `Ouvre la galerie : une tache aux gouttes ${FEM[PASS[source(v)][v][2]]} t’attend dans « ${TAB[source(v)].nom} ».`; const g = Object.keys(TAB).find(x => E.vu(x) && !E.fini(x)); return g ? `Ouvre la galerie : « ${TAB[g].nom} » est encore gris.` : 'Ouvre la galerie pour aller voir les autres.'; };
  const galerie = () => {
    U.sound('pop'); const S = E.etat(), ouvrables = aOuvrir();
    const g = h('div', { class: 'galerie' }, ...Object.keys(TAB).map(l => {
      const vu = E.vu(l), fin = E.fini(l), ici = S.lieu === l, src = ouvrables.includes(l) ? source(l) : null, goutte = src && FEM[PASS[src][l][2]];
      return h('button', { class: `vignette${fin ? ' fini' : ''}${vu ? '' : src ? ' piste' : ' inconnu'}${src && src !== S.lieu && E.fini(src) ? ' brillant' : ''}`, type: 'button', disabled: !vu && !src, 'aria-current': ici ? 'true' : null, onclick: () => ici ? E.fermer() : vu ? voyager(l) : src === S.lieu ? (E.fermer(), passer(src, l)()) : voyager(src) },
        vu ? h('img', { src: E.IMG[l], alt: '' }) : h('span', {}, '?'), h('b', {}, vu ? TAB[l].nom : 'À découvrir'), h('small', {}, ici ? 'Tu es ici' : fin ? 'Sauvé' : vu ? 'Encore gris' : src ? `Passage : gouttes ${goutte}, dans ${src === S.lieu ? 'ce tableau' : `« ${TAB[src].nom} »`}` : 'Trouve un passage'));
    }));
    const sortie = E.nbFinis() === 7 && S.lieu !== 'salle' ? h('button', { class: 'btn brillant', type: 'button', onclick: () => voyager('salle') }, 'Sortir dans la salle du musée') : null;
    E.fenetre('La galerie', `${E.nbFinis()} tableau${E.nbFinis() > 1 ? 'x' : ''} sur 7 ${E.nbFinis() > 1 ? 'sauvés' : 'sauvé'}`, h('div', { class: 'corps' }, sortie, g, sortie ? '' : h('p', { class: 'etapes' }, S.lieu === 'salle' ? 'Tu peux retourner voir les tableaux, puis revenir ici.' : 'Sauve les sept tableaux pour ouvrir la sortie.'), (!sortie && E.vu('salle') && S.lieu !== 'salle' ? bouton('Retour dans la salle', () => voyager('salle')) : '')), 'e-galerie');
  };

  /* ---------- Camaïeu, et les lieux ---------- */
  const conseil = () => {
    const l = E.etat().lieu, reste = TAB[l] ? Object.keys(TAB[l].ep).filter(i => !FAIT(i)) : [];
    if (reste[0]) return { etiquettes: 'Les étiquettes près du mont Fuji ont perdu leurs unités. Commence par là.', barques: 'Les caisses de poisson sont mal rangées dans la barque du bas.', champ: 'Van Gogh a planté des piquets dans le champ : il faut le mesurer.', cypres: 'La règle, à côté du grand cyprès, a perdu la tête.', etang: 'Les nénuphars n’ont plus de reflet.', aiguiere: 'Regarde les verres, à côté de l’aiguière.', bataille: 'Les cartes sont retournées sur la table. On joue ?', miroir: 'Le miroir est couvert de mousse.', violon: 'Le violoniste a l’air perdu.', graines: 'Les fleurs se sont refermées, à droite.', clairiere: 'Le lion a tracé une clairière avec des piquets.' }[reste[0]];
    if (l === 'salle') return FAIT('cadre') ? 'Touche la grande toile pour défier Grisaille.' : 'Ramasse les baguettes dorées : la grande toile a besoin d’un cadre.';
    if (E.nbFinis() === 7) return 'Ouvre la galerie, le bouton qui brille : la sortie est ouverte !';
    const v = Object.keys(PASS[l] || {}).find(v => !E.vu(v)); return v ? `Ce tableau est sauvé. La tache aux gouttes ${FEM[PASS[l][v][2]]} doit mener ailleurs.` : 'Ce tableau est sauvé. ' + ailleurs(l);
  };
  const P0 = {
    vague: () => E.etat().joue < 5 ? 'Je suis Camaïeu, le caméléon. Grisaille a lavé toutes les couleurs, même les miennes ! Commence par les étiquettes, près du mont Fuji.' : 'Te revoilà sous la Grande Vague.',
    ble: () => 'De l’air chaud, du vent… Nous voilà dans le champ de blé de Van Gogh. Le champ et les cyprès ont besoin de toi.',
    nympheas: () => 'L’étang de Monet ! D’habitude, l’eau est un vrai miroir. Là, plus aucun reflet.',
    aiguiere: () => 'Chut… On est chez Vermeer. Cette dame attend de l’eau dans son aiguière.',
    cartes: () => 'Des joueurs de cartes, peints par Cézanne. Ils ont besoin d’un quatrième joueur.',
    danse: () => 'Une classe de danse ! Mais le miroir est plein de mousse, et le violon se tait.',
    lion: () => 'Une jungle… et un lion. Il a l’air de bonne humeur. Enfin, j’espère.',
    salle: () => FAIT('duel') ? 'Le soleil se lève sur le musée.' : 'Nous voilà sortis, dans la vraie salle du musée ! Grisaille lave la dernière toile. Il faut d’abord lui refaire un cadre.'
  };
  const LIEUX = Object.fromEntries(Object.keys(P0).map(l => [l, { decor: () => { queueMicrotask(maj); return E.DECORS[l](); }, parole: () => P0[l]() }]));
  /* Camaïeu reprend des couleurs à chaque tableau sauvé, et le bouton de la galerie compte les tableaux */
  const maj = () => { if (!E.etat()) return; document.body.style.setProperty('--teinte', (E.nbFinis() / 7).toFixed(2)); document.body.dataset.lieu = E.etat().lieu; const b = [...document.querySelectorAll('.outil')].find(x => /^Galerie/.test(x.textContent)); if (b) { b.textContent = `Galerie ${E.nbFinis()}/7`; b.classList.toggle('brillant', quitter(E.etat().lieu) && !E.attente); }
    // « Mélanger » vit à côté des tubes, et brille quand un mélange utile est possible
    const m = [...document.querySelectorAll('.outil')].find(x => x.textContent === 'Mélanger'), pal = document.querySelector('.hud .pieces'); if (m && pal) { if (m.previousElementSibling !== pal) { m.classList.add('melanger'); pal.after(m); } m.classList.toggle('brillant', melangePret()); } };
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); };
  const RIRES = ['« Encore un coup d’éponge, et ce sera parfait ! »', '« Des taches ! Il y a des taches partout sur ces tableaux ! »', '« Ne touche à rien, c’est propre ! »', '« Gris, c’est propre. Propre, c’est beau. »']; let ir = 0;
  const grisaille = () => { E.bruitage('rire'); E.dire('Grisaille ricane : ' + RIRES[ir++ % 4]); };
  const musique = (z, f, t) => () => { if (U.muted) return E.dire('Remets le son pour écouter.'); E.dire(E.musique(z, f) ? t : 'La musique s’arrête.'); };
  const fin = () => { E.dire('Grisaille regarde la toile… et retrouve ses propres couleurs. « C’est donc ça, une couleur ? » Il promet de ne laver que les vitres.'); setTimeout(() => { if (E.etat().lieu === 'salle' && FAIT('duel')) E.gagner(); }, 4500); };
  const ZONES = {
    vague: { etiquettes: O('etiquettes'), barques: O('barques'), hokusai: fiche('hokusai'), ciel: 'Le ciel est gris. Mais ça, c’était déjà le cas avant Grisaille.', rameurs: 'Les rameurs s’accrochent : « Plus vite, elle va nous tomber dessus ! » Elle tombe depuis presque deux cents ans.' },
    ble: { champ: O('champ'), cypres: O('cypres'), vangogh: fiche('vangogh'), tubes: fiche('tubes'), montagne: 'Les Alpilles, en Provence. On entendrait presque les cigales.' },
    nympheas: { etang: O('etang'), monet: fiche('monet'), saules: 'Les branches des saules trempent leurs feuilles dans l’eau.', grenouille: () => { E.bruitage('coasse'); E.dire('Coâ ! Une grenouille. Elle a l’air très fière de son reflet.'); } },
    aiguiere: { aiguiere: O('aiguiere'), vermeer: fiche('vermeer'), mappe: fiche('mappe'), fenetre: 'La lumière de Delft entre par la fenêtre. Vermeer l’adorait.', coffret: 'Un coffret à bijoux, avec un ruban bleu. Il est fermé, et ce n’est pas poli d’insister.' },
    cartes: { bataille: O('bataille'), cezanne: fiche('cezanne'), pipes: 'Quatre pipes accrochées au mur. Ça sent encore le tabac froid. Beurk.', debout: 'Il regarde la partie sans rien dire. Il sait que c’est toi qui vas gagner.' },
    danse: { miroir: O('miroir'), violon: () => FAIT('violon') ? musique('violon', 'tableaux/violon.mp3', 'Le violoniste joue « Le Beau Danube bleu », de Johann Strauss fils (1866). Touche-le encore pour l’arrêter.')() : E.ouvrir('violon'), degas: fiche('degas'), affiche: fiche('affiche'), porte: 'Une danseuse attend son tour derrière la porte. Elle a le trac.' },
    lion: { graines: O('graines'), clairiere: O('clairiere'), rousseau: fiche('rousseau'), lune: 'La lune ou le soleil ? Dans un tableau, c’est le peintre qui décide.', plume: 'On dirait un chapeau de plumes géant. Aucun botaniste ne connaît cette plante : Rousseau l’a inventée.' },
    salle: {
      cadre: O('cadre'), toile: () => FAIT('duel') ? fiche('jatte')() : E.ouvrir('duel'), lavoisier: fiche('lavoisier'), melencolia: fiche('melencolia'), tableaux: 'La Vague, le Champ de blé, le Pont japonais : ils sont magnifiques en couleurs.', tableaux2: 'L’Aiguière, les Joueurs, la Danse et le Lion. On les a tous sauvés !',
      piano: musique('piano', 'tableaux/piano.mp3', '« Jeunes filles au piano », de Renoir (1892). Elles jouent « La Lettre à Élise », de Beethoven (1810). Touche-les encore pour arrêter.'), chanteur: musique('chanteur', 'tableaux/guitare.mp3', '« Le Chanteur espagnol », de Manet (1860). Il joue une « Folia », une très vieille danse. Il gratte de la main gauche : dans un miroir, il serait droitier !')
    }
  };
  Object.keys(ZONES).forEach(l => { ZONES[l].grisaille = l === 'salle' ? () => FAIT('duel') ? E.gagner() : (E.bruitage('rire'), E.dire('Grisaille : « Cette toile sera la plus propre du monde ! Approche, si tu l’oses. »')) : grisaille; Object.keys(PASS[l] || {}).forEach(v => { ZONES[l]['p-' + v] = passer(l, v); }); });
  /* Si l’élève ferme la fenêtre au lieu de toucher « Continuer », les couleurs reviennent quand même */
  setInterval(() => { if (E.attente && !document.querySelector('.voile') && !E.occupe()) { const id = E.attente; E.attente = null; E.dessiner(); if (id === 'duel') fin(); } }, 600);
  document.addEventListener('click', e => { if (e.target.closest('.parole img')) { U.sound('pop'); E.dire(conseil()); } });

  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/6e/ch${num}` });
  const tube = c => ({ nom: `le tube ${NOMC[c]}`, img: `<img src="${E.IMG['tube-' + c]}" alt="">` });
  E.demarrer({
    id: '6e-p4', titre: 'La Nuit des tableaux gris', sur: 'Escape game de maths · 6e, période 4', minutes: 30, depart: 'vague', retour: '../../index.html#/6e',
    mots: { equipe: 'Nom d’artiste', exemple: 'Les Pinceaux', numero: 'Numéro de billet', partie: 'Visite', commencer: 'Entrer dans le tableau', reprendre: 'Reprendre la visite', nouvelle: 'Nouvelle visite', fin: 'réussie', jauge: 'Nuit', reserve: 'Nuit restante', secours: 'Aube', apres: 'sauvé au lever du soleil', carnet: 'Objectif', but: 'Ta mission', bientot: 'Plus que 5 minutes avant le lever du soleil ! Les rappels de cours sont gratuits.', vide: 'Le soleil se lève, mais le musée n’est pas encore ouvert. Continue, vite !' },
    histoire: ['Minuit, au musée. Grisaille, le raton laveur, trouve les tableaux trop tachés. Alors il les lave… et toutes les couleurs s’en vont !', 'Tu poses la main sur la Grande Vague, et te voilà tombé dedans. Passe de tableau en tableau, rends-leur leurs couleurs et sors avant le lever du soleil.'],
    affiche: f => E.DECORS.affiche(f), guide: { nom: 'Camaïeu, le caméléon', img: E.IMG.camaieu }, lieux: LIEUX, zones: ZONES, enigmes: ENIGMES, pieces: [],
    sac: Object.fromEntries(Object.keys(NOMC).map(c => ['tube-' + c, tube(c)])), utiliser, passages: z => z.startsWith('p-') && FAIT(z),
    outils: [{ nom: 'Galerie', f: galerie }, { nom: 'Mélanger', f: melanger }, { nom: 'Cours', f: cours }],
    objectif: () => E.etat().lieu === 'salle' ? conseil() : `Rends leurs couleurs aux sept tableaux (${E.nbFinis()} sur 7), puis sors dans le musée. Conseil : ${conseil()}`,
    fond: p => p.lieu === 'salle' ? (E.duel ? 'duel' : p.faits.duel ? null : 'salle') : (E.fini(p.lieu) && !E.attente ? '' : 'gris-') + p.lieu,
    lignes: () => [['Fiches trouvées', `${nbFiches()} sur ${Object.keys(FICHES).length}`]],
    chapitres: [ch(13, 'Unités de longueur, de masse et de contenance'), ch(14, 'Symétrie axiale'), ch(15, 'Nombres en écriture fractionnaire'), ch(16, 'Aires et périmètres')],
    parcours: '<p><b>Parcours.</b> L’élève repeint des taches pour passer d’un tableau à l’autre.</p><ul><li>La Grande Vague (étiquettes, barques) donne le bleu, qui ouvre le Champ de blé.</li><li>Le Champ de blé (champ, cyprès) donne le jaune. Bleu et jaune font le vert, qui ouvre le Pont japonais.</li><li>Le Pont japonais (étang) ouvre deux chemins au choix : le bleu mène à l’Aiguière (qui donne le blanc), le jaune mène aux Joueurs de cartes (qui donnent le rouge).</li><li>Rouge et blanc font le rose, qui ouvre la Classe de danse. Rouge et jaune font l’orange, qui ouvre le Repas du lion.</li><li>Quand les sept tableaux sont sauvés, la galerie ouvre la salle du musée : le cadre, puis le duel.</li></ul>',
    rangs: [
      { si: b => b.reste > 0 && b.sol === 0 && b.err <= 4, nom: 'Maître des couleurs', mot: 'un chef-d’œuvre, du premier au dernier tableau !' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Grand artiste', mot: 'le musée ouvrira en couleurs, bravo !' },
      { si: () => true, nom: 'Sauveur de tableaux', mot: 'les couleurs sont revenues, bravo !' }]
  });
})(window.MJ);
