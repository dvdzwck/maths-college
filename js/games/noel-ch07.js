/* Mini-jeux du chapitre 7 de CE1 « Comparer, ranger et placer les nombres » :
   nl-balance (<, > et =), nl-ranger (ordre croissant et décroissant), nl-maisons (encadrer), nl-traineau (demi-droite graduée). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { fmt, enC, enD, enU } = J, G = MJ.GAMES;

  /* Le renne gourmand va vers le plus grand tas de biscuits. */
  G['nl-balance'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-balance',
    regles: ['Le renne veut le plus grand tas de biscuits.', 'Choisis le bon signe entre les deux nombres. Il s’ouvre du côté du plus grand.'],
    tour(api) {
      const n = api.n, c = rand(2, 8), [x, y, z] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      let [a, b, ga, gb] = [
        () => [100 * c + 10 * x + y, 100 * (c === 8 ? 7 : c + 1) + 10 * y + x], () => [100 * c + 10 * x + y, 100 * c + 10 * y + x], () => [rand(85, 99), rand(101, 119)], () => [100 * c + 10 * x + y, 100 * c + 10 * x + z],
        () => { const N = 100 * c + 10 * x; return [N, N, fmt(N), `${100 * c} + ${10 * x}`]; }, () => [100 * c + 10 * x, 100 * c + x], () => { const A = 100 * c + 10 * x + y, B = 100 * c + 10 * y + x; return [A, B, `${enD(10 * c + x)} et ${enU(y)}`, `${B}`]; }, () => { const A = 100 * c + z, B = 100 * (c - 1) + 90; return [A, B, `${100 * c} + ${z}`, `${c > 2 ? enC(c - 1) : enC(1)} et ${enD(9)}`]; }
      ][n - 1]();
      if (rand(0, 1)) [a, b, ga, gb] = [b, a, gb, ga];
      const aide = ga && a !== b ? 'Écris d’abord chaque nombre en chiffres dans ta tête.' : n === 5 ? 'Calcule d’abord l’addition.' : J.comparer(a, b), explique = `${J.signe(a, b)}.`;
      J.prevoir(aide, explique);
      api.consigne('Choisis le bon signe.');
      const tas = (g, v) => h('div', { class: 'nl-tas' }, h('div', { class: 'nl-tas-img', html: `<img src="${J.src('biscuit')}" alt="">`.repeat(3) }), h('b', { html: g || fmt(v) }));
      const renne = J.img('renne', { class: 'nl-renne' }), trou = h('i', { class: 'nl-trou' });
      const scene = h('div', { class: 'nl-course' }, tas(ga, a), h('div', { class: 'nl-milieu' }, renne, trou), tas(gb, b));
      api.stage.append(scene, J.choix(['&lt;', '=', '&gt;'].map((s, i) => ({ html: s, ok: i === (a < b ? 0 : a > b ? 2 : 1) })), op => {
        const st = api.essai(op.ok, { indice: aide, explique });
        if (st !== 'encore') { trou.innerHTML = a < b ? '&lt;' : a > b ? '&gt;' : '='; trou.classList.add('plein'); renne.classList.add(a < b ? 'droite' : a > b ? 'gauche' : 'saute'); }
        return st;
      }, 'nl-signes'));
    }
  });

  /* Les paquets en ordre : toucher les paquets pour les poser sur l'étagère, de gauche à droite. */
  G['nl-ranger'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-ranger',
    regles: ['Nino range ses paquets sur l’étagère, dans l’ordre.', 'Touche les paquets un par un. Pour en enlever un, touche-le sur l’étagère.'],
    tour(api) {
      const n = api.n, c = rand(2, 8), [x, y, z] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), dec = n % 2 === 0;
      const l = shuffle([
        () => [100 * x, 100 * y + 10, 100 * z + 50, 100 * x + 40], () => [100 * c + 10 * x, 100 * c + 10 * y, 100 * c + 10 * z, 100 * c], () => [100 * c + 10 * x + y, 100 * c + 10 * y + x, 100 * c + 10 * z + x, 100 * c + 10 * x + z],
        () => [100 * x + 10 * y + z, 100 * y + 10 * x + z, 100 * z + 10 * x + y, 100 * x + 10 * z + y, 10 * x + y], () => [100 * c + 10 * x + y, 100 * c + 10 * x + z, 100 * c + 10 * z + x, 100 * c + x, 100 * c + 10 * x], () => [1000, 999, 100 * x + 10 * y, 100 * x + y, 100 * y + x]
      ][n - 1]());
      const juste = [...l].sort((a, b) => (dec ? b - a : a - b));
      api.consigne(dec ? 'Range dans l’ordre décroissant, du plus grand au plus petit.' : 'Range dans l’ordre croissant, du plus petit au plus grand.');
      const aide = dec ? 'Cherche d’abord le plus grand nombre.' : 'Cherche d’abord le plus petit nombre.', explique = dec ? 'Du plus grand au plus petit, c’est l’ordre décroissant.' : 'Du plus petit au plus grand, c’est l’ordre croissant.';
      J.prevoir(aide, explique);
      const mis = []; let fini = false;
      const etagere = h('div', { class: 'nl-etagere', style: `--n:${l.length}` }), sol = h('div', { class: 'nl-sol' });
      const paquet = (v, fn) => h('button', { type: 'button', class: 'nl-paquet-num', 'aria-label': `Paquet ${v}`, onclick: fn }, J.img('cadeau'), h('b', {}, fmt(v)));
      const dessiner = marque => {
        etagere.innerHTML = ''; sol.innerHTML = '';
        l.forEach((_, i) => { if (i) etagere.append(h('span', { class: 'nl-sig', html: dec ? '&gt;' : '&lt;' })); const p = mis[i] === undefined ? h('i', { class: 'nl-place' }) : paquet(mis[i], () => { if (!fini) { mis.splice(i, 1); sound('pop'); dessiner(); } }); if (marque && mis[i] !== undefined) p.classList.add(marque === 'corrige' ? 'corrige' : mis[i] === juste[i] ? 'ok' : 'ko'); etagere.append(p); });
        l.filter(v => !mis.includes(v)).forEach(v => sol.append(paquet(v, () => { if (fini) return; mis.push(v); sound('pop'); dessiner(); if (mis.length === l.length) verifier(); })));
      };
      const verifier = () => {
        const ok = mis.every((v, i) => v === juste[i]); dessiner(true);
        fini = api.essai(ok, { indice: `${aide} Enlève les paquets mal placés.`, explique, corrige: () => { mis.splice(0, 9, ...juste); dessiner('corrige'); } }) !== 'encore';
      };
      J.prevoir('Enlève les paquets mal placés.');
      dessiner();
      api.stage.append(etagere, sol);
    }
  });

  /* Le lampion perdu : trouver entre quels poteaux il s'accroche. */
  G['nl-maisons'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'nl-maisons',
    regles: ['Dans la rue du marché, les poteaux portent des nombres.', 'Accroche chaque lampion entre les deux bons poteaux.'],
    tour(api) {
      const n = api.n, cent = [4, 5, 7].includes(n), pas = cent ? 100 : 10, L = 5;
      const de = cent ? 100 * rand(0, 5) : n === 6 ? 100 * rand(2, 8) + 70 : 100 * rand(1, 8) + 10 * rand(0, 5), k = n === 6 ? pick([2, 3]) : rand(0, L - 1), N = de + k * pas + (cent ? rand(11, 89) : rand(1, 9)), a = de + k * pas, b = a + pas;
      const aide = cent ? 'Regarde le chiffre des centaines.' : 'Compare les centaines, puis les dizaines.', explique = `${N} est compris entre ${a} et ${fmt(b)}.`;
      J.prevoir(aide, explique);
      api.consigne(`Où accroches-tu le lampion ${N} ?`);
      const lampion = v => `<span class="nl-lampion">${v}</span>`;
      const rue = h('div', { class: 'nl-rue', style: `--n:${L}` }); let fini = false;
      const places = Array.from({ length: L }, (_, i) => h('button', { type: 'button', class: 'nl-entre', 'aria-label': `Entre ${de + i * pas} et ${de + (i + 1) * pas}`, onclick: e => {
        if (fini) return;
        const b = e.currentTarget, ok = i === k, st = api.essai(ok, { indice: aide, explique, corrige: () => { places[k].innerHTML = lampion(N); places[k].classList.add('corrige'); } });
        if (ok) { b.innerHTML = lampion(N); b.classList.add('ok'); } else { b.classList.add('ko'); b.disabled = true; }
        if (st !== 'encore') { fini = true; attente.classList.add('parti'); places.forEach(p => { p.disabled = true; }); }
      } }, '?'));
      places.forEach((p, i) => rue.append(p, h('span', { class: 'nl-poteau', style: `--i:${i + 1}` }, fmt(de + (i + 1) * pas))));
      rue.prepend(h('span', { class: 'nl-poteau', style: '--i:0' }, fmt(de)));
      const attente = h('div', { class: 'nl-centre', html: lampion(N) });
      api.stage.append(attente, rue);
    }
  });

  /* Le traîneau : toucher la graduation où il doit s'arrêter. */
  G['nl-traineau'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-traineau',
    regles: ['Le traîneau glisse sur une demi-droite graduée.', 'Touche la graduation où il doit s’arrêter. Attention, on n’avance pas toujours de 1 !'],
    tour(api) {
      const n = api.n, pas = [100, 10, 1, 10, 1, 100, 10, 1][n - 1], de = pas === 100 ? 0 : pas === 10 ? 100 * rand(1, 9) : 10 * rand(11, 98);
      const ecrits = [[0, 1, 10], [0, 1, 2, 10], [0, 1, 2], [0, 10], [0, 5], [0, 1], [3, 4], [5, 6]][n - 1], k = pick([2, 3, 4, 5, 6, 7, 8, 9].filter(i => !ecrits.includes(i))), N = de + k * pas;
      const aide = `Regarde deux nombres écrits. Ici, on avance de ${pas} à chaque graduation.`, explique = `On avance de ${pas} à chaque graduation.<span data-dire=""> Le traîneau est sur ${fmt(N)}.</span>`;
      J.prevoir(aide, explique);
      api.consigne(`Arrête le traîneau sur ${fmt(N)}.`);
      const X = J.droite.x, zone = h('div', { class: 'nl-piste' });
      zone.innerHTML = J.droite({ de, pas, ecrits, extra: Array.from({ length: 11 }, (_, i) => `<g class="nl-arret" tabindex="0" role="button" aria-label="Graduation ${i}" data-k="${i}"><rect x="${X(i) - 26}" y="4" width="52" height="106" rx="10"/><circle cx="${X(i)}" cy="62" r="9"/></g>`).join('') });
      const luge = J.img('traineau', { class: 'nl-luge' }), aller = i => { luge.style.left = `${X(i) / 6.4}%`; };
      zone.append(luge); aller(0);
      let fini = false;
      const arrets = [...zone.querySelectorAll('.nl-arret')];
      arrets.forEach((g, i) => {
        const f = () => {
          if (fini || g.classList.contains('ko')) return;
          aller(i); sound('pop'); const ok = i === k; g.classList.add(ok ? 'ok' : 'ko');
          fini = api.essai(ok, { indice: aide, explique, corrige: () => { arrets[k].classList.add('ok'); api.plus(700, () => aller(k)); } }) !== 'encore';
          if (fini) zone.classList.add('jg-fige');
        };
        g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
      });
      api.stage.append(h('div', { class: 'nl-centre', html: `<span class="nl-gros">${fmt(N)}</span>` }), h('div', { class: 'jg-defile' }, zone));
    }
  });
})(window.MJ);
