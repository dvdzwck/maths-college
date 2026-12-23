/* Contenu du chapitre 7 de 6e « Distance, cercle et triangles » (univers « Le Cirque des compas »).
   Ce fichier contient :
   - MJ.Cirq : cercles (cercle), triangles à l'échelle, codés et cotés (triangle, pose), réponses tapées (signe, nombre),
     longueurs d'un triangle constructible ou non (longueurs, pourquoiTri) et la case de réponse des mini-jeux (champ) ;
   - le jeu de tri (isocèle, équilatéral, rectangle) et les questions du jeu de bulles.
   S'appuie sur MJ.Ciel (6e, chapitre 2) : à charger après lui. Chaque question montre sa figure ou donne ses longueurs (règle de David).
   Source : la leçon de David « [cours]Distance, cercle et triangles.tex », ses exercices et ses questions flash (Drive, 6e, chapitre 7). */
(function (MJ) {
  const { h, rand, pick, shuffle, dec } = MJ.U;
  const { fig, T, N, lettres, sur, vers, milieu, mot, num } = MJ.Ciel;
  const n1 = x => Math.round(x * 10) / 10;
  const COUL = { ink: '#1b2145', bleu: '#1c5fc4', rouge: '#d6336c', vert: '#2b8a3e', orange: '#d9480f', gris: '#9aa3c7' };

  /* ================= Figures =================
     cercle({ cercles: [{ c: 'O' ou [x, y], r, col, fond, dash, w }], …options de MJ.Ciel.fig }) : les noms des points évitent les cercles */
  function cercle(o) {
    const P = o.pts || {}, evite = [...(o.evite || [])];
    let sous = o.sous || '';
    (o.cercles || []).forEach(k => {
      const c = typeof k.c === 'string' ? P[k.c] : k.c, pt = i => [c[0] + k.r * Math.cos(i * Math.PI / 18), c[1] + k.r * Math.sin(i * Math.PI / 18)];
      sous += `<circle cx="${n1(c[0])}" cy="${n1(c[1])}" r="${n1(k.r)}" fill="${k.fond || 'none'}" stroke="${COUL[k.col] || k.col || COUL.ink}" stroke-width="${k.w || 3}"${k.dash ? ' stroke-dasharray="4 8"' : ''}/>`;
      for (let i = 0; i < 36; i++) evite.push([pt(i), pt(i + 1)]);
    });
    return fig(Object.assign({}, o, { sous, evite }));
  }
  /* sommets A, B, C d'un triangle de longueurs AB, AC, BC, tourné de « angle » degrés, agrandi et centré dans le cadre */
  function pose([ab, ac, bc], W, H, { m = 40, angle = rand(-20, 20), miroir = Math.random() < .5 } = {}) {
    const x = (ab * ab + ac * ac - bc * bc) / (2 * ab), y = -Math.sqrt(Math.max(0, ac * ac - x * x)), a = angle * Math.PI / 180;
    const L = [[0, 0], [ab, 0], [x, y]].map(([u, v]) => [miroir ? -u : u, v]).map(([u, v]) => [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)]);
    const X = L.map(p => p[0]), Y = L.map(p => p[1]), x0 = Math.min(...X), x1 = Math.max(...X), y0 = Math.min(...Y), y1 = Math.max(...Y), k = Math.min((W - 2 * m) / (x1 - x0), (H - 2 * m) / (y1 - y0));
    return L.map(([u, v]) => [W / 2 + (u - (x0 + x1) / 2) * k, H / 2 + (v - (y0 + y1) / 2) * k]);
  }
  /* triangle({ L: [AB, AC, BC], noms: ['A', 'B', 'C'], marques: ['AC', 'BC'], droit: 'A', mes: { AB: '6 cm' }, w, h, m, angle, muet, remplir }) :
     dans marques, droit et mes, les lettres A, B, C désignent les sommets dans l'ordre de « noms » */
  function triangle(o) {
    const W = o.w || 380, H = o.h || 210, fs = o.fs || 20, S = pose(o.L, W, H, { m: o.m || 44, angle: o.angle, miroir: o.miroir }), i = { A: 0, B: 1, C: 2 }, nm = o.muet ? ['_a', '_b', '_c'] : o.noms, pts = {};
    nm.forEach((n, k) => { pts[n] = S[k]; });
    let plus = '';
    const evite = [], G = [(S[0][0] + S[1][0] + S[2][0]) / 3, (S[0][1] + S[1][1] + S[2][1]) / 3];
    if (o.droit) {
      const k = i[o.droit], p = S[k], [q, r] = [0, 1, 2].filter(x => x !== k).map(x => vers(p, S[x])), t = o.petit ? 10 : 15, a = sur(p, q, t), b = sur(p, r, t), c = sur(a, r, t);
      plus += `<path d="M${a.map(n1).join(' ')} L${c.map(n1).join(' ')} L${b.map(n1).join(' ')}" fill="none" stroke="${COUL.orange}" stroke-width="2.6"/>`;
    }
    Object.entries(o.mes || {}).forEach(([cote, txt]) => {
      const p = S[i[cote[0]]], q = S[i[cote[1]]], m = milieu(p, q), u = vers(p, q), v = [u[1], -u[0]], s = (m[0] - G[0]) * v[0] + (m[1] - G[1]) * v[1] > 0 ? 1 : -1, e = fs * (.75 + .75 * Math.abs(v[0])), t = sur(m, v, s * (e + 4));
      plus += `<text x="${n1(t[0])}" y="${n1(t[1] + fs * .33)}" text-anchor="middle" font-size="${fs}" fill="${COUL.vert}" class="ob-mes" stroke="#fff" stroke-width="6">${txt}</text>`;
      evite.push([[t[0] - 18, t[1]], [t[0] + 18, t[1]]]);
    });
    const c2 = x => [nm[i[x[0]]], nm[i[x[1]]]];
    const sous = `<path d="M${S.map(p => p.map(n1).join(' ')).join(' L')} Z" fill="${o.remplir || '#fff3bf'}"/>`;
    return fig({ w: W, h: H, fs, fond: o.fond, classe: o.classe || 'ob-q', aria: o.aria || 'Un triangle', pts: o.muet ? {} : pts, sous, plus, evite,
      traits: ['AB', 'AC', 'BC'].map(x => ({ t: 's', p: [S[i[x[0]]], S[i[x[1]]]], w: o.petit ? 3.5 : 3 })), marques: (o.marques || []).map(x => { const [a, b] = c2(x); return [pts[a], pts[b], o.traits || 2]; }) });
  }

  /* ================= Nombres et triangles constructibles ================= */
  const cm = (x, u = 'cm') => `${dec(x)} ${u}`;
  const constructible = L => { const s = [...L].sort((a, b) => a - b); return s[2] < s[0] + s[1]; };
  /* trois longueurs entières ; type : 'oui' (constructible), 'non' (trop court), 'plat' (points alignés) */
  function longueurs(type, max = 9) {
    for (;;) {
      const a = rand(2, max - 2), b = rand(2, max - 2), c = type === 'plat' ? a + b : type === 'non' ? a + b + rand(1, 4) : rand(3, a + b - 1);
      if (type === 'oui' && !(constructible([a, b, c]) && c <= max + 2 && !(a === b && b === c))) continue;
      if (c > max + 5) continue;
      return shuffle([a, b, c]);
    }
  }
  function pourquoiTri(L, u = 'cm') {
    const [a, b, c] = [...L].sort((x, y) => x - y), s = a + b;
    return `La plus grande longueur est ${cm(c, u)}, et ${a} + ${b} = ${s}${c === s ? ' aussi' : ''}. ${c < s ? `${c} &lt; ${s} : le triangle est constructible.` : c === s ? `C’est égal : les trois points sont alignés, ce n’est pas un vrai triangle.` : `${c} &gt; ${s} : les deux petits côtés ne se rejoignent pas.`}`;
  }

  /* ================= Réponses tapées ================= */
  const signe = bon => ({ rep: bon, check: s => { const v = String(s).trim().replace(/inf[eé]rieur.*/i, '<').replace(/sup[eé]rieur.*/i, '>').replace(/[ée]gale?.*/i, '='); return { ok: v === bon, msg: /^[<>=]$/.test(v) ? '' : 'Écris &lt;, &gt; ou =.' }; } });
  const lettre = (bon, msg = '') => ({ rep: bon, check: s => ({ ok: MJ.Ciel.canon(s) === MJ.Ciel.canon(bon), msg }) });
  /* case de réponse d'un mini-jeu : champ(unite, valider(texte)) */
  function champ(unite, valider) {
    const i = h('input', { class: 'q-trou cq-saisie', size: 4, inputmode: 'decimal', autocomplete: 'off', 'aria-label': 'Ta réponse' }), b = h('button', { class: 'btn', type: 'button' }, 'Valider');
    const go = () => { if (!i.readOnly && i.value.trim()) valider(i.value, i); };
    b.addEventListener('click', go);
    i.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    i.addEventListener('input', () => i.classList.remove('ko'));
    return { el: h('div', { class: 'cq-champ' }, i, h('span', {}, unite), b), input: i, fermer() { i.readOnly = true; b.remove(); } };
  }

  MJ.Cirq = { COUL, cercle, pose, triangle, cm, constructible, longueurs, pourquoiTri, signe, lettre, champ };

  /* ================= Données du chapitre ================= */
  const C = {};

  /* ---------- Glisser-déposer : isocèle, équilatéral ou rectangle ? ---------- */
  C.triCategories = [
    { id: 'iso', label: 'Isocèle', hint: 'deux côtés de même longueur' },
    { id: 'equi', label: 'Équilatéral', hint: 'trois côtés de même longueur' },
    { id: 'rect', label: 'Rectangle', hint: 'un angle droit' }
  ];
  const mini = o => triangle(Object.assign({ w: 146, h: 92, m: 12, muet: true, petit: true, fond: false, classe: 'ob-mini', remplir: '#ffe8a3' }, o));
  C.triItems = function (count = 12) {
    const items = [], v = t => `<span class="ob-vie">${t}</span>`;
    const [a, b, c, d, e, f, g, i, j] = lettres(9), x = rand(3, 9), y = rand(4, 8), z = pick([y - 2, y + 2, y + 3]);
    const ISO = 'Deux côtés de même longueur : il est isocèle.', EQ = 'Trois côtés de même longueur : il est équilatéral.', RE = 'Il a un angle droit : il est rectangle.';
    items.push(
      { cat: 'iso', html: mini({ L: [4, 5, 5], marques: ['AC', 'BC'], angle: rand(-15, 15) }), why: `Le codage montre deux côtés égaux. ${ISO}` },
      { cat: 'iso', html: mini({ L: [7, 4.6, 4.6], marques: ['AC', 'BC'], traits: 1, angle: rand(-15, 15) }), why: `Le codage montre deux côtés égaux. ${ISO}` },
      { cat: 'iso', html: v(`Côtés : ${shuffle([y, y, z]).map(k => `${k} cm`).join(', ')}`), why: `Deux côtés mesurent ${y} cm. ${ISO}` },
      { cat: 'iso', html: v(T(`$${a}${b}$ = $${a}${c}$ = ${y} cm<br>$${b}${c}$ = ${z} cm`)), why: T(`$${a}${b}$ = $${a}${c}$ : il est isocèle en $${a}$.`) },
      { cat: 'iso', html: v('J’ai un sommet principal et une base'), why: 'Ce sont les mots du triangle isocèle.' },
      { cat: 'equi', html: mini({ L: [5, 5, 5], marques: ['AB', 'AC', 'BC'], angle: rand(-15, 15) }), why: `Les trois côtés ont le même codage. ${EQ}` },
      { cat: 'equi', html: mini({ L: [5, 5, 5], marques: ['AB', 'AC', 'BC'], traits: 1, angle: rand(40, 80) }), why: `Les trois côtés ont le même codage. ${EQ}` },
      { cat: 'equi', html: v(`Côtés : ${x} cm, ${x} cm, ${x} cm`), why: `Les trois côtés mesurent ${x} cm. ${EQ}` },
      { cat: 'equi', html: v(T(`$${d}${e}$ = $${e}${f}$ = $${f}${d}$`)), why: EQ },
      { cat: 'equi', html: v('Mes trois côtés sont égaux'), why: EQ },
      { cat: 'rect', html: mini({ L: [6, 4, Math.hypot(6, 4)], droit: 'A', angle: rand(-15, 15) }), why: `Le petit carré code un angle droit. ${RE}` },
      { cat: 'rect', html: mini({ L: [5, 3, Math.hypot(5, 3)], droit: 'A', angle: pick([90, 150, 200]) }), why: `Le petit carré code un angle droit. ${RE}` },
      { cat: 'rect', html: v(T(`J’ai un angle droit en $${g}$`)), why: RE },
      { cat: 'rect', html: v(T(`Mon hypoténuse est $[${i}${j}]$`)), why: 'L’hypoténuse est le côté opposé à l’angle droit : seul un triangle rectangle en a une.' },
      { cat: 'rect', html: v('Pour me tracer, il faut une équerre'), why: 'L’équerre sert à tracer l’angle droit : c’est le triangle rectangle.' });
    const G = ['iso', 'equi', 'rect'].flatMap(k => shuffle(items.filter(it => it.cat === k)).slice(0, 4));
    return shuffle(G).slice(0, count);
  };
  C.triExplain = it => it.why;
  C.triTextes = {
    titre: 'Tout le monde est en piste !', parfait: 'Sans aucune erreur : quelle entrée en scène !', reste: 'Triangles', unite: 'triangle',
    consigne: 'Isocèle, équilatéral ou rectangle ? Glisse chaque triangle vers son chapiteau.', choisir: 'Choisis maintenant un chapiteau.', rate: 'Pas ce chapiteau !', nomCible: 'Chapiteau'
  };

  /* ---------- Bulles : questions de tout le chapitre ---------- */
  const b = (t, petit) => `<span class="cq-bul${petit ? ' cq-petit' : ''}">${t}</span>`;
  const choix = (bon, faux, petit) => shuffle([{ html: b(bon, petit), good: true }, ...shuffle([...new Set(faux)].filter(f => f !== bon)).slice(0, 3).map(f => ({ html: b(f, petit), good: false }))]);
  const Q = (txt, f = '') => `<div class="ob-bul-q">${f}<span>${T(txt)}</span></div>`;
  const petit = (p, q, c) => cercle({ w: 130, h: 116, fs: 20, fond: false, classe: 'cq-fig-bul', cercles: [{ c: [65, 58], r: 48, fond: '#fff3bf' }], traits: [{ t: 's', p: [p, q], c, w: 5 }], pts: { _O: [65, 58] }, aria: 'Un cercle, son centre et un segment en couleur' });
  const surC = (deg, r = 48) => [65 + r * Math.cos(deg * Math.PI / 180), 58 + r * Math.sin(deg * Math.PI / 180)];
  const SEG = ['un rayon', 'un diamètre', 'une corde', 'un côté'];
  const u = n => `${dec(n)} cm`;
  const QB = [
    () => { const n = rand(2, 15); return { q: Q(`Rayon : ${n} cm. Diamètre ?`), why: `Diamètre = 2 × rayon = 2 × ${n} = ${2 * n} cm.`, choices: choix(u(2 * n), [u(n), u(n + 2), u(2 * n + 1), u(4 * n), u(n / 2)].filter(z => z !== u(2 * n))) }; },
    () => { const n = rand(2, 15); return { q: Q(`Diamètre : ${2 * n} cm. Rayon ?`), why: `Le rayon est la moitié du diamètre : ${2 * n} ÷ 2 = ${n} cm.`, choices: choix(u(n), [u(2 * n), u(4 * n), u(n + 1), u(n + 2)]) }; },
    () => { const n = pick([3, 5, 7, 9]); return { q: Q(`Diamètre : ${n} cm. Rayon ?`), why: `${n} ÷ 2 = ${dec(n / 2)} cm.`, choices: choix(u(n / 2), [u(2 * n), u(n), u((n + 1) / 2 + 1), u(n - 2)]) }; },
    () => { const a = rand(0, 359); return { q: Q('Le segment rouge est…', petit([65, 58], surC(a), 'rouge')), why: 'Il joint le centre à un point du cercle : c’est un rayon.', choices: choix('un rayon', SEG, true) }; },
    () => { const a = rand(0, 359); return { q: Q('Le segment vert est…', petit(surC(a), surC(a + 180), 'vert')), why: 'Il joint deux points du cercle en passant par le centre : c’est un diamètre.', choices: choix('un diamètre', SEG.filter(x => x !== 'une corde'), true) }; },
    () => { const a = rand(0, 359); return { q: Q('Le segment bleu est…', petit(surC(a), surC(a + pick([85, 110, 130])), 'bleu')), why: 'Il joint deux points du cercle sans passer par le centre : c’est une corde.', choices: choix('une corde', SEG, true) }; },
    () => { const n = rand(2, 9); return { q: Q(`Tous les points à exactement ${n} cm de $O$ forment…`), why: 'Tous les points à la même distance de $O$ forment un cercle.'.replace('$O$', N('O')), choices: choix('un cercle', ['un disque', 'un segment', 'un triangle'], true) }; },
    () => { const n = rand(2, 9); return { q: Q(`Tous les points à ${n} cm <u>ou moins</u> de $O$ forment…`), why: 'Le bord et tout l’intérieur : c’est un disque.', choices: choix('un disque', ['un cercle', 'un segment', 'une corde'], true) }; },
    () => { const r = rand(3, 9), k = pick([-1, 0, 1]), d = r + k * pick([1, 2]); return { q: Q(`Cercle de centre $O$, de rayon ${r} cm. $OM$ = ${d} cm. $M$ est…`), why: k ? `${d} ${k < 0 ? '&lt;' : '&gt;'} ${r} : $M$ est à l’${k < 0 ? 'intérieur' : 'extérieur'}.`.replace('$M$', N('M')) : `${N('OM')} est égal au rayon : ${N('M')} est sur le cercle.`, choices: choix(k < 0 ? 'à l’intérieur' : k ? 'à l’extérieur' : 'sur le cercle', ['à l’intérieur', 'à l’extérieur', 'sur le cercle', 'au centre'], true) }; },
    () => { const n = rand(2, 12); return { q: Q(`$I$ est le milieu de $[AB]$ et $AB$ = ${2 * n} cm. $IA$ = ?`), why: `On prend la moitié : ${2 * n} ÷ 2 = ${n} cm.`, choices: choix(u(n), [u(2 * n), u(4 * n), u(n + 1), u(n + 2)]) }; },
    () => { const n = rand(2, 12); return { q: Q(`$I$ est le milieu de $[AB]$ et $IA$ = ${n} cm. $AB$ = ?`), why: `On prend le double : 2 × ${n} = ${2 * n} cm.`, choices: choix(u(2 * n), [u(n), u(2 * n + 1), u(n + 3), u(4 * n)].filter(z => z !== u(2 * n))) }; },
    () => { const n = rand(3, 9); return { q: Q(`Triangle de côtés ${n} cm, ${n} cm et ${n} cm : il est…`), why: 'Trois côtés égaux : il est équilatéral.', choices: choix('équilatéral', ['rectangle', 'aplati', 'impossible'], true) }; },
    () => { const n = rand(4, 8), m = n + pick([-2, 2]); return { q: Q(`Triangle de côtés ${n} cm, ${m} cm et ${n} cm : il est…`), why: 'Deux côtés égaux : il est isocèle.', choices: choix('isocèle', ['équilatéral', 'aplati', 'impossible'], true) }; },
    () => { const n = rand(2, 10); return { q: Q(`Périmètre d’un triangle équilatéral de côté ${n} cm ?`), why: `3 côtés égaux : 3 × ${n} = ${3 * n} cm.`, choices: choix(u(3 * n), [u(2 * n), u(4 * n), u(n + 3), u(3 * n + 1)].filter(z => z !== u(3 * n))) }; },
    () => { const t = pick(['oui', 'non']), L = longueurs(t, 7); return { q: Q(`Triangle de côtés ${L.map(k => `${k} cm`).join(', ')} ?`), why: pourquoiTri(L), choices: shuffle([{ html: b('possible', true), good: t === 'oui' }, { html: b('impossible', true), good: t !== 'oui' }]) }; },
    () => ({ q: Q('Quel instrument reporte une longueur ?'), why: 'Le compas garde le même écartement : il reporte une longueur.', choices: choix('le compas', ['l’équerre', 'la gomme', 'le rapporteur'], true) }),
    () => ({ q: Q('Le plus court chemin entre $A$ et $B$ est…'), why: 'La ligne droite, donc le segment, est le plus court chemin.', choices: choix(T('le segment $[AB]$'), ['un arc', 'un cercle', 'un détour'], true) })
  ];
  let sac = [];
  C.bubbleQuestion = () => { if (!sac.length) sac = shuffle(QB); return sac.pop()(); };
  C.QB = QB;   // pour les vérifications
  C.bullesTextes = { titre: 'Les ballons du clown', intro: 'Une question apparaît en haut. Touche le ballon qui porte la bonne réponse : le canon à confettis le fera éclater !', feu: '🎉 Envoyer les ballons', perdu: 'Plus de confettis !', fini: 'Le numéro est terminé !' };
  C.aideSaisie = 'Tape ta réponse : un nombre, un mot ou une lettre.';

  MJ.CONTENT = MJ.CONTENT || {};
  MJ.CONTENT['6e/ch07'] = C;
})(window.MJ);
