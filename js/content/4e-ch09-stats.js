/* Contenu du chapitre 9 de 4e « Statistiques » (univers « Le FC Médiane », un club de football inventé).
   Ce fichier contient :
   - MJ.Foot : joueurs du club, tableaux, diagramme circulaire coté en degrés, ballons empilés (diagramme en bâtons),
     médiane et moyenne pondérée expliquées, ligne d'explications répétée sur téléphone ;
   - le jeu de tri (quel indicateur ?) et les questions du jeu de bulles.
   À charger après MJ.Stat (3e, chapitre 7) et MJ.Safari (5e, chapitre 4), dont il réutilise les calculs et la lecture des réponses tapées.
   Source : la leçon de David « [cours]Statistiques.pdf » (Drive, Mes cours de collège, 4e, chapitre 9) :
   I. Effectifs et fréquences, II. Diagrammes circulaires, III. Résumer une série par un seul nombre (moyenne, médiane). */
(function (MJ) {
  const { rand, pick, shuffle } = MJ.U;
  const { fr, pc, somme, mediane, croissant, deplier } = MJ.Stat;
  const { arc, pol, serieDe } = MJ.Safari;
  const O = '#13294b', COUL = ['#ffcf33', '#5aa9f0', '#f0686c', '#8fd67a', '#c39be6'];

  /* ================= Le club ================= */
  const JOUEURS = [['Nora', 'nora'], ['Farid', 'farid'], ['Léna', 'lena'], ['Ibou', 'ibou'], ['Maï', 'mai'], ['Tom', 'tom']].map(([nom, f]) => ({ nom, img: `img/football/${f}.png` }));
  const joueurs = n => shuffle(JOUEURS).slice(0, n);
  const pluriel = (n, un, des = un + 's') => `${fr(n)} ${n > 1 ? des : un}`;

  /* tab([['Buts', 0, 1], ['Matchs', 3, 5]]) : première ligne et première colonne en titres */
  const tab = lignes => `<div class="fb-tab-wrap"><table class="fb-tab">${lignes.map((l, i) => `<tr>${l.map((c, j) => (i && j ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('')}</table></div>`;

  /* ================= Diagramme circulaire =================
     disque([{ nom, val }], { angles: true (mesures affichées), cache: i (angle remplacé par « ? »), total }) :
     secteurs à partir de la droite, dans le sens inverse des aiguilles d'une montre ; légende sous le disque. */
  function disque(parts, o = {}) {
    const N = somme(parts.map(p => p.val)), r = 96, cx = 120, cy = 106;
    let a = 0, s = '', t = '';
    parts.forEach((p, i) => {
      const d = 360 * p.val / N, m = a + d / 2, dehors = d < 40, [x, y] = pol(cx, cy, dehors ? r + 17 : r * .64, m);
      s += arc(cx, cy, r, a, a + d, `fill="${COUL[i % COUL.length]}" stroke="${O}" stroke-width="3" stroke-linejoin="round"`);
      if (o.angles) t += `<text class="fb-ang" x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" text-anchor="middle">${o.cache === i ? '?' : fr(d) + '°'}</text>`;
      a += d;
    });
    return `<div class="fb-disque"><svg viewBox="-14 0 268 212" role="img" aria-label="Diagramme circulaire">${s}${t}</svg><ul class="fb-legende">${parts.map((p, i) => `<li><i style="background:${COUL[i % COUL.length]}"></i>${p.nom}</li>`).join('')}</ul></div>`;
  }

  /* ================= Ballons empilés : un ballon = un match =================
     ballons({ v: [0, 1…], e: effectifs, axe, coul: rang => couleur, demis: true (repères entre deux valeurs) }) ; geo donne les positions. */
  const geo = o => { const cw = 74, x0 = 22, n = o.v.length, haut = Math.max(5, ...o.e), y0 = 16 + haut * 30; return { cw, x0, y0, n, W: x0 * 2 + n * cw, H: y0 + 56, X: i => x0 + cw * (i + .5) }; };
  function ballons(o) {
    const g = geo(o); let s = '', rang = 0;
    o.v.forEach((x, i) => {
      for (let k = 0; k < o.e[i]; k++) {
        rang++;
        const c = o.coul && o.coul(rang), y = g.y0 - 16 - k * 30;
        s += `${c ? `<circle cx="${g.X(i)}" cy="${y}" r="15.5" fill="${c}"/>` : ''}<image href="img/football/ballon.png" x="${g.X(i) - 13}" y="${y - 13}" width="26" height="26"${c ? ' opacity=".72"' : ''}/>${c ? `<circle cx="${g.X(i)}" cy="${y}" r="10" fill="#fffffff0"/><text class="fb-rang" x="${g.X(i)}" y="${y + 4.5}" text-anchor="middle">${rang}</text>` : ''}`;
      }
      s += `<path d="M${g.X(i)} ${g.y0}v8" stroke="${O}" stroke-width="3.5"/><text class="fb-num" x="${g.X(i)}" y="${g.y0 + 28}" text-anchor="middle">${fr(x)}</text>`;
      if (o.demis && i) s += `<path d="M${g.X(i) - g.cw / 2} ${g.y0}v5" stroke="${O}" stroke-width="2"/>`;
    });
    s += `<path d="M6 ${g.y0}H${g.W - 6}" stroke="${O}" stroke-width="4" stroke-linecap="round"/><text class="fb-axe" x="${g.W / 2}" y="${g.y0 + 50}" text-anchor="middle">${o.axe || 'nombre de buts dans le match'}</text>`;
    return `<svg class="fb-ballons" viewBox="0 0 ${g.W} ${g.H}" role="img" aria-label="${o.v.map((x, i) => `${x} but${x > 1 ? 's' : ''} : ${o.e[i]} matchs`).join(' ; ')}">${s}</svg>`;
  }

  /* ================= Explications ================= */
  const e = k => (k === 1 ? '1<sup>re</sup>' : `${k}<sup>e</sup>`);
  /* « 13 valeurs : la médiane est la 7e. » ; « 20 valeurs : la médiane est entre la 10e et la 11e. » */
  const rangs = N => (N % 2 ? [(N + 1) / 2] : [N / 2, N / 2 + 1]);
  const direRang = (N, quoi = 'valeurs') => (N % 2 ? `Il y a ${N} ${quoi} : la médiane est la ${e((N + 1) / 2)}.` : `Il y a ${N} ${quoi} : la médiane est entre la ${e(N / 2)} et la ${e(N / 2 + 1)}.`);
  function whyMed(s) {
    const t = croissant(s), n = t.length, m = n / 2;
    return `Série rangée : ${t.map(fr).join(' ; ')}. ` + (n % 2 ? `La valeur du milieu est ${fr(mediane(t))}.` : t[m - 1] === t[m] ? `Les deux valeurs du milieu sont ${fr(t[m])} et ${fr(t[m])} : la médiane est ${fr(t[m])}.` : `Me = (${fr(t[m - 1])} + ${fr(t[m])}) ÷ 2 = ${fr(mediane(t))}.`);
  }
  function whyMedTab(v, eff) {
    const N = somme(eff), t = deplier(v, eff), R = rangs(N), me = mediane(t), cumul = [];
    let c = 0; for (const x of eff) { c += x; cumul.push(c); if (c >= R[R.length - 1]) break; }
    const vals = R.map(r => t[r - 1]);
    return `${direRang(N, 'matchs')} On cumule les effectifs : ${cumul.join(', puis ')}. ` + (R.length === 1 ? `La ${e(R[0])} valeur est ${fr(me)}.` : vals[0] === vals[1] ? `Ces deux valeurs sont ${vals[0]} et ${vals[1]} : la médiane est ${fr(me)}.` : `Ces valeurs sont ${vals[0]} et ${vals[1]} : la médiane est (${vals[0]} + ${vals[1]}) ÷ 2 = ${fr(me)}.`);
  }
  const produits = (v, eff) => v.map((x, i) => `${x} × ${eff[i]}`).join(' + ');
  const whyMoyTab = (v, eff) => { const S = somme(v.map((x, i) => x * eff[i])), N = somme(eff); return `${produits(v, eff)} = ${S}, puis ${S} ÷ ${N} = ${fr(S / N)}.`; };
  /* Buts par match : valeurs 0 à n − 1, effectif total N, moyenne exacte au dixième, au moins un match par valeur */
  function saison(N, n = 4, de = 0) {
    for (;;) {
      const v = Array.from({ length: n }, (_, i) => de + i), eff = MJ.Safari.parts(N, n), S = somme(v.map((x, i) => x * eff[i]));
      if (Math.abs(S * 10 / N - Math.round(S * 10 / N)) < 1e-9 && Math.max(...eff) <= Math.max(6, Math.ceil(N / n) + 2)) return { v, e: eff, N, S, m: S / N };
    }
  }
  /* n entiers distincts entre a et b */
  const distincts = (n, a, b) => shuffle(Array.from({ length: b - a + 1 }, (_, i) => a + i)).slice(0, n);

  /* Sur téléphone, la ligne d'explications est au-dessus du jeu, souvent hors de l'écran : on la répète sous les réponses (.fb-echo) */
  function echo(api) {
    const el = MJ.U.h('p', { class: 'fb-echo' }), ob = new MutationObserver(() => { if (!el.isConnected) return ob.disconnect(); el.innerHTML = /<strong>/.test(api.info.innerHTML) ? api.info.innerHTML : ''; });
    ob.observe(api.info, { childList: true, characterData: true, subtree: true });
    return el;
  }

  MJ.Foot = { O, COUL, JOUEURS, joueurs, pluriel, tab, disque, geo, ballons, rangs, direRang, whyMed, whyMedTab, whyMoyTab, produits, saison, distincts, echo, rang: e };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quel indicateur ? ---------- */
  C.triCategories = [
    { id: 'freq', label: 'Fréquence', hint: 'une part du total' },
    { id: 'moy', label: 'Moyenne', hint: 'tout partagé également' },
    { id: 'med', label: 'Médiane', hint: 'la valeur du milieu' }
  ];
  const FICHES = {
    freq: [
      ['5 matchs gagnés sur 8', '5 sur 8 : une part du total.'], ['40 % des tirs sont cadrés', '40 tirs sur 100 : une part du total.'], ['La part des matchs nuls dans la saison', 'Effectif des matchs nuls ÷ nombre total de matchs.'],
      ['7 penaltys marqués sur 10 tirés', '7 ÷ 10 = 0,7.'], ['Les trois quarts des joueurs sont droitiers', 'Trois quarts du total = 75 %.'], ['Dans la tribune, un billet sur cinq est au tarif enfant', '1 ÷ 5 = 20 %.'],
      ['Effectif de la valeur ÷ effectif total', 'On compare une valeur au total.']],
    moy: [
      ['Total des buts ÷ nombre de matchs', 'Somme des valeurs ÷ effectif total.'], ['Avec autant de buts à chaque match, ce serait 3 buts par match', 'La moyenne égalise toutes les valeurs.'], ['On additionne les 11 âges, puis on divise par 11', 'Somme ÷ effectif.'],
      ['On multiplie chaque valeur par son effectif, on additionne, puis on divise par l’effectif total', 'Chaque valeur compte autant de fois que son effectif.'], ['81 buts en 20 matchs : 4,05 buts par match', '81 ÷ 20 = 4,05.'], ['Une seule star très chère la tire vers le haut', 'La moyenne est sensible aux valeurs extrêmes.'],
      ['Dans un tableur : somme de A1 à A20, divisée par 20', 'Somme ÷ effectif.']],
    med: [
      ['Autant de joueurs plus petits que de joueurs plus grands', 'Elle partage la série en deux groupes de même effectif.'], ['La valeur du milieu, une fois la série rangée', 'On range, puis on prend le milieu.'], ['Une star au salaire énorme ne la change presque pas', 'La médiane n’est pas influencée par les valeurs extrêmes.'],
      ['15 joueurs rangés par taille : on lit la 8<sup>e</sup>', '7 joueurs avant, 7 joueurs après.'], ['4 âges rangés : on prend le milieu entre le 2<sup>e</sup> et le 3<sup>e</sup>', 'Effectif pair : moyenne des deux valeurs centrales.'], ['La moitié du club gagne 1 700 € ou moins, l’autre moitié 1 700 € ou plus', 'Elle partage la série en deux moitiés.'],
      ['Avant de la chercher, il faut ranger les valeurs', 'Sans ranger, le « milieu » ne veut rien dire.']]
  };
  const NOMS = { freq: 'une fréquence', moy: 'la moyenne', med: 'la médiane' };
  C.triItems = (count = 12) => shuffle(Object.keys(FICHES).flatMap(c => shuffle(FICHES[c]).slice(0, 4).map(([t, why]) => ({ cat: c, html: `<span class="fb-fiche">${t}</span>`, why: `${why} C’est ${NOMS[c]}.` })))).slice(0, count);
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Vestiaires rangés !', parfait: 'Aucune erreur : tu peux entrer sur le terrain !', reste: 'Fiches', unite: 'fiche',
    consigne: 'De quel nombre parle chaque fiche ? Glisse-la dans le bon vestiaire : fréquence, moyenne ou médiane.',
    choisir: 'Choisis maintenant un vestiaire.', rate: 'Pas ce vestiaire !', nomCible: 'Vestiaire'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="fb-bul">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`, deg = x => `${fr(x)}°`;
  const QB = [
    () => { // fréquence en %
      const [N, u] = pick([[10, 10], [20, 5], [25, 4], [50, 2]]), k = rand(1, N - 1), p = k * u;
      return { q: `${pluriel(k, 'but')} sur ${N} tirs${petit('fréquence en % ?')}`, why: `${k} ÷ ${N} = ${fr(k / N)} = ${pc(p)}.`, choices: choix(pc(p), [pc(k), pc(100 - p), pc(Math.min(99, p + u)), pc(N)]) };
    },
    () => { // effectif à partir de la fréquence
      const [p, N] = pick([[50, 24], [25, 20], [10, 60], [20, 30], [75, 20], [25, 40], [50, 18], [10, 90], [20, 50]]), k = p * N / 100;
      return { q: `${pc(p)} de ${N} tirs ?`, why: `${fr(p / 100)} × ${N} = ${k}.`, choices: choix(String(k), [String(p), String(k * 2), String(k + 2), String(N - k)]) };
    },
    () => { // fréquence qui manque
      const p = pick([20, 30, 40, 50]), q = pick([10, 20, 30]), r = 100 - p - q;
      return { q: `Gagnés ${pc(p)}, nuls ${pc(q)}${petit('perdus ?')}`, why: `100 − ${p} − ${q} = ${r} : la somme des fréquences vaut 100 %.`, choices: choix(pc(r), [pc(p + q), pc(r + 10), pc(Math.max(5, r - 10)), pc(100)]) };
    },
    () => { // angle → %
      const a = pick([90, 180, 36, 72, 270]);
      return { q: `Un secteur de ${deg(a)}${petit('quel pourcentage ?')}`, why: `${a} ÷ 360 = ${fr(a / 360)} = ${pc(a / 3.6)}.`, choices: choix(pc(a / 3.6), [pc(a > 100 ? 100 - a / 3.6 + 5 : a), pc(a / 3.6 + 10), pc(a / 3.6 / 2), pc(a / 3.6 + 15)]) };
    },
    () => { // % → angle
      const p = pick([50, 25, 10, 20, 75]);
      return { q: `${pc(p)} du total${petit('angle du secteur ?')}`, why: `${fr(p / 100)} × 360 = ${deg(p * 3.6)}.`, choices: choix(deg(p * 3.6), [deg(p), deg(p * 2), deg(360 - p * 3.6), deg(p * 3.6 + 30)]) };
    },
    () => { // angle d'un seul
      const [N, a] = pick([[36, 10], [12, 30], [18, 20], [40, 9], [20, 18], [6, 60]]);
      return { q: `Diagramme circulaire de ${N} joueurs${petit('angle pour 1 joueur ?')}`, why: `360 ÷ ${N} = ${a}°.`, choices: choix(deg(a), [deg(N === a ? 1 : N), deg(a * 2), deg(a + 5), deg(360 - N)]) };
    },
    () => { // moyenne simple
      const n = pick([2, 3, 4]), m = rand(3, 10), s = serieDe(n, m, 1, 15);
      return { q: `Moyenne de ${s.join(' ; ')} ?`, why: `(${s.join(' + ')}) ÷ ${n} = ${m * n} ÷ ${n} = ${m}.`, choices: choix(String(m), [String(m * n), String(m + 1), String(m - 1), String(m + 2)]) };
    },
    () => { // total à partir d'un tableau
      const [a, x, c, y] = pick([[1, 3, 2, 2], [2, 3, 3, 2], [0, 5, 2, 4], [1, 4, 3, 2], [2, 5, 4, 1], [0, 2, 3, 3]]);
      return { q: `${x} matchs à ${pluriel(a, 'but')}, ${pluriel(y, 'match')} à ${pluriel(c, 'but')}${petit('total des buts ?')}`, why: `${a} × ${x} + ${c} × ${y} = ${a * x + c * y}.`, choices: choix(String(a * x + c * y), [String(a + c), String(x + y), String(a * x + c * y + 2), String(a + x + c + y + 1)]) };
    },
    () => { // médiane impaire, série rangée ou non
      const s = distincts(pick([3, 5]), 1, 15), t = croissant(s), me = mediane(s), k = Math.floor(s.length / 2);
      return { q: `Médiane de ${s.join(' ; ')} ?`, why: whyMed(s), choices: choix(String(me), [String(s[k]), String(t[k - 1]), String(t[k + 1]), String(t[t.length - 1])]) };
    },
    () => { // médiane paire
      const a = rand(3, 10), c = a + pick([1, 2, 2, 3, 4]), t = [a - rand(1, 2), a, c, c + rand(1, 4)], me = (a + c) / 2;
      return { q: `Médiane de ${t.join(' ; ')} ?`, why: whyMed(t), choices: choix(fr(me), [fr(a), fr(c), fr(me + 1), fr(t[3])]) };
    },
    () => { // rang de la médiane
      const N = pick([5, 7, 9, 11, 15, 21, 25]), k = (N + 1) / 2;
      return { q: `${N} valeurs rangées${petit('la médiane est…')}`, why: direRang(N), choices: choix(`la ${k}e`, [`la ${k - 1}e`, `la ${k + 1}e`, `la ${N}e`]) };
    },
    () => pick([
      { q: 'Somme de toutes les fréquences ?', why: 'La somme des fréquences vaut toujours 1 (100 %).', choices: choix('1', ['0', '10', '360']) },
      { q: 'Le disque entier mesure…', why: 'Un tour complet : 360°.', choices: choix('360°', ['100°', '180°', '90°']) },
      { q: `Une star très chère arrive${petit('qui change beaucoup ?')}`, why: 'La moyenne est tirée par les valeurs extrêmes, pas la médiane.', choices: choix('moyenne', ['médiane']) },
      { q: 'Avant de chercher la médiane, il faut…', why: 'On range toujours les valeurs d’abord.', choices: choix('ranger', ['multiplier', 'additionner']) },
      { q: `Somme des valeurs ÷ effectif total`, why: 'C’est la définition de la moyenne.', choices: choix('moyenne', ['médiane', 'fréquence', 'angle']) },
      { q: 'Nombre de fois où une valeur apparaît', why: 'C’est la définition de l’effectif.', choices: choix('effectif', ['fréquence', 'moyenne', 'médiane']) }
    ])
  ];
  let sac = [];
  C.bubbleQuestion = function () { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = {
    titre: 'Les ballons volants', intro: 'Séance d’entraînement ! Une question s’affiche en haut : tire avec le lance-ballons sur la bulle qui porte la bonne réponse.',
    feu: '⚽ À l’entraînement !', perdu: 'Plus de ballons !', fini: 'L’entraînement est fini !'
  };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['4e/ch09'] = C;
})(window.MJ);
