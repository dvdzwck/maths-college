/* Contenu du chapitre 1 de 6e « Les nombres entiers » (univers « Le Musée des grands nombres »).
   Ce fichier contient :
   - MJ.Ent : écriture des entiers en chiffres (2 503 040 718) et en lettres (orthographe de 1990, comme dans la leçon),
     rangs et classes, tableau de numération jusqu'aux milliards, lecture des réponses tapées ;
   - le jeu de tri et les questions du jeu de bulles.
   Source : la leçon de David « [cours]Les nombres entiers.tex » et sa fiche d'exercices corrigée
   (Drive, 6e, « Chapitre 1 - Les nombres entiers »). */
(function (MJ) {
  const { rand, pick, shuffle, normTexte } = MJ.U;

  /* ================= Écriture en chiffres ================= */
  const ecr = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');   // espace insécable entre les classes
  /* Rang r : 0 pour les unités, 1 pour les dizaines… */
  const RANGS = ['unités', 'dizaines', 'centaines', 'unités de mille', 'dizaines de mille', 'centaines de mille', 'unités de millions', 'dizaines de millions', 'centaines de millions', 'unités de milliards'];
  const GROUPES = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de mille', 'centaines de mille', 'millions'];   // « nombre de … »
  const chiffre = (n, r) => Math.floor(n / 10 ** r) % 10;
  const nombreDe = (n, r) => Math.floor(n / 10 ** r);
  const des = r => 'des ' + RANGS[r];
  /* Morceaux non nuls, du plus grand rang au plus petit : 60 040 → [[6, 10 000], [4, 10]] */
  const morceaux = n => String(n).split('').map((c, i, t) => [+c, 10 ** (t.length - 1 - i)]).filter(([c]) => c);
  const decomp = n => morceaux(n).map(([c, p]) => `${c} × ${ecr(p)}`).join(' + ');

  /* ================= Écriture en lettres ================= */
  const U20 = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
  const DIZ = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante' };
  function deux(n, fin) {   // 1 à 99 ; fin : rien ne suit, donc « quatre-vingts » prend un s
    if (n < 20) return U20[n];
    if (n >= 80) return n === 80 ? `quatre-vingt${fin ? 's' : ''}` : `quatre-vingt-${U20[n - 80]}`;
    const d = n >= 60 ? 6 : Math.floor(n / 10), r = n - d * 10;
    return r === 0 ? DIZ[d] : r === 1 || r === 11 ? `${DIZ[d]}-et-${U20[r]}` : `${DIZ[d]}-${U20[r]}`;
  }
  function trois(n, fin) {   // 1 à 999
    const c = Math.floor(n / 100), r = n % 100;
    if (!c) return deux(r, fin);
    const cent = c === 1 ? 'cent' : `${U20[c]}-cent${fin && !r ? 's' : ''}`;
    return r ? `${cent}-${deux(r, fin)}` : cent;
  }
  function lettres(n) {
    if (!n) return U20[0];
    const md = Math.floor(n / 1e9), mi = Math.floor(n / 1e6) % 1000, k = Math.floor(n / 1000) % 1000, u = n % 1000, out = [];
    if (md) out.push(`${trois(md, true)} milliard${md > 1 ? 's' : ''}`);
    if (mi) out.push(`${trois(mi, true)} million${mi > 1 ? 's' : ''}`);   // « million » est un nom : quatre-vingts millions
    const mille = k ? (k === 1 ? 'mille' : `${trois(k, false)}-mille`) : '';
    if (k || u) out.push([mille, u ? trois(u, true) : ''].filter(Boolean).join('-'));
    return out.join(' ');
  }

  /* ================= Lecture des réponses tapées ================= */
  const MULT = { mille: 1e3, millier: 1e3, milliers: 1e3, million: 1e6, millions: 1e6, milliard: 1e9, milliards: 1e9 };
  /* « 68 000 000 », « 68000000 », « 43 billets », « 68 millions » → { n, mots } ; null si ce n'est pas un entier */
  function lire(s) {
    const m = String(s || '').toLowerCase().trim().match(/^(\d[\d\s]*)([a-zà-ÿ€œ' ’]*)$/);
    if (!m) return null;
    const mot = m[2].trim().split(/\s+/)[0], k = MULT[mot];
    return { n: Number(m[1].replace(/\s/g, '')) * (k || 1), mots: !!k };
  }
  /* Trou : un nombre entier en chiffres, avec ou sans espaces ; msgs : { valeur fausse: aide } */
  const num = (n, msgs = {}) => ({
    rep: ecr(n),
    check: s => {
      const x = lire(s);
      if (!x) return { ok: false, msg: 'Écris un nombre entier en chiffres.' };
      if (x.n === n) return x.mots ? { ok: false, msg: 'C’est le bon nombre, mais écris-le seulement avec des chiffres.' } : { ok: true };
      return { ok: false, msg: msgs[x.n] || '' };
    }
  });
  /* Trou : un nombre en lettres, avec ou sans traits d'union ; le s de vingt, cent, million est exigé */
  const enLettres = n => {
    const bon = normTexte(lettres(n)), sansS = t => t.split(' ').map(m => (m === 'trois' ? m : m.replace(/s$/, ''))).join(' ');
    return {
      rep: lettres(n),
      check: s => {
        const t = normTexte(s);
        if (t === bon) return { ok: true };
        if (/\d/.test(t)) return { ok: false, msg: 'Écris le nombre en lettres.' };
        return { ok: false, msg: sansS(t) === sansS(bon) ? 'Presque ! Regarde le s à la fin de vingt, cent, mille ou million.' : '' };
      }
    };
  };
  const signe = (a, b) => ({
    rep: a < b ? '<' : '>',
    check: s => {
      const t = normTexte(s), x = t === '<' || /inferieur|plus petit/.test(t) ? '<' : t === '>' || /superieur|plus grand/.test(t) ? '>' : null;
      if (!x) return { ok: false, msg: 'Réponds avec < ou >.' };
      return x === (a < b ? '<' : '>') ? { ok: true } : { ok: false, msg: String(a).length !== String(b).length ? 'Compte d’abord les chiffres de chaque nombre.' : 'Compare les chiffres un par un, en partant de la gauche.' };
    }
  });
  /* Pourquoi a < b (a et b différents) */
  function pourquoiCompare(a, b) {
    const A = String(a), B = String(b), sg = a < b ? '&lt;' : '&gt;';
    if (A.length !== B.length) return `${ecr(a)} ${sg} ${ecr(b)} : ${A.length} chiffres contre ${B.length}.`;
    const i = [...A].findIndex((c, k) => c !== B[k]);
    return `${ecr(a)} ${sg} ${ecr(b)} : au rang ${des(A.length - 1 - i)}, ${A[i]} ${sg} ${B[i]}.`;
  }

  /* ================= Tableau de numération ================= */
  const CLASSES = ['unités', 'mille', 'millions', 'milliards'];
  function tableau(n, nb = Math.ceil(String(n).length / 3)) {
    const t = String(n).padStart(nb * 3, ' ').split(''), cl = CLASSES.slice(0, nb).reverse();
    return `<table class="mu-tab mu-num"><tr>${cl.map((c, i) => `<th colspan="3" class="mu-c${i % 2}">${c}</th>`).join('')}</tr>
      <tr>${cl.map((_, i) => ['c', 'd', 'u'].map(x => `<th class="mu-c${i % 2}">${x}</th>`).join('')).join('')}</tr>
      <tr>${t.map((c, i) => `<td class="mu-c${Math.floor(i / 3) % 2}">${c.trim()}</td>`).join('')}</tr></table>`;
  }

  /* ================= Tirages ================= */
  /* n chiffres tous différents (le premier non nul) */
  const distincts = n => { let t; do { t = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, n); } while (!t[0]); return Number(t.join('')); };
  /* Deux nombres qui se ressemblent, à comparer */
  const PAIRES = [
    () => { const a = rand(1, 9), b = rand(1, 9), m = rand(1, 98) * 1000; return [m + b, m + a * 100]; },                                   // 3 009 et 3 900
    () => { const p = 10 ** rand(3, 6); return [p - rand(1, 9), p + rand(0, 2)]; },                                                        // 99 998 et 100 001
    () => { const m = rand(1, 98) * 1000, c = rand(2, 9); return [m + c * 100 + rand(1, 20), m + (c - 1) * 100 + rand(71, 99)]; },          // 47 815 et 47 792
    () => { const m = rand(10, 989) * 100, d = rand(1, 8), u = rand(d + 1, 9); return [m + d * 10 + u, m + u * 10 + d]; },                  // 4 589 et 4 598
    () => { const m = rand(2, 9) * 1e6, a = rand(1, 9); return [m + a * 10000, m + a * 100000]; }                                           // 2 040 000 et 2 400 000
  ];
  const paire = () => { const p = pick(PAIRES)(); return Math.random() < .5 ? p : p.reverse(); };
  /* Un grand nombre facile à dire : 2 300 015, 60 000 040… (classes : de la plus grande à la plus petite) */
  const facile = () => pick([20, 40, 60, 80, 100, 200, 300, 500, 12, 15, 7, 8, 30, 50]);

  MJ.Ent = { ecr, lettres, RANGS, GROUPES, chiffre, nombreDe, des, morceaux, decomp, lire, num, enLettres, signe, pourquoiCompare, tableau, distincts, paire, facile };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : quelle classe ? ---------- */
  C.triCategories = [
    { id: 'k', label: 'Moins d’un million', hint: '6 chiffres ou moins' },
    { id: 'm', label: 'Des millions', hint: '7, 8 ou 9 chiffres' },
    { id: 'g', label: 'Des milliards', hint: '10 chiffres ou plus' }
  ];
  const carte = t => `<span class="mu-carte${t.length > 11 ? ' mu-petit' : ''}">${t}</span>`;
  C.triItems = function (count = 12) {
    const ch = (cat, n) => ({ cat, html: carte(ecr(n)), why: `${ecr(n)} a ${String(n).length} chiffres.` });
    const k = shuffle([
      ch('k', rand(100, 999) * 1000), ch('k', 999999), ch('k', rand(10, 99) * 1000 + rand(1, 9)),
      (n => ({ cat: 'k', html: carte(`${n} milliers`), why: `${n} milliers = ${ecr(n * 1000)}.` }))(rand(2, 9) * 100),
      (n => ({ cat: 'k', html: carte(lettres(n)), why: `C’est ${ecr(n)}.` }))(pick([40, 60, 200, 300, 500]) * 1000)
    ]).slice(0, 4);
    const m = shuffle([
      ch('m', rand(2, 9) * 1e6), ch('m', rand(11, 99) * 1e6 + rand(1, 9) * 1000), ch('m', rand(101, 989) * 1e6),
      (n => ({ cat: 'm', html: carte(`${ecr(n * 1000)} milliers`), why: `1 000 milliers = 1 million, donc c’est ${n} million${n > 1 ? 's' : ''}.` }))(rand(1, 9)),
      (n => ({ cat: 'm', html: carte(lettres(n)), why: `C’est ${ecr(n)}.` }))(pick([3, 8, 20, 80, 100]) * 1e6)
    ]).slice(0, 4);
    const g = shuffle([
      ch('g', rand(1, 9) * 1e9), ch('g', rand(1, 9) * 1e9 + rand(1, 9) * 1000), ch('g', rand(11, 99) * 1e9),
      (n => ({ cat: 'g', html: carte(`${ecr(n * 1000)} millions`), why: `1 000 millions = 1 milliard, donc c’est ${n} milliard${n > 1 ? 's' : ''}.` }))(rand(1, 9)),
      (n => ({ cat: 'g', html: carte(lettres(n)), why: `C’est ${ecr(n)}.` }))(rand(2, 9) * 1e9)
    ]).slice(0, 4);
    return shuffle([...k, ...m, ...g]).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Le musée peut ouvrir !', parfait: 'Aucune erreur : Talpa te confie les clés du musée !', reste: 'Étiquettes', unite: 'étiquette',
    consigne: 'Compte les chiffres (ou les classes) de chaque nombre, puis glisse l’étiquette dans la bonne vitrine.', choisir: 'Choisis maintenant une vitrine.', rate: 'Pas cette vitrine !', nomCible: 'Vitrine'
  };

  /* ---------- Bulles (questions de tout le chapitre) ---------- */
  const b = t => `<span class="mu-bul${t.length > 8 ? ' mu-mini' : ''}">${t}</span>`;
  const choix = (bon, faux) => {
    const vus = new Set([bon]), out = [{ html: b(bon), good: true }];
    for (const f of shuffle(faux)) { if (out.length >= 4) break; if (!vus.has(f)) { vus.add(f); out.push({ html: b(f), good: false }); } }
    return shuffle(out);
  };
  const petit = t => `<br><small>${t}</small>`;
  const QB = [
    () => { // chiffre des…
      const n = distincts(6), r = rand(0, 5);
      return { q: `${ecr(n)}${petit(`chiffre ${des(r)} ?`)}`, why: `Dans ${ecr(n)}, le chiffre ${des(r)} est ${chiffre(n, r)}.`, choices: choix(String(chiffre(n, r)), [0, 1, 2, 3, 4, 5].map(i => String(chiffre(n, i)))) };
    },
    () => { // nombre de…
      const n = distincts(4), r = rand(1, 2);
      return { q: `${ecr(n)}${petit(`nombre de ${GROUPES[r]} ?`)}`, why: `${ecr(n)} = ${nombreDe(n, r)} ${GROUPES[r]} et ${n % 10 ** r} unité${n % 10 ** r > 1 ? 's' : ''}.`, choices: choix(ecr(nombreDe(n, r)), [String(chiffre(n, r)), ecr(nombreDe(n, 3 - r)), ecr(n % 10 ** r), ecr(nombreDe(n, r) + 1)]) };
    },
    () => { // million, milliard
      const [q, v] = pick([['1 million = ?', 1e6], ['1 milliard = ?', 1e9], ['1 000 milliers = ?', 1e6], ['1 000 millions = ?', 1e9], ['100 milliers = ?', 1e5]]);
      return { q, why: `C’est ${ecr(v)} : un 1 suivi de ${String(v).length - 1} zéros.`, choices: choix(ecr(v), [1e4, 1e5, 1e6, 1e8, 1e9].map(ecr)) };
    },
    () => { // en lettres → en chiffres, avec des zéros au milieu
      const a = rand(2, 9), c = pick([4, 5, 7, 20, 40, 80, 300]), n = a * 1000 + c;
      return { q: lettres(n), why: `${a} mille et ${c} : ${ecr(n)}.`, choices: choix(ecr(n), [a * 10000 + c, a * 100 + c, a * 1000 + (c < 100 ? c * 10 : c / 10), a * 1000 + (c < 10 ? c * 100 : c / 10)].map(ecr)) };
    },
    () => { // 35 centaines
      const k = rand(11, 69), [m, p] = pick([['dizaines', 10], ['centaines', 100]]);
      return { q: `${k} ${m} = ?`, why: `${k} × ${p} = ${ecr(k * p)}.`, choices: choix(ecr(k * p), [k * 10, k * 100, k * 1000, k + p].map(ecr)) };
    },
    () => { // recomposer
      const a = rand(2, 9), c = rand(2, 9), [p, q] = pick([[1000, 10], [1000, 100], [10000, 100], [10000, 10]]), n = a * p + c * q;
      return { q: `${a} × ${ecr(p)} + ${c} × ${q}`, why: `${ecr(a * p)} + ${ecr(c * q)} = ${ecr(n)}.`, choices: choix(ecr(n), [a * p + c * q / 10, a * p + c, a * p / 10 + c * q, a * p + c * (q === 10 ? 100 : 10)].map(x => ecr(Math.round(x)))) };
    },
    () => { // le plus grand / le plus petit
      const m = rand(1, 9), [x, y] = [rand(1, 4), rand(5, 9)], L = [m * 1000 + x * 100 + y, m * 1000 + y * 100 + x, m * 1000 + x * 10 + y, m * 1000 + y * 10 + x], max = Math.random() < .5, v = max ? Math.max(...L) : Math.min(...L);
      return { q: `Le plus ${max ? 'grand' : 'petit'} ?`, why: `${L.slice().sort((s, t) => s - t).map(ecr).join(' &lt; ')}.`, choices: choix(ecr(v), L.map(ecr)) };
    },
    () => { // juste avant, juste après
      const p = pick([100, 1000, 10000]) * rand(1, 9), ap = Math.random() < .4, v = ap ? p : p - 1;
      return { q: ap ? `${ecr(p - 1)} + 1 = ?` : `${ecr(p)} − 1 = ?`, why: ap ? `Juste après ${ecr(p - 1)}, il y a ${ecr(p)}.` : `Juste avant ${ecr(p)}, il y a ${ecr(p - 1)}.`, choices: choix(ecr(v), [p - 10, p - 2, p + 1, p + 10, ap ? p - 100 : p].filter(x => x > 0).map(ecr)) };
    }
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les bulles des thermes', intro: 'Une question s’affiche en haut. Vise avec la fontaine la bulle qui porte la bonne réponse.', feu: '🫧 Ouvrir les thermes', perdu: 'Le bassin est vide !', fini: 'Les thermes ferment !' };

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch01'] = C;
})(window.MJ);
