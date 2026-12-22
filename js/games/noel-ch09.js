/* Mini-jeux du chapitre 9 de CE1 « Doubles, moitiés, pairs et impairs » :
   nl-machine (double ou moitié), nl-moufles (paires nombre et double), nl-partage (moitié par le partage), nl-sentier (pairs et impairs). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { fmt } = J, G = MJ.GAMES;

  /* La machine à doubler : trouver ce qui sort, ou ce qui est entré. */
  G['nl-machine'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-machine',
    regles: ['La machine rouge donne le double. La machine bleue donne la moitié.', 'Trouve le nombre qui sort de la machine, ou celui qui est entré.'],
    tour(api) {
      const n = api.n, x = n <= 2 ? rand(5, 9) : n <= 4 ? rand(11, 15) : n <= 6 ? pick([20, 25, 30, 35, 40, 45, 50]) : pick([100, 150, 200, 250, 300, 500]);
      const double = n % 2 === 1, retour = n >= 5 && n % 4 > 1, [entre, sort] = double ? [x, 2 * x] : [2 * x, x], cherche = retour ? entre : sort;
      const aide = cherche === 2 * x ? `Calcule ${x} + ${x}.` : `Quel nombre a pour double ${fmt(2 * x)} ?`;
      const explique = `${x} + ${x} = ${fmt(2 * x)}. ${cherche === 2 * x ? `Le double de ${x} est ${fmt(2 * x)}` : `La moitié de ${fmt(2 * x)} est ${x}`}.`;
      J.prevoir(aide, explique);
      api.consigne(retour ? 'Quel nombre est entré dans la machine ?' : 'Quel nombre sort de la machine ?');
      const m = h('div', { class: `nl-usine ${double ? 'rouge' : 'bleue'}`, html: J.trous(`<span class="nl-boulet">${retour ? '{0}' : fmt(entre)}</span><i class="nl-tapis"></i><div class="nl-corps"><i></i><b>${double ? 'double' : 'moitié'}</b><span>⚙</span></div><i class="nl-tapis"></i><span class="nl-boulet">${retour ? fmt(sort) : '{0}'}</span>`) });
      api.stage.append(m, J.reponse(api, m, cherche, { max: 4, retour: ([v]) => { if (v === cherche) m.classList.add('tourne'); return { indice: aide, explique }; } }));
    }
  });

  /* Les moufles jumelles : un nombre et son double. */
  G['nl-moufles'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'nl-moufles',
    regles: ['Les moufles sont mélangées !', 'Touche un nombre, puis touche son double.'],
    tour(api) {
      const n = api.n, l = []; // aucun nombre n'est le double de deux façons
      shuffle(n === 1 ? [3, 4, 5, 6, 7, 8, 9, 10] : n === 2 ? [7, 8, 9, 11, 12, 13, 14, 15, 25] : [15, 20, 25, 30, 35, 40, 45, 50, 100, 150, 250, 300]).forEach(x => { if (l.length < n + 3 && !l.some(y => y === 2 * x || x === 2 * y)) l.push(x); });
      api.consigne('Touche un nombre et son double.');
      J.paires(api, {
        paires: l.map(x => [x, 2 * x].map(v => `<img src="${J.src('gants')}" alt=""><b>${v}</b>`)),
        dit: i => `<strong>Le double de ${l[i]} est ${2 * l[i]}.</strong> La moitié de ${2 * l[i]} est ${l[i]}.`,
        aide: i => `Calcule ${l[i]} + ${l[i]}.`,
        fin: 'Toutes les moufles sont rangées par deux.', conseil: 'Relis les doubles dans le carnet pour aller plus vite.'
      });
    }
  });

  /* Le partage juste : donner autant à Zoé et à Malo, ouvrir un sachet si besoin, puis écrire la moitié. */
  G['nl-partage'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 5, classe: 'nl-partage',
    regles: ['Partage les perles entre Zoé et Malo. Ils en veulent autant l’un que l’autre.', 'Un sachet contient 10 perles. S’il en reste un tout seul, ouvre-le !'],
    tour(api) {
      const n = api.n, d = [pick([2, 4]), pick([6, 8]), 3, pick([5, 7]), 9][n - 1], u = 2 * rand(1, 4), N = 10 * d + u, M = N / 2;
      const aide = `Compte les perles d’un seul enfant.${d % 2 ? '' : ` La moitié de ${10 * d} est ${5 * d}.`}`, explique = `La moitié de ${10 * d} est ${5 * d}. La moitié de ${u} est ${u / 2}. La moitié de ${N} est ${M}.`;
      J.prevoir(aide, explique);
      api.consigne(`Partage ${N} perles en deux parts égales.`);
      const s = { d, u, z: [0, 0] }, tas = h('div', { class: 'nl-tresor' }), parts = [0, 1].map(() => h('div', { class: 'nl-perles' }));
      const dessin = (dz, un) => `<i class="nl-sachet">10</i>`.repeat(dz) + `<i class="nl-perle"></i>`.repeat(un);
      const b = (t, fn) => h('button', { type: 'button', class: 'btn', onclick: () => { fn(); sound('pop'); maj(); } }, t);
      const bs = b('1 sachet à chacun', () => { s.d -= 2; s.z[0]++; }), bu = b('1 perle à chacun', () => { s.u -= 2; s.z[1]++; }), bo = b('Ouvrir un sachet', () => { s.d--; s.u += 10; });
      const commandes = h('div', { class: 'jg-boutons' }, bs, bu, bo);
      const bas = h('div', { class: 'nl-centre' }, commandes);
      const maj = () => {
        tas.innerHTML = dessin(s.d, s.u) || '<em>Tout est partagé !</em>'; parts.forEach(p => { p.innerHTML = dessin(...s.z); });
        bs.disabled = s.d < 2; bu.disabled = s.u < 2; bo.disabled = s.d !== 1; bo.classList.toggle('jg-pret', s.d === 1);
        if (!s.d && !s.u) {
          commandes.remove();
          const q = h('div', { class: 'jg-question', html: J.trous(`Chacun a {0} perles.`) });
          bas.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, M, { max: 2, retour: { indice: aide, explique } })));
        }
      };
      maj();
      api.stage.append(tas, h('div', { class: 'nl-enfants' }, ...['zoe', 'malo'].map((p, i) => h('div', { class: 'nl-enfant' }, J.img(p), h('span', {}, ['Zoé', 'Malo'][i]), parts[i]))), bas);
    }
  });

  /* Le sentier enneigé : traverser en marchant seulement sur les nombres pairs (ou impairs). */
  G['nl-sentier'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 4, classe: 'nl-sentier',
    regles: ['Aide Malo à traverser la neige jusqu’au sapin.', 'Avance d’une pierre à la pierre voisine. Lis bien la consigne : pairs ou impairs ?'],
    tour(api) {
      const n = api.n, reste = n % 2 ? 0 : 1, L = 4, K = n === 1 ? 5 : 6, mot = reste ? 'impairs' : 'pairs';
      const [min, max] = [[2, 49], [10, 99], [100, 500], [300, 999]][n - 1];
      const chemin = [[rand(0, L - 1), 0]]; // de gauche à droite, avec des détours
      while (chemin[chemin.length - 1][1] < K - 1) { let [l, c] = chemin[chemin.length - 1]; const s = pick([-1, 1]); if (c && rand(0, 1) && l + s >= 0 && l + s < L) chemin.push([l + s, c]); chemin.push([chemin[chemin.length - 1][0], c + 1]); }
      const surChemin = (l, c) => chemin.findIndex(p => p[0] === l && p[1] === c), nombre = r => { let v; do v = rand(min, max); while (v % 2 !== r); return v; };
      const vals = Array.from({ length: L }, (_, l) => Array.from({ length: K }, (_, c) => nombre(surChemin(l, c) >= 0 ? reste : 1 - reste)));
      const explique = `Tous les nombres du chemin sont ${mot}.`, conseil = 'Regarde seulement le chiffre des unités.';
      J.prevoir(explique, conseil);
      api.consigne(`Marche seulement sur les nombres <strong>${mot}</strong>.`);
      let ou = null, fautes = 0, fini = false;
      const malo = J.img('malo', { class: 'nl-marcheur' }), champ = h('div', { class: 'nl-champ', style: `--k:${K}` });
      const pierres = vals.map((r, l) => r.map((v, c) => { const b = h('button', { type: 'button', class: 'nl-pierre', onclick: () => aller(l, c, b) }, String(v)); champ.append(b); return b; }));
      const aller = (l, c, b) => {
        if (fini || b.classList.contains('vu')) return;
        const voisin = ou ? Math.abs(ou[0] - l) + Math.abs(ou[1] - c) === 1 : c === 0;
        if (!voisin) { api.dire(ou ? 'Trop loin ! Touche une pierre juste à côté de Malo.' : 'Commence par une pierre à gauche.'); b.classList.add('shake'); api.plus(400, () => b.classList.remove('shake')); return; }
        const v = vals[l][c];
        if (v % 2 !== reste) { fautes++; sound('bad'); b.classList.add('ko'); b.disabled = true; api.dire(`${v} se termine par ${v % 10}, donc il est ${v % 2 ? 'impair' : 'pair'}.`, 'encore'); return; }
        sound('pop'); b.classList.add('vu'); ou = [l, c]; malo.style.left = `${(c + .5) * 100 / K}%`; malo.style.top = `${(l + .5) * 100 / L}%`; malo.classList.add('la');
        if (c === K - 1) { fini = true; api.plus(500, () => { if (fautes > 1) { api.essai(false, { indice: ' ' }); api.essai(true, { explique: `${explique} ${conseil}` }); } else api.essai(true, { explique }); }); }
      };
      champ.append(malo);
      api.stage.append(h('div', { class: 'nl-traversee' }, champ, J.img('sapin', { class: 'nl-but' })));
    }
  });
})(window.MJ);
