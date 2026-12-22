/* Mini-jeux du chapitre 2 de CE1 « Les tables d'addition » :
   jg-amis (les amis de 10), jg-mouches (sommes à savoir par cœur), jg-bonds (nombre manquant), jg-pyramide (sommes et nombres manquants). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { D, U } = J, G = MJ.GAMES;

  /* Les œufs de perroquet : toucher deux œufs qui font 10 ensemble. */
  G['jg-amis'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 3, classe: 'jg-amis',
    regles: ['Touche deux œufs qui font 10 ensemble.', 'Ils éclosent et deux perroquets s’envolent !'],
    tour(api) {
      const paires = [4, 5, 6][api.n - 1];
      let fautes = 0, reste = paires, choisi = null, attente = false;
      api.consigne('Touche deux œufs qui font 10.');
      const pool = shuffle([[1, 9], [2, 8], [3, 7], [4, 6], [5, 5], [0, 10]]);
      const vals = shuffle(Array.from({ length: paires }, (_, i) => pool[i % 6]).flat());
      const nid = h('div', { class: 'jg-nid' });
      const calcul = h('div', { class: 'jg-question', html: '<span class="jg-vide">… + … = 10</span>' });
      vals.forEach(v => {
        const o = h('button', { class: 'jg-oeuf', 'aria-label': `Œuf ${v}` }, String(v));
        o.onclick = () => {
          if (attente || o.classList.contains('eclos')) return;
          if (choisi === o) { o.classList.remove('pris'); choisi = null; return; }
          o.classList.add('pris'); sound('pop');
          if (!choisi) { choisi = o; calcul.innerHTML = `${v} + … = 10`; return; }
          const a = choisi, va = +a.textContent; choisi = null; attente = true;
          const ok = va + v === 10;
          calcul.innerHTML = `${va} + ${v} = ${va + v}`;
          if (ok) {
            sound('good'); api.dire(`<strong>${va} et ${v}</strong> sont des amis de 10 !`);
            [a, o].forEach(x => { x.classList.remove('pris'); x.classList.add('eclos'); x.disabled = true; x.innerHTML = `<img src="${J.src('perroquet')}" alt="">`; });
            attente = false; reste--;
            if (!reste) api.plus(500, () => { if (fautes > 1) finirAvecFautes(); else api.essai(true, { explique: 'Tous les œufs ont éclos.' }); });
          } else {
            fautes++; sound('bad');
            api.dire(`${va} + ${v} = ${va + v}. Ce n’est pas 10. Avec ${va}, il faut ${10 - va}.`, 'encore');
            [a, o].forEach(x => x.classList.add('shake'));
            api.plus(700, () => { [a, o].forEach(x => x.classList.remove('shake', 'pris')); attente = false; });
          }
        };
        nid.append(o);
      });
      const finirAvecFautes = () => { api.essai(false, { indice: ' ' }); api.essai(true, { explique: 'Tous les œufs ont éclos. Relis les amis de 10 dans le carnet pour aller plus vite.' }); };
      api.stage.append(nid, calcul);
    }
  });

  /* La grenouille gourmande : toucher la mouche qui porte le bon résultat. */
  G['jg-mouches'] = (root, ctx) => {
    const aide = (a, b) => {
      const g = Math.max(a, b), p = Math.min(a, b);
      if (a === b) return `C’est un double : ${a} + ${a} = ${2 * a}.`;
      if (a + b === 10) return `${a} et ${b} sont des amis de 10.`;
      if (g - p === 1) return `Pense au double : ${p} + ${p} = ${2 * p}, et encore 1.`;
      if (g + p > 10 && g < 10) return `Passe par 10 : ${g} + ${10 - g} = 10, puis encore ${p - 10 + g}.`;
      return `Pars du plus grand : ${g} + ${p}.`;
    };
    const GENS = [
      () => { const a = rand(3, 9); return [a, a]; }, () => { const a = rand(2, 8); return [a, 10 - a]; }, () => [9, rand(3, 8)], () => { const a = rand(4, 8); return [a, a + 1]; }, () => [8, rand(3, 6)],
      () => [rand(2, 4), rand(8, 9)], () => [7, rand(4, 9)], () => [10, rand(2, 9)], () => [rand(5, 6), rand(7, 9)], () => [rand(6, 9), rand(6, 9)]
    ];
    return J.jeu(root, {
      ctx, nb: 10, classe: 'jg-mouches',
      regles: ['La grenouille a faim. Touche la mouche qui porte le bon résultat.', 'Prends ton temps : les mouches ne se sauvent pas.'],
      tour(api) {
        const [a, b] = GENS[api.n - 1](), S = a + b;
        api.consigne('Attrape le bon résultat.');
        const faux = shuffle([S - 1, S + 1, S - 2, S + 2, S + 10, Math.abs(a - b)].filter((x, i, t) => x > 0 && x !== S && t.indexOf(x) === i)).slice(0, 3);
        const mare = h('div', { class: 'jg-mare' });
        const langue = h('i', { class: 'jg-langue' });
        const gren = J.img('grenouille', { class: 'jg-gren' });
        let occupe = false;
        const mouches = shuffle([S, ...faux]).map((v, i) => h('button', { class: 'jg-mouche', 'aria-label': `Mouche ${v}`, style: `left:${[13, 38, 63, 87][i]}%;top:${[30, 18, 34, 20][i]}%;animation-delay:-${i * 1.1}s;animation-duration:${3.4 + i * .5}s`, onclick: e => toucher(e.currentTarget, v) }, J.img('mouche'), h('b', {}, String(v))));
        mare.append(h('div', { class: 'jg-calcul' }, `${a} + ${b}`), ...mouches, langue, gren);
        api.stage.append(mare);
        function toucher(m, v) {
          if (occupe) return;
          const ok = v === S;
          const st = api.essai(ok, { indice: `<span data-dire="">${a} + ${b} ne fait pas ${v}.</span> ${aide(a, b)}`, explique: `${a} + ${b} = <strong>${S}</strong>. ${ok ? '' : aide(a, b)}`, corrige: () => mouches.forEach(x => { if (x.textContent === String(S)) x.classList.add('bonne'); }) });
          if (ok) {
            const R = mare.getBoundingClientRect(), r = m.getBoundingClientRect(), g = gren.getBoundingClientRect();
            const x0 = g.left + g.width / 2 - R.left, y0 = g.top + g.height * .62 - R.top, dx = r.left + r.width / 2 - R.left - x0, dy = r.top + r.height / 2 - R.top - y0;
            m.style.animation = 'none'; m.style.left = `${x0 + dx}px`; m.style.top = `${y0 + dy}px`;
            Object.assign(langue.style, { left: `${x0}px`, top: `${y0}px`, width: `${Math.hypot(dx, dy)}px`, rotate: `${Math.atan2(dy, dx)}rad` });
            langue.classList.add('tire');
            api.plus(260, () => { m.style.transition = 'all .3s ease-in'; m.style.left = `${x0}px`; m.style.top = `${y0}px`; m.style.scale = '.2'; langue.classList.add('rentre'); });
            api.plus(620, () => m.remove());
          } else m.classList.add('fuit');
          if (st !== 'encore') { occupe = true; mouches.forEach(x => { x.disabled = true; }); }
        }
      }
    });
  };

  /* Les bonds de la grenouille : choisir de combien avancer, puis la regarder sauter. */
  G['jg-bonds'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'jg-bonds',
    regles: ['La grenouille veut atteindre le nénuphar fleuri.', 'Dis-lui de combien de pierres elle doit avancer.'],
    tour(api) {
      const n = api.n;
      const a = n <= 2 ? rand(1, 5) : rand(4, 9), t = n <= 2 ? a + rand(3, 5) : rand(Math.max(11, a + 3), Math.min(a + 9, 17)), rep = t - a;
      const forme = [0, 0, 0, 1, 0, 2, 1, 2][n - 1];
      const masque = n > 4; // à partir du 5e tour, seuls le départ, 10 et l'arrivée sont écrits
      api.consigne('De combien doit-elle avancer ?');
      const L = 11, piste = h('div', { class: 'jg-pierres' });
      const pierres = Array.from({ length: L }, (_, i) => h('div', { class: 'jg-pierre' + (a + i === t ? ' but' : '') + (a + i === 10 ? ' dix' : '') }, !masque || [a, 10, t].includes(a + i) ? String(a + i) : ''));
      const gren = J.img('grenouille', { class: 'jg-saut' });
      piste.append(...pierres, gren);
      const pos = i => { gren.style.left = `${(i + .5) * 100 / L}%`; };
      pos(0);
      const q = h('div', { class: 'jg-question', html: J.trous([`${a} + {0} = ${t}`, `{0} + ${a} = ${t}`, `${t} = ${a} + {0}`][forme]) });
      const cases = J.cases(q);
      let enCours = false;
      const aide = a < 10 && t > 10 ? `De ${a} à 10, il y a ${10 - a}. De 10 à ${t}, il y a ${t - 10}.` : `Compte les sauts de ${a} jusqu’à ${t}.`;
      const sauter = (k, puis) => { pos(0); enCours = true; for (let i = 1; i <= Math.min(k, L - 1); i++) api.plus(330 * i, () => { pos(i); gren.classList.remove('hop'); void gren.offsetWidth; gren.classList.add('hop'); sound('pop'); }); api.plus(330 * Math.min(k, L - 1) + 420, () => { enCours = false; puis(); }); };
      const pave = J.clavier(api, cases, { max: 2, valider([v]) {
        if (enCours) return 'encore';
        const k = Number(v); pave.classList.add('off');
        sauter(k, () => {
          const ok = k === rep; J.marquer(cases, [ok]);
          const st = api.essai(ok, { indice: k > 10 ? `C’est beaucoup trop loin ! ${aide}` : `<span data-dire="Elle n’arrive pas sur la bonne pierre.">Elle arrive sur ${a + k}, pas sur ${t}.</span> ${aide}`, explique: `${a} + ${rep} = ${t}. ${ok ? '' : aide}`, corrige: () => { J.corriger(cases, [rep]); sauter(rep, () => {}); } });
          if (st === 'encore') { pave.classList.remove('off'); pos(0); } else pave.fermer();
        });
        return 'encore';
      } });
      api.stage.append(piste, h('div', { class: 'jg-duo' }, q, pave));
    }
  });

  /* La pyramide du temple : chaque brique est la somme des deux briques du dessous. */
  G['jg-pyramide'] = (root, ctx) => {
    // ordre des briques : haut, milieu gauche, milieu droit, bas gauche, bas milieu, bas droit ; 1 = brique donnée
    const FORMES = [[0, 0, 0, 1, 1, 1], [0, 0, 1, 1, 1, 0], [0, 1, 1, 0, 1, 0], [1, 1, 0, 1, 0, 0], [1, 0, 1, 0, 0, 1]];
    return J.jeu(root, {
      ctx, nb: 5, classe: 'jg-pyr',
      regles: ['Chaque brique du temple est la somme des deux briques juste en dessous.', 'Trouve les nombres qui manquent.'],
      tour(api) {
        const f = FORMES[api.n - 1], m = api.n === 1 ? 5 : 8;
        const b = rand(1, m - 2), a = rand(2, 10 - b), c = rand(2, 10 - b);
        const v = [a + 2 * b + c, a + b, b + c, a, b, c];
        api.consigne('Complète la pyramide.');
        let k = 0; const att = [];
        const br = i => { if (f[i]) return `<div class="jg-brique">${v[i]}</div>`; att.push(v[i]); return `<div class="jg-brique">{${k++}}</div>`; };
        const pyr = h('div', { class: 'jg-pyramide' });
        pyr.innerHTML = J.trous(`<div>${br(0)}</div><div>${br(1)}${br(2)}</div><div>${br(3)}${br(4)}${br(5)}</div>`);
        const indices = [`Commence en bas : ${v[3]} + ${v[4]}.`, `Commence par ${v[3]} + ${v[4]}. Puis cherche ${v[4]} + … = ${v[2]}.`, `En haut, c’est ${v[1]} + ${v[2]}. En bas, cherche ${v[4]} + … = ${v[1]}.`, `Cherche ${v[3]} + … = ${v[1]}, et ${v[1]} + … = ${v[0]}.`, `Cherche … + ${v[2]} = ${v[0]}, et … + ${v[5]} = ${v[2]}.`];
        api.stage.append(h('div', { class: 'jg-duo' }, pyr, J.reponse(api, pyr, att, { max: 2, retour: { indice: indices[api.n - 1], explique: `${v[3]} + ${v[4]} = ${v[1]}, ${v[4]} + ${v[5]} = ${v[2]} et ${v[1]} + ${v[2]} = ${v[0]}.` } })));
      }
    });
  };
})(window.MJ);
