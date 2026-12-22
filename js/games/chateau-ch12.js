/* Mini-jeux du chapitre 12 de CE1 « La soustraction en colonnes » (par compensation) :
   cf-pont (poser et calculer), cf-torches (voir où il faut une retenue), cf-verifie (vérifier avec une addition), cf-brule (chiffres effacés). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { soustraction, prets, tirageMoins, raconterMoins, colonnesDe, montrerPrets } = J, G = MJ.GAMES;
  const NOMS = ['centaines', 'dizaines', 'unités'], O = '#2b2a33';
  const trois = () => [rand(210, 980), rand(105, 760)], deux = () => [rand(31, 95), rand(12, 78)], mixte = () => [rand(210, 980), rand(21, 98)], zero = () => [100 * rand(3, 9) + rand(1, 7), rand(105, 760)];

  /* Le pont-levis : chaque soustraction juste fait descendre le pont d'un cran. */
  G['cf-pont'] = (root, ctx) => {
    let crans = 0;
    const GENS = [[trois, [0, 0]], [deux, [0, 1]], [trois, [0, 1]], [trois, [1, 0]], [trois, [1, 1]], [zero, [1, 1]]];
    const pont = k => { const a = (6 - k) * 13; return `<svg viewBox="0 0 240 230" role="img" aria-label="Le pont-levis a descendu de ${k} crans sur 6"><rect width="240" height="230" fill="#cfe6f5"/><path d="M0 178 H240 V230 H0 Z" fill="#5aa9cf"/><path d="M0 172 h44 v58 h-44 z" fill="#6fae3c"/><path d="M140 40 h100 v190 h-100 z M140 40 v-16 h20 v16 h20 v-16 h20 v16 h20 v-16 h20 v16" fill="#b9c0cc" stroke="${O}" stroke-width="3"/><path d="M154 172 v-62 a30 30 0 0 1 60 0 v62 z" fill="#4a3728" stroke="${O}" stroke-width="3"/>
      <g class="cf-tablier" style="transform:rotate(${a}deg)"><rect x="44" y="166" width="108" height="11" fill="#a56a30" stroke="${O}" stroke-width="3"/></g><circle cx="152" cy="172" r="6" fill="${O}"/>${k === 6 ? `<image href="${J.src('zoe-chevaliere')}" x="62" y="76" width="58" height="94"/>` : `<image href="${J.src('zoe-chevaliere')}" x="0" y="100" width="46" height="76"/>`}</svg>`; };
    return J.jeu(root, {
      ctx, nb: 6, classe: 'cf-pont',
      regles: ['Aide Zoé à entrer dans le château. Une soustraction juste, et le pont-levis descend !', 'Commence par les unités. Quand le chiffre du haut est trop petit, touche le rond rouge pour écrire la retenue.'],
      tour(api) {
        if (api.n === 1) crans = 0;
        const [gen, ret] = GENS[api.n - 1], [a, b] = tirageMoins(gen, ret), L = String(a - b).length, att = String(a - b).split('').map(Number).reverse(), bon = prets(a, b), mis = [false, false, false];
        const explique = raconterMoins(a, b);
        J.prevoir(explique, ...[1, 2].map(k => `Tu as oublié le +1 dans la colonne des ${NOMS[k - 1]}.`), ...NOMS.map(x => `Recommence la colonne des ${x}.`), 'Fais toujours le chiffre du haut moins le chiffre du bas.');
        api.consigne('Calcule. N’oublie pas les retenues !');
        const zone = h('div', { class: 'jg-pose' });
        zone.innerHTML = J.trous(soustraction(a, b, { resultat: [0, 1, 2].map(k => (k >= 3 - L ? `{${2 - k}}` : '')), dix: k => (k > (a > 99 ? 0 : 1) ? `<button type="button" class="jg-rond cf-rond" data-k="${k}" aria-label="Retenue : 10 de plus dans les ${NOMS[k]}"></button>` : '') }));
        const cases = J.cases(zone), ronds = [...zone.querySelectorAll('.cf-rond')], maj = () => { montrerPrets(zone, mis); ronds.forEach(r => { const on = mis[+r.dataset.k]; r.classList.toggle('mis', on); r.setAttribute('aria-pressed', on); }); };
        cases.forEach(c => { c.dataset.max = 1; });
        ronds.forEach(r => { r.onclick = () => { const k = +r.dataset.k; mis[k] = !mis[k]; sound('pop'); maj(); }; });
        const vue = h('div', { class: 'cf-vue', html: pont(crans) });
        const pave = J.clavier(api, cases, { avance: true, valider(v) {
          const bons = v.map((x, i) => Number(x) === att[i]); J.marquer(cases, bons);
          const i = bons.indexOf(false), k = 2 - i, d = [Math.floor(a / 100), Math.floor(a / 10) % 10, a % 10][k], e = [Math.floor(b / 100), Math.floor(b / 10) % 10, b % 10][k];
          const oubli = i > 0 && bon[k + 1] && Number(v[i]) === (att[i] + 1) % 10, envers = Number(v[i]) === e - d;
          const st = api.essai(i < 0, { indice: i < 0 ? '' : oubli ? `Tu as oublié le +1 dans la colonne des ${NOMS[k]}.` : envers ? 'Fais toujours le chiffre du haut moins le chiffre du bas.' : `Recommence la colonne des ${NOMS[k]}.`, explique, corrige: () => J.corriger(cases, att) });
          if (st !== 'encore') { ronds.forEach(r => { r.disabled = true; r.hidden = true; }); bon.forEach((x, j) => { mis[j] = x; }); maj(); if (st === 'juste') { crans++; vue.innerHTML = pont(crans); vue.firstChild.classList.add('cf-descend'); sound('boom'); } }
          return st;
        } });
        api.stage.append(h('div', { class: 'jg-trio' }, vue, zone, pave));
      }
    });
  };

  /* Les torches du couloir : allumer la torche des colonnes où il faut une retenue. */
  G['cf-torches'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cf-torches',
    regles: ['Avant de calculer, cherche où il faut une retenue.', 'Allume la torche quand le chiffre du haut est trop petit. S’il n’y a pas de retenue, n’allume rien.'],
    tour(api) {
      const n = api.n, piege = () => { const d = rand(3, 8), u = rand(1, 5); return [100 * rand(5, 9) + 10 * d + u, 100 * rand(1, 3) + 10 * d + rand(u + 1, 9)]; }; // mêmes dizaines : la retenue des unités en demande une autre
      const [a, b] = [() => tirageMoins(trois, [0, 1]), () => tirageMoins(trois, [0, 0]), () => tirageMoins(trois, [1, 0]), () => tirageMoins(mixte, [1, 1]), () => tirageMoins(trois, pick([[0, 0], [0, 1]])), piege, () => tirageMoins(zero, [1, 1])][n - 1]();
      const bon = prets(a, b), mis = [false, false, false], ch = x => [Math.floor(x / 100), Math.floor(x / 10) % 10, x % 10], A = ch(a), B = ch(b);
      const dit = k => { const c = B[k] + (bon[k + 1] ? 1 : 0); return `${k === 2 ? 'Unités' : 'Dizaines'} : ${A[k]} − ${c}, c’est ${bon[k] ? 'impossible' : 'possible'}.`; };
      const aide = 'Commence par les unités. Le chiffre du haut est-il assez grand ?', aide2 = 'N’oublie pas le +1 en bas, dans la colonne des dizaines.', explique = `${dit(2)} ${dit(1)}`;
      J.prevoir(aide, aide2, explique);
      api.consigne('Où faut-il une retenue ?');
      const zone = h('div', { class: 'cf-mur' });
      let fini = false;
      const torche = k => { const e = h('button', { type: 'button', class: 'cf-torche', 'aria-pressed': 'false', 'aria-label': `Torche des ${NOMS[k]}`, onclick: () => { if (fini) return; mis[k] = !mis[k]; sound(mis[k] ? 'flip' : 'pop'); maj(); } }, J.img('flamme'), h('i'), h('b', { class: `jg-col-${'cdu'[k]}` }, NOMS[k])); return e; };
      const torches = [1, 2].map(torche), pose = h('div', { html: soustraction(a, b) });
      const maj = () => torches.forEach((t, i) => { t.classList.toggle('feu', mis[i + 1]); t.setAttribute('aria-pressed', mis[i + 1]); });
      const ok = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const juste = mis[1] === bon[1] && mis[2] === bon[2];
        fini = api.essai(juste, { indice: mis[2] === bon[2] && bon[2] ? aide2 : aide, explique }) !== 'encore';
        if (fini) { bon.forEach((x, k) => { mis[k] = x; }); maj(); montrerPrets(pose, bon); ok.disabled = true; pose.classList.add('jg-pop'); torches.forEach(t => { t.disabled = true; }); }
      } }, 'J’ai fini');
      zone.append(h('div', { class: 'cf-rang' }, torches), pose);
      api.stage.append(zone, h('div', { class: 'jg-choix' }, ok));
    }
  });

  /* Filou a-t-il raison ? Refaire l'addition, puis comparer avec le nombre du départ. */
  G['cf-verifie'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'cf-verifie',
    regles: ['Le dragon Filou a calculé des soustractions.', 'Vérifie avec une addition, puis dis s’il a raison.'],
    tour(api) {
      const n = api.n, vrai = [false, true, false, true, false, true][(n + rand(0, 1)) % 6], [a, b] = tirageMoins(n < 3 ? deux : () => [rand(210, 880), rand(105, 700)], [[0, 1], [0, 1], [0, 0], [0, 1], [1, 0], [0, 1]][n - 1]), r = a - b;
      const f = vrai ? r : [r + 10, r + 10, r + 100, r + 10, r + 100, r + 10][n - 1], s = f + b, haut = n < 3 ? 2 : 3; // l'oubli du +1 donne une dizaine ou une centaine de trop
      const suite = 'L’addition est juste. Maintenant, compare avec le nombre du départ.', aide = `Filou est parti de ${a}. L’addition donne ${s}.`, explique = vrai ? `On retrouve ${a}, le nombre du départ. Filou a raison.` : `On trouve ${s}, et pas ${a}. Le bon résultat est ${r}.`;
      const refaire = 'Refais l’addition. Commence par les unités, et pense à la retenue.';
      J.prevoir(suite, aide, explique, refaire, 'Filou a-t-il raison ?');
      api.consigne(`Filou a trouvé ${a} − ${b} = ${f}. Vérifie !`);
      const S = String(s), att = S.split('').map(Number).reverse();
      const zone = h('div', { class: 'cf-deux' }, h('div', { class: 'cf-bulle' }, J.img('filou'), h('div', { html: soustraction(a, b, { resultat: colonnesDe(f) }) })), h('div', { html: J.trous(J.addition([f, b], { colonnes: Math.max(haut, S.length), resultat: Array.from({ length: Math.max(haut, S.length) }, (_, k, L = Math.max(haut, S.length)) => (k >= L - S.length ? `{${L - 1 - k}}` : '')) })) }));
      const cases = J.cases(zone); cases.forEach(c => { c.dataset.max = 1; });
      const bas = h('div', { class: 'cf-bas' });
      const juger = () => {
        api.consigne('Filou a-t-il raison ?'); api.dire(suite); zone.querySelectorAll('.cf-bulle [data-col]').forEach(c => { if (c.closest('tr').previousElementSibling === null) c.classList.add('cf-vise'); });
        bas.innerHTML = '';
        bas.append(J.choix([{ html: 'Oui, il a raison', ok: vrai }, { html: 'Non, il s’est trompé', ok: !vrai }], op => api.essai(op.ok, { indice: aide, explique })));
      };
      const pave = J.clavier(api, cases, { avance: true, valider(v) {
        const bons = v.map((x, i) => Number(x) === att[i]); J.marquer(cases, bons);
        if (bons.every(Boolean)) { sound('pop'); setTimeout(juger, 0); return 'juste'; }
        return api.essai(false, { indice: refaire, explique, corrige: () => J.corriger(cases, att) });
      } });
      bas.append(pave);
      api.stage.append(h('div', { class: 'jg-duo' }, zone, bas));
    }
  });

  /* Le parchemin brûlé : retrouver les chiffres que Filou a brûlés. */
  G['cf-brule'] = (root, ctx) => {
    const GENS = [[deux, [0, 0], 2], [trois, [0, 0], 2], [trois, [0, 0], 3], [deux, [0, 1], 2], [trois, [0, 1], 2], [trois, [1, 0], 3]];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'cf-brule',
      regles: ['Filou a éternué, et le parchemin a brûlé !', 'Retrouve les chiffres qui manquent. Commence par les unités.'],
      tour(api) {
        const [gen, ret, nb] = GENS[api.n - 1], [a, b] = tirageMoins(gen, ret), p = prets(a, b), L = [a, b, a - b].map(colonnesDe), explique = raconterMoins(a, b);
        J.prevoir(explique, ...NOMS.map(x => `Regarde la colonne des ${x}. Pense à une addition pour t’aider.`));
        api.consigne('Retrouve les chiffres brûlés.');
        const cols = shuffle(a > 99 ? [0, 1, 2] : [1, 2]).slice(0, nb).sort((x, y) => y - x), att = [];
        cols.forEach((c, i) => { const l = pick([0, 1, 2].filter(k => L[k][c] !== '')); att.push(+L[l][c]); L[l][c] = `{${i}}`; });
        const zone = h('div', { class: 'cf-parchemin', html: J.trous(soustraction(a, b, { prets: p, haut: L[0], bas: L[1], resultat: L[2] })) }), cases = J.cases(zone);
        cases.forEach(c => { c.dataset.max = 1; c.classList.add('cf-trou-feu'); });
        const pave = J.clavier(api, cases, { avance: true, valider(v) {
          const bons = v.map((x, i) => Number(x) === att[i]); J.marquer(cases, bons);
          const i = bons.indexOf(false);
          return api.essai(i < 0, { indice: i < 0 ? '' : `Regarde la colonne des ${NOMS[cols[i]]}. Pense à une addition pour t’aider.`, explique, corrige: () => J.corriger(cases, att) });
        } });
        api.stage.append(h('div', { class: 'jg-duo' }, h('div', { class: 'jg-ardoise' }, J.img('filou'), zone), pave));
      }
    });
  };
})(window.MJ);
