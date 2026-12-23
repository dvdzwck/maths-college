/* Programmes de construction du chapitre 19 de 6e « Quadrilatères » : MJ.Quad.programme(type, ...mesures)
   → { nature, nom, etapes: [texte × 4], dessin(k) : la figure après k étapes, pourquoi }.
   Les étapes n'ont qu'un seul ordre possible : chacune utilise un point ou un tracé de la précédente. Les longueurs sont en cm. */
(function (MJ) {
  const { pick, shuffle, dec } = MJ.U;
  const { sur, vers, T } = MJ.Ciel;
  const W = 380, H = 260, INK = '#1b2145', BLEU = '#1c5fc4', GRIS = '#7d8797', ROUGE = '#d6336c', VERT = '#2b8a3e';
  const n1 = x => Math.round(x * 10) / 10, RAD = Math.PI / 180;
  const seg = (p, q, c = BLEU, w = 3.6, plus = '') => `<line x1="${n1(p[0])}" y1="${n1(p[1])}" x2="${n1(q[0])}" y2="${n1(q[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${plus}/>`;
  const fin = (p, q, e = 26) => { const u = vers(p, q); return seg(sur(p, u, -e), sur(q, u, e), GRIS, 2); };
  const point = ([x, y]) => `<path d="M${n1(x - 5)} ${n1(y - 5)} l10 10 M${n1(x + 5)} ${n1(y - 5)} l-10 10" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  const texte = (p, t, dx, dy, c = INK, cl = 'ob-nom') => `<text x="${n1(p[0] + dx)}" y="${n1(p[1] + dy + 7)}" text-anchor="middle" font-size="21" fill="${c}" class="${cl}" stroke="#fff" stroke-width="5">${t}</text>`;
  const nomme = (p, t, dx, dy) => point(p) + texte(p, t, dx, dy);
  /* arc de centre c, de rayon r, autour de la direction du point p */
  const arc = (c, r, p, e = 13) => { const a = Math.atan2(p[1] - c[1], p[0] - c[0]), q = t => `${n1(c[0] + r * Math.cos(t))} ${n1(c[1] + r * Math.sin(t))}`; return `<path d="M${q(a - e * RAD)} A${n1(r)} ${n1(r)} 0 0 1 ${q(a + e * RAD)}" fill="none" stroke="${GRIS}" stroke-width="2.6"/>`; };
  const poly = P => `<polygon points="${P.map(p => p.map(n1).join()).join(' ')}" fill="#ffc53d" fill-opacity=".35" stroke="${BLEU}" stroke-width="4" stroke-linejoin="round"/>`;
  const droit = (s, p, q) => MJ.Med.angleDroit(s, p, q, INK, 13);
  const echelle = (l, h) => Math.min(236 / l, 168 / h);

  const TYPES = {
    /* rectangle de côtés l et h, à l'équerre */
    rectPerp([a, b, c, d], l, h) {
      const k = echelle(l, h), x = l * k / 2, y = h * k / 2, A = [W / 2 - x, H / 2 + y], B = [W / 2 + x, H / 2 + y], C = [B[0], H / 2 - y], D = [A[0], C[1]];
      return {
        nature: 'rectangle', pourquoi: `Angles droits en $${a}$ et en $${b}$, et deux côtés opposés de ${dec(h)} cm : c’est un rectangle.`,
        etapes: [`Trace $[${a}${b}]$ de ${dec(l)} cm.`, `Trace la perpendiculaire à $(${a}${b})$ passant par $${b}$. Place $${c}$ dessus, à ${dec(h)} cm de $${b}$.`, `Fais de même en $${a}$ : place $${d}$ à ${dec(h)} cm, du même côté que $${c}$.`, `Trace $[${c}${d}]$.`],
        couches: [seg(A, B) + nomme(A, a, -14, 14) + nomme(B, b, 14, 14) + texte([W / 2, A[1]], `${dec(l)} cm`, 0, 20, VERT, 'ob-mes'), fin(B, C) + droit(B, A, C) + seg(B, C) + nomme(C, c, 15, -10) + texte([B[0], H / 2], `${dec(h)} cm`, 34, 0, VERT, 'ob-mes'), fin(A, D) + droit(A, B, D) + seg(A, D) + nomme(D, d, -15, -10), poly([A, B, C, D])]
      };
    },
    /* losange de côté c et de diagonale d, au compas */
    losCompas([a, b, c, d], cote, dg) {
      const m = Math.sqrt(cote * cote - dg * dg / 4), k = echelle(dg, 2 * m), r = cote * k, A = [W / 2 - dg * k / 2, H / 2], C = [W / 2 + dg * k / 2, H / 2], B = [W / 2, H / 2 + m * k], D = [W / 2, H / 2 - m * k];
      return {
        nature: 'losange', pourquoi: 'Avec le même écartement de compas, les 4 côtés ont la même longueur.',
        etapes: [`Trace la diagonale $[${a}${c}]$ de ${dec(dg)} cm.`, `Au compas, trace deux arcs de centre $${a}$ et de rayon ${dec(cote)} cm, de chaque côté de $[${a}${c}]$.`, `Avec le même écartement, trace deux arcs de centre $${c}$. Ils coupent les premiers en $${b}$ et $${d}$.`, `Trace $${a}${b}${c}${d}$.`],
        couches: [seg(A, C, ROUGE, 2.8) + nomme(A, a, -17, 0) + nomme(C, c, 17, 0) + texte([W / 2, H / 2], `${dec(dg)} cm`, 0, 18, VERT, 'ob-mes'), arc(A, r, B) + arc(A, r, D), arc(C, r, B) + arc(C, r, D) + nomme(B, b, 0, 21) + nomme(D, d, 0, -21), poly([A, B, C, D])]
      };
    },
    /* carré à partir de ses diagonales : cercle de rayon r */
    carreDiag([a, b, c, d], ray) {
      const r = 96, O = [W / 2, H / 2], P = [[r, 0], [0, -r], [-r, 0], [0, r]].map(([x, y]) => [O[0] + x, O[1] + y]);
      return {
        nature: 'carre', pourquoi: `Les diagonales ont la même longueur (${dec(2 * ray)} cm), le même milieu et sont perpendiculaires.`,
        etapes: ['Trace deux droites perpendiculaires. Elles se coupent en $O$.', `Trace le cercle de centre $O$ et de rayon ${dec(ray)} cm.`, `Le cercle coupe les droites : place $${a}$, $${b}$, $${c}$, $${d}$ sur les croisements, en tournant.`, `Trace $${a}${b}${c}${d}$.`],
        couches: [fin(P[2], P[0], 24) + fin(P[1], P[3], 24) + droit(O, P[0], P[1]) + texte(O, 'O', -15, 14), `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" stroke="${GRIS}" stroke-width="2.6"/>` + texte([O[0] + r / 2, O[1]], `${dec(ray)} cm`, 4, 17, VERT, 'ob-mes'), nomme(P[0], a, 17, -14) + nomme(P[1], b, 17, -12) + nomme(P[2], c, -17, -14) + nomme(P[3], d, 17, 12), poly(P)]
      };
    },
    /* rectangle inscrit dans un cercle de diamètre dg */
    rectCercle([a, b, c, d], dg) {
      const r = 100, O = [W / 2, H / 2], P = [205, 335, 25, 155].map(t => [O[0] + r * Math.cos(t * RAD), O[1] + r * Math.sin(t * RAD)]), [D, C, B, A] = P;
      return {
        nature: 'rectangle', pourquoi: `Les diagonales sont deux diamètres : même longueur (${dec(dg)} cm) et même milieu $O$.`,
        etapes: [`Trace $[${a}${c}]$ de ${dec(dg)} cm et place son milieu $O$.`, `Trace le cercle de centre $O$ qui passe par $${a}$.`, `Trace un autre diamètre $[${b}${d}]$ de ce cercle, non perpendiculaire au premier.`, `Trace $${a}${b}${c}${d}$.`],
        couches: [seg(A, C, ROUGE, 2.8) + nomme(A, a, -17, 10) + nomme(C, c, 17, -10) + nomme(O, 'O', 0, 21), `<circle cx="${O[0]}" cy="${O[1]}" r="${r}" fill="none" stroke="${GRIS}" stroke-width="2.6"/>`, seg(B, D, ROUGE, 2.8) + nomme(B, b, 17, 10) + nomme(D, d, -17, -10), poly([A, B, C, D])]
      };
    },
    /* losange de diagonales d1 et d2 */
    losDiag([a, b, c, d], d1, d2) {
      const k = echelle(d1, d2), x = d1 * k / 2, y = d2 * k / 2, O = [W / 2, H / 2], A = [O[0] - x, O[1]], C = [O[0] + x, O[1]], B = [O[0], O[1] + y], D = [O[0], O[1] - y];
      return {
        nature: 'losange', pourquoi: `Les diagonales sont perpendiculaires et ont le même milieu, mais pas la même longueur (${dec(d1)} cm et ${dec(d2)} cm).`,
        etapes: [`Trace $[${a}${c}]$ de ${dec(d1)} cm.`, `Trace la médiatrice de $[${a}${c}]$. Elle coupe $[${a}${c}]$ en $O$.`, `Sur cette médiatrice, place $${b}$ et $${d}$ à ${dec(d2 / 2)} cm de $O$, de chaque côté.`, `Trace $${a}${b}${c}${d}$.`],
        couches: [seg(A, C, ROUGE, 2.8) + nomme(A, a, -17, 0) + nomme(C, c, 17, 0), fin(B, D, 28) + droit(O, C, D) + texte(O, 'O', -14, 15), nomme(B, b, 18, 8) + nomme(D, d, 18, -8) + texte([O[0], O[1] - y / 2], `${dec(d2 / 2)} cm`, 36, 0, VERT, 'ob-mes'), poly([A, B, C, D])]
      };
    },
    /* carré de côté c, équerre et compas */
    carreEquerre([a, b, c, d], cote) {
      const s = 84, A = [W / 2 - s, H / 2 + s], B = [W / 2 + s, H / 2 + s], C = [W / 2 + s, H / 2 - s], D = [W / 2 - s, H / 2 - s];
      return {
        nature: 'carre', pourquoi: 'Les 4 côtés ont la même longueur et il y a un angle droit.',
        etapes: [`Trace $[${a}${b}]$ de ${dec(cote)} cm.`, `Trace la perpendiculaire à $(${a}${b})$ passant par $${b}$. Place $${c}$ dessus, à ${dec(cote)} cm de $${b}$.`, `Au compas, trace un arc de centre $${a}$ et un arc de centre $${c}$, de rayon ${dec(cote)} cm. Ils se coupent en $${d}$.`, `Trace $[${c}${d}]$ et $[${d}${a}]$.`],
        couches: [seg(A, B) + nomme(A, a, -14, 14) + nomme(B, b, 14, 14) + texte([W / 2, A[1]], `${dec(cote)} cm`, 0, 20, VERT, 'ob-mes'), fin(B, C, 20) + droit(B, A, C) + seg(B, C) + nomme(C, c, 17, -8) + texte([B[0], H / 2], `${dec(cote)} cm`, 36, 0, VERT, 'ob-mes'), arc(A, 2 * s, D) + arc(C, 2 * s, D) + nomme(D, d, -17, -12), poly([A, B, C, D])]
      };
    }
  };

  function programme(type, ...v) {
    const o = typeof v[v.length - 1] === 'string' ? v.pop() : 'ABCD', p = TYPES[type]([...o], ...v);
    return Object.assign(p, {
      type, nom: o, etapes: p.etapes.map(T), pourquoi: T(p.pourquoi),
      dessin: k => `<svg class="ob-fig kt-plan" viewBox="0 0 ${W} ${H}" role="img" aria-label="La construction après ${k} étape${k > 1 ? 's' : ''}"><rect width="${W}" height="${H}" rx="10" fill="#fff"/>${k ? '' : `<text x="${W / 2}" y="${H / 2 + 7}" text-anchor="middle" font-size="19" fill="${GRIS}">La figure apparaîtra ici.</text>`}${k > 3 ? p.couches[3] : ''}${p.couches.slice(0, Math.min(k, 3)).join('')}</svg>`
    });
  }
  /* mesures simples pour chaque programme */
  const MESURES = {
    rectPerp: [[5, 3], [6, 4], [7, 4], [6, 2.5], [8, 5]], losCompas: [[3, 5], [4, 6], [5, 8], [4, 5], [5, 6]], carreDiag: [[2], [3], [2.5], [4]],
    rectCercle: [[6], [8], [10], [5]], losDiag: [[6, 4], [8, 6], [10, 6], [8, 4]], carreEquerre: [[4], [5], [3.5], [6]]
  };
  const NOMS = ['ABCD', 'EFGH', 'IJKL', 'MNPQ', 'RSTU', 'KLMN'];
  const serie = () => { const n = shuffle(NOMS); return shuffle(Object.keys(TYPES)).map((t, i) => programme(t, ...pick(MESURES[t]), n[i])); };
  Object.assign(MJ.Quad, { programme, programmes: serie, MESURES });
})(window.MJ);
