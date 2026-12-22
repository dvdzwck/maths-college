/* Mini-jeux du chapitre 15 de CE1 « Fractions : prendre plusieurs parts » :
   cf-tarte (servir une fraction), cf-banniere (reporter une part), cf-blasons (associer), cf-entier (comparer à 1, compléter). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const { disque, bande, grille, frac, nomFr, premiers, auHasard } = J, TOUS = [3, 4, 5, 6, 8, 10];
  const maj1 = t => t[0].toUpperCase() + t.slice(1);

  /* Les tartes du banquet : choisir la bonne tarte et servir le bon nombre de parts. */
  G['cf-tarte'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cf-tarte',
    regles: ['Les chevaliers ont faim !', 'Choisis la tarte bien coupée, puis touche les parts à servir.'],
    tour(api) {
      const n = api.n, [k, d] = [[2, 3], [3, 4], [rand(2, 4), 5], [rand(2, 5), 6], [rand(3, 6), 8], [rand(2, 3), pick([4, 5])], [rand(3, 5), pick([6, 8])]][n - 1], tartes = n < 3 ? [d] : shuffle([d, ...shuffle(TOUS.filter(x => x !== d && x > k && x < 10)).slice(0, n < 5 ? 1 : 2)]);
      const aide1 = `Il faut une tarte coupée en ${d} parts égales.`, aide2 = 'Le nombre du haut dit combien de parts il faut servir.', explique = `${k} parts sur ${d}, c’est ${nomFr(k, d)}.`;
      J.prevoir(aide1, aide2, explique);
      api.consigne(`Sers ${[2, 5].includes(n) ? `<span class="nl-cible">${nomFr(k, d)}</span>` : frac(k, d)} d’une tarte.`);
      let fini = false; const mis = tartes.map(() => new Set());
      const table = h('div', { class: 'cf-table' }, tartes.map((x, t) => {
        const e = h('div', { class: 'cf-assiette', html: disque(x, premiers(x)) });
        e.querySelectorAll('path').forEach((p, i) => { p.setAttribute('aria-label', `Part ${i + 1} sur ${x}`); });
        J.toucher(e, 'path', p => { if (fini) return; const i = [...e.querySelectorAll('path')].indexOf(p); if (mis[t].has(i)) mis[t].delete(i); else mis[t].add(i); sound('pop'); maj(); });
        return e;
      }));
      const maj = () => [...table.children].forEach((e, t) => e.querySelectorAll('path').forEach((p, i) => { p.classList.toggle('servie', mis[t].has(i)); p.setAttribute('aria-pressed', mis[t].has(i)); }));
      const ok = h('button', { class: 'btn', onclick: () => {
        const pleines = mis.map((s, t) => [tartes[t], s.size]).filter(x => x[1]);
        if (fini || !pleines.length) return;
        const bonne = pleines.length === 1 && pleines[0][0] === d;
        fini = api.essai(bonne && pleines[0][1] === k, { indice: bonne ? aide2 : aide1, explique, corrige: () => { mis.forEach((s, t) => { s.clear(); if (tartes[t] === d) premiers(k).forEach(i => s.add(i)); }); maj(); } }) !== 'encore';
        if (fini) { ok.disabled = true; table.classList.add('fini'); }
      } }, 'Servir');
      maj();
      api.stage.append(table, h('div', { class: 'jg-choix' }, ok));
    }
  });

  /* La bannière : prendre plusieurs fois la même part pour fabriquer la fraction. */
  G['cf-banniere'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cf-banniere',
    regles: ['Zoé coud une bannière avec des morceaux de tissu.', 'Choisis le bon morceau, et touche-le autant de fois qu’il faut.'],
    tour(api) {
      const n = api.n, [k, d] = [[2, 3], [3, 4], [rand(2, 4), 5], [rand(2, 5), 6], [rand(3, 7), 8], [rand(3, 9), 10], [rand(2, 5), pick([6, 8])]][n - 1], pieces = [...new Set([d, ...shuffle(TOUS.filter(x => x !== d)).slice(0, 2)])].sort((a, b) => a - b);
      const aide1 = `Le nombre du bas est ${d}. Choisis le morceau ${nomFr(1, d)}.`, aide2 = 'Le nombre du haut dit combien de fois tu prends le morceau.', explique = `${k} fois ${nomFr(1, d)}, c’est ${nomFr(k, d)}.`;
      J.prevoir(aide1, aide2, explique);
      api.consigne(`Fabrique ${n % 3 === 2 ? `<span class="nl-cible">${nomFr(k, d)}</span>` : frac(k, d)} de la bannière.`);
      let l = [], fini = false;
      const COUL = { 3: '#7cc4ff', 4: '#ffb03a', 5: '#8fd67c', 6: '#d9a6f0', 8: '#ff9d8a', 10: '#ffd84a' };
      const bout = (x, onclick, nom) => h('button', { type: 'button', class: 'cf-tissu', style: `width:${100 / x}%;background:${COUL[x]}`, 'aria-label': nom, html: frac(1, x), onclick });
      const rail = h('div', { class: 'cf-rail' }), ecrit = h('div', { class: 'cf-ecrit' });
      const maj = () => { rail.innerHTML = ''; l.forEach((x, i) => rail.append(bout(x, () => { if (fini) return; l.splice(i, 1); sound('pop'); maj(); }, `Enlever ${nomFr(1, x)}`))); ecrit.innerHTML = l.length ? l.map(x => frac(1, x)).join(' + ') : 'La bannière est vide.'; };
      const reserve = h('div', { class: 'cf-reserve' }, pieces.map(x => h('div', {}, bout(x, () => { if (fini) return; if (l.reduce((s, y) => s + 1 / y, 1 / x) > 1.0001) { rail.classList.remove('shake'); void rail.offsetWidth; rail.classList.add('shake'); return; } l.push(x); sound('pop'); maj(); }, `Coudre ${nomFr(1, x)}`))));
      const ok = h('button', { class: 'btn', onclick: () => {
        if (fini || !l.length) return;
        const memes = l.every(x => x === d);
        fini = api.essai(memes && l.length === k, { indice: memes ? aide2 : aide1, explique, corrige: () => { l = Array(k).fill(d); } }) !== 'encore';
        maj(); if (fini) { ok.disabled = true; reserve.classList.add('off'); ecrit.innerHTML += ` = ${frac(k, d)}`; rail.classList.add('fini'); }
      } }, 'C’est cousu !');
      maj();
      api.stage.append(h('div', { class: 'cf-atelier' }, h('div', { class: 'cf-entiere' }, 'La bannière entière : 1'), rail, ecrit, h('p', {}, 'Les morceaux de tissu :'), reserve), h('div', { class: 'jg-choix' }, ok));
    }
  });

  /* Les blasons jumeaux : dessin, fraction ou nom. */
  G['cf-blasons'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'cf-blasons',
    regles: ['Deux blasons vont ensemble quand ils montrent la même fraction.', 'Touche un blason, puis son jumeau.'],
    tour(api) {
      const n = api.n, pool = shuffle([[2, 3], [3, 4], [2, 5], [4, 5], [5, 6], [3, 8], [5, 8], [7, 10], [3, 10]]).slice(0, n + 2), dessin = ([k, d], i) => (d === 8 ? grille(2, 4, auHasard(k, 8), 32) : d === 6 ? grille(2, 3, auHasard(k, 6), 36) : i % 2 ? disque(d, premiers(k)) : bande(d, premiers(k), null, 170));
      const cote = (x, i) => (n === 1 ? [frac(...x), dessin(x, i)] : n === 2 ? [frac(...x), `<span>${nomFr(...x)}</span>`] : [i % 2 ? frac(...x) : `<span>${nomFr(...x)}</span>`, dessin(x, i)]);
      const dit = i => `${maj1(nomFr(...pool[i]))} : ${pool[i][0]} parts sur ${pool[i][1]}.`, aide = i => `Cherche ${nomFr(...pool[i])}.`;
      pool.forEach((_, i) => J.prevoir(dit(i), aide(i)));
      api.consigne('Touche deux blasons qui vont ensemble.');
      J.paires(api, { paires: pool.map(cote), dit, aide, fin: 'Tous les blasons ont retrouvé leur jumeau.', conseil: 'Compte les parts coloriées, puis toutes les parts.' });
    }
  });

  /* La galette entière : la fraction vaut-elle 1 ? Que manque-t-il pour faire 1 ? */
  G['cf-entier'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'cf-entier',
    regles: ['Quand on a toutes les parts, la fraction vaut 1.', 'Dis si la fraction vaut 1, ou trouve les parts qui manquent.'],
    tour(api) {
      const n = api.n, d = [4, 5, 8, 6, 5, 8, 10, 6][n - 1] === 5 ? pick([3, 5]) : [4, 5, 8, 6, 5, 8, 10, 6][n - 1], k = n < 5 ? [d, d - 1, pick([d, rand(3, 7)]), d][n - 1] : rand(1, d - 1), voir = n !== 3 && n !== 4 && n !== 8;
      const vue = h('div', { class: 'nl-centre' }), galette = p => (voir ? `<div class="jg-fig">${disque(d, premiers(p))}</div>` : '');
      if (n < 5) {
        const aide = 'Compare le nombre du haut et le nombre du bas.', explique = k === d ? `On a pris les ${d} parts : c’est égal à 1.` : `Il manque ${d - k} part${J.s(d - k)} : c’est plus petit que 1.`;
        J.prevoir(aide, explique);
        api.consigne('Cette fraction est-elle égale à 1 ?');
        vue.innerHTML = `${galette(k)}<div class="nl-gros">${frac(k, d)}</div>`;
        api.stage.append(h('div', { class: 'jg-duo' }, vue, J.choix([{ html: 'plus petite que 1', ok: k < d }, { html: 'égale à 1', ok: k === d }], op => api.essai(op.ok, { indice: aide, explique }))));
      } else {
        const aide = `Il faut ${d} parts en tout. Il y en a déjà ${k}.`, explique = `${k} + ${d - k} = ${d}. La galette est entière.`;
        J.prevoir(aide, explique);
        api.consigne('Combien de parts manque-t-il pour faire 1 ?');
        vue.innerHTML = `${galette(k)}<div class="jg-question">${J.trous(`${frac(k, d)} + <span class="nl-fr nl-fr-trou" data-dire=""><b>{0}</b><b>${d}</b></span> = 1`)}</div>`;
        api.stage.append(h('div', { class: 'jg-duo' }, vue, J.reponse(api, vue, d - k, { max: 1, retour: v => { if (v[0] === d - k && voir) vue.querySelector('.jg-fig').innerHTML = disque(d, premiers(d)); return { indice: aide, explique }; } })));
      }
    }
  });
})(window.MJ);
