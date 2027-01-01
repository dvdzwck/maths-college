/* Le Diamant de l’Express de nuit · 3e, période 1 (progression de David : septembre-octobre, chapitres 1 à 4).
   Une enquête : on entre dans le wagon de son choix, on interroge six voyageurs, on trouve cinq preuves. Chaque preuve innocente un seul voyageur,
   et c’est l’élève qui trouve lequel sur le tableau d’enquête. Le dernier est coupable : il change avec le numéro de l’affaire. Puis poursuite sur le toit.
   Arithmétique = ch. 1, Thalès = ch. 2, fonctions = ch. 3, Scratch = ch. 4.
   Chaque énigme : tirage(R, d) donne ses nombres (d : ceux des énigmes d’avant), rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { champ, bouton, svg, T } = E, C = E.COUL, FAIT = E.fait, S = MJ.Scr, frac = U.frac;
  E.familles({ piano: 'express/f-piano.mp3', cordes: 'express/f-cordes.mp3', gare: 'express/f-gare.mp3' });
  E.bruits(Object.fromEntries(['porte', 'depart', 'vitrine', 'billet', 'assiettes', 'pas', 'robot', 'cles', 'lampe', 'ombre', 'vapeur', 'frein', 'grue', 'tampon', 'accuse', 'poursuite', 'mallette', 'arrivee'].map(n => [n, `express/${n}.mp3`]).concat(['indice', 'preuve', 'alerte'].map(n => [n, `express/e-${n}.mp3`]))));
  E.fonds({ voyage: ['express/fond-voyage.mp3', 41.73913, .24], enquete: ['express/fond-enquete.mp3', 41.73913, .22], tension: ['express/fond-tension.mp3', 34.28571, .26], poursuite: ['express/fond-poursuite.mp3', 25.26316, .32] });
  const div = (html, cl = '') => h('div', { class: cl, html });
  const s_ = n => n > 1 ? 's' : '', V = s => `<i class="var">${s}</i>`, pgcd = (a, b) => b ? pgcd(b, a % b) : a;
  const tx = (x, y, t, s = 26, c = '#fff', a = 'middle', plus = '') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}" ${plus}>${t}</text>`;
  const heure = m => `21 h ${String(m).padStart(2, '0')}`;
  const nb = (label, o = {}) => champ({ label, ...o });
  /* Vérifie des champs numériques : vides → rappel gratuit ; sinon chaque champ se colore */
  const verifier = (cs, vs, vide) => { if (cs.some(c => !c.v.trim())) { E.dire(vide || 'Il reste une case vide.'); return null; } const r = cs.map((c, i) => E.egal(c.v, vs[i])); cs.forEach((c, i) => c.marque(r[i])); return r; };

  /* Relier deux colonnes : bons[i] = réponse de gauche[i]. Un nouveau choix remplace l’ancien lien. */
  const COLS = ['#f0bf5a', '#8ec9ff', '#8fe0a8', '#ff9db0'];
  const relier = ({ zone, etat, non, ok, garder }, G, D, bons, bt, fin) => {
    etat.lien = etat.lien || {}; let main = null;
    const t = h('div', { class: 'tuyaux relie' }), g = h('div'), dr = h('div', { class: 'droite' }), s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); t.append(g, dr, s);
    const bg = G.map((x, i) => h('button', { class: 'tuile', type: 'button', html: x, onclick: () => { U.sound('pop'); main = i; delete etat.lien[i]; peindre(); } }));
    const bd = D.map((x, j) => h('button', { class: 'tuile', type: 'button', html: x, onclick: () => { if (main == null) return E.dire('Choisis d’abord une étiquette à gauche.'); Object.keys(etat.lien).forEach(k => { if (etat.lien[k] === j) delete etat.lien[k]; }); etat.lien[main] = j; main = null; U.sound('pop'); garder(); peindre(); } }));
    g.append(...bg); dr.append(...bd);
    const peindre = () => {
      bg.forEach((b, i) => { b.setAttribute('aria-pressed', main === i); b.style.boxShadow = etat.lien[i] != null ? `inset -8px 0 0 ${COLS[i]}` : ''; }); bd.forEach((b, j) => { const k = Object.keys(etat.lien).find(k => etat.lien[k] === j); b.style.boxShadow = k != null ? `inset 8px 0 0 ${COLS[k]}` : ''; });
      const r = t.getBoundingClientRect(); if (!r.width) return; s.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
      s.innerHTML = Object.entries(etat.lien).map(([i, j]) => { const a = bg[i].getBoundingClientRect(), b = bd[j].getBoundingClientRect(), x1 = a.right - r.left, y1 = a.top - r.top + a.height / 2, x2 = b.left - r.left, y2 = b.top - r.top + b.height / 2, m = (x1 + x2) / 2; return `<path d="M${x1} ${y1}C${m} ${y1} ${m} ${y2} ${x2} ${y2}" stroke="${COLS[i]}" stroke-width="8" fill="none"/>`; }).join('');
    };
    new ResizeObserver(peindre).observe(t);
    zone.append(t, bouton(bt, () => {
      if (Object.keys(etat.lien).length < G.length) return E.dire('Il reste une étiquette à relier.');
      const faux = G.map((_, i) => i).filter(i => D[etat.lien[i]] !== bons[i]); if (!faux.length) return ok(fin);
      faux.forEach(i => delete etat.lien[i]); garder(); peindre(); non(`${faux.length} lien${s_(faux.length)} ${faux.length > 1 ? 'sont faux : ils se sont effacés' : 'est faux : il s’est effacé'}.`);
    }));
  };

  /* ---------- Les voyageurs et les preuves ---------- */
  const QUI = {
    diva: { nom: 'La diva Hippolyta', lieu: 'salon', mot: 'Mon diamant ! On m’a volé mon Étoile des Neiges ! Et ne me regardez pas comme ça : on a déjà vu des divas voler leur propre bijou, mais pas moi !' },
    chef: { nom: 'Le chef Colvert', lieu: 'restaurant', mot: 'Un voleur ? Dans MON train ? Coin ! Faites vite, mon soufflé attend, et un soufflé n’attend jamais.' },
    comtesse: { nom: 'La comtesse de Bêlépine', lieu: 'couloir', mot: 'Moi, la brebis galeuse ? Quelle audace ! J’ai déjà trois diamants, mon cher. Un quatrième ne va plus avec rien.' },
    professeur: { nom: 'Le professeur Hululu', lieu: 'panorama', mot: 'Hou ! Je n’ai rien vu : j’observais Saturne. Les étoiles, je préfère les regarder que les voler.' },
    magicien: { nom: 'Mirobol le magicien', lieu: 'fourgon', mot: 'Oui, je porte un masque. Non, il ne s’enlève pas. Je fais disparaître les lapins, pas les diamants !' },
    colonel: { nom: 'Le colonel Ivoire', lieu: 'loco', mot: 'Je m’exerce à pelleter le charbon. J’ai une mémoire d’éléphant : tout ce que je vous dis est exact au centimètre près !' }
  };
  const IDS = Object.keys(QUI);
  /* Les cinq preuves : épreuve qui la donne → caractéristique du voyageur, texte de la preuve, raison qui innocente */
  const PREUVES = {
    billet: { nom: 'Billet', texte: d => `Le numéro du billet du voleur est un multiple de ${d.billet.k}.`, raison: (d, q) => `${q.billet} n’est pas un multiple de ${d.billet.k}` },
    ombre: { nom: 'Taille', texte: d => `Le voleur a touché la lucarne avec sa tête : il mesure au moins ${d.ombre.k * d.ombre.MN} cm.`, raison: (d, q) => `${q.taille} cm, c’est moins que ${d.ombre.k * d.ombre.MN} cm` },
    farine: { nom: 'Pointure', texte: d => `Le voleur chausse au moins du ${POINT[d.farine.t]}.`, raison: (d, q) => `du ${q.pointure}, c’est plus petit que du ${POINT[d.farine.t]}` },
    robot: { nom: 'Cabine', texte: d => `Pendant le vol, le robot Valise bloquait la porte de la cabine ${d.robot.cab} : son voyageur était enfermé.`, raison: (d) => `le robot bloquait la cabine ${d.robot.cab}` },
    vitesse: { nom: 'Heure', texte: d => `Le vol a eu lieu à ${heure(d.vitesse.t0)}, quand le train roulait à 20 km/h.`, raison: (d, q) => `à ${heure(d.vitesse.t0)}, un témoin l’a vu ailleurs` }
  };
  const POINT = { 23: 35, 24: 37, 25: 38, 26: 40, 27: 41, 28: 43, 29: 44 };
  const affaire = () => E.donnees('affaire');
  E.coupable = () => affaire().ordre[0];
  const interroge = id => !!E.etat().faits['s-' + id], innocent = id => !!E.etat().faits['i-' + id], nbInno = () => IDS.filter(innocent).length;
  const TOUT = () => Object.fromEntries(ENIGMES.map(e => [e.id, E.donnees(e.id)]));
  const gainPreuve = id => () => E.noter('p-' + id, `Preuve : ${PREUVES[id].nom.toLowerCase()}`, PREUVES[id].texte(TOUT()));
  const suitePreuve = id => () => E.bruitage('preuve') && E.dire(`Nouvelle preuve ! ${PREUVES[id].texte(TOUT())} Ouvre le tableau pour voir qui n’y correspond pas.`);

  /* ---------- Figures de Thalès ---------- */
  const seg = (a, b, c = '#8ec9ff', w = 5, plus = '') => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
  const pt = ([x, y], n, dx, dy) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff"/>` + tx(x + dx, y + dy, n, 30, '#ffe7a8');
  const TRIOS = [['A', 'B', 'C', 'M', 'N'], ['S', 'R', 'T', 'E', 'F'], ['O', 'K', 'L', 'G', 'H'], ['I', 'P', 'Q', 'D', 'E']];
  const segEg = (a, b) => a === b || a === b.split('').reverse().join('');

  /* ---------- Scratch ---------- */
  const R1 = n => ({ op: 'repeter', n, corps: [{ op: 'avancer', n: 50 }] });
  const lutin = (x, y, d) => `<g class="lutin" style="transform:translate(${x}px,${y}px) rotate(${d}deg)">${S.ROBOT(1.15)}</g>`;

  const ENIGMES = [
    /* ================= Arithmétique (ch. 1) ================= */
    {
      id: 'vitrine', ch: 1, titre: 'La serrure de la vitrine', partie: 'Décomposer en facteurs premiers',
      tirage(R) { const [a, b, c] = R.un([[2, 1, 1], [1, 2, 1], [3, 1, 1], [2, 2, 1], [1, 1, 2], [2, 1, 2], [3, 2, 1]]); return { a, b, c, n: 2 ** a * 3 ** b * 5 ** c }; },
      consigne: d => `La serrure affiche ${d.n}. Divise ce nombre par des nombres premiers jusqu’à obtenir 1, puis écris sa décomposition. Les trois exposants ouvrent la vitrine.`,
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.f = etat.f || []; const l = h('div', { class: 'echelle' }), bas = h('div', { class: 'ligne' }), reste = () => etat.f.reduce((n, p) => n / p, d.n);
        const cs = ['Exposant de 2', 'Exposant de 3', 'Exposant de 5'].map(t => nb(t, { large: 1 }));
        const fini = h('div', { class: 'ligne code decomp' }, `${d.n} = 2`, h('sup', {}, cs[0].i), ' × 3', h('sup', {}, cs[1].i), ' × 5', h('sup', {}, cs[2].i));
        const v = () => { const r = verifier(cs, [d.a, d.b, d.c]); if (r) r.every(Boolean) ? ok(`Clac ! La serrure s’ouvre : ${d.a}, ${d.b}, ${d.c}.`) : non('Compte combien de fois tu as divisé par chaque nombre premier.'); };
        const peindre = () => {
          let n = d.n; l.replaceChildren(...[...etat.f, null].map(p => { const e = h('div', {}, h('b', {}, String(n)), h('span', {}, p ? '÷ ' + p : n === 1 ? 'fini' : '?')); if (p) n /= p; return e; }));
          if (reste() === 1) { bas.replaceChildren(fini, bouton('Tourner la serrure', v)); return; }
          bas.replaceChildren(...[2, 3, 5, 7, 11].map(p => h('button', { class: 'tuile', type: 'button', 'aria-label': `Diviser par ${p}`, onclick: () => { const m = reste(); if (m % p) return non(`${m} n’est pas divisible par ${p}.`); etat.f.push(p); U.sound('pop'); garder(); peindre(); } }, '÷ ' + p)));
        };
        peindre(); zone.append(l, bas); E.entree(zone, v);
      },
      rappel: '<p>Un nombre premier a exactement deux diviseurs : 1 et lui-même. Les premiers sont 2, 3, 5, 7, 11, 13…</p><p>Décomposer 12 : 12 = 2 × 2 × 3 = 2² × 3.</p>',
      pouce: d => `<p>${d.n} est pair et se termine par 0 : il est divisible par 2 et par 5. Continue avec le quotient.</p>`,
      solution: d => `<p>${d.n} = ${[...Array(d.a).fill(2), ...Array(d.b).fill(3), ...Array(d.c).fill(5)].join(' × ')}. Exposants : <b>${d.a}, ${d.b}, ${d.c}</b> (un exposant 1 se tape aussi).</p>`,
      gain() { E.noter('fragment', 'Sous le coussin', 'Un morceau du billet du voleur, tamponné d’une étoile. Le contrôleur garde son registre dans le fourgon, au bout du train.'); },
      victoire: 'Sous le coussin, un morceau de billet tamponné d’une étoile ! Mon registre dira ce que ça signifie. Il est dans le fourgon.', apres: 'La vitrine est ouverte. Le morceau de billet est noté dans le carnet.'
    },
    {
      id: 'billet', ch: 1, titre: 'Le registre des billets', partie: 'Reconnaître les multiples',
      besoin: () => FAIT('vitrine') ? null : 'Mon registre est là, mais on n’a pas encore de billet à comparer. Fouille la vitrine du salon.',
      tirage(R) { const k = R.un([3, 9]), bons = new Set(), faux = new Set(); while (bons.size < 4) { const n = k * R.ent(Math.ceil(110 / k), Math.floor(990 / k)); if (n % 10) bons.add(n); } while (faux.size < 4) { const n = k === 9 && faux.size < 2 ? 3 * R.ent(40, 330) : 10 * R.ent(11, 98) + (faux.size % 2 ? 9 : 3); if (n % k) faux.add(n); } return { k, L: R.melange([...bons, ...faux]) }; },
      consigne: d => `Mon tampon étoile est réservé aux billets dont le numéro est un multiple de ${d.k}. Touche tous les billets qui doivent porter l’étoile.`,
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || []; const g = h('div', { class: 'billets' }), bs = d.L.map(n => h('button', { class: 'ticket', type: 'button', onclick: () => { U.sound('pop'); etat.p = etat.p.includes(n) ? etat.p.filter(x => x !== n) : [...etat.p, n]; bs.forEach(b => b.classList.remove('faux')); garder(); peindre(); } }, h('small', {}, 'Billet n°'), h('b', {}, String(n))));
        const peindre = () => d.L.forEach((n, i) => bs[i].setAttribute('aria-pressed', String(etat.p.includes(n)))); peindre(); g.append(...bs);
        zone.append(g, bouton('Tamponner', () => { if (!etat.p.length) return E.dire('Touche d’abord des billets.'); const trop = etat.p.filter(n => n % d.k), manque = d.L.filter(n => n % d.k === 0 && !etat.p.includes(n)).length; if (!trop.length && !manque) return ok(`Voilà les quatre multiples de ${d.k}.`); trop.forEach(n => bs[d.L.indexOf(n)].classList.add('faux')); non(trop.length ? `${trop.length} billet${s_(trop.length)} en trop. Additionne les chiffres du numéro.` : `Il manque encore ${manque} billet${s_(manque)}.`); }));
      },
      gain: gainPreuve('billet'),
      rappel: '<p>Un nombre est divisible par 3 si la somme de ses chiffres est divisible par 3.</p><p>Il est divisible par 9 si la somme de ses chiffres est divisible par 9.</p>',
      pouce: d => { const n = d.L.find(x => x % d.k === 0), s = String(n).split(''); return `<p>${n} : ${s.join(' + ')} = ${s.reduce((a, b) => a + +b, 0)}, qui est dans la table de ${d.k}. Fais pareil avec les autres.</p>`; },
      solution: d => `<p>Multiples de ${d.k} : <b>${d.L.filter(n => n % d.k === 0).join(', ')}</b>.</p>`,
      suite: suitePreuve('billet'), victoire: 'Le tampon étoile est clair !', apres: 'Le registre a parlé : la preuve est sur le tableau.'
    },
    {
      id: 'menu', ch: 1, titre: 'Les assiettes du chef', partie: 'Diviseurs communs',
      tirage(R) { const g = R.un([6, 8, 9, 12]); let a, b; do { a = R.ent(2, 5); b = R.ent(2, 5); } while (a === b || pgcd(a, b) > 1); return { g, a, b, A: g * a, B: g * b }; },
      consigne: d => `Le chef a ${d.A} macarons et ${d.B} truffes. Il veut le plus grand nombre d’assiettes, toutes identiques, sans aucun reste. Aide-le et il ouvrira sa cuisine.`,
      rendu({ d, zone, ok, non }) {
        const cs = [nb('Nombre d’assiettes', { large: 3 }), nb('Macarons par assiette', { large: 2 }), nb('Truffes par assiette', { large: 2 })];
        const v = () => { const r = verifier(cs, [d.g, d.a, d.b]); if (!r) return; if (r.every(Boolean)) return ok('Service ! Les assiettes sont parfaites.'); const n = E.lire(cs[0].v); non(n && n < d.g && d.A % n === 0 && d.B % n === 0 ? `${n} assiette${s_(n)}, c’est possible, mais on peut en faire plus.` : r[0] ? 'Le nombre d’assiettes est bon. Vérifie le contenu.' : `Le nombre d’assiettes doit diviser ${d.A} et ${d.B}.`); };
        const rond = (n, c) => Array.from({ length: n }, () => `<i style="background:${c}"></i>`).join('');
        zone.append(div(`<div><b>${d.A} macarons</b><p>${rond(d.A, '#ff9db0')}</p></div><div><b>${d.B} truffes</b><p>${rond(d.B, '#9a6238')}</p></div>`, 'desserts'), h('div', { class: 'ligne' }, h('b', {}, 'Assiettes :'), cs[0].el, h('b', {}, 'Dans chacune :'), cs[1].el, 'macarons et', cs[2].el, 'truffes'), bouton('Servir', v)); E.entree(zone, v);
      },
      rappel: '<p>Le nombre d’assiettes doit être un diviseur des deux nombres. On cherche le plus grand diviseur commun.</p><p>Pour 12 et 18 : les diviseurs communs sont 1, 2, 3 et 6. Le plus grand est 6.</p>',
      pouce: d => `<p>Diviseurs de ${d.A} : ${Array.from({ length: d.A }, (_, i) => i + 1).filter(i => d.A % i === 0).join(', ')}. Lesquels divisent aussi ${d.B} ?</p>`,
      solution: d => `<p><b>${d.g}</b> assiettes : ${d.A} = ${d.g} × ${d.a} et ${d.B} = ${d.g} × ${d.b}. Chacune a <b>${d.a}</b> macarons et <b>${d.b}</b> truffes.</p>`,
      victoire: 'La cuisine est ouverte. Oh ! Quelqu’un a marché dans la farine…', apres: 'Les assiettes sont servies. Quel délice !'
    },
    {
      id: 'cles', ch: 1, titre: 'Le placard aux quatre serrures', partie: 'Fractions irréductibles',
      tirage(R) { const t = R.melange([[18, 24, 3, 4], [20, 30, 2, 3], [15, 35, 3, 7], [28, 21, 4, 3], [12, 30, 2, 5], [35, 25, 7, 5], [14, 49, 2, 7], [24, 54, 4, 9], [30, 48, 5, 8], [42, 36, 7, 6]]).slice(0, 6); return { G: t.slice(0, 4), D: R.melange(t.map(x => [x[2], x[3]])) }; },
      consigne: 'Chaque serrure porte une fraction, chaque clé porte une fraction irréductible. Relie chaque serrure à la clé égale. Deux clés sont en trop.',
      rendu(ctx) { const { d } = ctx, f = (a, b) => frac(a, b); relier(ctx, d.G.map(x => f(x[0], x[1])), d.D.map(x => f(...x)), d.G.map(x => f(x[2], x[3])), 'Essayer les clés', 'Les quatre serrures tournent en même temps !'); },
      rappel: `<p>Une fraction est irréductible quand on ne peut plus la simplifier.</p><p>${frac(18, 30)} : on décompose, 18 = 2 × 3 × 3 et 30 = 2 × 3 × 5. On barre 2 × 3, il reste ${frac(3, 5)}.</p>`,
      pouce: d => { const [a, b, c] = d.G[0], g = a / c; return `<p>Pour ${frac(a, b)}, divise le haut et le bas par ${g}.</p>`; },
      solution: d => `<p>${d.G.map(([a, b, c, e]) => `${frac(a, b)} = ${frac(c, e)}`).join(' &nbsp; ')}</p>`,
      victoire: 'Le placard est ouvert… et Valise, le robot porteur, en sort ! Il a enregistré tous ses trajets.', apres: 'Le placard est ouvert. Valise en est sorti.'
    },
    /* ================= Thalès (ch. 2) ================= */
    {
      id: 'papillon', ch: 2, titre: 'Le projecteur déréglé', partie: 'Théorème de Thalès, configuration papillon',
      tirage(R) { let k, OA, OB, AB; do { k = R.ent(2, 5); OA = R.ent(2, 4); OB = R.ent(2, 6); AB = R.ent(3, 6); } while (OB === OA || AB === k || AB >= OA + OB || AB <= Math.abs(OA - OB)); return { k, OA, OB, AB, OC: k * OA, OD: k * OB, CD: k * AB }; },
      consigne: () => h('span', { html: 'Les rayons se croisent en O, dans la lentille. Les droites (AB) et (CD) sont parallèles. Calcule CD, la taille de l’image, et la distance OB.' }),
      rendu({ d, zone, ok, non }) {
        const O = [250, 150], A = [130, 86], B = [140, 206], w = 2.05, Cx = [O[0] + (O[0] - A[0]) * w, O[1] + (O[1] - A[1]) * w], Dx = [O[0] + (O[0] - B[0]) * w, O[1] + (O[1] - B[1]) * w], m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c = '#ffe08a';
        const cs = [nb('CD en centimètres', { unite: 'cm' }), nb('OB en centimètres', { unite: 'cm' })];
        const v = () => { const r = verifier(cs, [d.CD, d.OB]); if (r) r.every(Boolean) ? ok('Le projecteur s’allume : l’image est nette !') : non('Compare OC et OA : par combien faut-il multiplier pour passer du petit triangle au grand ?'); };
        zone.append(div(svg('60 -10 500 330', `<path d="M${A}L${O}L${B}Z" fill="#f0bf5a" opacity=".25"/><path d="M${Cx}L${O}L${Dx}Z" fill="#8ec9ff" opacity=".2"/>` + seg(A, Cx, '#fff', 4) + seg(B, Dx, '#fff', 4) + seg(A, B, '#f0bf5a', 7) + seg(Cx, Dx, '#8ec9ff', 7) + pt(A, 'A', -4, -14) + pt(B, 'B', -4, 34) + pt(O, 'O', 0, -18) + pt(Cx, 'C', 8, 32) + pt(Dx, 'D', 8, -14)
          + tx(A[0] - 38, 158, `${d.AB} cm`, 26, c) + tx(m(A, O)[0] + 14, m(A, O)[1] - 12, `${d.OA} cm`, 26, c) + tx(m(O, Cx)[0] - 18, m(O, Cx)[1] + 34, `${d.OC} cm`, 26, c) + tx(m(O, Dx)[0] - 14, m(O, Dx)[1] - 16, `${d.OD} cm`, 26, c) + tx(m(B, O)[0] + 12, m(B, O)[1] + 32, '?', 32, '#ff9db0') + tx(Cx[0] + 30, 160, '?', 32, '#ff9db0'),
          `Deux triangles OAB et OCD avec un sommet commun O. AB = ${d.AB} cm, OA = ${d.OA} cm, OC = ${d.OC} cm, OD = ${d.OD} cm`)), h('div', { class: 'ligne code' }, h('span', { class: 'duo' }, 'CD =', cs[0].el), h('span', { class: 'duo' }, 'OB =', cs[1].el)), bouton('Allumer le projecteur', v)); E.entree(zone, v);
      },
      rappel: `<p>Si (AB) et (CD) sont parallèles et si les droites (AC) et (BD) se coupent en O, alors ${frac('OC', 'OA')} = ${frac('OD', 'OB')} = ${frac('CD', 'AB')}.</p><p>Un triangle est l’agrandissement de l’autre : toutes ses longueurs sont multipliées par le même nombre.</p>`,
      pouce: d => `<p>${frac('OC', 'OA')} = ${frac(d.OC, d.OA)} = ${d.k}. Le triangle OCD est donc ${d.k} fois plus grand que le triangle OAB.</p>`,
      solution: d => `<p>${frac(d.OC, d.OA)} = ${d.k}. CD = ${d.k} × ${d.AB} = <b>${d.CD} cm</b>. OB = ${d.OD} ÷ ${d.k} = <b>${d.OB} cm</b>.</p>`,
      victoire: 'La lumière éclaire le mur : le voleur a laissé une marque sous la lucarne !', apres: 'Le projecteur éclaire bien le mur.'
    },
    {
      id: 'ombre', ch: 2, titre: 'La marque de la lucarne', partie: 'Théorème de Thalès, triangles emboîtés',
      besoin: () => FAIT('papillon') ? null : 'Il fait trop sombre dans ce coin. Le projecteur pourrait l’éclairer, mais il est déréglé.',
      tirage(R) { const [k, MN] = R.un([[4, 40], [2, 80], [3, 55], [2, 85], [5, 32], [5, 33], [2, 75], [3, 50]]), SM = R.ent(1, 3); return { k, MN, SM, SB: k * SM }; },
      consigne: () => 'Le projecteur est posé au sol en S. La tige [MN] et le mur [BA] sont verticaux, donc parallèles. À quelle hauteur BA se trouve la marque laissée par la tête du voleur ?',
      rendu({ d, zone, ok, non }) {
        const S0 = [60, 290], B = [520, 290], A = [520, 60], x = 60 + 460 / d.k, M = [x, 290], N = [x, 290 - 230 / d.k], c = nb('Hauteur BA en centimètres', { unite: 'cm' }), y = '#ffe08a';
        const v = () => { const r = verifier([c], [d.k * d.MN]); if (!r) return; if (r[0]) return ok(`La marque est à ${d.k * d.MN} cm du sol.`); const n = E.lire(c.v); non(n === d.MN * (d.k - 1) ? 'Attention : utilise SB, la distance de S jusqu’au mur, pas MB.' : `Compare SB et SM : de ${d.SM} m à ${d.SB} m, on multiplie par combien ?`); };
        const cote = (x1, x2, yy, t) => `<path d="M${x1} ${yy}H${x2}M${x1} ${yy - 7}v14M${x2} ${yy - 7}v14" stroke="${y}" stroke-width="3"/>` + tx((x1 + x2) / 2, yy + 28, t, 25, y);
        zone.append(div(svg('20 20 600 390', `<path d="M${S0}L${B}L${A}Z" fill="#f0bf5a" opacity=".2"/><rect x="522" y="36" width="24" height="256" fill="#7a4a30"/>` + seg(S0, B, '#fff', 4) + seg(S0, A, '#ffe9a8', 4, 'stroke-dasharray="10 9"') + seg(M, N, '#8ec9ff', 8) + seg(B, A, '#ff9db0', 7) + pt(S0, 'S', -20, 4) + pt(M, 'M', 20, -8) + pt(N, 'N', -6, -16) + pt(B, 'B', 44, 6) + pt(A, 'A', 44, 6) + (d.k > 2 ? tx(x + 4, N[1] - 52, `MN = ${d.MN} cm`, 25, y) : tx(x - 42, (290 + N[1]) / 2 + 9, `${d.MN} cm`, 25, y)) + tx(494, 180, '?', 36, '#ff9db0') + cote(60, x, 318, `${d.SM} m`) + cote(60, 520, 366, `${d.SB} m`),
          `Triangle S B A avec la tige M N. SM = ${d.SM} m, SB = ${d.SB} m, MN = ${d.MN} cm`)), h('div', { class: 'ligne code' }, 'BA =', c.el), bouton('Mesurer', v)); E.entree(zone, v);
      },
      gain: gainPreuve('ombre'),
      rappel: `<p>M est sur [SB], N est sur [SA] et (MN) est parallèle à (BA). Alors ${frac('SB', 'SM')} = ${frac('SA', 'SN')} = ${frac('BA', 'MN')}.</p>`,
      pouce: d => `<p>${frac('SB', 'SM')} = ${frac(d.SB, d.SM)} = ${d.k}. La marque est donc ${d.k} fois plus haute que la tige.</p>`,
      solution: d => `<p>${frac(d.SB, d.SM)} = ${d.k}, donc BA = ${d.k} × ${d.MN} = <b>${d.k * d.MN} cm</b>.</p>`,
      suite: suitePreuve('ombre'), victoire: 'Le voleur s’est cogné la tête, juste là.', apres: 'La hauteur de la marque est notée sur le tableau.'
    },
    /* ================= Fonctions (ch. 3) ================= */
    {
      id: 'farine', ch: 3, titre: 'Les traces dans la farine', partie: 'Lire un tableau de valeurs',
      tirage(R) { const t = R.un([26, 27]), a = R.un([24, 25, 28].filter(x => x !== t)), b = R.un([23, 25, 29].filter(x => x !== a)); return { t, a, b }; },
      consigne: () => h('span', { html: `La fonction ${V('p')} donne la pointure en fonction de la longueur du pied, en cm. Complète, puis trouve la pointure de la trace.` }),
      rendu({ d, zone, ok, non }) {
        const L = Object.keys(POINT), cs = [nb(`Image de ${d.a}`, { large: 2 }), nb(`Antécédent de ${POINT[d.b]}`, { large: 2 }), nb(`p(${d.t})`, { large: 2 })], sol = [POINT[d.a], d.b, POINT[d.t]];
        const v = () => { const r = verifier(cs, sol); if (r) r.every(Boolean) ? ok(`La trace mesure ${d.t} cm : du ${POINT[d.t]}.`) : non('L’image se lit sur la ligne du bas, l’antécédent sur la ligne du haut.'); };
        zone.append(h('div', { class: 'defile', html: `<table><tr><th>longueur ${V('x')} (cm)</th>${L.map(x => `<td>${x}</td>`).join('')}</tr><tr><th>pointure ${V('p')}(${V('x')})</th>${L.map(x => `<td>${POINT[x]}</td>`).join('')}</tr></table>` }),
          div(svg('0 0 460 130', `<rect width="460" height="130" rx="12" fill="#e9e2d6"/><g fill="#8d7358"><ellipse cx="270" cy="62" rx="96" ry="34"/><ellipse cx="140" cy="62" rx="46" ry="26"/></g><path d="M94 112H366M94 104v16M366 104v16" stroke="#7c1a2c" stroke-width="4"/>` + tx(230, 106, `${d.t} cm`, 25, '#7c1a2c'), `Une trace de chaussure de ${d.t} cm`), 'trace'),
          h('div', { class: 'questions' }, h('p', {}, `L’image de ${d.a} est `, cs[0].el), h('p', {}, `L’antécédent de ${POINT[d.b]} est `, cs[1].el), h('p', {}, h('span', { html: `Pour la trace : ${V('p')}(${d.t}) = ` }), cs[2].el)), bouton('Comparer les traces', v)); E.entree(zone, v);
      },
      gain: gainPreuve('farine'),
      rappel: `<p>${V('p')}(24) = 37 se lit « l’image de 24 par ${V('p')} est 37 » ou « 24 est un antécédent de 37 ».</p><p>On part de l’antécédent et la fonction donne l’image.</p>`,
      pouce: d => `<p>Pour l’image de ${d.a}, cherche ${d.a} sur la ligne du haut et lis juste en dessous. Pour l’antécédent de ${POINT[d.b]}, cherche ${POINT[d.b]} en bas et lis juste au-dessus.</p>`,
      solution: d => `<p>Image de ${d.a} : <b>${POINT[d.a]}</b>. Antécédent de ${POINT[d.b]} : <b>${d.b}</b>. ${V('p')}(${d.t}) = <b>${POINT[d.t]}</b>.</p>`,
      suite: suitePreuve('farine'), victoire: 'Le talon est un peu effacé, donc le pied mesure au moins ça.', apres: 'La trace est mesurée. La preuve est sur le tableau.'
    },
    {
      id: 'chaudiere', ch: 3, titre: 'Les quatre vannes', partie: 'Image, antécédent et notations',
      tirage(R) { const [a, b, c] = R.melange([2, 3, 4, 5, 6, 7, 8, 9]), o = R.melange([0, 1, 2, 3]); return { a, b, c, o, m: R.melange([0, 1, 2, 3, 4, 5]) }; },
      consigne: () => h('span', { html: `La chaudière obéit à la fonction ${V('f')}. Relie chaque vanne à la phrase qui dit la même chose. Deux phrases sont en trop.` }),
      rendu(ctx) { const { d } = ctx, { a, b, c } = d, f = V('f'), G = [`${f}(${a}) = ${b}`, `${f}(${b}) = ${a}`, `${f} : ${b} ⟼ ${c}`, `${f} : ${c} ⟼ ${b}`], D = [`${b} est l’image de ${a}`, `${b} est un antécédent de ${a}`, `l’image de ${b} est ${c}`, `${c} est un antécédent de ${b}`, `${a} est l’image de ${c}`, `${a} est un antécédent de ${c}`]; relier(ctx, d.o.map(i => G[i]), d.m.map(i => D[i]), d.o.map(i => D[i]), 'Ouvrir les vannes', 'La pression monte !'); },
      rappel: `<p>${V('f')}(3) = 10 et ${V('f')} : 3 ⟼ 10 disent la même chose : 10 est l’image de 3, et 3 est un antécédent de 10.</p>`,
      pouce: d => `<p>Dans ${V('f')}(${d.a}) = ${d.b}, le nombre entre parenthèses est l’antécédent. Le résultat, ${d.b}, est l’image.</p>`,
      solution: d => `<p>${V('f')}(${d.a}) = ${d.b} : ${d.b} est l’image de ${d.a}.<br>${V('f')}(${d.b}) = ${d.a} : ${d.b} est un antécédent de ${d.a}.<br>${V('f')} : ${d.b} ⟼ ${d.c} : l’image de ${d.b} est ${d.c}.<br>${V('f')} : ${d.c} ⟼ ${d.b} : ${d.c} est un antécédent de ${d.b}.</p>`,
      victoire: 'Tchou ! La pression est revenue, et l’enregistreur de vitesse s’est rallumé.', apres: 'Les vannes sont bien réglées.'
    },
    {
      id: 'vitesse', ch: 3, titre: 'L’enregistreur de vitesse', partie: 'Lire un graphique',
      besoin: () => FAIT('chaudiere') ? null : 'L’enregistreur est éteint : la chaudière manque de pression. Il faut régler les vannes.',
      tirage(R) { const s = R.un([40, 60]), e = R.un([40, 60]), t0 = 2 * R.ent(5, 8), u = 2 * R.ent(2, 3); return { s, e, t0, t1: 4, t2: Math.min(22, t0 + u), max: 80 }; },
      consigne: () => h('span', { html: `La courbe donne la vitesse ${V('v')} du train, en km/h, en fonction du temps ${V('t')}, en minutes après 21 h. Le courant a été coupé pendant le vol, quand le train roulait à 20 km/h.` }),
      rendu({ d, zone, ok, non }) {
        const x = t => 60 + t * 22, y = v => 280 - v * 2.5; let g = '<rect x="0" y="0" width="640" height="340" rx="12" fill="#fbf4e2"/>';
        for (let t = 0; t <= 24; t += 2) g += `<path d="M${x(t)} 30V280" stroke="#cdbb95" stroke-width="1.5"/>` + tx(x(t), 304, t, 18, '#3a2410'); for (let v = 0; v <= 100; v += 20) g += `<path d="M60 ${y(v)}H588" stroke="#cdbb95" stroke-width="1.5"/>` + tx(50, y(v) + 6, v, 18, '#3a2410', 'end');
        const pts = [[0, d.s], [d.t1, d.max], [d.t0, 20], [d.t2, d.max], [24, d.e]];
        g += `<path d="M60 24V280H596" stroke="#3a2410" stroke-width="3.5" fill="none"/><path d="M${pts.map(p => `${x(p[0])} ${y(p[1])}`).join('L')}" stroke="#a3283a" stroke-width="5" fill="none" stroke-linejoin="round"/>` + tx(68, 20, 'vitesse (km/h)', 17, '#3a2410', 'start') + tx(588, 330, 'temps (min)', 17, '#3a2410', 'end');
        const cs = [nb('Image de 24', { large: 3 }), nb('Premier antécédent de 80', { large: 3 }), nb('Deuxième antécédent de 80', { large: 3 }), nb('Antécédent de 20', { large: 3 })];
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il reste une case vide.'); const [a, p, q, z] = cs.map(c => E.lire(c.v)), bon = [p, q].map(n => n === d.t1 || n === d.t2), r = [a === d.e, bon[0], bon[1] && p !== q, z === d.t0]; cs.forEach((c, i) => c.marque(r[i])); r.every(Boolean) ? ok(`Le vol a eu lieu à ${heure(d.t0)} !`) : non('Les antécédents se lisent sur l’axe horizontal, les images sur l’axe vertical.'); };
        zone.append(div(svg('0 0 640 340', g, `Courbe de la vitesse : ${pts.map(p => `${p[1]} km/h à ${p[0]} min`).join(', ')}`), 'courbe'), h('div', { class: 'questions' }, h('p', {}, h('span', { html: `L’image de 24 par ${V('v')} est ` }), cs[0].el), h('p', {}, 'Les antécédents de 80 sont ', cs[1].el, ' et ', cs[2].el), h('p', {}, h('b', {}, 'Le vol : '), 'l’antécédent de 20 est ', cs[3].el)), bouton('Lire l’heure du vol', v)); E.entree(zone, v);
      },
      gain: gainPreuve('vitesse'),
      rappel: '<p>Image : on part de l’axe horizontal, on monte jusqu’à la courbe, on lit sur l’axe vertical.</p><p>Antécédent : on part de l’axe vertical, on va jusqu’à la courbe, on lit sur l’axe horizontal. Il peut y en avoir plusieurs.</p>',
      pouce: () => '<p>Suis la ligne horizontale de 80 : elle touche la courbe à ses deux sommets. Descends pour lire les deux temps. Pour 20, regarde le point le plus bas.</p>',
      solution: d => `<p>${V('v')}(24) = <b>${d.e}</b>. Antécédents de 80 : <b>${d.t1}</b> et <b>${d.t2}</b>. Antécédent de 20 : <b>${d.t0}</b>, donc vol à ${heure(d.t0)}.</p>`,
      suite: suitePreuve('vitesse'), victoire: 'Voilà l’heure exacte du vol.', apres: 'L’heure du vol est notée sur le tableau.'
    },
    /* ================= Scratch (ch. 4) ================= */
    {
      id: 'robot', ch: 4, titre: 'La mémoire du robot Valise', partie: 'Exécuter un script',
      tirage(R) { const col = R.un([2, 4, 6]), haut = R.un([true, false]), x1 = R.ent(1, col - 1); return { col, haut, x1, x2: col - x1, cab: (haut ? 0 : 3) + col / 2 }; },
      script: d => [{ op: 'drapeau' }, { op: 'orienter', d: 90 }, R1(d.x1), { op: 'droite', a: 90 }, { op: 'avancer', n: 50 }, { op: 'gauche', a: 90 }, R1(d.x2), ...(d.haut ? [{ op: 'gauche', a: 90 }, { op: 'avancer', n: 100 }] : [{ op: 'droite', a: 90 }, { op: 'avancer', n: 50 }])],
      consigne: 'Pendant le vol, Valise s’est arrêté devant une cabine et a bloqué sa porte. Suis son script : un carreau mesure 50 pas. Touche la porte bloquée.',
      rendu({ d, zone, ok, non }) {
        const X = c => 70 + c * 62, Y = r => 92 + r * 62, st = this.script(d); let g = '<rect x="0" y="0" width="520" height="370" rx="12" fill="#5a2230"/><rect x="39" y="61" width="434" height="248" fill="#f3e2bf"/>';
        for (let i = 0; i <= 7; i++) g += `<path d="M${39 + i * 62} 61V309" stroke="#c9a876" stroke-width="2"/>`; for (let i = 0; i <= 4; i++) g += `<path d="M39 ${61 + i * 62}H473" stroke="#c9a876" stroke-width="2"/>`;
        [1, 2, 3, 4, 5, 6].forEach(n => { const c = ((n - 1) % 3 + 1) * 2, t = n < 4; g += `<g class="cab" data-c="${n}" role="button" tabindex="0" aria-label="Cabine ${n}"><rect x="${X(c) - 28}" y="${t ? 8 : 309}" width="56" height="53" rx="6" fill="#16234c" stroke="#f0bf5a" stroke-width="4"/>${tx(X(c), t ? 46 : 347, n, 32, '#ffe7a8')}</g>`; });
        const f = div(svg('0 0 520 370', g + '<path class="trajet" fill="none" stroke="#4c97ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' + lutin(X(0), Y(1), 90), 'Le couloir en quadrillage : le robot part à gauche, sur la deuxième ligne. Cabines 1, 2, 3 en haut et 4, 5, 6 en bas'), 'couloir-fig');
        let libre = true;
        const choisir = async c => {
          if (!libre) return; if (c !== d.cab) { U.sound('pop'); return non(`Valise ne s’arrête pas devant la cabine ${c}. Refais le trajet carreau par carreau.`); }
          libre = false; const L = f.querySelector('.lutin'), t = f.querySelector('.trajet'), e = S.executer(st, { x: 0, y: 0, d: 90 }).etats, P = q => [X(0) + q.x * 62 / 50, Y(1) - q.y * 62 / 50]; let ang = 90, tr = `M${P(e[0])}`;
          for (const q of e.slice(1)) { if (q.rot) ang += q.delta; const [x, y] = P(q); tr += `L${x} ${y}`; L.style.transform = `translate(${x}px,${y}px) rotate(${ang}deg)`; t.setAttribute('d', tr); await new Promise(r => setTimeout(r, 190)); }
          f.querySelector(`[data-c="${c}"]`).classList.add('bonne'); ok(`Oui, Valise bloquait la cabine ${c} !`);
        };
        f.addEventListener('click', e => { const c = e.target.closest('[data-c]'); if (c) choisir(+c.dataset.c); }); f.addEventListener('keydown', e => { const c = e.target.closest('[data-c]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choisir(+c.dataset.c); } });
        zone.append(h('div', { class: 'scratch' }, div(S.script(st), 'prog'), f));
      },
      gain: gainPreuve('robot'),
      rappel: '<p>« S’orienter à 90 » : vers la droite. ↻ tourne dans le sens des aiguilles d’une montre, ↺ dans l’autre sens.</p><p>« Répéter 3 fois avancer de 50 » : le robot avance 3 fois, soit 150 pas en tout.</p>',
      pouce: d => `<p>Il avance d’abord de ${d.x1} carreau${d.x1 > 1 ? 'x' : ''} vers la droite, puis il tourne vers le bas et avance de 1 carreau. Ensuite, il regarde à nouveau vers la droite.</p>`,
      solution: d => `<p>${d.x1} carreau${d.x1 > 1 ? 'x' : ''} à droite, 1 en bas, ${d.x2} à droite, puis ${d.haut ? '2 en haut' : '1 en bas'} : <b>cabine ${d.cab}</b>.</p>`,
      suite: suitePreuve('robot'), victoire: 'Quelqu’un était enfermé dans sa cabine pendant le vol !', apres: 'Valise a livré ses souvenirs. La preuve est sur le tableau.'
    },
    {
      id: 'grue', ch: 4, titre: 'La grue des bagages', partie: 'Boucles et répétitions',
      tirage(R) { const n = R.ent(4, 8), av = R.un([30, 40, 50, 60]), r = R.un([3, 4, 5]), [a, q] = R.un([[90, 4], [60, 6], [120, 3], [72, 5]]); return { H: n * 20, n, r, av, L: r * av, a, q }; },
      consigne: d => `La grosse caisse cache mon registre. Complète les trois scripts : lever la caisse de ${d.H} pas en tout, l’avancer de ${d.L} pas en tout, puis lui faire faire un tour complet, soit 360°.`,
      rendu({ d, zone, ok, non }) {
        const cs = [nb('Nombre de répétitions pour lever', { large: 2 }), nb('Nombre de pas pour avancer', { large: 2 }), nb('Nombre de répétitions pour tourner', { large: 2 })], t = i => `<span data-t="${i}"></span>`;
        const g = h('div', { class: 'trois', html: [[`1. Lever de ${d.H}`, { op: 'repeter', n: t(0), corps: [{ op: 'ajy', n: 20 }] }], [`2. Avancer de ${d.L}`, { op: 'repeter', n: d.r, corps: [{ op: 'avancer', n: t(1) }] }], ['3. Tour complet', { op: 'repeter', n: t(2), corps: [{ op: 'droite', a: d.a }] }]].map(([n, b]) => `<div><b>${n}</b>${S.script([{ op: 'drapeau' }, b])}</div>`).join('') });
        g.querySelectorAll('[data-t]').forEach(e => e.replaceWith(cs[e.dataset.t].i));
        const v = () => { const r = verifier(cs, [d.n, d.av, d.q]); if (r) r.every(Boolean) ? ok('La grue soulève la caisse !') : non('Une boucle multiplie : nombre de répétitions × valeur du bloc.'); };
        zone.append(g, bouton('Démarrer la grue', v)); E.entree(zone, v);
      },
      rappel: '<p>Répéter 5 fois « avancer de 30 » : 5 × 30 = 150 pas en tout.</p><p>Un tour complet mesure 360°.</p>',
      pouce: d => `<p>Pour lever de ${d.H} : combien de fois 20 dans ${d.H} ? Pour avancer : ${d.L} partagé en ${d.r}. Pour tourner : combien de fois ${d.a}° dans 360° ?</p>`,
      solution: d => `<p>${d.H} ÷ 20 = <b>${d.n}</b>. ${d.L} ÷ ${d.r} = <b>${d.av}</b>. 360 ÷ ${d.a} = <b>${d.q}</b>.</p>`,
      victoire: 'La caisse est levée, et voilà mon registre des billets !', apres: 'La caisse est en l’air. Ne reste pas dessous !'
    },
    {
      id: 'poursuite', ch: 4, titre: 'La poursuite sur le toit', partie: 'Écrire un script',
      tirage(R) { const a = R.ent(2, 4), b = R.ent(2, 3), c = R.ent(2, 3), bas = R.un([true, false]), r0 = bas ? 0 : 4, r1 = bas ? b : 4 - b, ch = []; for (let i = 0; i <= a; i++) ch.push([i, r0]); for (let j = Math.min(r0, r1); j <= Math.max(r0, r1); j++) ch.push([a, j]); for (let i = a; i <= a + c; i++) ch.push([i, r1]);
        const libre = new Set(ch.map(String)), O = new Set(); O.add(`${a + 1},${r0}`); while (O.size < 9) { const o = `${R.ent(0, 7)},${R.ent(0, 4)}`; if (!libre.has(o)) O.add(o); } return { a, b, c, bas, r0, but: [a + c, r1], O: [...O].map(o => o.split(',').map(Number)) }; },
      consigne: 'Programme Valise pour qu’il rattrape le voleur sans toucher une cheminée. Un carreau mesure 50 pas et le script est limité à 8 blocs : utilise les boucles.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || []; const X = c => 36 + c * 62, Y = r => 36 + r * 62, PAL = [{ op: 'avancer', n: 50 }, R1(2), R1(3), { op: 'droite', a: 90 }, { op: 'gauche', a: 90 }], MAX = 8; let libre = true;
        let g = '<rect x="2" y="2" width="502" height="316" rx="10" fill="#2f4a8c"/>'; for (let i = 0; i < 8; i++) for (let j = 0; j < 5; j++) g += `<rect x="${X(i) - 30}" y="${Y(j) - 30}" width="60" height="60" rx="6" fill="${(i + j) % 2 ? '#24397a' : '#2b4488'}"/>`;
        d.O.forEach(([i, j]) => { g += `<g><rect x="${X(i) - 18}" y="${Y(j) - 14}" width="36" height="36" rx="5" fill="#3a4256" stroke="#0e1230" stroke-width="4"/><rect x="${X(i) - 23}" y="${Y(j) - 22}" width="46" height="13" rx="5" fill="#e0a641" stroke="#0e1230" stroke-width="4"/></g>`; });
        const [bx, by] = d.but, f = div(svg('0 0 506 320', g + `<g transform="translate(${X(bx) - 21} ${Y(by) - 18}) scale(.4)">${E.portrait(E.coupable()).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>` + '<path class="trajet" fill="none" stroke="#ffe08a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>' + lutin(X(0), Y(d.r0), 90), `Grille de 8 colonnes et 5 lignes. Valise est à gauche, ligne ${d.r0 + 1}, tourné vers la droite. Le voleur est colonne ${bx + 1}, ligne ${by + 1}`), 'toit-fig');
        const prog = h('div', { class: 'prog' }), L = () => f.querySelector('.lutin'), init = () => { L().style.transform = `translate(${X(0)}px,${Y(d.r0)}px) rotate(90deg)`; f.querySelector('.trajet').removeAttribute('d'); };
        const peindre = () => { prog.innerHTML = S.script([{ op: 'drapeau' }, ...etat.p.map(i => PAL[i])]); n.textContent = `${etat.p.length} bloc${s_(etat.p.length)} sur ${MAX}`; }, n = h('p', { class: 'etapes' });
        const pal = h('div', { class: 'palette' }, ...PAL.map((b, i) => h('button', { type: 'button', class: 'bloc-b', html: S.script([b]), 'aria-label': ['Avancer de 50 pas', 'Répéter 2 fois avancer de 50', 'Répéter 3 fois avancer de 50', 'Tourner à droite de 90 degrés', 'Tourner à gauche de 90 degrés'][i], onclick: () => { if (!libre) return; if (etat.p.length >= MAX) return E.dire('Le script est plein : 8 blocs au maximum. Utilise les boucles.'); etat.p.push(i); U.sound('pop'); init(); garder(); peindre(); } })));
        const lancer = async () => {
          if (!libre) return; if (!etat.p.length) return E.dire('Touche des blocs pour écrire le script.'); libre = false; init();
          const e = S.executer(etat.p.flatMap(i => [PAL[i]]), { x: 0, y: 0, d: 90 }).etats; let ang = 90, tr = `M${X(0)} ${Y(d.r0)}`, c = 0, r = d.r0, choc = '';
          for (const q of e.slice(1)) { if (q.rot) ang += q.delta; c = Math.round(q.x / 50); r = d.r0 - Math.round(q.y / 50); if (c < 0 || c > 7 || r < 0 || r > 4) { choc = 'Attention, Valise allait tomber du toit !'; break; } L().style.transform = `translate(${X(c)}px,${Y(r)}px) rotate(${ang}deg)`; tr += `L${X(c)} ${Y(r)}`; f.querySelector('.trajet').setAttribute('d', tr); await new Promise(z => setTimeout(z, 260)); if (d.O.some(o => o[0] === c && o[1] === r)) { choc = 'Boum, une cheminée ! Corrige le script.'; break; } if (c === bx && r === by) break; }
          libre = true; if (!f.isConnected) return; if (!choc && c === bx && r === by) return ok('Attrapé ! Valise barre la route au voleur.'); non(choc || 'Valise s’arrête trop tôt ou au mauvais endroit.');
        };
        peindre(); zone.append(h('div', { class: 'scratch' }, f, h('div', { class: 'atelier' }, pal, n, prog)), h('div', { class: 'ligne' }, bouton('Lancer le script', lancer), bouton('Enlever le dernier', () => { if (libre) { etat.p.pop(); init(); garder(); peindre(); } }, 'clair'), bouton('Tout effacer', () => { if (libre) { etat.p.length = 0; init(); garder(); peindre(); } }, 'clair')));
      },
      rappel: '<p>« Avancer » fait toujours aller le robot dans la direction où il regarde. Pour changer de direction, il faut d’abord tourner de 90°.</p><p>Répéter 3 fois « avancer de 50 » remplace trois blocs.</p>',
      pouce: d => `<p>Valise regarde vers la droite. Il doit d’abord avancer de ${d.a} carreaux, puis tourner vers ${d.bas ? 'le bas avec ↻' : 'le haut avec ↺'}.</p>`,
      solution: d => `<p>Avancer de ${d.a} carreaux (${d.a === 4 ? '« répéter 2 fois » deux fois' : `« répéter ${d.a} fois »`}), ${d.bas ? '↻' : '↺'} 90, « répéter ${d.b} fois », ${d.bas ? '↺' : '↻'} 90, « répéter ${d.c} fois ».</p>`,
      suite: () => { E.dire('Bien joué ! Le voleur ne bouge plus. Il a lâché la mallette : ouvrons-la.'); }, victoire: 'Bravo, Valise !', apres: 'Le voleur est attrapé.'
    },
    {
      id: 'mallette', ch: 2, titre: 'La mallette du voleur', partie: 'Écrire les quotients égaux de Thalès',
      besoin: () => FAIT('poursuite') ? null : 'Le voleur surveille encore sa mallette. Il faut d’abord l’attraper avec Valise.',
      tirage(R) { const t = R.melange(TRIOS), f = (noms, pap) => { const [A, B, K, M, N] = noms; return { noms, pap, et: R.melange([A + N, A + K, M + N, B + K, ...(pap ? [B + M] : [M + B]), N + K]) }; }; return { F: [f(t[0], false), f(t[1], true)] }; },
      consigne: () => 'La mallette a deux serrures de Thalès. Les droites bleues sont parallèles. Complète les quotients égaux avec les bonnes longueurs.',
      rendu({ d, zone, etat, ok, non, bien, garder }) {
        etat.i = etat.i || 0; let choix = null, libre = true; const fig = div(''), titre = h('p', { class: 'etapes' }), eq = h('div', { class: 'code quot' }), bas = h('div', { class: 'ligne' });
        let rep = [null, null, null, null]; const bt = bouton('Tourner la serrure', () => verif());
        const scene = () => {
          const { noms: [A, B, K, M, N], pap, et } = d.F[etat.i]; rep = [null, null, null, null]; choix = null; titre.textContent = `Serrure ${etat.i + 1} sur 2`;
          const a = pap ? [250, 170] : [90, 170], b = pap ? [470, 40] : [470, 40], k = pap ? [470, 270] : [470, 270], q = pap ? -.62 : .55, m = [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q], n = [a[0] + (k[0] - a[0]) * q, a[1] + (k[1] - a[1]) * q];
          fig.innerHTML = svg('40 -10 500 340', seg(pap ? m : a, b, '#fff', 4) + seg(pap ? n : a, k, '#fff', 4) + seg(b, k) + seg(m, n) + pt(a, A, pap ? 0 : -22, pap ? -20 : 8) + pt(b, B, 24, 4) + pt(k, K, 24, 16) + pt(m, M, pap ? -8 : -4, pap ? 36 : -14) + pt(n, N, pap ? -8 : -4, pap ? -14 : 36), pap ? `Papillon : les droites (${B}${M}) et (${K}${N}) se coupent en ${A}. (${M}${N}) est parallèle à (${B}${K})` : `Triangle ${A}${B}${K}, ${M} sur [${A}${B}], ${N} sur [${A}${K}], (${M}${N}) parallèle à (${B}${K})`);
          const slot = i => h('button', { class: 'logement', type: 'button', 'aria-label': 'Case ' + (i + 1), onclick: () => { if (!libre) return; if (choix == null) { if (rep[i]) { rep[i] = null; peindre(); } else E.dire('Choisis d’abord une étiquette.'); return; } rep = rep.map(r => r === choix ? null : r); rep[i] = choix; choix = null; U.sound('pop'); peindre(); } });
          const sl = [0, 1, 2, 3].map(slot), fr2 = (x, y) => h('span', { class: 'frac' }, h('span', {}, x), h('span', {}, y)); eq.replaceChildren(fr2(A + M, A + B), ' = ', fr2(sl[0], sl[1]), ' = ', fr2(sl[2], sl[3]));
          const et2 = et.map(t => h('button', { class: 'tuile', type: 'button', onclick: () => { if (!libre) return; choix = choix === t ? null : t; U.sound('pop'); peindre(); } }, t)); bas.replaceChildren(...et2);
          peindre = () => { sl.forEach((s, i) => { s.textContent = rep[i] || ''; s.className = 'logement' + (rep[i] ? ' plein' : ''); }); et2.forEach((b, i) => { b.setAttribute('aria-pressed', String(choix === et[i])); b.classList.toggle('ok', rep.includes(et[i])); }); }; peindre();
        };
        let peindre = () => {};
        const verif = () => {
          if (!libre) return; if (rep.some(r => !r)) return E.dire('Il reste une case vide.'); const [A, B, K, M, N] = d.F[etat.i].noms, p1 = [A + N, A + K], p2 = [M + N, B + K], va = (x, y, p) => segEg(x, p[0]) && segEg(y, p[1]);
          if ((va(rep[0], rep[1], p1) && va(rep[2], rep[3], p2)) || (va(rep[0], rep[1], p2) && va(rep[2], rep[3], p1))) { if (etat.i === 1) return ok('Clac ! L’Étoile des Neiges est là !'); libre = false; bien('La première serrure est ouverte.'); setTimeout(() => { etat.i = 1; libre = true; garder(); if (fig.isConnected) scene(); }, 1300); return; }
          non(rep.some(r => [M + B, B + M, N + K].some(z => segEg(r, z))) ? `Toutes les longueurs des côtés partent de ${A}, sauf celles des parallèles.` : `En haut, les longueurs du triangle ${A}${M}${N}. En bas, celles du triangle ${A}${B}${K}.`);
        };
        scene(); zone.append(titre, fig, eq, bas, bt);
      },
      rappel: `<p>Triangle ABC, M sur (AB), N sur (AC), (MN) parallèle à (BC) : ${frac('AM', 'AB')} = ${frac('AN', 'AC')} = ${frac('MN', 'BC')}.</p><p>Les côtés d’un triangle sont en haut, ceux de l’autre sont en bas.</p>`,
      pouce: d => { const [A, B, K, M, N] = d.F[0].noms; return `<p>Serrure 1 : en haut, les côtés du triangle ${A}${M}${N}. En bas, les côtés correspondants du triangle ${A}${B}${K}.</p>`; },
      solution: d => `<p>${d.F.map(({ noms: [A, B, K, M, N] }) => `${frac(A + M, A + B)} = ${frac(A + N, A + K)} = ${frac(M + N, B + K)}`).join('<br><br>')}</p>`,
      suite: () => E.cine({ id: 'arrivee' }).then(E.gagner), victoire: 'Le diamant est sauvé !', apres: 'Le diamant est retrouvé.'
    },
    /* Le tableau d’enquête : ses nombres dépendent des preuves (il est donc tiré en dernier) et sa solution complète la fiche du professeur */
    {
      id: 'affaire', titre: 'Le tableau d’enquête', partie: 'Qui a volé le diamant ?',
      tirage(R, d) {
        const ordre = R.melange(IDS), clair = { billet: ordre[1], ombre: ordre[2], farine: ordre[3], robot: ordre[4], vitesse: ordre[5] }, k = d.billet.k, H = d.ombre.k * d.ombre.MN, p = POINT[d.farine.t], cab = R.melange([1, 2, 3, 4, 5, 6].filter(c => c !== d.robot.cab)), pris = new Set(), q = {};
        const billet = bon => { let n; do n = bon ? k * R.ent(Math.ceil(110 / k), Math.floor(990 / k)) : 10 * R.ent(11, 98) + 3; while (pris.has(n) || d.billet.L.includes(n) || (n % k === 0) !== bon); pris.add(n); return n; };
        const min = R.melange([-8, -6, -5, -3, 3, 5, 7]).map(x => d.vitesse.t0 + x);
        IDS.forEach(id => { q[id] = { billet: billet(clair.billet !== id), taille: clair.ombre === id ? H - R.ent(4, 12) : H + R.ent(3, 24), pointure: clair.farine === id ? p - R.ent(2, 4) : p + R.ent(0, 4), cabine: clair.robot === id ? d.robot.cab : cab.pop(), heure: clair.vitesse === id ? d.vitesse.t0 : min.pop() }; });
        return { ordre, clair, q };
      },
      solution: d => `<p>${Object.entries(d.clair).map(([p, id]) => `${PREUVES[p].nom} → ${QUI[id].nom} est hors de cause (${{ billet: 'n° ' + d.q[id].billet, ombre: d.q[id].taille + ' cm', farine: 'pointure ' + d.q[id].pointure, robot: 'cabine ' + d.q[id].cabine, vitesse: 'vu à ' + heure(d.q[id].heure) }[p]})`).join('<br>')}<br><b>Coupable : ${QUI[d.ordre[0]].nom}.</b></p>`
    }
  ];

  /* ---------- Déplacements, interrogatoires, tableau d’enquête ---------- */
  const NOMS = E.NOMS;
  const entrer = async (vers, dela) => { E.passe = [E.etat().lieu, vers]; if (dela) await E.cine({ id: 'entree' }); E.aller(vers); };
  const passage = vers => () => entrer(vers);
  const fiche = id => { const q = affaire().q[id], v = interroge(id), f = (n, x) => `<div><dt>${n}</dt><dd>${v ? x : '?'}</dd></div>`; return `<dl>${f('Billet n°', q.billet)}${f('Taille', q.taille + ' cm')}${f('Pointure', q.pointure)}${f('Cabine', q.cabine)}${f('Vu à', heure(q.heure))}</dl>`; };
  const interroger = id => () => {
    const neuf = !interroge(id), q = QUI[id]; if (neuf) E.bruitage('indice'); else U.sound('pop'); if (neuf) { E.marquer('s-' + id); E.dessiner(); }
    const c = h('div', { class: 'corps temoin' }, h('div', { class: 'temoin-img', html: E.portrait(id) }), h('div', {}, h('p', { class: 'consigne' }, `« ${innocent(id) ? 'Je vous l’avais bien dit : je suis hors de cause ! ' : ''}${q.mot} »`), div(fiche(id), 'fiche'), h('p', { class: 'petit' }, neuf ? 'C’est noté sur le tableau d’enquête.' : 'Ces informations sont sur le tableau d’enquête.'), h('div', { class: 'ligne gauche' }, bouton('Continuer', E.fermer), bouton('Voir le tableau', () => tableau(), 'clair'))));
    E.fenetre(q.nom, 'Interrogatoire', c, 'e-temoin'); E.dire(neuf ? `${q.nom} a répondu à toutes tes questions.` : 'Rien de nouveau de ce côté.');
  };
  const tableau = (tampon) => {
    const d = TOUT(), a = d.affaire, trouvees = Object.keys(PREUVES).filter(FAIT), inno = nbInno(), c = h('div', { class: 'corps' }), g = h('div', { class: 'suspects' }), bas = h('div', { class: 'verdict', role: 'status' }); let sel = null;
    c.append(h('p', { class: 'consigne' }, inno === 5 ? 'Cinq voyageurs sont hors de cause. Il n’en reste qu’un.' : 'Chaque preuve innocente un seul voyageur. Touche celui qui ne correspond pas à une preuve, puis la preuve.'),
      h('ul', { class: 'preuves' }, ...Object.entries(PREUVES).map(([id, p]) => h('li', { class: FAIT(id) ? '' : 'absente' }, h('b', {}, p.nom), FAIT(id) ? p.texte(d) : 'Preuve à trouver.'))), g, bas);
    const cartes = IDS.map(id => h('button', { class: 'suspect' + (innocent(id) ? ' clair' : ''), type: 'button', 'aria-pressed': 'false', disabled: innocent(id) || null, 'aria-label': QUI[id].nom + (innocent(id) ? ', innocent' : ''), onclick: () => { U.sound('pop'); sel = id; peindre(); }, html: `<span class="pt">${E.portrait(id)}</span><b>${QUI[id].nom}</b>${fiche(id)}${innocent(id) ? `<em class="tampon${tampon === id ? ' neuf' : ''}">INNOCENT</em>` : ''}` })); g.append(...cartes);
    const libres = () => trouvees.filter(p => !innocent(a.clair[p]));
    const juger = p => {
      if (a.clair[p] !== sel) { const S0 = E.etat(); S0.erreurs.affaire = (S0.erreurs.affaire || 0) + 1; U.sound('bad'); E.perdre(15); bas.replaceChildren(h('p', { class: 'message non' }, `Non : cette preuve n’innocente pas ce voyageur. Relis sa fiche, ligne « ${{ billet: 'Billet n°', ombre: 'Taille', farine: 'Pointure', robot: 'Cabine', vitesse: 'Vu à' }[p]} ».`)); return; }
      const id = sel; E.marquer('i-' + id); E.bruitage('tampon'); E.dessiner(); tableau(id); E.dire(`${QUI[id].nom} est hors de cause : ${PREUVES[p].raison(d, a.q[id])}.`);
    };
    const peindre = () => {
      cartes.forEach((b, i) => b.setAttribute('aria-pressed', String(IDS[i] === sel)));
      if (!sel) { bas.replaceChildren(h('p', {}, inno === 5 ? 'Touche la dernière personne pour l’accuser.' : libres().length ? `${libres().length} preuve${s_(libres().length)} à utiliser.` : inno ? 'Toutes les preuves trouvées sont utilisées. Continue l’enquête.' : 'Pas encore de preuve : fouille les wagons.')); return E.typo(bas); }
      if (inno === 5) { bas.replaceChildren(h('p', {}, `Accuser ${QUI[sel].nom.replace(/^L/, 'l')} ?`), bouton('J’accuse !', accuser)); return E.typo(bas); }
      if (!interroge(sel)) { bas.replaceChildren(h('p', {}, `${QUI[sel].nom} n’a pas encore été interrogé. Va voir : ${NOMS[QUI[sel].lieu].toLowerCase()}.`)); return E.typo(bas); }
      bas.replaceChildren(h('p', {}, libres().length ? `${QUI[sel].nom} est hors de cause grâce à :` : 'Il faut une nouvelle preuve.'), h('div', { class: 'ligne' }, ...libres().map(p => bouton(PREUVES[p].nom, () => juger(p))))); E.typo(bas);
    };
    peindre(); E.fenetre('Le tableau d’enquête', `${inno} innocent${s_(inno)} sur 5`, c, 'e-tableau');
  };
  const accuser = async () => { E.fermer(); E.marquer('accuse'); E.dire('Les cinq autres sont innocents : voici le coupable !'); await E.cine({ id: 'accuse' }); E.passe = null; E.aller('toit', true); E.dire(`${QUI[E.coupable()].nom} s’enfuit sur le toit avec la mallette ! Touche Valise : il faut le programmer.`); };

  /* Conseils de Basile : le premier qui convient à la situation */
  const conseil = () => {
    const l = E.etat().lieu, r = (E.RESTE[l] || []).filter(e => !FAIT(e)), hote = E.HOTE[l], pr = Object.keys(PREUVES).filter(p => FAIT(p) && !innocent(affaire().clair[p]));
    const AIDE = { vitrine: 'La vitrine a une serrure à trois chiffres. Regarde le nombre affiché.', grue: 'Cette grosse caisse bouche tout. La grue peut la lever, si on complète son script.', billet: FAIT('vitrine') ? 'Mon registre est là : compare-le au morceau de billet.' : 'Le registre servira quand on aura trouvé un billet. Va fouiller la vitrine du salon.', cles: 'Ce placard à quatre serrures fait un drôle de bruit : bip, bip…', robot: 'Valise enregistre tous ses trajets. Demande-lui !', menu: 'Le chef est débordé : aide-le pour ses assiettes.', farine: 'Regarde ces traces de pas dans la farine !', papillon: 'Le projecteur est déréglé, et on n’y voit rien près de la lucarne.', ombre: 'Il y a une marque près de la lucarne. Mesurons-la.', chaudiere: 'La pression est trop basse : il faut régler les vannes.', vitesse: 'L’enregistreur garde la vitesse du train, minute par minute.' };
    if (l === 'toit') return FAIT('poursuite') ? 'La mallette est là. Ouvrons-la !' : 'Touche Valise pour écrire son script.';
    if (nbInno() === 5) return 'Il ne reste qu’une personne. Ouvre le tableau et accuse !';
    if (pr.length) return 'On a une preuve à utiliser. Ouvre le tableau et cherche qui n’y correspond pas.';
    if (hote && !interroge(hote)) return `As-tu déjà parlé à ce voyageur ? ${QUI[hote].nom} a peut-être vu quelque chose.`;
    if (r.length) return AIDE[r[0]];
    const reste = E.ORDRE.filter(n => E.RESTE[n].some(e => !FAIT(e)) || !interroge(E.HOTE[n])); return reste.length ? `Ici, tout est fait. Il reste du travail ailleurs : ${reste.map(n => NOMS[n].toLowerCase()).join(', ')}.` : 'On a tout. Ouvre le tableau d’enquête !';
  };
  /* Petites fiches de culture : portraits, tableaux et inventions à toucher dans les wagons */
  const CURIO = E.CURIO = {
    gauss: { nom: 'Carl Friedrich Gauss', sous: 'Mathématicien allemand, 1777-1855', texte: 'À 15 ans, il compte les nombres premiers dans des tables et devine à quel rythme ils se raréfient. Il faudra environ cent ans pour prouver qu’il avait raison !', lien: 'Les nombres premiers, chapitre 1' },
    nuit: { nom: 'La Nuit étoilée', sous: 'Vincent van Gogh, 1889', texte: 'Van Gogh peint ce ciel d’après la vue de sa chambre, à Saint-Rémy-de-Provence. Le gros point blanc, à droite du cyprès, serait la planète Vénus.', lien: 'Une image célèbre' },
    laitiere: { nom: 'La Laitière', sous: 'Johannes Vermeer, vers 1658', texte: 'On a retrouvé un trou d’épingle dans la toile. Le peintre y attachait sans doute un fil pour tracer les lignes de la pièce : elles se rejoignent toutes en ce point. C’est la perspective, de la géométrie !', lien: 'Une image célèbre' },
    hypatie: { nom: 'Hypatie d’Alexandrie', sous: 'Savante grecque d’Égypte, vers 360-415', texte: 'Elle enseigne les mathématiques et l’astronomie à Alexandrie, et commente un grand livre d’arithmétique, celui de Diophante. C’est l’une des premières mathématiciennes connues. Son vrai visage reste inconnu : ce portrait est imaginé.', lien: 'L’arithmétique, chapitre 1' },
    thales: { nom: 'Thalès et la pyramide', sous: 'Savant grec, vers 625-547 avant J.-C.', texte: 'On raconte qu’il a mesuré la hauteur d’une pyramide d’Égypte sans y monter, en comparant son ombre à celle d’un bâton. La grande pyramide de Khéops mesurait environ 147 m.', lien: 'Le théorème de Thalès, chapitre 2' },
    globe: { nom: 'Ératosthène et la Terre', sous: 'Savant grec, vers 276-194 avant J.-C.', texte: 'Il calcule le tour de la Terre en mesurant l’ombre d’un bâton à Alexandrie : environ 40 000 km. On lui doit aussi le crible, une méthode pour trouver les nombres premiers.', lien: 'Les nombres premiers, chapitre 1' },
    telescope: { nom: 'La lunette de Galilée', sous: 'Invention améliorée par Galilée en 1609', texte: 'Avec sa lunette, Galilée découvre en 1610 quatre lunes autour de Jupiter. C’est la preuve que tout ne tourne pas autour de la Terre.', lien: 'Une invention' },
    leibniz: { nom: 'Gottfried Wilhelm Leibniz', sous: 'Mathématicien et philosophe allemand, 1646-1716', texte: 'C’est lui qui emploie le premier le mot « fonction » en mathématiques, en 1673. Il étudie aussi le calcul avec seulement des 0 et des 1, celui des ordinateurs d’aujourd’hui.', lien: 'Les fonctions, chapitre 3' },
    foyer: { nom: 'La locomotive à vapeur', sous: 'Invention de Richard Trevithick, 1804', texte: 'Le charbon chauffe l’eau, et la vapeur pousse des pistons qui font tourner les roues. En 1829, la Fusée de George Stephenson roule à près de 47 km/h : un record !', lien: 'Une invention' },
    lovelace: { nom: 'Ada Lovelace', sous: 'Mathématicienne anglaise, 1815-1852', texte: 'En 1843, elle publie une suite d’instructions pour une machine à calculer qui n’a jamais été terminée. On la considère souvent comme la première programmeuse de l’histoire.', lien: 'Les scripts, chapitre 4' }
  };
  const curio = (id, visuel) => () => {
    U.sound('pop'); const c = CURIO[id];
    E.fenetre(c.nom, c.sous, h('div', { class: 'corps curio' }, h('div', { class: 'curio-img', html: visuel ? visuel() : `<img src="${E.IMG[id]}" alt="">` }), h('div', {}, h('p', { class: 'consigne' }, c.texte), h('p', { class: 'petit' }, c.lien), h('div', { class: 'ligne gauche' }, bouton('Continuer', E.fermer)))), 'e-temoin');
  };
  /* Instruments qui jouent un vrai morceau : on touche pour écouter, on retouche pour arrêter */
  const MUSIQUE = {
    piano: 'Au piano : la Lettre à Élise, de Beethoven (1810).',
    violoncelle: 'Au violoncelle : le prélude de la Suite n° 1, de Bach (vers 1720).',
    violon: 'Au violon : The Irish Washerwoman, une danse irlandaise du XVIIIᵉ siècle.',
    gramophone: 'Sur le gramophone : Maple Leaf Rag, de Scott Joplin (1899).'
  };
  const instrument = id => () => E.dire(E.musique(id, `express/${id}.mp3`) ? MUSIQUE[id] + ' Touche encore pour arrêter.' : U.muted ? 'Le son est coupé : remets-le avec le bouton en haut à droite.' : 'La musique s’arrête.');
  const O = id => () => E.ouvrir(id), dit = t => () => { U.sound('pop'); E.dire(typeof t === 'function' ? t() : t); }, Z = o => ({ basile: () => { U.sound('pop'); E.dire(conseil()); }, ...o });
  const hors = f => () => { if (E.etat().lieu === 'toit') { U.sound('bad'); return E.dire('Pas le temps : le voleur est juste devant nous !'); } f(); };
  const LIEUX = {
    train: ['Le train', () => Object.keys(E.etat().vus).length < 2 ? (E.bruitage('depart'), 0) || 'Je suis Basile, le contrôleur. Six voyageurs, six wagons, et un voleur à bord ! Par quel wagon veux-tu commencer ?' : 'Choisis un wagon. Point orange : il reste quelque chose à faire. Coche verte : tout est fait.'],
    salon: ['Le salon', () => FAIT('vitrine') ? 'Le salon. La vitrine est ouverte.' : 'C’est ici que le diamant a disparu. La vitrine est restée verrouillée : curieux.'],
    restaurant: ['Le restaurant', () => FAIT('menu') ? FAIT('farine') ? 'Ça sent bon, ici.' : 'La cuisine est ouverte, et il y a de la farine partout !' : 'La cuisine est fermée, et le chef a l’air débordé.'],
    couloir: ['Les cabines', () => FAIT('cles') ? 'Six cabines, et un robot bavard.' : 'Le couloir des cabines. Tu entends ce bip dans le placard ?'],
    panorama: ['La vigie', () => FAIT('papillon') ? 'La vigie. Quelle vue !' : 'La vigie, tout en verre. Mais ce coin, près de la lucarne, est bien sombre.'],
    loco: ['La locomotive', () => FAIT('chaudiere') ? 'La chaudière ronronne.' : 'Quelle chaleur ! Mais la pression est trop basse.'],
    fourgon: ['Le fourgon', () => FAIT('grue') ? 'Mon registre est accessible.' : 'Le fourgon à bagages. Mon registre est coincé derrière cette énorme caisse.'],
    toit: ['Le toit', () => FAIT('poursuite') ? 'Le voleur est attrapé. Ouvrons la mallette !' : 'Le voleur est coincé sur le toit. Touche Valise pour le programmer !']
  };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/3e/ch0${num}` });

  E.demarrer({
    id: '3e-p1', titre: 'Le Diamant de l’Express de nuit', sur: 'Escape game de maths · 3e, période 1', minutes: 30, depart: 'train', retour: '../../index.html#/3e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Fins Limiers', numero: 'Numéro de l’affaire', partie: 'Affaire', commencer: 'Monter dans le train', reprendre: 'Reprendre l’enquête', nouvelle: 'Nouvelle affaire', fin: 'résolue', jauge: 'Gare', reserve: 'Temps avant l’arrivée', secours: 'Retard', apres: 'train retenu en gare', carnet: 'Carnet', but: 'Mission', bientot: 'Le train arrive dans 5 minutes ! Les rappels de cours sont gratuits.', vide: 'Nous arrivons en gare ! Je garde les portes fermées encore un peu : dépêche-toi.' },
    histoire: ['21 h passées, en pleine montagne. L’Étoile des Neiges, le diamant de la diva Hippolyta, vient de disparaître. Dans 30 minutes, l’Express de nuit entre en gare et le voleur descendra avec.', 'Interroge les six voyageurs, trouve cinq preuves et innocente cinq personnes. Attention : le coupable change à chaque affaire !'],
    fond: p => p.lieu === 'toit' ? (p.faits.poursuite ? 'voyage' : 'poursuite') : p.reste < 300 ? 'tension' : p.lieu === 'train' ? 'voyage' : 'enquete',
    affiche: E.affiche, guide: { nom: 'Basile, le contrôleur', img: E.IMG.basile }, pieces: [], enigmes: ENIGMES, outils: [{ nom: 'Train', f: hors(() => { if (E.etat().lieu !== 'train') entrer('train'); else E.dire('Choisis un wagon.'); }) }, { nom: 'Tableau', f: hors(() => { U.sound('pop'); tableau(); }) }],
    objectif: () => FAIT('accuse') ? 'Rattraper le voleur sur le toit et récupérer le diamant.' : `Trouver qui a volé le diamant avant l’arrivée du train. Voyageurs innocentés : ${nbInno()} sur 5.`,
    lignes: () => [['Coupable', QUI[E.coupable()].nom]],
    lieux: Object.fromEntries(Object.entries(LIEUX).map(([k, [nom, parole]]) => [k, { nom, parole, decor: E.DECORS[k] }])),
    zones: {
      train: Object.fromEntries(E.ORDRE.map(n => ['w-' + n, () => entrer(n, true)])),
      salon: Z({ vitrine: O('vitrine'), 's-diva': interroger('diva'), piano: instrument('piano'), violoncelle: instrument('violoncelle'), gramophone: instrument('gramophone'), 'c-gauss': curio('gauss'), 'c-nuit': curio('nuit'), tableau: dit('La diva a fait accrocher son propre portrait. Très grand.'), 'v-couloir': passage('couloir'), 'v-restaurant': passage('restaurant') }),
      restaurant: Z({ menu: O('menu'), farine: O('farine'), 'c-laitiere': curio('laitiere'), hublot: dit(() => FAIT('menu') ? 'La cuisine sent le caramel.' : 'Fermé ! Le chef n’ouvrira que si on l’aide à dresser ses assiettes de desserts.'), 's-chef': interroger('chef'), 'v-salon': passage('salon'), 'v-panorama': passage('panorama') }),
      couloir: Z({ cles: O('cles'), robot: O('robot'), bagages: dit('Une valise de luxe, mais pas de diamant.'), violon: instrument('violon'), 'c-hypatie': curio('hypatie'), 's-comtesse': interroger('comtesse'), 'v-fourgon': passage('fourgon'), 'v-salon': passage('salon') }),
      panorama: Z({ papillon: O('papillon'), ombre: O('ombre'), telescope: curio('telescope', () => `<img class="ciel" src="${E.IMG.telescope}" alt="">`), globe: curio('globe'), 'c-thales': curio('thales', () => E.pyramide(0, 0, 500, 400).replace('<svg x="0" y="0" width="500" height="400"', '<svg')), 's-professeur': interroger('professeur'), 'v-restaurant': passage('restaurant'), 'v-loco': passage('loco') }),
      loco: Z({ chaudiere: O('chaudiere'), vitesse: O('vitesse'), foyer: curio('foyer', E.vapeur), 'c-leibniz': curio('leibniz'), 's-colonel': interroger('colonel'), 'v-panorama': passage('panorama') }),
      fourgon: Z({ grue: O('grue'), billet: O('billet'), 'c-lovelace': curio('lovelace'), cage: dit('La malle de Mirobol. Elle est vide… ou alors c’est un très bon tour.'), 's-magicien': interroger('magicien'), 'v-couloir': passage('couloir') }),
      toit: Z({ robot: O('poursuite'), voleur: dit(() => FAIT('poursuite') ? '« D’accord, d’accord, je me rends ! »' : '« Vous ne m’attraperez jamais ! »'), mallette: O('mallette') })
    },
    parcours: '<p><b>Parcours.</b> L’élève visite les six wagons dans l’ordre qu’il veut et interroge un voyageur dans chacun.</p><ul><li>Salon : la vitrine donne un morceau de billet. Fourgon : la grue libère le registre, puis le registre donne la preuve « billet ».</li><li>Restaurant : les assiettes ouvrent la cuisine, puis la farine donne la preuve « pointure ».</li><li>Cabines : le placard libère le robot, qui donne la preuve « cabine ».</li><li>Vigie : le projecteur éclaire la marque, qui donne la preuve « taille ».</li><li>Locomotive : les vannes rallument l’enregistreur, qui donne la preuve « heure ».</li></ul><p>Sur le tableau d’enquête, chaque preuve innocente un seul voyageur. L’élève accuse le dernier, puis le rattrape sur le toit (script Scratch) et ouvre la mallette (Thalès). La solution complète de l’affaire est à la fin de la liste.</p>',
    chapitres: [ch(1, 'Arithmétique et nombres premiers'), ch(2, 'Théorème de Thalès'), ch(3, 'Fonctions : image et antécédent'), ch(4, 'Scratch : déplacements et boucles')],
    rangs: [
      { si: b => b.reste > 0 && b.sol === 0 && b.err <= 4, nom: 'Commissaire', mot: 'une enquête menée de main de maître !' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Inspecteur', mot: 'le voleur est arrêté avant l’arrivée du train, bravo !' },
      { si: () => true, nom: 'Détective', mot: 'le diamant est retrouvé, bravo !' }]
  });
})(window.MJ);
