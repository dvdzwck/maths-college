/* CE1 · chapitre 5 « Se repérer et se déplacer » : dessins communs, carnet de cours et applications directes.
   Reprend le cours « [cours]Se reperer et se deplacer.tex » (Drive, dossier CE1). */
(function (MJ) {
  const J = MJ.Jungle, { rand, pick, shuffle } = MJ.U;
  const L = J.lireHtml, O = '#3b2a1a';
  const im = (n, x, y, t, extra = '') => `<image href="${J.src(n)}" x="${x}" y="${y}" width="${t}" height="${t}" ${extra}/>`;

  /* ----- La photo du campement (1000 × 520). dessus : ce qui est dessiné devant tout ; derriere : derrière le rocher ----- */
  J.camp = ({ derriere = '', dessus = '' } = {}) => `<svg class="jg-camp-svg" viewBox="0 0 1000 520" role="img" aria-label="Le campement : un palmier à gauche, une hutte, une table et un rocher à droite">
    <defs><linearGradient id="jgCampCiel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9f2"/><stop offset="1" stop-color="#f3f7d0"/></linearGradient></defs>
    <rect width="1000" height="520" fill="url(#jgCampCiel)"/><path d="M0 270 Q240 220 520 262 T1000 246 V520 H0 Z" fill="#9ccf6b"/><path d="M0 400 Q400 370 1000 408 V520 H0 Z" fill="#7dbb55"/>
    ${im('palmier', 60, 120, 250)}${im('hutte', 330, 150, 230)}
    ${derriere}
    <path d="M818 398 C806 316 838 254 892 258 C958 262 984 330 976 398 Z" fill="#9aa39a" stroke="${O}" stroke-width="5"/><path d="M842 382 C836 322 856 284 892 280" stroke="#c9d0c8" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M622 332 v86 M770 332 v86" stroke="#7a4f28" stroke-width="16"/><rect x="600" y="314" width="192" height="22" rx="4" fill="#b9793a" stroke="${O}" stroke-width="4"/>
    ${dessus}</svg>`;

  /* ----- Quadrillage et déplacements. Direction : 0 haut, 1 droite, 2 bas, 3 gauche ; y grandit vers le bas ----- */
  const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  J.avancer = (p, ins) => ins === 'D' ? { ...p, d: (p.d + 1) % 4 } : ins === 'G' ? { ...p, d: (p.d + 3) % 4 } : { x: p.x + DX[p.d] * ins, y: p.y + DY[p.d] * ins, d: p.d };
  const T = 60;
  J.fleche = (taille = 44) => `<svg viewBox="-22 -22 44 44" width="${taille}" height="${taille}" aria-hidden="true"><path d="M0 -19 L16 16 L0 8 L-16 16 Z" fill="#e5484d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`;
  J.quadrillage = ({ w, hh, objets = [], depart, chemin = [], clic = false }) => {
    let s = `<svg class="jg-quad" viewBox="-3 -3 ${w * T + 6} ${hh * T + 6}" style="max-width:${w * T + 6}px">`;
    for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) s += `<rect class="jg-c" data-x="${x}" data-y="${y}" x="${x * T}" y="${y * T}" width="${T}" height="${T}" fill="${(x + y) % 2 ? '#d8efc0' : '#e8f7d6'}" stroke="#8dbb68" stroke-width="2" ${clic ? `role="button" tabindex="0" aria-label="Colonne ${x + 1}, ligne ${y + 1}"` : ''}/>`;
    s += objets.map(o => im(o.img, o.x * T + 8, o.y * T + 8, T - 16, 'pointer-events="none"')).join('');
    if (chemin.length > 1) s += J.trace(chemin);
    s += `<g class="jg-trace"></g>`;
    if (depart) s += `<g class="jg-explo" pointer-events="none" style="transform:translate(${(depart.x + .5) * T}px,${(depart.y + .5) * T}px) rotate(${depart.d * 90}deg)"><path d="M0 -21 L17 18 L0 9 L-17 18 Z" fill="#e5484d" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></g>`;
    return s + `<rect x="0" y="0" width="${w * T}" height="${hh * T}" fill="none" stroke="${O}" stroke-width="5" pointer-events="none"/></svg>`;
  };
  J.trace = pts => `<path d="M${pts.map(p => `${(p.x + .5) * T} ${(p.y + .5) * T}`).join(' L')}" stroke="#1969be" stroke-width="7" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="2 13" pointer-events="none"/>`;
  const FL = { D: '<path d="M7 21 V13 Q7 8 12 8 H19 M15 3 l5 5 -5 5"/>', G: '<path d="M17 21 V13 Q17 8 12 8 H5 M9 3 l-5 5 5 5"/>', A: '<path d="M12 21 V4 M6 10 l6 -6 6 6"/>' };
  J.instr = i => { const k = i === 'D' || i === 'G' ? i : 'A'; return `<span class="jg-ins ${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${FL[k]}</svg>${k === 'D' ? 'pivoter à droite' : k === 'G' ? 'pivoter à gauche' : `avancer de ${i}`}</span>`; };
  J.programme = l => `<ol class="jg-prog">${l.map(i => `<li>${J.instr(i)}</li>`).join('')}</ol>`;
  J.chemin = (p, prog) => { const pts = [p]; prog.forEach(i => { p = J.avancer(p, i); pts.push(p); }); return pts; };

  /* Dessins de plan, vus d'en haut */
  J.vuDenHaut = {
    tente: (x, y) => `<g><rect x="${x - 34}" y="${y - 22}" width="68" height="44" fill="#f59f4a" stroke="${O}" stroke-width="4"/><path d="M${x} ${y - 22} v44" stroke="${O}" stroke-width="4"/></g>`,
    arbre: (x, y) => `<g><circle cx="${x}" cy="${y}" r="23" fill="#2f8a45" stroke="${O}" stroke-width="4"/><circle cx="${x - 7}" cy="${y - 7}" r="7" fill="#5cb56d"/></g>`,
    feu: (x, y) => `<g><circle cx="${x}" cy="${y}" r="21" fill="#e5484d" stroke="${O}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="10" fill="#ffd84a"/></g>`,
    puits: (x, y) => `<g><rect x="${x - 21}" y="${y - 21}" width="42" height="42" fill="#7cc4ea" stroke="${O}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${O}" stroke-width="4"/></g>`,
    hutte: (x, y) => `<g><rect x="${x - 34}" y="${y - 30}" width="68" height="60" fill="#c98b4a" stroke="${O}" stroke-width="4"/><path d="M${x - 34} ${y - 30} l68 60 M${x + 34} ${y - 30} l-68 60" stroke="${O}" stroke-width="4"/></g>`,
    table: (x, y) => `<g><rect x="${x - 36}" y="${y - 20}" width="72" height="40" rx="3" fill="#b9793a" stroke="${O}" stroke-width="4"/></g>`
  };
  const petit = n => `<svg viewBox="-42 -36 84 72" width="84" height="72" aria-hidden="true">${J.vuDenHaut[n](0, 0)}</svg>`;
  J.vignettePlan = petit;

  const camp1 = J.camp({ derriere: im('tigre', 770, 236, 120), dessus: im('perroquet', 415, 60, 76) + im('singe', 262, 316, 84) + im('tortue', 415, 420, 80) + im('grenouille', 664, 250, 66) + im('sac', 662, 350, 68) });
  const exPrg = [3, 'D', 4, 'G', 2];
  const carnet = [
    { id: 'p1', num: 'I', titre: 'Les mots pour situer', court: 'Situer', blocs: [
      { t: 'ex', titre: 'La photo du campement', html: `${L}${camp1}<ul><li>La grenouille est <strong>sur</strong> la table. Le sac est <strong>sous</strong> la table.</li><li>Le perroquet est <strong>au-dessus</strong> de la hutte. La tortue est <strong>devant</strong> la hutte.</li><li>Le tigre est <strong>derrière</strong> le rocher.</li><li>Le singe est <strong>entre</strong> le palmier et la hutte.</li></ul>` },
      { t: 'ret', titre: '', html: `${L}<p><strong>Sur</strong> : l’objet touche. <strong>Au-dessus</strong> : l’objet est plus haut, il peut ne pas toucher.</p><p>Les autres mots : sous, en dessous, devant, derrière, à gauche, à droite, près, loin, entre.</p>` }] },
    { id: 'p2', num: 'II', titre: 'Lire un plan', court: 'Le plan', blocs: [
      { t: 'ret', titre: 'Vu d’en haut', html: `${L}<p>Un <strong>plan</strong> est un dessin d’un lieu <strong>vu d’en haut</strong>, comme le voit un oiseau.</p><div class="jg-vues"><div><img src="${J.src('tente')}" alt=""><span data-dire="">↓</span>${petit('tente')}</div><div><img src="${J.src('arbre')}" alt=""><span data-dire="">↓</span>${petit('arbre')}</div><div><img src="${J.src('hutte')}" alt=""><span data-dire="">↓</span>${petit('hutte')}</div></div>` },
      { t: 'def', titre: 'La légende', html: `${L}<p>La <strong>légende</strong> explique ce que veut dire chaque dessin du plan.</p>` }] },
    { id: 'p3', num: 'III', titre: 'Coder un déplacement', court: 'Coder', blocs: [
      { t: 'ex', titre: 'Guider Zoé', html: `${L}<p>Zoé est la flèche rouge. La pointe montre où elle regarde.</p><div class="jg-cote">${J.quadrillage({ w: 7, hh: 6, objets: [{ img: 'diamant', x: 4, y: 0 }, { img: 'palmier', x: 2, y: 0 }], depart: { x: 0, y: 5, d: 0 }, chemin: J.chemin({ x: 0, y: 5, d: 0 }, exPrg) })}${J.programme(exPrg)}</div><p>Zoé trouve le diamant !</p>` },
      { t: 'ret', titre: '', html: `${L}<p><strong>Avancer de 3</strong> : je vais tout droit de 3 cases, là où je regarde.</p><p><strong>Pivoter</strong> à droite ou à gauche : je tourne <strong>sur place</strong>. Je ne change pas de case !</p><p>La droite et la gauche sont celles de <strong>l’explorateur</strong>, pas les miennes.</p>` }] }
  ];

  const NOM = { lion: 'le lion', tortue: 'la tortue', perroquet: 'le perroquet', singe: 'le singe', serpent: 'le serpent', grenouille: 'la grenouille', elephant: 'l’éléphant' };
  const de = n => NOM[n].replace(/^le /, 'du ').replace(/^la /, 'de la ').replace(/^l’/, 'de l’');
  const choix = (bon, faux) => { const l = shuffle([bon, ...faux]); return { choix: l, bon: l.indexOf(bon) }; };
  const exos = {
    p1() {
      const f = shuffle(Object.keys(NOM)).slice(0, 5);
      const file = `<svg viewBox="0 0 560 130" width="560" aria-hidden="true">${f.map((n, i) => im(n, 15 + i * 110, 6, 88)).join('')}<path d="M4 98 H556" stroke="${O}" stroke-width="4"/><text x="10" y="122" font-family="Andika" font-weight="700" font-size="18" fill="#1969be">← gauche</text><text x="550" y="122" text-anchor="end" font-family="Andika" font-weight="700" font-size="18" fill="#cf4a10">droite →</text></svg>`;
      const scene = J.camp({ dessus: im('perroquet', 415, 60, 76) + im('grenouille', 664, 250, 66) + im('sac', 662, 350, 68) + im('tortue', 415, 420, 80) });
      const i = rand(1, 3), k = rand(1, 3), m = rand(1, 3);
      return [
        { consigne: 'Regarde la photo.', fig: scene, html: 'La grenouille est … la table.', ...choix('sur', ['sous', 'devant']), indice: 'La grenouille touche le dessus de la table.', pourquoi: 'La grenouille est posée sur la table.' },
        { consigne: 'Regarde la photo.', fig: scene, html: 'Le perroquet est … de la hutte.', ...choix('au-dessus', ['en dessous', 'à droite']), indice: 'Il vole plus haut que la hutte.', pourquoi: 'Le perroquet est au-dessus de la hutte : il ne la touche pas.' },
        { consigne: 'Regarde la file.', fig: file, html: `Quel animal est juste à droite ${de(f[i])} ?`, ...choix(NOM[f[i + 1]], [NOM[f[i - 1]], NOM[f[(i + 3) % 5]]].filter((v, q, t) => v !== NOM[f[i + 1]] && t.indexOf(v) === q)), indice: 'La droite, c’est du côté de la flèche orange.', pourquoi: `Juste à droite ${de(f[i])}, il y a ${NOM[f[i + 1]]}.` },
        { consigne: 'Regarde la file.', fig: file, html: `Quel animal est juste à gauche ${de(f[k])} ?`, ...choix(NOM[f[k - 1]], [NOM[f[k + 1]], NOM[f[(k + 2) % 5]]].filter((v, q, t) => v !== NOM[f[k - 1]] && t.indexOf(v) === q)), indice: 'La gauche, c’est du côté de la flèche bleue.', pourquoi: `Juste à gauche ${de(f[k])}, il y a ${NOM[f[k - 1]]}.` },
        { consigne: 'Regarde la file.', fig: file, html: `${NOM[f[m]].replace(/^./, c => c.toUpperCase())} est entre…`, ...choix(`${NOM[f[m - 1]]} et ${NOM[f[m + 1]]}`, [`${NOM[f[m === 1 ? 3 : 0]]} et ${NOM[f[m === 3 ? 1 : 4]]}`].filter(v => v !== `${NOM[f[m - 1]]} et ${NOM[f[m + 1]]}`)), indice: 'Regarde les deux voisins.', pourquoi: `Ses deux voisins sont ${NOM[f[m - 1]]} et ${NOM[f[m + 1]]}.` },
        { consigne: 'Regarde la photo.', fig: scene, html: 'La hutte est … du palmier.', ...choix('à droite', ['à gauche', 'au-dessus']), indice: 'Montre le palmier, puis la hutte avec ton doigt.', pourquoi: 'Le palmier est à gauche et la hutte est à droite.' }
      ];
    },
    p2() {
      const E = [['Lina', 'Tom', 'Awa'], ['Hugo', 'Inès', 'Yanis'], ['Rose', 'Adam', 'Jade']];
      const classe = `<svg viewBox="0 0 520 330" width="520" role="img" aria-label="Plan de la classe : trois rangées de trois tables, le tableau est en haut"><rect x="3" y="3" width="514" height="324" fill="#fff" stroke="${O}" stroke-width="5"/><rect x="130" y="8" width="260" height="14" fill="#1f5c37"/><text x="260" y="44" text-anchor="middle" font-family="Andika" font-size="18">tableau</text>${E.map((r, y) => r.map((n, x) => `<rect x="${40 + x * 155}" y="${66 + y * 88}" width="130" height="54" rx="6" fill="#fff0b8" stroke="${O}" stroke-width="3"/><text x="${105 + x * 155}" y="${100 + y * 88}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="21">${n}</text>`).join('')).join('')}</svg>`;
      const autres = b => shuffle(E.flat().filter(n => !b.includes(n))).slice(0, 2);
      const x = rand(0, 2), y = rand(1, 2), x2 = rand(0, 2), y2 = rand(0, 1), y3 = rand(0, 2), x4 = rand(0, 1), y4 = rand(0, 2);
      const lieux = shuffle(['tente', 'arbre', 'hutte', 'feu']), v = lieux[0], vues = shuffle(lieux.slice(0, 3)), v2 = lieux[1], vues2 = shuffle(lieux.slice(1, 4));
      const N = { tente: 'la tente', arbre: 'l’arbre', hutte: 'la hutte', feu: 'le feu' };
      const cl = 'Voici le plan de la classe. Tous regardent le tableau.';
      return [
        { consigne: 'Le perroquet vole et regarde d’en haut.', fig: `<img src="${J.src(v)}" alt="" width="110">`, html: `Comment voit-il ${N[v]} ?`, choix: vues.map(petit), bon: vues.indexOf(v), indice: 'Imagine que tu es juste au-dessus.', pourquoi: `Voici ${N[v]} vu${v === 'tente' || v === 'hutte' ? 'e' : ''} d’en haut.` },
        { consigne: 'Le perroquet vole et regarde d’en haut.', fig: `<img src="${J.src(v2)}" alt="" width="110">`, html: `Comment voit-il ${N[v2]} ?`, choix: vues2.map(petit), bon: vues2.indexOf(v2), indice: 'Imagine que tu es juste au-dessus.', pourquoi: `Voici ${N[v2]} vu${v2 === 'tente' || v2 === 'hutte' ? 'e' : ''} d’en haut.` },
        { consigne: cl, fig: classe, html: `Qui est juste devant ${E[y][x]} ?`, ...choix(E[y - 1][x], autres([E[y - 1][x], E[y][x]])), indice: 'Devant, c’est du côté du tableau.', pourquoi: `${E[y - 1][x]} est plus près du tableau, juste devant ${E[y][x]}.` },
        { consigne: cl, fig: classe, html: `Qui est juste derrière ${E[y2][x2]} ?`, ...choix(E[y2 + 1][x2], autres([E[y2 + 1][x2], E[y2][x2]])), indice: 'Derrière, c’est plus loin du tableau.', pourquoi: `${E[y2 + 1][x2]} est juste derrière ${E[y2][x2]}.` },
        { consigne: cl, fig: classe, html: `Qui est entre ${E[y3][0]} et ${E[y3][2]} ?`, ...choix(E[y3][1], autres(E[y3])), indice: 'Regarde dans la même rangée.', pourquoi: `${E[y3][1]} est au milieu de la rangée.` },
        { consigne: cl, fig: classe, html: `Qui est juste à droite ${/^[AIY]/.test(E[y4][x4]) && E[y4][x4] !== 'Yanis' ? 'd’' : 'de '}${E[y4][x4]} ?`, ...choix(E[y4][x4 + 1], autres([E[y4][x4 + 1], E[y4][x4]])), indice: 'Place-toi comme les élèves, face au tableau.', pourquoi: `Face au tableau, ${E[y4][x4 + 1]} est à droite.` }
      ];
    },
    p3() {
      const pivot = () => { const d = rand(0, 3), s = pick(['D', 'G']); return { consigne: 'Zoé a pivoté.', fig: `<div class="jg-pivot"><span style="rotate:${d * 90}deg">${J.fleche(84)}</span><b>→</b><span style="rotate:${(d + (s === 'D' ? 1 : 3)) * 90}deg">${J.fleche(84)}</span></div>`, html: 'Zoé a pivoté…', choix: ['à gauche', 'à droite'], bon: s === 'D' ? 1 : 0, indice: 'Mets-toi à la place de Zoé, et tourne avec elle.', pourquoi: `Zoé a pivoté à ${s === 'D' ? 'droite' : 'gauche'} sur place.` }; };
      const objs = n => shuffle(['banane', 'cle', 'grenouille', 'coco', 'diamant', 'fleur']).slice(0, n), N2 = { banane: 'la banane', cle: 'la clé', grenouille: 'la grenouille', coco: 'la noix de coco', diamant: 'le diamant', fleur: 'la fleur' };
      const trouve = (dep, prog) => { // l'arrivée, son symétrique et une case voisine portent un objet
        const fin = J.chemin(dep, prog).pop(), W = 7, HH = 5, o = objs(3);
        const mir = J.chemin(dep, prog.map(i => i === 'D' ? 'G' : i === 'G' ? 'D' : i)).pop();
        const libres = [mir, { x: fin.x, y: fin.y - 1 }, { x: fin.x, y: fin.y + 1 }, { x: fin.x - 1, y: fin.y }].filter(p => p.x >= 0 && p.y >= 0 && p.x < W && p.y < HH && !(p.x === fin.x && p.y === fin.y) && !(p.x === dep.x && p.y === dep.y)).filter((p, i, t) => t.findIndex(q => q.x === p.x && q.y === p.y) === i).slice(0, 2);
        const pts = [fin, ...libres], l = shuffle(pts.map((p, i) => i));
        return { consigne: 'Suis le programme avec ton doigt.', fig: `<div class="jg-cote">${J.quadrillage({ w: W, hh: HH, depart: dep, objets: pts.map((p, i) => ({ img: o[i], x: p.x, y: p.y })) })}${J.programme(prog)}</div>`, html: 'Que trouve Zoé ?', choix: l.map(i => N2[o[i]]), bon: l.indexOf(0), indice: 'Pivoter, c’est tourner sur place, sans avancer.', pourquoi: `Zoé arrive sur ${N2[o[0]]}.` };
      };
      const a = rand(2, 4), b = rand(2, 4);
      return [
        pivot(),
        { consigne: 'Zoé pivote à droite. Que fait-elle ?', html: 'Pivoter à droite, c’est…', ...choix('tourner sur place', ['avancer d’une case à droite']), indice: 'Quand on pivote, on ne change pas de case.', pourquoi: 'Pivoter, c’est tourner sur place. On ne change pas de case.' },
        trouve({ x: 3, y: 4, d: 0 }, [a - 1, pick(['D', 'G']), rand(1, 3)]),
        pivot(),
        trouve({ x: 0, y: 2, d: 1 }, [b, pick(['D', 'G']), rand(1, 2)]),
        trouve({ x: 1, y: 4, d: 0 }, [2, 'D', rand(2, 3), 'G', rand(1, 2)])
      ];
    }
  };
  J.CONTENU('ce1/ch05', { carnet, exos });
})(window.MJ);
