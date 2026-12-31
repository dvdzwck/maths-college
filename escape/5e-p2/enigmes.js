/* Le Secret de la pyramide · 5e, période 2 (progression de David : novembre-décembre, chapitres 5 à 8).
   Miroirs = ch. 5 (symétries), scribe = ch. 6 (calcul littéral), offrandes = ch. 7 (fractions), arpenteurs = ch. 8 (longueurs et aires).
   Chaque énigme : tirage(R) donne ses nombres, rendu(ctx) la dessine, solution(d) sert à l’aide et à la fiche du professeur. */
(function (MJ) {
  const U = MJ.U, { h } = U, E = MJ.Escape, { fr, champ, bouton, svg } = E, C = E.COUL, FAIT = E.fait, frac = U.frac;
  E.bruits({ porte: 'pyramide/porte.mp3', feu: 'pyramide/feu.mp3', etoiles: 'pyramide/etoiles.mp3', rayon: 'pyramide/rayon.mp3', papyrus: 'pyramide/papyrus.mp3', briques: 'pyramide/briques.mp3', balance: 'pyramide/balance.mp3', jarres: 'pyramide/jarres.mp3', nil: 'pyramide/nil.mp3', coffre: 'pyramide/coffre.mp3', corde: 'pyramide/corde.mp3', sable: 'pyramide/sable.mp3', sceau: 'pyramide/sceau.mp3', soleil: 'pyramide/soleil.mp3', eboulement: 'pyramide/eboulement.mp3' });
  const tx = (x, y, t, s = 20, c = '#fff', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" fill="${c}">${t}</text>`;
  const div = (html, cl = '') => h('div', { class: cl, html });
  const X = '<i class="var">x</i>', V = s => `<i class="var">${s}</i>`;
  const lit = s => s.replace(/[abcdx]/g, V); // expression sans mot : chaque lettre en italique arrondi
  const f2 = ([n, d]) => frac(n, d), pgcd = (a, b) => b ? pgcd(b, a % b) : a;
  const s_ = n => n > 1 ? 's' : '';

  /* Expression du type ax + c tapée par l’élève : { a, c, reduite } ou null */
  const affine = s => {
    s = String(s || '').toLowerCase().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/[\s×*·]/g, ''); if (!s) return null;
    let a = 0, c = 0, nx = 0, nc = 0, r = s; if (!/^[+-]/.test(r)) r = '+' + r;
    while (r) { const m = r.match(/^([+-])(\d+(?:\.\d+)?)?(x)?/); if (!m || (!m[2] && !m[3])) return null; const v = (m[1] === '-' ? -1 : 1) * (m[2] ? Number(m[2]) : 1); if (m[3]) { a += v; nx++; } else { c += v; nc++; } r = r.slice(m[0].length); }
    return { a, c, reduite: nx < 2 && nc < 2 };
  };
  const ecrire = (a, c) => `${a === 1 ? '' : a}x${c ? ' + ' + c : ''}`;

  /* Relier deux colonnes : bons[i] = réponse de gauche[i]. Un nouveau choix remplace l’ancien lien. */
  const COLS = ['#f2b84b', '#6fd6d2', '#a5e08f', '#ff9d85'];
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

  /* Les six sceaux : figures dans un carré 100 × 100, avec leurs symétries */
  const st = 'fill="#6fd6d2" stroke="#fdf3df" stroke-width="4" stroke-linejoin="round"', tr = 'fill="none" stroke="#6fd6d2" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"';
  const etoile = (n, r1, r2) => 'M' + Array.from({ length: 2 * n }, (_, i) => { const a = i * Math.PI / n - Math.PI / 2, r = i % 2 ? r2 : r1; return `${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
  const FIGS = {
    axe: [['cœur', `<path d="M50 88C0 50 14 14 34 14 44 14 50 24 50 30 50 24 56 14 66 14 86 14 100 50 50 88Z" ${st}/>`], ['triangle isocèle', `<path d="M50 10L82 88H18Z" ${st}/>`], ['lettre A', `<path d="M22 88L50 12 78 88M33 62H67" ${tr}/>`], ['étoile à 5 branches', `<path d="${etoile(5, 44, 18)}" ${st}/>`], ['flèche', `<path d="M50 8L84 46H63V92H37V46H16Z" ${st}/>`], ['triangle équilatéral', `<path d="M50 14L91 85H9Z" ${st}/>`]],
    centre: [['parallélogramme', `<path d="M30 24H94L70 76H6Z" ${st}/>`], ['lettre S', '<path d="M76 24C64 8 28 10 28 32S74 46 74 68 36 92 24 76" ' + tr + '/>'], ['lettre Z', `<path d="M22 16H78L22 84H78" ${tr}/>`], ['lettre N', `<path d="M24 86V14L76 86V14" ${tr}/>`], ['hélice à deux pales', `<path d="M50 50C20 44 12 18 30 6 46 14 54 34 50 50C80 56 88 82 70 94 54 86 46 66 50 50Z" ${st}/>`]],
    deux: [['rectangle', `<path d="M8 26H92V74H8Z" ${st}/>`], ['losange', `<path d="M50 6L82 50 50 94 18 50Z" ${st}/>`], ['lettre H', `<path d="M24 14V86M76 14V86M24 50H76" ${tr}/>`], ['étoile à 6 branches', `<path d="${etoile(6, 45, 26)}" ${st}/>`], ['carré', `<path d="M14 14H86V86H14Z" ${st}/>`], ['lettre X', `<path d="M22 14L78 86M78 14L22 86" ${tr}/>`]]
  };

  /* Écritures d’un même nombre, pour les jarres */
  const EGAUX = [[.75, [3, 4], [6, 8], '75 %', [7, 5]], [1.5, [3, 2], [6, 4], '150 %', [1, 5]], [.2, [1, 5], [2, 10], '20 %', [1, 2]], [.4, [2, 5], [4, 10], '40 %', [1, 4]], [1.2, [6, 5], [12, 10], '120 %', [1, 2]], [2.5, [5, 2], [10, 4], '250 %', [2, 5]], [.25, [1, 4], [2, 8], '25 %', [2, 5]]];
  const ecr = e => Array.isArray(e) ? f2(e) : e, val = e => Array.isArray(e) ? e[0] / e[1] : parseFloat(e) / 100;

  const PIECES = [['a', 'Amulette de l’œil'], ['b', 'Amulette de la vie'], ['c', 'Amulette du scarabée'], ['d', 'Amulette du lotus']].map(([id, nom]) => ({ id, signe: id, nom, valeur: D => D.soleil[id] }));

  const ENIGMES = [
    {
      id: 'mosaique', ch: 5, titre: 'La mosaïque brisée', partie: 'Symétrie axiale',
      tirage(R) { let m; do m = R.melange(Array.from({ length: 24 }, (_, i) => i)).slice(0, 9).sort((a, b) => a - b); while ([0, 1, 2, 3].some(c => !m.some(i => i % 4 === c)) || new Set(m.map(i => i >> 2)).size < 5); return { motif: m }; },
      besoin: () => { const m = [0, 1, 2].filter(i => !E.a('t' + i)).length; return m ? `Il manque ${m} pierre${s_(m)} turquoise à la mosaïque. Promène ta torche : elles brillent dans le noir.` : null; },
      consigne: 'La moitié droite de la mosaïque a disparu. Complète-la par symétrie par rapport à l’axe rouge.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || []; const g = h('div', { class: 'mosa' }), coul = (l, c) => ['#2fb0ab', '#e9a92f', '#c8452f'][(l + c) % 3], bs = {};
        for (let l = 0; l < 6; l++) {
          for (let c = 0; c < 4; c++) g.append(h('span', { class: d.motif.includes(l * 4 + c) ? 'plein' : '', style: `--c:${coul(l, c)}` }));
          g.append(h('i'));
          for (let c = 3; c >= 0; c--) { const k = l * 4 + c; g.append(bs[k] = h('button', { type: 'button', 'aria-label': `Ligne ${l + 1}, colonne ${8 - c}`, style: `--c:${coul(l, c)}`, onclick: () => { U.sound('pop'); etat.p = etat.p.includes(k) ? etat.p.filter(x => x !== k) : [...etat.p, k]; garder(); peindre(); } })); }
        }
        const peindre = () => Object.entries(bs).forEach(([k, b]) => { const v = etat.p.includes(+k); b.className = v ? 'plein' : ''; b.setAttribute('aria-pressed', v); });
        peindre();
        zone.append(g, bouton('Appuyer sur la mosaïque', () => {
          const trop = etat.p.filter(k => !d.motif.includes(k)), manque = d.motif.filter(k => !etat.p.includes(k)).length;
          if (!trop.length && !manque) return ok('La mosaïque est complète : quelque chose s’enflamme !');
          if (!etat.p.length) return E.dire('Touche les cases de droite pour poser les pierres.');
          trop.forEach(k => bs[k].classList.add('faux')); non(trop.length ? `${trop.length} pierre${s_(trop.length)} mal placée${s_(trop.length)}${manque ? `, et il en manque ${manque}` : ''}.` : `Il manque encore ${manque} pierre${s_(manque)}.`);
        }));
      },
      rappel: '<p>Deux figures symétriques par rapport à une droite se superposent par pliage le long de cette droite.</p><p>Un point et son symétrique sont à la même distance de l’axe.</p>',
      pouce: () => '<p>Travaille ligne par ligne. Une pierre collée à l’axe a son image collée à l’axe. Une pierre tout à gauche a son image tout à droite.</p>',
      solution: d => `<p>En comptant les cases à partir de l’axe :<br>${[0, 1, 2, 3, 4, 5].map(l => { const c = d.motif.filter(k => k >> 2 === l).map(k => 4 - k % 4).sort(); return `ligne ${l + 1} : ${c.length ? `case${s_(c.length)} ${c.join(', ')}` : 'aucune'}`; }).join('<br>')}</p>`,
      victoire: 'Les braseros s’allument ! Les salles des miroirs et du scribe sont ouvertes.', apres: 'La mosaïque est complète et elle est magnifique.'
    },
    /* ================= Miroirs (ch. 5) ================= */
    {
      id: 'ciel', ch: 5, titre: 'La carte du ciel', partie: 'Symétrie centrale',
      tirage(R) { const P = [], O = [6, 4]; while (P.length < 4) { const p = [R.ent(1, 11), R.ent(1, 7)], q = [12 - p[0], 8 - p[1]], dx = p[0] - 6, dy = p[1] - 4; if (!dx || !dy || Math.abs(dx) + Math.abs(dy) < 3) continue; const pris = P.flatMap(a => [a, [12 - a[0], 8 - a[1]]]); if (pris.some(a => [p, q].some(b => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 2))) continue; P.push(p); } return { P, O }; },
      consigne: 'Une moitié du ciel s’est effacée. Place le symétrique de chaque étoile par rapport au point O : touche le quadrillage.',
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.i = etat.i || 0; const N = ['A', 'B', 'C', 'D'], x = i => 40 + i * 50, y = j => 440 - j * 50, qui = h('p', { class: 'code' }), fig = div('', 'ciel'); let cur = null;
        const et = (p, n, c, cl = '') => `<g class="${cl}"><path d="M0-1L.26-.36.95-.31.42.14.59.81 0 .44-.59.81-.42.14-.95-.31-.26-.36Z" fill="${c}" transform="translate(${x(p[0])} ${y(p[1])}) scale(15)"/>${tx(x(p[0]) + 20, y(p[1]) - 10, n, 24, c)}</g>`;
        const dessin = () => {
          let g = '<rect width="680" height="480" rx="14" fill="#101f55"/>'; for (let i = 0; i <= 12; i++) g += `<path d="M${x(i)} 40V440" stroke="#4a66b8" stroke-width="1.5"/>`; for (let j = 0; j <= 8; j++) g += `<path d="M40 ${y(j)}H640" stroke="#4a66b8" stroke-width="1.5"/>`;
          g += `<path d="M${x(6) - 9} ${y(4) - 9}l18 18m0-18l-18 18" stroke="${C.or}" stroke-width="5"/>${tx(x(6) + 20, y(4) - 10, 'O', 26, C.or)}`;
          d.P.forEach((p, i) => { g += et(p, N[i], i === etat.i ? '#ffe08a' : '#c9d6ff'); if (i < etat.i) g += `<path d="M${x(p[0])} ${y(p[1])}L${x(12 - p[0])} ${y(8 - p[1])}" stroke="#bfe6ff" stroke-width="2" stroke-dasharray="6 6"/>` + et([12 - p[0], 8 - p[1]], N[i] + '′', '#6fd6d2'); });
          if (cur) g += `<circle cx="${x(cur[0])}" cy="${y(cur[1])}" r="13" fill="none" stroke="#fff" stroke-width="3"/>`;
          fig.innerHTML = svg('0 0 680 480', g, `Quadrillage avec quatre étoiles et le point O. Étoile ${N[Math.min(3, etat.i)]} : ${Math.abs(d.P[Math.min(3, etat.i)][0] - 6)} carreaux à ${d.P[Math.min(3, etat.i)][0] < 6 ? 'gauche' : 'droite'} de O et ${Math.abs(d.P[Math.min(3, etat.i)][1] - 4)} ${d.P[Math.min(3, etat.i)][1] < 4 ? 'en dessous' : 'au-dessus'}`);
          qui.innerHTML = etat.i < 4 ? `Place ${N[etat.i]}′, le symétrique de ${N[etat.i]}` : 'Ciel complet';
        };
        const poser = (a, b) => {
          if (etat.i > 3) return; const p = d.P[etat.i];
          if (a === 12 - p[0] && b === 8 - p[1]) { etat.i++; cur = null; dessin(); if (etat.i === 4) ok('Le ciel est complet. Les étoiles s’allument !'); else bien(`Oui : O est le milieu de [${N[etat.i - 1]}${N[etat.i - 1]}′].`); }
          else non((a === 12 - p[0] && b === p[1]) || (a === p[0] && b === 8 - p[1]) ? 'Tu as fait un pliage. Ici, il faut un demi-tour autour de O.' : 'O doit être le milieu du segment entre l’étoile et son image.');
        };
        fig.addEventListener('click', e => { const s = fig.querySelector('svg'), q = new DOMPoint(e.clientX, e.clientY).matrixTransform(s.getScreenCTM().inverse()), a = Math.round((q.x - 40) / 50), b = Math.round((440 - q.y) / 50); if (a >= 0 && a <= 12 && b >= 0 && b <= 8) poser(a, b); });
        fig.tabIndex = 0; fig.setAttribute('aria-label', 'Quadrillage : flèches pour déplacer le curseur, Entrée pour poser'); fig.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (m) { e.preventDefault(); cur = cur || [6, 4]; cur = [Math.max(0, Math.min(12, cur[0] + m[0])), Math.max(0, Math.min(8, cur[1] + m[1]))]; dessin(); } else if (e.key === 'Enter' && cur) poser(...cur); });
        dessin(); zone.append(qui, fig);
      },
      rappel: '<p>A′ est le symétrique de A par rapport à O quand O est le milieu du segment [AA′].</p><p>Sur un quadrillage : on compte le déplacement de A jusqu’à O, puis on refait le même à partir de O.</p>',
      pouce: d => { const [a, b] = d.P[0], g = 6 - a, k = 4 - b; return `<p>De A à O, on avance de ${Math.abs(g)} vers la ${g > 0 ? 'droite' : 'gauche'} et de ${Math.abs(k)} vers le ${k > 0 ? 'haut' : 'bas'}. Refais exactement ce déplacement à partir de O.</p>`; },
      solution: d => `<p>À partir de O :<br>${d.P.map(([a, b], i) => `${'ABCD'[i]}′ : ${Math.abs(6 - a)} vers la ${a < 6 ? 'droite' : 'gauche'}, ${Math.abs(4 - b)} vers le ${b < 4 ? 'haut' : 'bas'}`).join('<br>')}</p>`,
      victoire: 'La lumière des étoiles rebondit sur les miroirs jusqu’au coffret !', apres: 'Le ciel de la reine est complet.'
    },
    {
      id: 'sceaux', ch: 5, cristal: 'a', titre: 'Le coffret aux six sceaux', partie: 'Axe et centre de symétrie',
      tirage(R) { const n = R.melange([2, 2, 2]); return { S: R.melange([...R.melange(FIGS.axe.map((_, i) => i)).slice(0, n[0]).map(i => ['axe', i]), ...R.melange(FIGS.centre.map((_, i) => i)).slice(0, n[1]).map(i => ['centre', i]), ...R.melange(FIGS.deux.map((_, i) => i)).slice(0, n[2]).map(i => ['deux', i])]) }; },
      besoin: () => FAIT('ciel') ? null : 'Trop sombre pour voir les sceaux : il faut d’abord réparer la carte du ciel.',
      consigne: 'Pour chaque sceau, choisis ce qu’il possède : au moins un axe de symétrie, un centre de symétrie, ou les deux.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.c = etat.c || d.S.map(() => ({ axe: false, centre: false })); const g = h('div', { class: 'sceaux' }), cartes = [];
        d.S.forEach(([t, i], k) => {
          const [nom, dess] = FIGS[t][i], bs = ['axe', 'centre'].map(q => h('button', { class: 'tuile', type: 'button', 'aria-pressed': String(etat.c[k][q]), onclick: e => { U.sound('pop'); etat.c[k][q] = !etat.c[k][q]; e.currentTarget.setAttribute('aria-pressed', etat.c[k][q]); c.classList.remove('faux', 'juste'); garder(); } }, q === 'axe' ? 'Axe' : 'Centre'));
          const c = h('div', { class: 'sceau' }, div(`<svg viewBox="0 0 100 100" role="img" aria-label="${nom}">${dess}</svg>`), h('div', {}, ...bs)); cartes.push(c); g.append(c);
        });
        zone.append(g, bouton('Briser les sceaux', () => {
          const v = d.S.map(([t], k) => (t !== 'centre') === etat.c[k].axe && (t !== 'axe') === etat.c[k].centre);
          if (etat.c.some(c => !c.axe && !c.centre)) return E.dire('Il reste un sceau sans réponse : chacun a au moins un axe ou un centre.');
          cartes.forEach((c, k) => { c.classList.toggle('faux', !v[k]); c.classList.toggle('juste', v[k]); }); const n = v.filter(x => !x).length; if (!n) ok('Les six sceaux se brisent. Le coffret s’ouvre !'); else non(`${n} sceau${n > 1 ? 'x résistent' : ' résiste'} encore.`);
        }));
      },
      gain() { E.prendre('a'); E.prendre('corde'); },
      rappel: '<p>Axe de symétrie : la figure se superpose à elle-même par pliage.</p><p>Centre de symétrie : la figure ne change pas quand on lui fait faire un demi-tour.</p>',
      pouce: () => '<p>Pour le centre, imagine que tu retournes ta feuille la tête en bas. Le parallélogramme et la lettre S ont un centre, mais aucun axe.</p>',
      solution: d => `<p>${d.S.map(([t, i]) => `${FIGS[t][i][0]} : ${{ axe: 'axe', centre: 'centre', deux: 'axe et centre' }[t]}`).join('<br>')}</p>`,
      victoire: 'Dans le coffret : l’amulette de l’œil et une corde à nœuds. La corde ouvre la salle des arpenteurs !', apres: 'Le coffret est vide maintenant.'
    },
    /* ================= Scribe (ch. 6) ================= */
    {
      id: 'papyrus', ch: 6, titre: 'Le papyrus déchiré', partie: 'Produire une expression littérale',
      tirage(R) { const k = R.ent(3, 9), m = R.ent(3, 9), D = [`2x + ${k}`, `2(x + ${k})`, `x² − ${m}`, '3(x + 1)', `2x − ${m}`, '3x + 1']; return { k, m, o: R.melange([0, 1, 2, 3]), D: R.melange(D), B: D.slice(0, 4) }; },
      consigne: 'Retrouve l’expression qui correspond à chaque phrase. Deux morceaux viennent d’un autre papyrus.',
      rendu(ctx) { const { d } = ctx, G = [`le double de ${X}, augmenté de ${d.k}`, `le double de la somme de ${X} et de ${d.k}`, `le carré de ${X}, diminué de ${d.m}`, `le triple du nombre entier qui suit ${X}`]; relier(ctx, d.o.map(i => G[i]), d.D.map(lit), d.o.map(i => lit(d.B[i])), 'Recoller le papyrus', 'Les morceaux se recollent !'); },
      rappel: `<p>Le double de ${X} : 2 × ${X} = 2${X}. Le carré de ${X} : ${X} × ${X} = ${X}². L’entier qui suit ${X} : ${X} + 1.</p><p>Si on multiplie toute une somme, on met des parenthèses.</p>`,
      pouce: d => `<p>« Le double de la somme » : on fait d’abord la somme ${X} + ${d.k}, puis on multiplie tout par 2. Il faut donc des parenthèses.</p>`,
      solution: d => `<p>double de ${X}, augmenté de ${d.k} : ${lit(d.B[0])}<br>double de la somme : ${lit(d.B[1])}<br>carré de ${X}, diminué de ${d.m} : ${lit(d.B[2])}<br>triple de l’entier qui suit ${X} : ${lit(d.B[3])}</p>`,
      apres: 'Le papyrus est recollé. Il parle d’une pyramide de briques et d’une balance.'
    },
    {
      id: 'briques', ch: 6, titre: 'La pyramide de briques', partie: 'Réduire une expression',
      tirage(R) { const a = R.ent(2, 5), b = R.ent(2, 4), c1 = R.ent(1, 6), c2 = R.ent(2, 7); return { B: [[a, c1], [b, 0], [1, c2]], R: [[a + b, c1], [b + 1, c2], [a + 2 * b + 1, c1 + c2]] }; },
      consigne: 'Chaque brique est la somme des deux briques posées juste en dessous. Écris des expressions réduites.',
      rendu({ d, zone, ok, non }) {
        const cs = ['Brique de gauche', 'Brique de droite', 'Brique du sommet'].map(l => champ({ label: l, texte: true, large: 8 })), br = (...e) => h('div', { class: 'br' }, ...e);
        zone.append(h('div', { class: 'pyr' }, h('div', {}, br(cs[2].i)), h('div', {}, br(cs[0].i), br(cs[1].i)), h('div', {}, ...d.B.map(([a, c]) => h('div', { class: 'br' }, h('span', { html: lit(ecrire(a, c)) }))))));
        const v = () => {
          if (cs.some(c => !c.v.trim())) return E.dire('Il reste une brique vide.');
          const e = cs.map(c => affine(c.v)), j = e.map((x, i) => x && Math.abs(x.a - d.R[i][0]) < 1e-9 && Math.abs(x.c - d.R[i][1]) < 1e-9), r = e.map((x, i) => j[i] && x.reduite); r.forEach((b, i) => cs[i].marque(b));
          if (r.every(Boolean)) return ok('Les briques s’emboîtent parfaitement.');
          if (e.some(x => !x)) return non('Une brique est illisible. Écris par exemple 4_x_ + 3.');
          non(j.every(Boolean) ? 'C’est juste, mais une expression peut encore être réduite.' : `${j.filter(x => !x).length > 1 ? 'Des briques ne tiennent pas' : 'Une brique ne tient pas'}. Regroupe les _x_ ensemble et les nombres ensemble.`);
        };
        zone.append(bouton('Poser les briques', v)); E.entree(zone, v);
      },
      rappel: `<p>Réduire, c’est regrouper les termes de même famille : 4${X} + 7 + 3${X} − 2 = 7${X} + 5.</p><p>${X} tout seul, c’est 1${X}. On ne peut pas additionner 7${X} et 5.</p>`,
      pouce: d => `<p>Brique de gauche : ${lit(ecrire(...d.B[0]))} + ${lit(ecrire(...d.B[1]))}. Ajoute d’abord les ${X} : ${d.B[0][0]}${X} + ${d.B[1][0]}${X} = ${d.R[0][0]}${X}.</p>`,
      solution: d => `<p>Gauche : ${lit(ecrire(...d.R[0]))}<br>Droite : ${lit(ecrire(...d.R[1]))}<br>Sommet : ${lit(ecrire(...d.R[2]))}</p>`,
      apres: 'La petite pyramide est solide.'
    },
    {
      id: 'balance', ch: 6, cristal: 'b', titre: 'La balance de Maât', partie: 'Tester une égalité',
      tirage(R) {
        const s = R.ent(2, 6), r = R.ent(1, 3), p = r + R.ent(1, 2), q = R.ent(1, 6), v = R.ent(2, 4), t = R.ent(v, 6), u = R.ent(1, 5);
        const choix = z => { const L = new Set([z]); while (L.size < 4) L.add(Math.max(1, z + R.ent(-3, 4))); return [...L].sort((a, b) => a - b); };
        return { E: [{ g: [0, p, q], d: [0, r, (p - r) * s + q], s, ch: choix(s) }, { g: [1, 0, u], d: [0, v, t * t + u - v * t], s: t, ch: choix(t) }] };
      },
      besoin: () => !FAIT('papyrus') ? 'Le mode d’emploi de la balance est sur le papyrus déchiré. Il faut d’abord le recoller.' : !FAIT('briques') ? 'La balance est bancale : pose d’abord la pyramide de briques qui la cale.' : null,
      consigne: () => h('span', { html: `Teste l’égalité : quelle valeur de ${X} donne le même résultat des deux côtés ?` }),
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.i = etat.i || 0; const n = h('p', { class: 'etapes' }), eq = h('p', { class: 'code' }), fig = div(''), bas = h('div', { class: 'ligne' }), val = ([a, b, c], x) => a * x * x + b * x + c; let libre = true;
        const ex = ([a, b, c]) => lit([a ? 'x²' : '', b ? `${b === 1 ? '' : b}x` : '', c || ''].filter(Boolean).join(' + '));
        const dessin = (p, a = '', b = '') => { const y = p * 34; fig.innerHTML = svg('0 0 640 250', `<path d="M250 236h140l14 12H236z" fill="#c79a5f"/><rect x="313" y="40" width="14" height="200" rx="5" fill="${C.or}"/><path d="M110 ${54 - y}L530 ${54 + y}" stroke="${C.or}" stroke-width="13" stroke-linecap="round"/><circle cx="320" cy="54" r="14" fill="#fdf0cf"/>${[[110, -y, a], [530, y, b]].map(([x, z, t]) => `<path d="M${x} ${54 + z}l-66 104M${x} ${54 + z}l66 104" stroke="#fdf0cf" stroke-width="3"/><path d="M${x - 84} ${158 + z}h168q-18 40-84 40t-84-40z" fill="${C.or}"/>${tx(x, 146 + z, t, 38)}`).join('')}`, a === '' ? 'Une balance à deux plateaux' : `À gauche ${a}, à droite ${b}`); };
        const scene = () => { const q = d.E[etat.i]; n.textContent = `Pesée ${etat.i + 1} sur 2`; eq.innerHTML = `${ex(q.g)} &nbsp;=&nbsp; ${ex(q.d)}`; dessin(0); bas.replaceChildren(...q.ch.map(v => h('button', { class: 'tuile', type: 'button', html: `${X} = ${v}`, onclick: e => peser(v, e.currentTarget) }))); };
        const peser = (v, b) => {
          if (!libre) return; const q = d.E[etat.i], a = val(q.g, v), c = val(q.d, v); dessin(Math.sign(c - a), a, c);
          if (a !== c) { b.disabled = true; return non(`Pour _x_ = ${v} : ${a} à gauche et ${c} à droite. La balance penche.`); }
          libre = false; b.classList.add('choisie'); if (etat.i === 1) return ok(`Pour _x_ = ${v}, les deux côtés valent ${a}. Équilibre parfait !`);
          bien(`Pour _x_ = ${v}, les deux côtés valent ${a}. Équilibre !`); setTimeout(() => { etat.i = 1; libre = true; scene(); }, 1500);
        };
        scene(); zone.append(n, eq, fig, bas);
      },
      gain() { E.prendre('b'); },
      rappel: `<p>Pour tester une égalité, on remplace ${X} par la valeur dans chaque membre, on calcule les deux séparément, puis on compare.</p><p>2${X} veut dire 2 × ${X}, et ${X}² veut dire ${X} × ${X}.</p>`,
      pouce: d => { const q = d.E[0], v = q.ch.find(x => x !== q.s); return `<p>Première pesée, avec ${X} = ${v} : à gauche ${q.g[1]} × ${v} + ${q.g[2]} = ${q.g[1] * v + q.g[2]}, à droite ${q.d[1]} × ${v} + ${q.d[2]} = ${q.d[1] * v + q.d[2]}. Ce n’est pas ${v}. Essaie les autres de la même façon.</p>`; },
      solution: d => `<p>Pesée 1 : ${X} = <b>${d.E[0].s}</b><br>Pesée 2 : ${X} = <b>${d.E[1].s}</b></p>`,
      victoire: 'La balance t’offre l’amulette de la vie, et la salle des offrandes s’ouvre !', apres: 'La balance est en équilibre.'
    },
    /* ================= Offrandes (ch. 7) ================= */
    {
      id: 'nil', ch: 7, titre: 'Le nilomètre', partie: 'Placer une fraction',
      tirage(R) { const D = R.un([4, 6]), pool = D === 4 ? [[[7, 4], [5, 4], [9, 4], [11, 4]], [[1, 2], [3, 2], [5, 2]], [[3, 4], [10, 4], [6, 4]]] : [[[7, 6], [11, 6], [13, 6]], [[2, 3], [4, 3], [7, 3]], [[1, 2], [3, 2], [5, 2]]]; let t; do t = pool.map(p => R.un(p)); while (new Set(t.map(([n, d]) => n / d)).size < 3); return { D, C: t }; },
      consigne: 'Le Nil doit monter à trois hauteurs. Règle le niveau de l’eau sur chaque fraction, puis ouvre la vanne.',
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.i = etat.i || 0; const t = h('div', { class: 'code' }), fig = div(''), max = 3 * d.D, cur = h('input', { type: 'range', min: 0, max, step: 1, value: 0, 'aria-label': 'Niveau de l’eau, en graduations' }), k = 360 / max;
        let g = '<rect x="4" y="4" width="352" height="412" rx="14" fill="#c79a5f"/><rect x="40" y="24" width="280" height="376" rx="6" fill="#1d1208"/><rect class="eau-fig" x="40" y="400" width="280" height="0" fill="#3fb2c4"/><rect x="150" y="24" width="60" height="376" fill="#ecd2a0"/>';
        for (let i = 0; i <= max; i++) { const u = i % d.D === 0; g += `<path d="M150 ${400 - i * k}h${u ? 60 : 30}" stroke="#2a180b" stroke-width="${u ? 5 : 3}"/>` + (u ? tx(244, 408 - i * k + (i ? 0 : -6), i / d.D, 30, '#fdf0cf') : ''); }
        fig.innerHTML = svg('0 0 360 420', g, `Échelle verticale de 0 à 3, chaque unité est partagée en ${d.D}`); fig.style.width = 'min(360px,100%)';
        const eau = () => { const e = fig.querySelector('.eau-fig'), y = cur.value * k; e.style.y = 400 - y + 'px'; e.style.height = y + 'px'; e.setAttribute('y', 400 - y); e.setAttribute('height', y); }, peindre = () => { t.innerHTML = etat.i < 3 ? `Crue ${etat.i + 1} sur 3 : ${f2(d.C[etat.i])}` : ''; };
        cur.addEventListener('input', () => { U.sound('flip'); eau(); }); peindre(); eau();
        zone.append(h('div', { class: 'deux' }, fig, h('div', { class: 'zone' }, t, cur, h('p', { class: 'etapes' }, 'Glisse le curseur pour faire monter l’eau.'), bouton('Ouvrir la vanne', () => {
          if (etat.i > 2) return; const [n, q] = d.C[etat.i]; if (cur.value * q === n * d.D) { etat.i++; if (etat.i === 3) ok('Les trois crues sont réglées : les champs seront fertiles.'); else { bien('Exactement !'); peindre(); } } else non(`L’eau est trop ${cur.value * q < n * d.D ? 'basse' : 'haute'}.`);
        }))));
      },
      rappel: `<p>On partage chaque unité en autant de parts que le dénominateur, puis on compte autant de parts que le numérateur à partir de 0.</p><p>${frac(7, 3)} : on compte 7 tiers. ${frac(7, 3)} = 2 + ${frac(1, 3)}.</p>`,
      pouce: d => { const q = d.C.find(c => c[1] !== d.D) || d.C[1]; return `<p>Ici, une graduation vaut ${frac(1, d.D)}. Par exemple, ${f2(q)} = ${frac(q[0] * d.D / q[1], d.D)} : on compte ${q[0] * d.D / q[1]} graduations.</p>`; },
      solution: d => `<p>${d.C.map(c => `${f2(c)} : ${c[0] * d.D / c[1]} graduation${s_(c[0] * d.D / c[1])} à partir de 0`).join('<br>')}</p>`,
      apres: 'Le nilomètre est réglé, l’eau est à la bonne hauteur.'
    },
    {
      id: 'jarres', ch: 7, titre: 'Les quatre jarres', partie: 'Écritures égales',
      tirage(R) { const L = R.melange(EGAUX).slice(0, 4), J = L.map((e, i) => ({ v: e[0], e: e[[2, 1, 3, 2][i]] })), vals = L.map(e => e[0]), faux = [...new Map(L.map(e => e[4]).filter(f => !vals.includes(val(f))).map(f => [f.join(), f])).values()].slice(0, 2); return { J: R.melange(J), T: R.melange([...J.map(j => j.e), ...faux]) }; },
      consigne: 'Bouche chaque jarre avec le bouchon qui porte le même nombre. Touche un bouchon, puis une jarre.',
      rendu({ d, zone, etat, ok, non, garder }) {
        etat.p = etat.p || [null, null, null, null]; let main = null; const stock = h('div', { class: 'ligne' }), g = h('div', { class: 'jarres' });
        const peindre = (faux = []) => {
          stock.replaceChildren(...d.T.map((e, i) => etat.p.includes(i) ? null : h('button', { class: 'tuile' + (main === i ? ' choisie' : ''), type: 'button', html: ecr(e), onclick: () => { U.sound('pop'); main = main === i ? null : i; peindre(); } })).filter(Boolean));
          g.replaceChildren(...d.J.map((j, k) => h('div', {}, h('button', { type: 'button', class: 'logement' + (etat.p[k] != null ? ' plein' : '') + (faux.includes(k) ? ' faux' : ''), 'aria-label': `Bouchon de la jarre ${fr(j.v)}`, html: etat.p[k] != null ? ecr(d.T[etat.p[k]]) : '', onclick: () => { U.sound('pop'); etat.p[k] = main; main = null; garder(); peindre(); } }), div(`<svg viewBox="-60 -20 120 130" role="img" aria-label="Jarre ${fr(j.v)}">${E.jarre(0, 0, 1, ['#c7683a', '#2c8f8a', '#b9812a', '#8a4a9a'][k], `<rect x="-36" y="42" width="72" height="38" rx="9" fill="#2a180b"/><text y="71" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="30" fill="#fff">${fr(j.v)}</text>`)}</svg>`)))); E.typo(stock);
        };
        peindre();
        zone.append(stock, g, bouton('Sceller les jarres', () => {
          if (etat.p.includes(null)) return E.dire('Il reste une jarre ouverte.'); const f = d.J.map((j, k) => k).filter(k => Math.abs(val(d.T[etat.p[k]]) - d.J[k].v) > 1e-9);
          if (!f.length) ok('Les quatre jarres sont scellées.'); else { peindre(f); non(`${f.length} bouchon${s_(f.length)} ne ${f.length > 1 ? 'ferment' : 'ferme'} pas.`); }
        }));
      },
      rappel: `<p>${frac(3, 4)} = 3 ÷ 4 = 0,75 = ${frac(75, 100)} = 75 %.</p><p>Une fraction ne change pas si on multiplie ou si on divise en haut et en bas par le même nombre : ${frac(6, 8)} = ${frac(3, 4)}.</p>`,
      pouce: () => `<p>À connaître : ${frac(1, 2)} = 0,5 ; ${frac(1, 4)} = 0,25 ; ${frac(1, 5)} = 0,2. Attention, 0,2 n’est pas ${frac(1, 2)} ! Et 1 = 100 %.</p>`,
      solution: d => `<p>${d.J.map(j => `${fr(j.v)} = ${ecr(j.e)}`).join('<br>')}</p>`,
      apres: 'Les jarres sont bien fermées.'
    },
    {
      id: 'coffre', ch: 7, cristal: 'c', titre: 'Le coffre de la reine', partie: 'Fraction d’une quantité',
      tirage(R) { const T = [[3, 4], [2, 3], [2, 5], [3, 5], [5, 6]], q = R.melange(T).slice(0, 2).map(([n, d]) => { const k = R.ent(3, 8); return { n, d, q: d * k, r: n * k }; }), [p, m] = R.un([[25, 4], [50, 2], [10, 10]]), k = m === 10 ? R.ent(3, 9) : R.ent(3, 12); const S = [q[0], q[1], { p, m, q: m * k, r: k }]; return { S, noms: ['Soleil', 'Lune', 'Étoile'], ordre: R.melange(['Soleil', 'Lune', 'Étoile']) }; },
      besoin: () => !FAIT('nil') ? 'Le coffre est mouillé et glissant : règle d’abord le nilomètre.' : !FAIT('jarres') ? 'Les jarres ouvertes bloquent le passage : il faut d’abord les sceller.' : null,
      consigne: 'Le code est formé de trois nombres. L’ordre des symboles est gravé quelque part dans la salle des colonnes.',
      rendu({ d, zone, ok, non }) {
        const cs = [1, 2, 3].map(i => champ({ label: `Nombre ${i}`, large: 3 })), QU = ['dattes', 'figues', 'galettes'], co = ['#c7683a', '#9a6bb5', '#e9b54a'];
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il faut trois nombres.'); const bon = d.ordre.map(n => d.S[d.noms.indexOf(n)].r), eu = cs.map(c => E.lire(c.v)); if (bon.every((x, i) => x === eu[i])) { cs.forEach(c => c.marque(true)); ok('Clac, clac, clac : le coffre s’ouvre !'); } else { cs.forEach(c => c.marque(false)); non(bon.slice().sort().join() === eu.slice().sort().join() ? 'Les trois nombres sont justes, mais pas dans cet ordre.' : 'Code refusé.'); } };
        zone.append(h('div', { class: 'cuves' }, ...d.S.map((s, i) => h('div', { class: 'cuve', style: `--c:${co[i]}` }, div(svg('0 0 200 90', E.symbole(d.noms[i], 40, 45, 32) + Array.from({ length: s.q }, (_, j) => `<circle cx="${92 + j % 10 * 11}" cy="${7 + Math.floor(j / 10) * 9.5}" r="4" fill="${co[i]}"/>`).join(''), `Symbole ${d.noms[i]}, ${s.q} ${QU[i]}`)), h('p', { html: `La reine offre ${s.p ? `<b>${s.p} %</b>` : f2([s.n, s.d])} de <b>${s.q} ${QU[i]}</b>. Combien en offre-t-elle ?` })))), h('div', { class: 'ligne' }, ...cs.map(c => c.el), bouton('Ouvrir', v))); E.entree(zone, v);
      },
      gain() { E.prendre('c'); },
      rappel: `<p>Prendre ${frac(3, 4)} de 20 : on partage 20 en 4, puis on prend 3 parts. 20 ÷ 4 = 5 et 3 × 5 = 15.</p><p>50 %, c’est la moitié ; 25 %, c’est le quart ; 10 %, c’est le dixième.</p>`,
      pouce: d => `<p>Soleil : ${d.S[0].q} ÷ ${d.S[0].d} = ${d.S[0].q / d.S[0].d}, puis multiplie par ${d.S[0].n}.</p><p>L’ordre des symboles est sur la petite frise, à droite de la porte du Soleil.</p>`,
      solution: d => `<p>${d.S.map((s, i) => `${d.noms[i]} : ${s.p ? `${s.q} ÷ ${s.m}` : `${s.q} ÷ ${s.d} × ${s.n}`} = ${s.r}`).join('<br>')}</p><p>Code : <b>${d.ordre.map(n => d.S[d.noms.indexOf(n)].r).join(' – ')}</b></p>`,
      victoire: 'Au fond du coffre : l’amulette du scarabée !', apres: 'Le coffre est ouvert, tu as déjà pris l’amulette.'
    },
    /* ================= Arpenteurs (ch. 8) ================= */
    {
      id: 'corde', ch: 8, titre: 'Les tendeurs de corde', partie: 'Périmètre et aire d’un rectangle',
      tirage(R) { return { Q: [R.un([[6, 4], [7, 3], [6, 2], [5, 3]]), R.un([[8, 5], [9, 4], [8, 6], [9, 6], [10, 3]])] }; },
      consigne: 'Tends la corde en rectangle. Il faut toute la corde, et la bonne aire. Règle les deux côtés.',
      rendu({ d, zone, etat, ok, non, bien }) {
        etat.i = etat.i || 0; const but = h('p', { class: 'code' }), fig = div(''), ls = [['Longueur', 12, 5], ['Largeur', 8, 1]].map(([n, max, v]) => { const i = h('input', { type: 'range', min: 1, max, step: 1, value: v, 'aria-label': n }), o = h('b'); i.addEventListener('input', () => { U.sound('flip'); dessin(); }); return { i, o, el: h('label', { style: 'width:100%' }, n + ' : ', o, i) }; });
        const dessin = () => { const [a, b] = ls.map(l => +l.i.value); ls.forEach(l => { l.o.textContent = l.i.value + ' m'; }); let g = '<rect width="640" height="376" rx="12" fill="#e3bf86"/>'; for (let i = 0; i <= 12; i++) g += `<path d="M${60 + i * 40} 12V332" stroke="#c79a5f" stroke-width="2"/>`; for (let j = 0; j <= 8; j++) g += `<path d="M60 ${332 - j * 40}H540" stroke="#c79a5f" stroke-width="2"/>`; g += `<rect x="60" y="${332 - b * 40}" width="${a * 40}" height="${b * 40}" fill="#8fbf5a" fill-opacity=".7" stroke="#6b4220" stroke-width="9"/>` + [[0, 0], [a, 0], [0, b], [a, b]].map(([p, q]) => `<circle cx="${60 + p * 40}" cy="${332 - q * 40}" r="11" fill="#2a180b"/>`).join('') + tx(60 + a * 20, 366, a + ' m', 26, '#2a180b') + tx(78 + a * 40, 341 - b * 20, b + ' m', 26, '#2a180b', 'start'); fig.innerHTML = svg('0 0 640 376', g, `Rectangle de ${a} mètres sur ${b} mètres`); };
        const peindre = () => { const [a, b] = d.Q[Math.min(1, etat.i)]; but.textContent = `Champ ${Math.min(2, etat.i + 1)} : corde de ${2 * (a + b)} m, aire de ${a * b} m²`; E.typo(but); }; fig.style.width = '100%'; dessin(); peindre();
        zone.append(but, fig, ...ls.map(l => l.el), bouton('Tendre la corde', () => {
          if (etat.i > 1) return; const [A, B] = d.Q[etat.i], [a, b] = ls.map(l => +l.i.value), p = 2 * (a + b), P = 2 * (A + B);
          if (p === P && a * b === A * B) { etat.i++; if (etat.i === 2) ok('Les deux champs sont tracés au cordeau.'); else { bien('Champ tracé ! Voici le suivant.'); peindre(); } }
          else non(p > P ? 'La corde est trop courte pour ce rectangle.' : p < P ? 'Il reste de la corde : le rectangle est trop petit.' : `La corde est bien tendue, mais l’aire est de ${a * b} m².`);
        }));
      },
      rappel: '<p>Périmètre d’un rectangle : 2 × (longueur + largeur).</p><p>Aire d’un rectangle : longueur × largeur.</p>',
      pouce: d => { const [a, b] = d.Q[0]; return `<p>Champ 1 : longueur + largeur, c’est la moitié de la corde, donc ${a + b} m. Cherche deux nombres dont la somme est ${a + b} et le produit ${a * b}.</p>`; },
      solution: d => `<p>${d.Q.map(([a, b], i) => `Champ ${i + 1} : ${a} m sur ${b} m, car 2 × (${a} + ${b}) = ${2 * (a + b)} et ${a} × ${b} = ${a * b}`).join('<br>')}</p>`,
      apres: 'La corde à nœuds est bien rangée.'
    },
    {
      id: 'parcelles', ch: 8, titre: 'Le plan des champs', partie: 'Aires',
      tirage(R) { const pb = R.ent(6, 9), ph = R.ent(3, 5), tb = R.ent(2, 5) * 2, th = R.ent(3, 7), r = R.ent(3, 9); return { pb, ph, po: ph + 1, tb, th, r, A: [pb * ph, tb * th / 2, r * r] }; },
      besoin: () => FAIT('corde') ? null : 'Pas de mesures sans corde : entraîne-toi d’abord avec les tendeurs de corde.',
      consigne: 'Le Nil a effacé les aires des champs. Recalcule-les.',
      rendu({ d, zone, ok, non }) {
        const pt = 'stroke="#fdf3df" stroke-width="4" stroke-linejoin="round"', ti = 'stroke="#fdf3df" stroke-width="3" stroke-dasharray="7 6"', F = [
          [svg('0 0 280 190', `<path d="M70 30H260L210 140H20Z" fill="#6f9c45" ${pt}/><path d="M100 30V140" ${ti}/><path d="M100 126h14v14" stroke="#fdf3df" stroke-width="3" fill="none"/>${tx(134, 92, d.ph + ' m', 23)}${tx(115, 170, d.pb + ' m', 23)}${tx(8, 80, d.po + ' m', 21, '#fdf3df', 'start')}`, `Parallélogramme : base ${d.pb} m, hauteur ${d.ph} m, autre côté ${d.po} m`), 'Champ de blé'],
          [svg('0 0 280 190', `<path d="M50 24V146H250Z" fill="#b9812a" ${pt}/><path d="M50 128h18v18" stroke="#fdf3df" stroke-width="3" fill="none"/>${tx(40, 92, d.th + ' m', 23, '#fff', 'end')}${tx(150, 174, d.tb + ' m', 23)}`, `Triangle rectangle : côtés de l’angle droit ${d.tb} m et ${d.th} m`), 'Champ d’orge'],
          [svg('0 0 280 190', `<circle cx="140" cy="95" r="82" fill="#2c8fa3" ${pt}/><path d="M140 95H222" stroke="#fdf3df" stroke-width="4"/><circle cx="140" cy="95" r="5" fill="#fdf3df"/>${tx(181, 86, d.r + ' m', 23)}`, `Disque de rayon ${d.r} m`), 'Bassin rond']
        ], cs = F.map(([, t], i) => champ({ label: 'Aire : ' + t, unite: i === 2 ? '× π m²' : 'm²', large: 3 }));
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il manque une aire.'); const r = d.A.map((x, i) => { const b = E.egal(cs[i].v, x); cs[i].marque(b); return b; }), n = r.filter(x => !x).length; if (!n) return ok('Le plan des champs est de nouveau exact.'); non(!r[0] && E.egal(cs[0].v, d.pb * d.po) ? 'Pour le parallélogramme, on prend la hauteur, pas le côté penché.' : !r[1] && E.egal(cs[1].v, d.tb * d.th) ? 'Le triangle, c’est la moitié du rectangle.' : !r[2] && E.egal(cs[2].v, 2 * d.r) ? 'Pour l’aire du disque, on calcule rayon × rayon, pas 2 × rayon.' : `${n} aire${s_(n)} à revoir.`); };
        zone.append(h('div', { class: 'plaques' }, ...F.map(([f, t], i) => h('div', { class: 'plaque' }, h('b', {}, t), div(f), h('div', { class: 'ligne' }, cs[i].el)))), bouton('Écrire les aires', v)); E.entree(zone, v);
      },
      rappel: '<p>Parallélogramme : côté × hauteur. Triangle rectangle : produit des côtés de l’angle droit, divisé par 2. Disque : π × rayon × rayon.</p>',
      pouce: d => `<p>Blé : ${d.pb} × ${d.ph}, le côté de ${d.po} m ne sert pas. Orge : ${d.tb} × ${d.th} ÷ 2. Bassin : ${d.r} × ${d.r}, et le × π est déjà écrit.</p>`,
      solution: d => `<p>Blé : ${d.pb} × ${d.ph} = <b>${d.A[0]} m²</b><br>Orge : ${d.tb} × ${d.th} ÷ 2 = <b>${d.A[1]} m²</b><br>Bassin : ${d.r} × ${d.r} × π = <b>${d.A[2]} × π m²</b></p>`,
      apres: 'Le plan des champs est à jour.'
    },
    {
      id: 'bornes', ch: 8, cristal: 'd', titre: 'La borne aux trois anneaux', partie: 'Conversions d’unités d’aire',
      tirage(R) { const a = R.ent(2, 9), b = R.ent(1, 8) + .5, c = R.ent(2, 9); return { L: R.melange([{ q: `${a} m²`, u: 'dm²', r: a * 100, w: `${a} × 100` }, { q: `${b * 100} cm²`, u: 'dm²', r: b, w: `${b * 100} ÷ 100` }, { q: `${c} ha`, u: 'm²', r: c * 10000, w: `${c} × 10 000` }]) }; },
      besoin: () => FAIT('parcelles') ? null : 'Les anneaux portent des aires : il faut d’abord réécrire le plan des champs.',
      consigne: 'Tourne chaque anneau : écris la même aire dans l’autre unité.',
      rendu({ d, zone, ok, non }) {
        const cs = d.L.map((l, i) => champ({ label: `${l.q} en ${l.u}`, unite: l.u, large: 6 }));
        const v = () => { if (cs.some(c => !c.v.trim())) return E.dire('Il reste un anneau à tourner.'); const r = d.L.map((l, i) => { const b = E.egal(cs[i].v, l.r); cs[i].marque(b); return b; }), n = r.filter(x => !x).length; if (!n) return ok('Les trois anneaux tournent et la borne s’ouvre.'); const dix = d.L.some((l, i) => !r[i] && [l.r * 10, l.r / 10].some(x => E.egal(cs[i].v, x))); non(dix ? 'Pour les aires, on multiplie ou on divise par 100, pas par 10.' : `${n} anneau${n > 1 ? 'x sont bloqués' : ' est bloqué'}.`); };
        const carre = svg('0 0 210 210', '<rect x="4" y="4" width="200" height="200" fill="#ecd2a0"/>' + Array.from({ length: 11 }, (_, i) => `<path d="M${4 + i * 20} 4V204M4 ${4 + i * 20}H204" stroke="#7a4e28" stroke-width="2"/>`).join('') + '<rect x="4" y="4" width="20" height="20" fill="#d9563f"/>', 'Un carré partagé en 10 lignes de 10 carreaux');
        zone.append(h('div', { class: 'deux' }, h('div', { class: 'plaque', style: 'max-width:240px' }, div(carre), h('p', { class: 'etapes' }, 'Côté du grand carré : 1 m')), h('div', { class: 'zone' }, ...d.L.map((l, i) => h('div', { class: 'ligne' }, h('span', { class: 'code' }, `${l.q} =`), cs[i].el)))), bouton('Tourner les anneaux', v)); E.entree(zone, v);
      },
      gain() { E.prendre('d'); },
      rappel: '<p>D’une unité d’aire à la suivante, on multiplie par 100 : 1 m² = 100 dm² et 1 dm² = 100 cm².</p><p>1 hectare : 1 ha = 10 000 m².</p>',
      pouce: () => '<p>Dans un carré de 1 m de côté, il y a 10 × 10 = 100 carreaux de 1 dm². Pour aller vers une unité plus grande, on divise par 100.</p>',
      solution: d => `<p>${d.L.map(l => `${l.q} = ${l.w} = <b>${fr(l.r)} ${l.u}</b>`).join('<br>')}</p>`,
      victoire: 'Dans la borne : l’amulette du lotus !', apres: 'La borne est ouverte.'
    },
    /* ================= Sortie ================= */
    {
      id: 'soleil', ch: 6, titre: 'La porte du Soleil', partie: 'Calculer la valeur d’une expression',
      tirage(R) { const a = R.ent(3, 7), b = R.ent(2, 5), c = R.ent(3, 9), d = R.ent(1, 8); return { a, b, c, d, v: a * a + b * c - d }; },
      besoin: () => { const m = PIECES.filter(p => !E.a(p.id)); return m.length ? `Il manque ${m.length} amulette${s_(m.length)} sur la porte. Il y en a une par salle.` : null; },
      consigne: 'Remplace chaque lettre par le nombre de son amulette, puis calcule le code de la porte.',
      rendu({ d, zone, ok, non }) {
        const c = champ({ label: 'Code de la porte', large: 4 }), v = () => { if (!c.v.trim()) return c.i.focus(); if (E.egal(c.v, d.v)) { c.marque(true); ok('Le mécanisme se débloque. La porte du Soleil s’ouvre !'); } else { c.marque(false); non(E.egal(c.v, 2 * d.a + d.b * d.c - d.d) ? '_a_² veut dire _a_ × _a_, pas 2 × _a_.' : E.egal(c.v, d.a * d.a + d.b + d.c - d.d) || E.egal(c.v, d.a * d.a + Number(`${d.b}${d.c}`) - d.d) ? '_bc_ veut dire _b_ × _c_.' : 'La porte ne bouge pas. Vérifie les priorités.'); } };
        zone.append(div(svg('0 0 600 150', E.AMULETTES.map((a, i) => E.amulette(a, 90 + i * 140, 62, 52, true) + `<text x="${90 + i * 140}" y="144" text-anchor="middle" font-size="28" fill="#fdf3df"><tspan class="var">${a}</tspan> = ${d[a]}</text>`).join(''), `a = ${d.a}, b = ${d.b}, c = ${d.c}, d = ${d.d}`)), h('p', { class: 'code', style: 'font-size:2.7rem', html: `${V('a')}² + ${V('b')}${V('c')} − ${V('d')}` }), h('div', { class: 'ligne' }, c.el, bouton('Pousser la porte', v))); E.entree(zone, v);
      },
      suite: () => E.ouvrir('fuite'),
      rappel: `<p>On remplace chaque lettre par sa valeur, et on fait réapparaître les signes × : ${V('b')}${V('c')} = ${V('b')} × ${V('c')} et ${V('a')}² = ${V('a')} × ${V('a')}.</p><p>Les multiplications passent avant les additions et les soustractions.</p>`,
      pouce: d => `<p>${V('a')}² = ${d.a} × ${d.a} et ${V('b')}${V('c')} = ${d.b} × ${d.c}.</p>`,
      solution: d => `<p>${d.a} × ${d.a} + ${d.b} × ${d.c} − ${d.d} = ${d.a * d.a} + ${d.b * d.c} − ${d.d} = <b>${d.v}</b></p>`,
      victoire: 'La porte s’ouvre, mais le plafond tremble. Cours !', apres: 'La porte du Soleil est ouverte. Cours !'
    },
    {
      id: 'fuite', ch: 0, titre: 'La fuite', partie: 'Révision des quatre chapitres',
      tirage(R) {
        const k = R.ent(2, 9) + .5, a = R.ent(3, 6), b = R.ent(2, 5), n = R.ent(7, 9), c = R.ent(4, 9), s = R.ent(5, 9), z = R.ent(3, 7), x = R.ent(3, 9), ar = R.ent(5, 12) * 2;
        const Q = [
          { q: `A′ est le symétrique de A par rapport à O, et OA = ${fr(k)} cm. Combien mesure AA′ ?`, o: [`${fr(2 * k)} cm`, `${fr(k)} cm`, `${fr(k + 2)} cm`] },
          { q: `Réduis ${a}${X} + ${b}${X}`, o: [`${a + b}${X}`, `${a + b}${X}²`, `${a * b}${X}`] },
          { q: 'Quelle fraction est plus grande que 1 ?', o: [frac(n + 1, n), frac(n, n + 1), frac(3, n)] },
          { q: `Un carré a un côté de ${s} m. Quel est son périmètre ?`, o: [`${4 * s} m`, `${s * s} m`, `${2 * s} m`] },
          { q: `Un triangle a une aire de ${ar} cm². Quelle est l’aire de son symétrique ?`, o: [`${ar} cm²`, `${2 * ar} cm²`, `${ar / 2} cm²`] },
          { q: 'Quelle est la plus grande fraction ?', o: [frac(z, z + 1), frac(z, z + 3), frac(z, z + 6)] },
          { q: `Pour ${X} = ${x}, combien vaut 3${X} ?`, o: [`${3 * x}`, `3${x}`, `${3 + x}`] },
          { q: '1 m² est égal à…', o: ['100 dm²', '10 dm²', '1 000 dm²'] }];
        return { Q: Q.map(q => ({ q: q.q, bon: q.o[0], o: R.melange(q.o) })) };
      },
      besoin: () => FAIT('soleil') ? null : 'Il faut d’abord ouvrir la porte du Soleil.',
      consigne: 'Dernière épreuve ! À chaque carrefour, prends le passage qui porte la bonne réponse.',
      rendu({ d, zone, etat, ok, non, info }) {
        etat.i = etat.i || 0; let libre = true; const vue = h('div', { class: 'couloir' }), q = h('p', { class: 'question' }), bs = h('div', { class: 'ligne' }), n = h('p', { class: 'etapes' }), X0 = [130, 360, 590];
        const scene = () => {
          const e = d.Q[etat.i]; n.textContent = `Carrefour ${etat.i + 1} sur 8`; q.innerHTML = `<span>${e.q}</span>`; E.typo(q); info('');
          vue.innerHTML = svg('0 0 720 330', `<clipPath id="cFuite"><rect width="720" height="330" rx="14"/></clipPath><g clip-path="url(#cFuite)"><image href="${E.IMG.mur}" width="720" height="260" preserveAspectRatio="xMidYMid slice"/><rect width="720" height="260" fill="#1a0f06" opacity=".45"/><path d="M0 250H720V330H0Z" fill="#a87a45"/>${X0.map(x => `<path d="M${x - 66} 252L${x - 58} 74H${x + 58}L${x + 66} 252Z" fill="#c79a5f" stroke="#2a180b" stroke-width="4"/><path d="M${x - 48} 252V94H${x + 48}V252Z" fill="#150b04"/><path d="M${x - 48} 252L${x - 14} 200H${x + 14}L${x + 48} 252Z" fill="#ecd2a0" opacity=".35"/>${E.flamme(x, 70, .42)}`).join('')}${Array.from({ length: 9 }, (_, i) => `<path class="caillou" d="M${40 + i * 80} ${-20 - i % 3 * 30}l14-8 16 8 2 16-18 8-14-8z" fill="#8a6236" stroke="#2a180b" stroke-width="3" opacity="0"/>`).join('')}<g class="fuyard" style="transform:translate(360px,225px)"><image href="${E.IMG.zelie}" x="-32" y="-10" width="64" height="104"/></g></g>`);
          bs.replaceChildren(...e.o.map((v, i) => h('button', { class: 'tuile', type: 'button', html: v, onclick: () => choisir(i) }))); E.typo(bs);
        };
        const choisir = i => {
          if (!libre) return; libre = false; const e = d.Q[etat.i], v = e.o[i], z = vue.querySelector('.fuyard'); bs.children[i].classList.add('choisie'); z.style.transform = `translate(${X0[i]}px,210px)`;
          setTimeout(() => {
            if (v === e.bon) { z.style.transform = `translate(${X0[i]}px,190px) scale(.35)`; U.sound('good'); setTimeout(() => { etat.i++; if (etat.i === 8) { etat.i = 7; ok('De la lumière au bout du couloir !'); } else { scene(); libre = true; } }, 600); }
            else { vue.querySelectorAll('.caillou').forEach((c, j) => c.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(330px) rotate(200deg)', opacity: 1 }], { duration: 700 + j % 3 * 120, easing: 'ease-in' })); non('Ce passage s’écroule ! Reviens vite au carrefour.'); z.style.transform = 'translate(360px,225px)'; bs.children[i].classList.remove('choisie'); bs.children[i].disabled = true; libre = true; }
          }, 650);
        };
        scene(); zone.append(n, q, vue, bs);
      },
      suite: () => E.gagner(),
      rappel: `<p>Symétries : elles conservent les longueurs, les angles et les aires, et O est le milieu de [AA′].</p><p>${X} + ${X} = 2${X}, mais ${X} × ${X} = ${X}². Une fraction est plus grande que 1 quand son numérateur dépasse son dénominateur. 1 m² = 100 dm².</p>`,
      pouce: () => '<p>Avec le même numérateur, la plus grande fraction est celle qui a le plus petit dénominateur. Le périmètre d’un carré, c’est 4 fois son côté.</p>',
      solution: d => `<p>${d.Q.map((q, i) => `${i + 1}. ${q.bon}`).join('<br>')}</p>`,
      victoire: 'Le soleil ! On est dehors !', apres: 'Le soleil ! On est dehors !'
    }
  ];

  const BUTS = [['sceaux', 'la salle des miroirs'], ['balance', 'la salle du scribe'], ['coffre', 'la salle des offrandes'], ['bornes', 'la salle des arpenteurs']];
  const O = id => () => E.ouvrir(id), liste = L => L.join(', ').replace(/, ([^,]*)$/, ' et $1');
  const porte = (lieu, ouverte, non) => () => { if (ouverte()) E.aller(lieu); else { U.sound('bad'); E.dire(non); } };
  const parle = () => { const e = E.etat(), n = BUTS.filter(s => !FAIT(s[0])); U.sound('pop'); E.dire(!FAIT('mosaique') ? 'Trouve les trois pierres turquoise avec ta torche, puis va à la mosaïque, sur le sol à gauche.' : n.length ? `Il reste une amulette dans ${liste(n.map(s => s[1]))}. Ouvre le carnet de fouilles pour relire tes indices.` : e.lieu === 'colonnes' ? 'Tu as les quatre amulettes ! Va à la porte du Soleil.' : 'Tu as les quatre amulettes ! Retourne à la salle des colonnes.'); };
  const commun = { zelie: parle, sortie: () => E.aller('colonnes') };
  const ch = (num, titre) => ({ num, titre, lien: `../../index.html#/5e/ch0${num}` });

  E.demarrer({
    id: '5e-p2', titre: 'Le Secret de la pyramide', sur: 'Escape game de maths · 5e, période 2', minutes: 30, depart: 'colonnes', retour: '../../index.html#/5e',
    mots: { equipe: 'Nom d’équipe', exemple: 'Les Scarabées', numero: 'Numéro d’expédition', partie: 'Expédition', commencer: 'Entrer dans la pyramide', reprendre: 'Reprendre l’expédition', nouvelle: 'Nouvelle expédition', fin: 'réussie', jauge: 'Torche', reserve: 'Torche restante', secours: 'Bougie', apres: 'fini à la bougie', carnet: 'Carnet de fouilles', but: 'Objectif', bientot: 'Ta torche n’a plus que 5 minutes ! Les rappels de cours sont gratuits.', vide: 'La torche s’éteint ! J’allume une bougie de secours : on continue, mais dépêche-toi.' },
    histoire: ['Tu explores la pyramide de la reine Néférou avec Zélie, l’archéologue. Soudain, une dalle tombe : l’entrée est bouchée, et ta torche ne brûlera que 30 minutes.', 'Explore les quatre salles, trouve les quatre amulettes et ouvre la porte du Soleil.'],
    affiche: E.affiche, guide: { nom: 'Zélie, l’archéologue', img: E.IMG.zelie }, pieces: PIECES, enigmes: ENIGMES,
    objectif: () => { const n = BUTS.filter(s => !FAIT(s[0])); return !FAIT('mosaique') ? 'Trouver les trois pierres turquoise et compléter la mosaïque.' : n.length ? `Trouver l’amulette de ${liste(n.map(s => s[1]))}.` : 'Ouvrir la porte du Soleil, puis fuir la pyramide.'; },
    lieux: {
      colonnes: { nom: 'Salle des colonnes', decor: E.DECORS.colonnes, parole: () => !FAIT('mosaique') ? 'Ici Zélie. On n’y voit rien ! Avec ta torche, trouve les trois pierres turquoise de la mosaïque.' : FAIT('soleil') ? 'La porte est ouverte, cours !' : BUTS.every(s => FAIT(s[0])) ? 'Tu as les quatre amulettes ! Va à la porte du Soleil.' : 'La salle des colonnes. Quatre portes, quatre amulettes à trouver.' },
      miroirs: { nom: 'Miroirs', decor: E.DECORS.miroirs, parole: () => FAIT('sceaux') ? 'La lumière danse sur les miroirs.' : 'La salle des miroirs. Une moitié du ciel a disparu.' },
      scribe: { nom: 'Scribe', decor: E.DECORS.scribe, parole: () => FAIT('balance') ? 'Le scribe serait fier de toi.' : 'La salle du scribe. Il écrivait déjà des calculs avec des lettres !' },
      offrandes: { nom: 'Offrandes', decor: E.DECORS.offrandes, parole: () => FAIT('coffre') ? 'Le coffre est ouvert, tout brille.' : 'La salle des offrandes. Que de richesses, et que de fractions !' },
      arpenteurs: { nom: 'Arpenteurs', decor: E.DECORS.arpenteurs, parole: () => FAIT('bornes') ? 'Tous les champs sont mesurés.' : 'La salle des arpenteurs. Ils mesuraient les champs après chaque crue du Nil.' }
    },
    zones: {
      colonnes: {
        ...commun, ...Object.fromEntries([0, 1, 2].map(i => ['t' + i, () => { E.prendre('t' + i); const n = [0, 1, 2].filter(k => E.a('t' + k)).length, c = document.getElementById('faisceau'), p = c && [c.getAttribute('cx'), c.getAttribute('cy')]; E.dessiner(); const c2 = document.getElementById('faisceau'); if (p && c2) { c2.setAttribute('cx', p[0]); c2.setAttribute('cy', p[1]); } E.dire(n < 3 ? `Pierre turquoise trouvée : ${n} sur 3.` : 'Les trois pierres ! Va à la mosaïque, sur le sol à gauche.'); }])),
        mosaique: O('mosaique'), soleil: () => FAIT('soleil') ? E.ouvrir('fuite') : FAIT('mosaique') ? E.ouvrir('soleil') : E.dire('Une porte immense. Il fait trop noir pour voir comment l’ouvrir.'),
        frise: () => { if (!FAIT('mosaique')) return E.dire('Trop sombre pour lire cette frise.'); const o = E.donnees('coffre').ordre; E.noter('frise', 'Petite frise de la salle des colonnes (de haut en bas)', o.join(', ')); U.sound('pop'); E.dire(`La frise montre, de haut en bas : ${o.join(', ').toLowerCase()}. C’est noté dans le carnet de fouilles.`); },
        sarcophage: 'Un sarcophage vide. Chut, on ne réveille personne.',
        'p-miroirs': porte('miroirs', () => FAIT('mosaique'), 'La dalle ne bouge pas. Il faut d’abord de la lumière.'), 'p-scribe': porte('scribe', () => FAIT('mosaique'), 'La dalle ne bouge pas. Il faut d’abord de la lumière.'),
        'p-arpenteurs': porte('arpenteurs', () => E.a('corde'), 'Un anneau attend une corde à nœuds. Elle est sûrement dans la salle des miroirs.'), 'p-offrandes': porte('offrandes', () => FAIT('balance'), 'Deux plateaux gravés sur la porte… Il faut d’abord équilibrer la balance du scribe.')
      },
      miroirs: { ...commun, ciel: O('ciel'), sceaux: O('sceaux'), statue: 'La reine Néférou. Son sarcophage a un axe de symétrie, ou presque.' },
      scribe: { ...commun, papyrus: O('papyrus'), briques: O('briques'), balance: O('balance') },
      offrandes: { ...commun, nil: O('nil'), jarres: O('jarres'), coffre: O('coffre'), masque: 'Un masque d’or. On le laisse au musée, d’accord ?' },
      arpenteurs: { ...commun, corde: O('corde'), parcelles: O('parcelles'), bornes: O('bornes') }
    },
    chapitres: [ch(5, 'Utiliser une symétrie'), ch(6, 'Utiliser le calcul littéral'), ch(7, 'Utiliser les fractions'), ch(8, 'Calculer des longueurs et des aires')],
    rangs: [
      { si: b => b.reste > 0 && b.sol === 0 && b.err <= 4, nom: 'Pharaon', mot: 'une expédition presque parfaite, la reine te salue !' },
      { si: b => b.reste > 0 && b.sol <= 2, nom: 'Grand scribe', mot: 'toute l’équipe est sortie avant la fin de la torche, bravo !' },
      { si: () => true, nom: 'Explorateur', mot: 'toute l’équipe est dehors, et les quatre amulettes iront au musée.' }]
  });
})(window.MJ);
