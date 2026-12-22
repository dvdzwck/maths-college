/* Mini-jeux du chapitre 3 de CE1 « L'addition en colonnes » :
   jg-aligne (aligner les chiffres), jg-temple (poser et calculer avec retenues), jg-farceur (trouver l'erreur), jg-pluie (chiffres effacés). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound, glisser } = MJ.U;
  const { U, D, C, addition } = J, G = MJ.GAMES;
  const NOMS = ['centaines', 'dizaines', 'unités'];
  const somme = n => n.reduce((a, b) => a + b, 0);

  /* Les blocs de pierre : faire glisser chaque nombre dans les bonnes colonnes. */
  G['jg-aligne'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'jg-aligne',
    regles: ['Avant de calculer, il faut bien aligner les chiffres.', 'Pousse les blocs de pierre avec les flèches : unités sous unités, dizaines sous dizaines.'],
    tour(api) {
      const n2 = () => rand(2, 8) * 10 + rand(1, 9), n3 = () => rand(1, 4) * 100 + rand(0, 8) * 10 + rand(1, 9), n1 = () => rand(2, 9);
      const n = [() => [n3(), n2()], () => [n2(), n3()], () => [n1(), n3()], () => [n3(), n1()], () => [n2(), n1(), n3()], () => [n3(), n2(), n1()]][api.n - 1]();
      api.consigne(`Aligne les nombres : ${n.join(' + ')}`);
      const pos = n.map(x => { const L = String(x).length; return L === 3 ? 0 : rand(0, 2 - L); });
      const table = h('div', { class: 'jg-blocs' }, h('div', { class: 'jg-blocs-tete', html: `<span>${C('centaines')}</span><span>${D('dizaines')}</span><span>${U('unités')}</span>` }));
      const rangs = n.map((x, i) => {
        const L = String(x).length;
        const bloc = h('div', { class: 'jg-bloc', style: `width:${L * 100 / 3}%`, html: String(x).split('').map(c => `<b>${c}</b>`).join('') });
        const placer = () => { bloc.style.left = `${pos[i] * 100 / 3}%`; g.disabled = pos[i] === 0; d.disabled = pos[i] === 3 - L; };
        const aller = s => { const p = Math.max(0, Math.min(3 - L, pos[i] + s)); if (p !== pos[i]) { pos[i] = p; sound('flip'); placer(); } };
        const g = h('button', { class: 'jg-touche', 'aria-label': `Pousser ${x} à gauche`, onclick: () => aller(-1) }, '◀'), d = h('button', { class: 'jg-touche', 'aria-label': `Pousser ${x} à droite`, onclick: () => aller(1) }, '▶');
        const rail = h('div', { class: 'jg-rail' }, bloc);
        if (L < 3) bloc.addEventListener('pointerdown', e => { // glisser le bloc avec le doigt
          e.preventDefault(); const x0 = e.clientX, p0 = pos[i], pas = rail.clientWidth / 3;
          const mv = ev => aller(p0 + Math.round((ev.clientX - x0) / pas) - pos[i]);
          const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
          addEventListener('pointermove', mv); addEventListener('pointerup', up); addEventListener('pointercancel', up);
        }); else { g.style.visibility = d.style.visibility = 'hidden'; bloc.classList.add('fixe'); }
        placer();
        const ligne = h('div', { class: 'jg-bloc-ligne' }, h('span', { class: 'jg-signe' }, i === n.length - 1 ? '+' : ''), g, rail, d);
        return { ligne, placer, bloc, L };
      });
      table.append(...rangs.map(r => r.ligne));
      const total = h('div', { class: 'jg-bloc-ligne total' }, h('span', { class: 'jg-signe' }), h('i'), h('div', { class: 'jg-rail' }), h('i'));
      table.append(total);
      const verif = h('button', { class: 'btn', onclick() {
        const bons = rangs.map((r, i) => pos[i] === 3 - r.L), ok = bons.every(Boolean), k = bons.indexOf(false);
        const st = api.essai(ok, { indice: k >= 0 ? `Regarde ${n[k]} : le ${n[k] % 10} est le chiffre des ${U('unités')}. Où doit-il aller ?` : '', explique: `Tout est aligné : ${n.join(' + ')} = <strong>${somme(n)}</strong>.`, corrige: () => rangs.forEach((r, i) => { pos[i] = 3 - r.L; r.placer(); }) });
        if (st === 'encore') return;
        verif.disabled = true; table.classList.add('fini'); table.querySelectorAll('button').forEach(b => { b.disabled = true; });
        total.querySelector('.jg-rail').innerHTML = `<div class="jg-bloc resultat" style="width:100%">${J.chiffres(somme(n), 3).map(c => `<b>${c}</b>`).join('')}</div>`;
      } }, 'C’est aligné !');
      api.stage.append(table, h('div', { class: 'jg-choix' }, verif));
    }
  });

  /* Le temple de l'éléphant : chaque addition juste ajoute un étage au temple. */
  G['jg-temple'] = (root, ctx) => {
    let etages = 0;
    const T = (g, r) => J.tirage(g, r); // défini avec le contenu du chapitre 3 (js/content/ce1-ch03.js)
    const GENS = [
      () => T(() => [rand(121, 560), rand(21, 78)], [0, 0]), () => T(() => [rand(23, 68), rand(14, 59)], [0, 1]), () => T(() => [rand(140, 490), rand(41, 380)], [1, 0]),
      () => T(() => [rand(140, 490), rand(41, 380)], [1, 1]), () => T(() => [rand(12, 60), rand(11, 40), rand(4, 29)], [0, 1]), () => T(() => [rand(112, 380), rand(25, 190), rand(5, 90)], [1, 2])
    ];
    const temple = k => `<svg viewBox="0 0 220 230" role="img" aria-label="Temple : ${k} étages construits"><rect x="0" y="206" width="220" height="24" fill="#6fae3c"/>${
      Array.from({ length: 6 }, (_, i) => { const w = 200 - i * 28, y = 206 - (i + 1) * 28, x = 110 - w / 2; return `<g class="${i === k - 1 ? 'jg-tombe' : ''}" ${i < k ? '' : 'opacity=".16"'}><rect x="${x}" y="${y}" width="${w}" height="28" fill="${i % 2 ? '#e6c583' : '#d9b36c'}" stroke="#3b2a1a" stroke-width="3"/><path d="M${x + 4} ${y + 23} h${w - 8}" stroke="#a98343" stroke-width="5"/>${i === 0 ? `<rect x="96" y="${y + 3}" width="28" height="25" rx="10" fill="#3b2a1a"/>` : ''}</g>`; }).join('')}${k === 6 ? `<image href="${J.src('perroquet')}" x="90" y="2" width="38" height="38"/>` : ''}</svg>`;
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-temple',
      regles: ['Aide l’éléphant à construire le temple : une addition juste, un étage de plus.', 'Commence par les unités. Touche un rond rouge pour écrire une retenue.'],
      tour(api) {
        if (api.n === 1) etages = 0;
        const n = GENS[api.n - 1](), S = somme(n), ch = String(S).split('').map(Number), L = ch.length, ret = J.retenues(n).slice(3 - L);
        api.consigne('Calcule. N’oublie pas les retenues !');
        const zone = h('div', { class: 'jg-pose' });
        zone.innerHTML = J.trous(addition(n, { retenues: ch.map((_, i) => i < L - 1 ? `<button type="button" class="jg-rond" data-col="${i}" aria-label="Retenue des ${NOMS[i + 3 - L]}"></button>` : ''), resultat: ch.map((_, i) => `{${L - 1 - i}}`) }));
        const cases = J.cases(zone), ronds = [...zone.querySelectorAll('.jg-rond')];
        cases.forEach(c => { c.dataset.max = 1; });
        ronds.forEach(r => { r.onclick = () => { r.textContent = { '': '1', 1: '2', 2: '' }[r.textContent]; sound('pop'); }; });
        const att = ch.slice().reverse();
        const vue = h('div', { class: 'jg-chantier' }); const montrer = () => { vue.innerHTML = temple(etages) + `<img src="${J.src('elephant')}" alt="">`; };
        montrer();
        const pave = J.clavier(api, cases, { avance: true, valider(v) {
          const bons = v.map((x, i) => Number(x) === att[i]); J.marquer(cases, bons);
          const k = bons.indexOf(false), col = 2 - k, r = J.retenues(n)[col];
          const oubli = k > 0 && r && (Number(v[k]) + r) % 10 === att[k];
          const st = api.essai(k < 0, {
            indice: k < 0 ? '' : oubli ? `Tu as oublié la retenue dans la colonne des ${NOMS[col]}.` : `Recommence la colonne des ${NOMS[col]}.${k ? ' As-tu compté la retenue ?' : ''}`,
            explique: `${J.raconter(n)} Le résultat est <strong>${S}</strong>.`,
            corrige: () => { J.corriger(cases, att); ronds.forEach((x, i) => { x.textContent = ret[i] || ''; }); }
          });
          if (st !== 'encore') { ronds.forEach(x => { x.disabled = true; }); if (st === 'juste') { etages++; montrer(); } }
          return st;
        } });
        api.stage.append(h('div', { class: 'jg-trio' }, vue, zone, pave));
      }
    });
  };

  /* Une addition du singe : type 'ok', ou la sorte d'erreur. faute : colonne fausse (0, 1, 2), ou -1. */
  J.erreurDuSinge = type => J.tirer(`farceur/${type}`, 6, () => {
    const n = J.tirage(() => [rand(120, 480), rand(120, 390)], { ok: pick([[0, 1], [1, 0], [0, 0]]), oubliD: [0, 1], oubliC: [1, 0], unite: [0, pick([0, 1])], dizaine: [0, 0] }[type]);
    const bon = String(somme(n)).split('').map(Number), ecrit = bon.slice(), r = J.retenues(n), faute = { ok: -1, oubliD: 1, oubliC: 0, unite: 2, dizaine: 1 }[type];
    if (faute >= 0) ecrit[faute] = (bon[faute] + (type.startsWith('oubli') ? 9 : pick([1, 9]))) % 10;
    return { n, bon, ecrit, faute, r };
  });

  /* Le singe farceur : l'addition est-elle juste ? Sinon, toucher la colonne où se cache l'erreur. */
  G['jg-farceur'] = (root, ctx) => {
    let plan = [];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'jg-farceur',
      regles: ['Le singe a fait des additions, mais il fait parfois des erreurs.', 'Si tout est juste, dis-le. Sinon, touche la colonne qui est fausse.'],
      tour(api) {
        if (api.n === 1) plan = shuffle(['ok', 'ok', 'ok', 'oubliD', 'oubliD', 'oubliC', 'unite', 'dizaine']);
        const type = plan[api.n - 1];
        const { n, bon, ecrit, faute, r } = J.erreurDuSinge(type);
        api.consigne('Le singe a-t-il raison ?');
        const zone = h('div', { class: 'jg-pose jg-loupe', html: addition(n, { retenues: type.startsWith('oubli') ? [] : r.map(x => x || ''), resultat: ecrit }) });
        const cells = k => zone.querySelectorAll(`td[data-col="${k}"]`);
        const boutons = NOMS.map((nom, k) => h('button', { class: `jg-carte jg-col-${'cdu'[k]}`, onclick: () => repondre(k), onpointerenter: () => cells(k).forEach(c => c.classList.add('vise')), onpointerleave: () => cells(k).forEach(c => c.classList.remove('vise')) }, `Erreur dans les ${nom}`));
        const juste = h('button', { class: 'jg-carte jg-toutbon', onclick: () => repondre(-1) }, 'Tout est juste');
        zone.addEventListener('click', e => { const c = e.target.closest('td[data-col]'); if (c && !juste.disabled) repondre(+c.dataset.col); });
        function repondre(k) {
          const ok = k === faute;
          const st = api.essai(ok, {
            indice: k === -1 ? 'Il y a une erreur. Refais le calcul, colonne par colonne.' : faute === -1 ? 'Cette colonne est juste. Vérifie les autres.' : `La colonne des ${NOMS[k]} est juste. Cherche ailleurs.`,
            explique: faute === -1 ? `Le singe a bien calculé. ${J.raconter(n)}` : `${type.startsWith('oubli') ? 'Le singe a oublié la retenue.' : `Le singe s’est trompé dans les ${NOMS[faute]}.`} ${J.raconter(n)} Le bon résultat est <strong>${somme(n)}</strong>.`
          });
          if (st === 'encore') return;
          [...boutons, juste].forEach(b => { b.disabled = true; });
          if (faute >= 0) { boutons[faute].classList.add('ok'); const c = zone.querySelector(`.jg-res td[data-col="${faute}"]`); c.innerHTML = `<s>${ecrit[faute]}</s> ${bon[faute]}`; c.classList.add('repare'); } else juste.classList.add('ok');
        }
        api.stage.append(h('div', { class: 'jg-duo' }, h('div', { class: 'jg-ardoise' }, J.img('singe-tete'), zone), h('div', { class: 'jg-choix' }, juste, ...boutons)));
      }
    });
  };

  /* La pluie a effacé des chiffres : poser les bonnes pierres dans les flaques. */
  G['jg-pluie'] = (root, ctx) => {
    const GENS = [
      [() => [rand(21, 58), rand(21, 41)], [0, 0], 2], [() => [rand(120, 480), rand(120, 390)], [0, 0], 2], [() => [rand(23, 58), rand(14, 38)], [0, 1], 2],
      [() => [rand(120, 480), rand(120, 390)], [0, 1], 2], [() => [rand(120, 480), rand(120, 390)], [1, 0], 3], [() => [rand(120, 480), rand(120, 390)], [1, 1], 3]
    ];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-pluie',
      regles: ['La pluie a effacé des chiffres.', 'Touche une flaque, puis la pierre qui va dedans. Tu peux aussi faire glisser la pierre.'],
      tour(api) {
        const [gen, ret, nbT] = GENS[api.n - 1], n = J.tirage(gen, ret), S = somme(n), L = String(S).length;
        api.consigne('Retrouve les chiffres effacés.');
        const lignes = [...n, S].map(x => J.chiffres(x, L));
        const cols = shuffle([...Array(L).keys()]).slice(0, nbT).sort((a, b) => b - a), att = [];
        cols.forEach((c, i) => { const k = pick([0, 1, 2].filter(q => lignes[q][c] !== ' ')); att.push(+lignes[k][c]); lignes[k][c] = `{${i}}`; });
        const zone = h('div', { class: 'jg-pose' });
        zone.innerHTML = J.trous(addition(n, { colonnes: L, chiffres: lignes.slice(0, 2), resultat: lignes[2] }));
        const cases = J.cases(zone); cases.forEach(c => { c.valeur = ''; c.classList.add('jg-flaque'); });
        let actif = cases[0], ferme = false;
        const activer = c => { actif = c; cases.forEach(x => x.classList.toggle('actif', x === c)); };
        activer(cases[0]);
        const autres = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => !att.includes(x))).slice(0, 6 - new Set(att).size);
        const poser = (c, v) => { if (ferme) return; c.classList.remove('ko', 'ok'); J.ecrire(c, String(v)); sound('pop'); const s = cases.find(x => !x.valeur); activer(s || c); };
        cases.forEach(c => c.addEventListener('click', () => activer(c)));
        const pierres = h('div', { class: 'jg-choix' }, [...new Set(att), ...autres].sort((a, b) => a - b).map(v => { const p = h('div', { class: 'jg-pierre-chiffre', role: 'button', tabindex: 0, 'aria-label': `Pierre ${v}` }, String(v)); glisser(p, { cibles: () => cases, poser: c => poser(c, v), toucher: () => poser(actif, v) }); return p; }));
        const ok = h('button', { class: 'btn', onclick() {
          const vide = cases.find(c => !c.valeur); if (vide) { activer(vide); api.dire('Il reste une flaque vide.'); return; }
          const bons = cases.map((c, i) => +c.valeur === att[i]); J.marquer(cases, bons);
          const k = bons.indexOf(false), col = k < 0 ? 0 : cols[k] + 3 - L;
          const st = api.essai(k < 0, { indice: `Regarde la colonne des ${NOMS[col]}. ${col < 2 && J.retenues(n)[col] ? 'Il y a une retenue !' : 'Combien faut-il ajouter ?'}`, explique: J.raconter(n), corrige: () => J.corriger(cases, att) });
          if (st !== 'encore') { ferme = true; ok.disabled = true; pierres.classList.add('off'); }
        } }, 'Vérifier');
        api.stage.append(h('div', { class: 'jg-ciel' }, J.img('pluie'), J.img('pluie'), J.img('pluie')), zone, pierres, h('div', { class: 'jg-choix' }, ok));
      }
    });
  };
})(window.MJ);
