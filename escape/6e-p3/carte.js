/* La carte au trésor : elle sert de plan pour se déplacer, puis de feuille de géométrie (1 km = 50 unités du dessin).
   Les angles lus à la longue-vue et les distances sont vrais sur le dessin. TRIOS : les trois rochers possibles et le point O à égale distance des trois. */
(function (MJ) {
  const E = MJ.Escape, { T, R, ci, el, P, L } = E, K = E.CARTE = { km: 50 };
  K.lieux = { plage: [300, 545], epave: [735, 429], phare: [135, 259], comptoir: [101, 430], jungle: [474, 338], temple: [404, 159] };
  K.noms = { plage: 'la plage', epave: 'l’épave', phare: 'le phare', comptoir: 'le comptoir', jungle: 'la jungle', temple: 'le temple', grotte: 'la grotte' };
  K.rochers = [['le Crâne', 311, 403], ['l’Arche', 695, 118], ['la Dent', 810, 184], ['le Champignon', 465, 252], ['la Couronne', 680, 312], ['la Tour', 590, 498], ['l’Œuf', 792, 354]];
  K.trios = [[[0, 1, 6], [545, 317]], [[0, 3, 4], [522, 464]], [[0, 3, 5], [465, 407]], [[1, 3, 4], [593, 208]], [[1, 5, 6], [598, 296]], [[2, 3, 4], [618, 119]], [[2, 3, 6], [644, 252]], [[2, 5, 6], [561, 244]], [[3, 4, 5], [550, 364]]];
  const br = '#4a2c14', tr = (w = 2.5) => `stroke="${br}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
  /* Petits rochers, centrés en 0 0 */
  const DESSIN = [
    P('M-17 4Q-19-20 0-21 19-20 17 4L11 8V16H-11V8Z', '#cbb894', tr()) + ci(-7, -3, 5, br) + ci(7, -3, 5, br) + L('M0 3v4M-5 11v5M0 11v5M5 11v5', br, 2),
    P('M-21 16V-4Q-21-19 0-19 21-19 21-4V16H10V0Q10-8 0-8-10-8-10 0V16Z', '#c7a877', tr()),
    P('M-15 16Q-12-10 6-22 6 0 16 16Z', '#d8cdb4', tr()) + L('M-4 10q2-12 7-20', br, 1.8),
    P('M-22-3Q-18-21 0-21 18-21 22-3Z', '#c98a5a', tr()) + P('M-8-3L-10 16H10L8-3Z', '#d8c49a', tr()),
    P('M-20 15L-22-12-10-1 0-18 10-1 22-12 20 15Z', '#d6b25a', tr()) + L('M-17 8H17', br, 2),
    P('M-11 16L-8-20H8L11 16Z', '#b9a88c', tr()) + L('M-7-8H7M-9 3H9M-2-8v11M4 3v12', br, 1.8),
    P('M0-20Q16-8 14 6 11 16 0 16-11 16-14 6-16-8 0-20Z', '#e6dcc2', tr()) + ci(-4, -2, 2.4, br) + ci(4, 5, 1.9, br)
  ];
  E.dessinRocher = i => DESSIN[i];
  E.repere = k => { const d = E.donnees && E.etat() && E.donnees('tresor'); return d ? DESSIN[d.t[k]] : ''; };
  const COTE = [[130, 450], [190, 385], [235, 300], [265, 200], [350, 115], [480, 72], [640, 62], [800, 110], [905, 230], [930, 380], [890, 455], [770, 470], [740, 545], [600, 590], [420, 592], [300, 572], [180, 520]];
  const courbe = (pts, k = 1, c = [530, 330]) => { const Q = pts.map(([x, y]) => [c[0] + (x - c[0]) * k, c[1] + (y - c[1]) * k]), n = Q.length; let d = `M${Q[0]}`; for (let i = 0; i < n; i++) { const [a, b, e, f] = [Q[(i + n - 1) % n], Q[i], Q[(i + 1) % n], Q[(i + 2) % n]]; d += `C${(b[0] + (e[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (e[1] - a[1]) / 6).toFixed(1)} ${(e[0] - (f[0] - b[0]) / 6).toFixed(1)} ${(e[1] - (f[1] - b[1]) / 6).toFixed(1)} ${e[0]} ${e[1]}`; } return d + 'Z'; };
  const ILOT = [[88, 262], [110, 222], [150, 214], [184, 244], [176, 288], [132, 304]];
  const arbre = (x, y) => L(`M${x} ${y}q-2-8 2-14`, br, 1.8) + L(`M${x + 2} ${y - 14}q-8-4-11 2M${x + 2} ${y - 14}q8-4 11 2M${x + 2} ${y - 14}q-4-8-9-7M${x + 2} ${y - 14}q4-8 9-7`, '#3f6b3a', 2.2);
  const mont = (x, y, h) => P(`M${x - h} ${y}L${x - h * .1} ${y - h * 1.1}L${x + h} ${y}Z`, '#d3b481', tr(2)) + P(`M${x - h * .1} ${y - h * 1.1}L${x + h} ${y}H${x + h * .2}L${x + h * .1} ${y - h * .4}Z`, br, 'opacity=".28"');
  const vague = (x, y) => L(`M${x} ${y}q6-7 12 0t12 0 12 0`, '#4d7f88', 2, 'opacity=".7"');
  const COMPAS = (x, y, r) => ci(x, y, r, 'none', `stroke="${br}" stroke-width="2"`) + ci(x, y, r * .82, 'none', `stroke="${br}" stroke-width="1" stroke-dasharray="3 4"`) + [0, 90, 180, 270].map(a => `<g transform="rotate(${a} ${x} ${y})">${P(`M${x} ${y - r * 1.12}L${x + r * .17} ${y}H${x - r * .17}Z`, a ? '#e8d3a2' : '#b23a22', tr(1.6))}${P(`M${x} ${y - r * 1.12}L${x + r * .17} ${y}H${x}Z`, br, 'opacity=".45"')}</g>`).join('') + [45, 135, 225, 315].map(a => `<g transform="rotate(${a} ${x} ${y})">${P(`M${x} ${y - r * .74}L${x + r * .1} ${y}H${x - r * .1}Z`, '#c9ad74', tr(1.2))}</g>`).join('') + T(x, y - r * 1.22, 'N', 22, '#b23a22');
  const serpent = (x, y) => [0, 44, 84].map((d, i) => P(`M${x + d} ${y}q${4 - i}-${34 - i * 8} ${18 - i * 2}-${34 - i * 8}t${18 - i * 2} ${34 - i * 8}h-${9 - i}q-2-${20 - i * 5}-9-${20 - i * 5}t-9 ${20 - i * 5}z`, '#6d9a8f', tr(1.8))).join('') + P(`M${x - 12} ${y}q-6-44-30-44-16 0-20 12l18 4q10 2 12 28z`, '#6d9a8f', tr(1.8)) + ci(x - 46, y - 34, 2.4, br) + P(`M${x + 128} ${y}q2-18 16-22l-2 10 10 4z`, '#6d9a8f', tr(1.8));
  const PIC = {
    plage: L('M-16 12h32', '#b98a45', 5) + L('M0 12V-8', br, 3) + P('M-16-6Q0-24 16-6Q8-10 0-6-8-10-16-6Z', '#d9573f', tr(2)), epave: `<g transform="rotate(16)">${P('M-19 2H19L13 14H-12Z', '#9a5a2a', tr(2)) + L('M-5 2V-18M8 2V-12', br, 2.5) + P('M-5-17Q8-12-4-4ZM8-12Q17-8 9-2Z', '#3a2c28', tr(1.5))}</g>`,
    phare: P('M-8 16L-5-10H5L8 16Z', '#f3ead8', tr(2)) + P('M-7 8H7L6.400 1H-6.400Z', '#d9573f') + P('M-7-10H7L0-20Z', '#d9573f', tr(2)), comptoir: P('M-18-4L0-18 18-4Z', '#d9a24a', tr(2)) + R(-13, -4, 26, 14, 1, '#a8703a', tr(2)) + L('M-10 10v7M10 10v7', br, 3),
    jungle: L('M-9 14V-2M9 14V2', br, 3) + ci(-9, -8, 11, '#4f8a45', tr(2)) + ci(9, -3, 10, '#5fa052', tr(2)), temple: P('M-20 14H20L15 4H-15ZM-15 4H15L10-5H-10ZM-10-5H10L6-14H-6Z', '#c0ab84', tr(2)) + R(-4, 4, 8, 10, 0, br), grotte: P('M-20 15Q-20-16 0-17 20-16 20 15Z', '#9a8a72', tr(2)) + P('M-9 15Q-9-3 0-4 9-3 9 15Z', '#1b120d')
  };
  K.pic = PIC;
  /* Fond de la carte ; o.rochers : ceux à entourer { i: lettre } ; o.devant : tracés ajoutés */
  K.fond = () => `<defs>${E.defs.match(/<pattern id="m-falaise".*?<\/pattern>/s)[0].replace('m-falaise', 'k-papier')}<radialGradient id="k-age" r=".75"><stop offset=".5" stop-color="#8a5a2a" stop-opacity="0"/><stop offset="1" stop-color="#5a3414" stop-opacity=".6"/></radialGradient></defs>
    <path d="M6 14L60 4 180 12 330 5 500 13 690 4 840 12 992 6 996 120 988 260 997 400 989 540 995 634 860 628 700 637 520 629 340 637 170 628 8 635 3 500 11 340 4 180Z" fill="#ecd6a2"/><path d="M6 14L60 4 180 12 330 5 500 13 690 4 840 12 992 6 996 120 988 260 997 400 989 540 995 634 860 628 700 637 520 629 340 637 170 628 8 635 3 500 11 340 4 180Z" fill="url(#k-papier)" opacity=".28"/>
    ${[1.16, 1.11, 1.06].map((k, i) => `<path d="${courbe(COTE, k)}" fill="none" stroke="#4d7f88" stroke-width="${1.4 + i * .5}" opacity="${.3 + i * .18}"/>`).join('')}<path d="${courbe(COTE)}" fill="#e0c284" ${tr(4)}/><path d="${courbe(COTE, .965)}" fill="#cfc07c" opacity=".55"/>
    ${[1.3, 1.16].map(k => `<path d="${courbe(ILOT, k, [136, 258])}" fill="none" stroke="#4d7f88" stroke-width="1.8" opacity=".5"/>`).join('')}<path d="${courbe(ILOT)}" fill="#e0c284" ${tr(3.5)}/>
    ${[[600, 150, 30], [640, 166, 22], [858, 292, 24], [375, 268, 20], [520, 128, 22]].map(a => mont(...a)).join('')}${[[520, 300], [436, 380], [540, 400], [500, 372], [425, 322], [350, 330], [330, 300], [400, 470], [450, 520], [360, 510], [660, 520], [690, 470], [640, 420], [720, 250], [750, 120], [860, 400], [300, 230], [340, 170], [250, 480], [220, 450], [560, 560], [480, 110], [870, 240]].map(a => arbre(...a)).join('')}
    <path d="M474 356Q440 450 400 500T330 588" fill="none" stroke="#5f98a3" stroke-width="5" opacity=".75"/>${[[40, 90], [150, 70], [60, 350], [20, 560], [120, 590], [900, 560], [820, 590], [940, 110], [215, 130], [760, 30], [300, 30], [930, 480]].map(a => vague(...a)).join('')}${serpent(856, 540)}${COMPAS(920, 70, 34)}
    <g>${P('M30 30h206l-12 20 12 20H30l12-20z', '#d9b87a', tr(2.5))}${T(133, 58, 'ÎLE CORAIL', 24, br)}</g><g>${L('M40 618H190M40 612v12M90 612v12M140 612v12M190 612v12', br, 3)}${T(40, 606, '0', 15, br)}${T(190, 606, '3 km', 15, br)}</g>`;
  K.rocher = (i, o = {}) => { const [nom, x, y] = K.rochers[i]; return `<g transform="translate(${x} ${y})">${o.lettre ? ci(0, -1, 29, '#fff3c0', 'stroke="#b23a22" stroke-width="4"') : ''}${DESSIN[i]}</g>` + T(x, y + 36, nom, 16, br, 'stroke="#ecd6a2" stroke-width="4" paint-order="stroke"') + (o.lettre ? T(x + (o.dx || 0), y - 36, o.lettre, 30, '#b23a22', 'stroke="#fff3d6" stroke-width="6" paint-order="stroke"') : ''); };
  K.lieu = (n, [x, y], ici) => `<g transform="translate(${x} ${y})">${ci(0, 0, 30, ici ? '#ffe08a' : '#f6e7c4', `stroke="${ici ? '#b23a22' : br}" stroke-width="${ici ? 5 : 3}"`)}${PIC[n]}</g>` + T(x, y + 50, K.noms[n].replace(/^(la|le) |^l’/, '').replace(/^./, c => c.toUpperCase()), 19, br, 'stroke="#ecd6a2" stroke-width="5" paint-order="stroke"');
  K.svg = (corps, aria, plus = '') => `<svg class="carte-svg" viewBox="0 0 1000 640" ${aria ? `role="group" aria-label="${aria}"` : 'aria-hidden="true"'} ${plus}>${K.fond()}${corps}<path d="M6 14L60 4 180 12 330 5 500 13 690 4 840 12 992 6 996 120 988 260 997 400 989 540 995 634 860 628 700 637 520 629 340 637 170 628 8 635 3 500 11 340 4 180Z" fill="url(#k-age)" pointer-events="none"/></svg>`;
})(window.MJ);
