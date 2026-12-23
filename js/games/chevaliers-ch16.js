/* Mini-jeux du chapitre 16 de CE1 « Les longueurs » :
   cv-regle (poser la règle et mesurer), cv-corde (couper à la bonne longueur), cv-unites (choisir l'unité, estimer), cv-parchemins (longueurs égales). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const { P, regle, objetLong, lg, lgMixte, unite, nomUnite } = J;
  const pointilles = (x, y1, y2) => `<path d="M${x} ${y1}V${y2}" stroke="#c62f2f" stroke-width="4" stroke-dasharray="8 6"/>`;

  /* La règle du bâtisseur : glisser la règle pour mettre le 0 au bout de l'objet, puis lire. */
  G['cv-regle'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-regle-jeu',
    regles: ['Le bâtisseur mesure ses objets.', 'Fais glisser la règle : le 0 doit être au bout de l’objet. Puis écris la longueur.'],
    tour(api) {
      const n = api.n, l = [rand(3, 5), rand(5, 8), rand(7, 9), rand(4, 9), rand(3, 5), rand(5, 7), rand(6, 8)][n - 1], entre = n > 4, vrai = entre ? l + pick([.3, .4, .6, .7]) : l, type = pick(['crayon', 'epee', 'ruban', 'cle']);
      const X = 2 * P, bon = X / P * 2; let pos = pick([0, 1, 2, 5, 6]); // position du 0, en demi-centimètres ; juste quand pos vaut bon
      const poser = 'Place d’abord le 0 de la règle au bout de l’objet, à gauche.', lire = entre ? 'Cherche le nombre juste avant le bout, puis le nombre juste après.' : 'Lis le nombre en face de l’autre bout.';
      const explique = entre ? `L’objet mesure entre ${l} et ${l + 1} centimètres.` : `L’objet mesure ${l} centimètres.`;
      J.prevoir(poser, lire, explique);
      api.consigne(entre ? 'Entre quels nombres est la longueur ?' : 'Quelle est la longueur ?');
      const LG = 13 * P + 56, vue = h('div', { class: 'cv-tableau ab-etabli', html: `<svg class="cv-geo ab-mesure" viewBox="0 0 ${LG} 170" width="${LG}"><g transform="translate(26 0)"><g transform="translate(${X} 66)">${objetLong[type](vrai * P)}</g><g class="cv-trace">${pointilles(X, 12, 84)}${pointilles(X + vrai * P, 12, 84)}</g><g class="ab-glisse"><g transform="translate(0 84)">${regle(10)}</g></g></g></svg>` });
      const r = vue.querySelector('.ab-glisse'), svg = vue.firstChild; let fini = false, prise = null;
      const maj = () => r.setAttribute('transform', `translate(${pos * P / 2} 0)`);
      const bouger = p => { p = Math.max(0, Math.min(6, p)); if (fini || p === pos) return; pos = p; sound('pop'); maj(); };
      r.addEventListener('pointerdown', e => { if (!fini) { prise = { x: e.clientX, pos }; try { r.setPointerCapture(e.pointerId); } catch { /* geste simulé */ } } });
      r.addEventListener('pointermove', e => { if (prise) bouger(prise.pos + Math.round((e.clientX - prise.x) * LG / svg.getBoundingClientRect().width / (P / 2))); });
      ['pointerup', 'pointercancel'].forEach(t => r.addEventListener(t, () => { prise = null; }));
      const fleche = (s, nom, d) => h('button', { type: 'button', class: 'jg-touche', 'aria-label': nom, onclick: () => bouger(pos + d) }, s);
      maj();
      const q = h('div', { class: 'nl-centre' }, h('div', { class: 'ab-fleches' }, fleche('◀', 'Règle vers la gauche', -1), h('span', {}, 'La règle'), fleche('▶', 'Règle vers la droite', 1)),
        h('div', { class: 'jg-question', html: J.trous(entre ? `entre {0} ${unite('cm')} et {1} ${unite('cm')}` : `{0} ${unite('cm')}`) }));
      api.stage.append(vue, h('div', { class: 'jg-duo' }, q, J.reponse(api, q, entre ? [l, l + 1] : [l], { max: 2, retour: v => {
        const juste = v[0] === l && (!entre || v[1] === l + 1), dit = { indice: pos === bon ? lire : poser, explique };
        if (juste) finir();
        return { ...dit, corrige: () => { J.corriger(J.cases(q), entre ? [l, l + 1] : [l]); finir(); } };
      } })));
      const finir = () => { fini = true; pos = bon; maj(); vue.classList.add('fini'); };
    }
  });

  /* La corde du pont : couper à la bonne longueur. La corde ne commence pas toujours en face du 0. */
  G['cv-corde'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-corde-jeu',
    regles: ['Zoé coupe des cordes pour réparer le pont.', 'Touche la règle à l’endroit où il faut couper la corde.'],
    tour(api) {
      const n = api.n, de = n < 4 ? 0 : rand(1, n < 6 ? 2 : 4), l = de ? rand(3, 10 - de - (n === 5 ? 1 : 0)) : [rand(3, 5), rand(6, 8), rand(4, 9)][n - 1], fin = de + l, N = 10;
      const aide = de ? `La corde commence en face du ${de}. Avance de ${l} centimètres.` : `La corde commence en face du 0. Cherche le nombre ${l}.`, explique = de ? `De ${de} à ${fin}, il y a ${l} centimètres.` : `De 0 à ${l}, il y a ${l} centimètres.`;
      J.prevoir(aide, explique);
      api.consigne(`Coupe une corde de <span class="nl-cible">${lg(l, 'cm')}</span>.`);
      const LG = N * P + 60, corde = (a, f, c) => `<path d="M${a} 0H${f}" stroke="${c}" stroke-width="22" stroke-linecap="butt"/><path d="M${a + 5} -8l14 16${'m12 -16l14 16'.repeat(Math.max(0, Math.floor((f - a - 20) / 26)))}" stroke="#7a4a1e" stroke-width="3" fill="none"/>`;
      const vue = h('div', { class: 'cv-tableau ab-etabli', html: `<svg class="cv-geo ab-mesure" viewBox="0 0 ${LG} 190" width="${LG}"><g transform="translate(30 60)"><g class="ab-corde">${corde(de * P, N * P + 20, '#d9a86a')}</g></g><g transform="translate(30 92)">${regle(N)}</g>${Array.from({ length: N + 1 }, (_, i) => `<g class="cv-point" data-i="${i}" aria-label="Couper en face du ${i}"><rect class="cv-halo" x="${30 + (i - .5) * P + 3}" y="20" width="${P - 6}" height="150" rx="10"/></g>`).join('')}<g class="ab-coupe"></g></svg>` });
      let fini = false; const coupe = vue.querySelector('.ab-coupe'), brin = vue.querySelector('.ab-corde');
      const couper = (i, bon) => { coupe.innerHTML = `<image href="${J.noel('ciseaux')}" x="${30 + i * P - 20}" y="8" width="40" height="40"/>${pointilles(30 + i * P, 46, 112)}`; if (bon) brin.innerHTML = corde(de * P, i * P, '#ef8a4a') + `<g opacity=".35">${corde(i * P + 8, N * P + 20, '#d9a86a')}</g>`; };
      J.toucher(vue, '.cv-point', g => {
        if (fini || g.classList.contains('ko')) return;
        const i = +g.dataset.i, st = api.essai(i === fin, { indice: aide, explique });
        couper(i, i === fin);
        if (st === 'encore') { g.classList.add('ko'); return; }
        fini = true; if (st === 'fini') { g.classList.add('ko'); couper(fin, true); }
        vue.querySelector(`[data-i="${fin}"]`).classList.add('ok'); vue.classList.add('fini');
      });
      api.stage.append(vue);
    }
  });

  /* Les étiquettes de Filou : choisir l'unité, puis la longueur possible. */
  const UNITES = [
    [['Le crayon', 'crayon', 15, 'cm'], ['La cuillère', 'cuillere', 18, 'cm']], [['Le château', 'chateau', 30, 'm'], ['L’arbre', 'arbre', 12, 'm']],
    [['La fourmi', 'fourmi', 1, 'cm'], ['La plume', 'plume', 22, 'cm']], [['Le voyage du chevalier', 'cheval', 40, 'km'], ['Le trajet du bus', 'bus', 25, 'km']]
  ];
  const ESTIME = [
    [['un lit', 'lit', [2, 'm'], [20, 'cm'], [20, 'm']], ['une porte', 'porte', [2, 'm'], [20, 'cm'], [2, 'km']]], [['une brosse à dents', 'brosse', [17, 'cm'], [2, 'cm'], [2, 'm']], ['un livre', 'livre', [25, 'cm'], [2, 'cm'], [25, 'm']]],
    [['une voiture', 'voiture', [4, 'm'], [40, 'cm'], [4, 'km']], ['un bus', 'bus', [12, 'm'], [12, 'cm'], [12, 'km']]], [['une épée', 'epees', [90, 'cm'], [9, 'cm'], [90, 'm']], ['une clé', 'cle', [6, 'cm'], [60, 'cm'], [6, 'm']]]
  ];
  G['cv-unites'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'cv-unites',
    regles: ['Filou a mélangé toutes les étiquettes.', 'Aide-le : choisis la bonne unité ou la bonne longueur.'],
    tour(api) {
      const n = api.n, filou = h('img', { src: J.src('filou'), alt: '', class: 'ab-filou' });
      if (n < 5) {
        const [t, im, x, u] = pick(UNITES[n - 1]), aide = { cm: 'C’est petit. Pense à la largeur d’un doigt.', m: 'C’est grand. Pense à un grand pas.', km: 'C’est un long trajet. Pense à une longue promenade.' }[u], explique = `${t} : ${x} ${nomUnite(u)}${J.s(x)}.`;
        J.prevoir(aide, explique);
        api.consigne(`Choisis la bonne unité. ${t} : ${x}.`);
        api.stage.append(h('div', { class: 'ab-objet' }, h('img', { src: J.src(im), alt: '' }), h('div', { class: 'ab-pancarte' }, `${x} `, h('i', { class: 'nl-trou' }, '?')), filou),
          J.choix(['cm', 'm', 'km'].map(v => ({ html: `<b>${v}</b><small>${nomUnite(v)}s</small>`, ok: v === u })), op => api.essai(op.ok, { indice: aide, explique }), 'ab-unites'));
      } else {
        const [t, im, bon, ...faux] = pick(ESTIME[n - 5]), aide = 'Ton doigt mesure 1 centimètre de large. Un grand pas mesure 1 mètre.', explique = `La bonne mesure, c’est ${bon[0]} ${nomUnite(bon[1])}${J.s(bon[0])}.`;
        J.prevoir(aide, explique);
        api.consigne(`Quelle mesure est possible pour ${t} ?`);
        api.stage.append(h('div', { class: 'ab-objet' }, h('img', { src: J.src(im), alt: '' }), filou), J.choix(shuffle([bon, ...faux]).map(v => ({ html: lg(...v), ok: v === bon })), op => api.essai(op.ok, { indice: aide, explique }), 'ab-unites'));
      }
    }
  });

  /* Les parchemins jumeaux : la même longueur écrite de deux façons. */
  G['cv-parchemins'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'cv-parchemins',
    regles: ['Deux parchemins vont ensemble quand ils disent la même longueur.', 'Touche un parchemin, puis son jumeau.'],
    tour(api) {
      const n = api.n, m = shuffle([2, 3, 4, 5, 6, 7]), x = 100 + rand(1, 9), y = 100 + 10 * rand(2, 8), z = y - 100 + 200, simple = k => [lg(k, 'm'), lg(100 * k, 'cm'), `${k} mètres, c’est ${100 * k} centimètres.`], mixte = c => [lgMixte(c), lg(c, 'cm'), `${100 * Math.floor(c / 100)} + ${c % 100} = ${c}.`], km = [lg(1, 'km'), lg(1000, 'm'), '1 kilomètre, c’est 1000 mètres.'];
      const l = [[simple(m[0]), simple(m[1]), km], [simple(m[0]), mixte(x), mixte(y), simple(m[2])], [km, mixte(x), mixte(y), mixte(z), simple(m[3])]][n - 1];
      const dit = i => l[i][2], aide = () => 'Écris les deux longueurs dans la même unité.';
      l.forEach((_, i) => J.prevoir(dit(i))); J.prevoir(aide());
      api.consigne('Touche deux longueurs égales.');
      J.paires(api, { paires: l.map(p => p.slice(0, 2)), dit, aide, fin: 'Tous les parchemins ont retrouvé leur jumeau.', conseil: '1 mètre, c’est 100 centimètres.' });
    }
  });
})(window.MJ);
