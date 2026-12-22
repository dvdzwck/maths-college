/* Mini-jeux du chapitre 13 de CE1 « Ajouter et soustraire de tête » :
   cv-escalier (+9, +19, +29, −9 étape par étape), cv-arc (viser le bon résultat), cv-chemin (enchaîner), cv-pommes (passer par la dizaine). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const signe = op => (op > 0 ? '+' : '−'), calcul = (n, op) => `${n} ${signe(op)} ${Math.abs(op)}`;
  const aideNeuf = op => (op > 0 ? `Ajoute ${op + 1}, puis retire 1.` : 'Retire 10, puis ajoute 1.');
  const nombre = (d1, d2) => 10 * rand(d1, d2) + rand(2, 8);

  /* Les marches du donjon : deux sauts, deux cases à remplir. */
  G['cv-escalier'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-escalier',
    regles: ['Malo monte et descend les marches du donjon.', 'Pour ajouter 9, il saute de 10, puis il recule de 1. Écris les nombres dans les cases.'],
    tour(api) {
      const n = api.n, op = [9, 19, -9, 9, 29, -9, 19][n - 1], a = [() => nombre(2, 7), () => nombre(2, 6), () => nombre(3, 9), () => 100 * rand(1, 4) + nombre(1, 7), () => nombre(2, 6), () => 100 * rand(1, 4) + nombre(3, 8), () => 100 * rand(1, 4) + nombre(1, 6)][n - 1]();
      const aide = aideNeuf(op), explique = J.pasNeuf(a, op);
      J.prevoir(aide, explique);
      api.consigne(`Calcule ${calcul(a, op)}.`);
      const zone = h('div', { class: 'cv-marches', html: J.trous(J.sautsNeuf(a, op)) }), malo = J.img('malo-archer', { class: 'cv-grimpe', style: `left:${(op > 0 ? 60 : 580) / 6.4}%` });
      zone.firstChild.append(malo);
      const marcher = () => { malo.style.left = `${(op > 0 ? 528 : 112) / 6.4}%`; api.plus(700, () => { malo.style.left = `${(op > 0 ? 372 : 268) / 6.4}%`; }); };
      const pave = J.reponse(api, zone, [a + op + Math.sign(op), a + op], { retour: v => { if (v[0] === a + op + Math.sign(op) && v[1] === a + op) marcher(); return { indice: aide, explique }; } });
      api.stage.append(h('div', { class: 'jg-duo large' }, zone, pave));
    }
  });

  /* Un calcul de tête et son conseil. sorte : dizaines, dépasser la centaine, centaines, 9 et 19 */
  const tirCalcul = sorte => {
    const c = rand(2, 7), u = rand(1, 9);
    if (sorte === 'd+') { const d = rand(1, 5); return [100 * c + 10 * d + u, 10 * rand(2, 9 - d), 'Seul le chiffre des dizaines change.']; }
    if (sorte === 'd-') { const d = rand(5, 9); return [100 * c + 10 * d + u, -10 * rand(2, d - 1), 'Seul le chiffre des dizaines change.']; }
    if (sorte === 'dd') { const d = rand(5, 9), k = rand(11 - d, 9), a = 100 * c + 10 * d + u; return [a, 10 * k, `Dans ${a}, il y a ${10 * c + d} dizaines. Ajoute ${k} dizaines.`]; }
    if (sorte === 'c+') return [100 * rand(1, 4) + 10 * rand(1, 9) + u, 100 * rand(2, 5), 'Seul le chiffre des centaines change.'];
    if (sorte === 'c-') return [100 * rand(6, 9) + 10 * rand(1, 9) + u, -100 * rand(2, 5), 'Seul le chiffre des centaines change.'];
    const op = +sorte; return [(rand(0, 1) ? 100 * rand(1, 4) : 0) + nombre(3, 6), op, aideNeuf(op)];
  };

  /* Le tir à l'arc : toucher la cible qui porte le bon résultat. */
  G['cv-arc'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 10, classe: 'cv-arc',
    regles: ['Malo s’entraîne au tir à l’arc.', 'Calcule de tête, puis touche la cible qui porte le bon résultat.'],
    tour(api) {
      const [a, op, aide] = tirCalcul(['d+', 'c+', 'd-', '9', 'c-', 'dd', '19', '-9', 'dd', '29'][api.n - 1]), S = a + op, explique = `${calcul(a, op)} = ${S}.`;
      J.prevoir(aide, explique);
      api.consigne('Vise le bon résultat.');
      const k = Math.abs(op), autres = [k % 100 === 0 ? a + op / 10 : k % 10 === 0 ? a + op * 10 : S + (op > 0 ? 2 : -2), S + 10, S - 10, k % 10 ? S + Math.sign(op) : S + 100, S - 100].filter((x, i, l) => x > 0 && x < 1000 && x !== S && l.indexOf(x) === i).slice(0, 3);
      const champ = h('div', { class: 'cv-tir' }), fleche = h('i', { class: 'cv-fleche', html: '<svg viewBox="0 0 90 20"><path d="M10 10 H78" stroke="#7a4a2a" stroke-width="5"/><path d="M88 10 L70 2 V18 Z" fill="#5d6675"/><path d="M2 2 L16 10 L2 18 H12 L24 10 L12 2 Z" fill="#c62f2f"/></svg>' });
      const cibles = J.choix(shuffle([S, ...autres]).map(x => ({ html: `<img src="${J.src('cible')}" alt=""><b>${x}</b>`, ok: x === S })), (o, b) => {
        const r = champ.getBoundingClientRect(), t = b.querySelector('img').getBoundingClientRect(), p = archer.getBoundingClientRect(), x0 = p.right - r.left - 14, y0 = p.top - r.top + p.height * .4, x = t.left - r.left + t.width / 2 - 70, y = t.top - r.top + t.height / 2;
        fleche.className = 'cv-fleche'; fleche.style.cssText = `left:${x0}px;top:${y0}px;--x:${x - x0}px;--y:${y - y0}px;--a:${Math.atan2(y - y0, Math.max(20, x - x0))}rad`; void fleche.offsetWidth; fleche.classList.add(o.ok ? 'touche' : 'rate');
        return api.essai(o.ok, { indice: aide, explique });
      }, 'cv-cibles'), archer = J.img('malo-archer', { class: 'cv-archer' });
      champ.append(archer, h('div', { class: 'nl-centre' }, h('div', { class: 'nl-cible-gros' }, calcul(a, op)), cibles), fleche);
      api.stage.append(champ);
    }
  });

  /* Le chemin du trésor : huit calculs à la suite, chacun part du résultat d'avant. */
  G['cv-chemin'] = (root, ctx) => {
    let plan = [];
    const OPS = [
      () => pick([9, 19]), () => 10 * rand(2, 4), () => -rand(6, 8), () => 100 * rand(1, 3), () => -9, () => pick([19, 29]), () => -10 * rand(2, 4), () => 100 * rand(1, 2)
    ];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'cv-chemin',
      regles: ['Zoé et Filou cherchent le trésor du château.', 'Fais chaque calcul de tête pour avancer d’une case.'],
      tour(api) {
        const n = api.n;
        if (n === 1) plan = J.tirer('chemin', 8, () => { let x = 100 + nombre(3, 6); return OPS.map(f => { const op = f(), l = [x, op]; x += op; return l; }); });
        const [a, op] = plan[n - 1], k = Math.abs(op), u = a % 10, S = a + op;
        const aide = k % 100 === 0 ? 'Seul le chiffre des centaines change.' : k % 10 === 0 ? 'Les unités ne bougent pas.' : k % 10 === 9 ? aideNeuf(op) : u >= k ? 'Il y a assez d’unités. Calcule directement.' : `Retire d’abord ${u}, pour arriver à ${a - u}.`, explique = `${calcul(a, op)} = ${S}.`;
        J.prevoir(aide, explique);
        api.consigne(`Calcule ${calcul(a, op)}.`);
        const piste = h('ol', { class: 'cv-piste' }, Array.from({ length: 9 }, (_, i) => h('li', { class: i < n ? 'vu' : i === n ? 'but' : '' }, i < n ? h('b', {}, String(plan[i][0])) : i === 8 ? J.img('diamant') : '')));
        const pion = J.img('zoe-chevaliere', { class: 'cv-pion' }); piste.children[n - 1].append(pion);
        const q = h('div', { class: 'jg-question', html: J.trous(`${calcul(a, op)} = {0}`) });
        const pave = J.reponse(api, q, S, { retour: v => ({ indice: aide, explique, corrige: () => { J.corriger(J.cases(q), [S]); avancer(); }, ...(v[0] === S && (api.plus(200, () => avancer()), {})) }) });
        const avancer = () => { piste.children[n].innerHTML = ''; piste.children[n].append(h('b', {}, String(S)), pion); piste.children[n].className = 'vu'; pion.classList.add('jg-pop'); if (n === 8) piste.children[n].classList.add('tresor'); };
        api.stage.append(piste, h('div', { class: 'jg-duo' }, q, pave));
      }
    });
  };

  /* Filou le gourmand : retirer d'abord ce qu'il faut pour arriver à la dizaine, puis le reste. */
  G['cv-pommes'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-pommes',
    regles: ['Filou adore les pommes. Elles sont rangées par caisses de 10.', 'Il mange d’abord les pommes seules, puis il ouvre une caisse. Écris les nombres.'],
    tour(api) {
      const n = api.n, u = n === 1 ? 2 : rand(1, 5), k = rand(u + 1, 9), a = n < 6 ? 10 * rand(2, n < 3 ? 4 : 6) + u : 100 * rand(1, 3) + 10 * rand(1, 6) + u, S = a - k, m = a - u;
      const aide = `Pour arriver à ${m}, il faut d’abord retirer ${u}. En tout, on retire ${k}.`, explique = `${a} − ${u} = ${m}, puis ${m} − ${k - u} = ${S}.`;
      J.prevoir(aide, explique);
      api.consigne(`Il y a ${a} pommes. Filou en mange ${k}. Combien en reste-t-il ?`);
      const c = Math.floor(a / 100), d = Math.floor(a / 10) % 10, pomme = `<img src="${J.src('pomme')}" alt="">`;
      const vue = h('div', { class: 'cv-verger', html: `${`<span class="cv-chariot">100</span>`.repeat(c)}${'<span class="cv-caisse">10</span>'.repeat(d - 1)}<span class="cv-caisse ouverte">${pomme.repeat(10)}</span><span class="cv-seules">${pomme.repeat(u)}</span>` });
      const q = h('div', { class: 'jg-question', html: J.trous(`${a} − ${k}<br>${a} − {0} = ${m}<br>${m} − {1} = {2}`) }), filou = J.img('filou-dragon', { class: 'cv-filou' });
      const manger = () => { [...vue.querySelectorAll('.cv-seules img'), ...[...vue.querySelectorAll('.ouverte img')].reverse()].slice(0, k).forEach((p, i) => api.plus(140 * i, () => p.classList.add('mange'))); filou.classList.add('miam'); };
      api.stage.append(h('div', { class: 'jg-duo' }, h('div', { class: 'nl-centre' }, h('div', { class: 'cv-repas' }, vue, filou), q), J.reponse(api, q, [u, k - u, S], { retour: v => { if (v[0] === u && v[1] === k - u && v[2] === S) api.plus(100, manger); return { indice: aide, explique }; } })));
    }
  });
})(window.MJ);
