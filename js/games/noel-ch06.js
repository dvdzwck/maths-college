/* Mini-jeux du chapitre 6 de CE1 « Les nombres jusqu'à 1 000 » :
   nl-lettre (chiffres et lettres), nl-cartons (composer un nombre), nl-train (suite des nombres), nl-cadenas (devinettes sur les chiffres). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { U, D, C, mots, fmt, dec, enD, enU } = J, G = MJ.GAMES;

  /* La boîte aux lettres : la lettre porte un nombre en lettres (ou en chiffres), les boîtes l'autre écriture. */
  G['nl-lettre'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'nl-lettre',
    regles: ['Nino distribue le courrier.', 'Chaque lettre porte un nombre. Touche la boîte qui porte le même nombre.'],
    tour(api) {
      const n = api.n, c = rand(2, 9), enMots = n % 2 === 1;
      let N, faux;
      if (n <= 2) { const x = rand(2, 6); N = 100 * c + pick([x, 10 * x]); faux = [100 * c + x, 100 * c + 10 * x, 100 * x + c, 100 * x + 10 * c]; }
      else if (n <= 4) { const [x, y] = shuffle([2, 3, 4, 5, 6]); N = 100 * c + 10 * x + y; faux = [100 * c + 10 * y + x, 100 * x + 10 * c + y, 100 * c + 10 * x + (y === 6 ? 1 : y + 1)]; }
      else if (n === 8) { N = 1000; faux = [100, 900, 999]; }
      else { const v = rand(2, 6), t = pick([60, 80]); N = 100 * c + t + 10 + v; faux = [100 * c + t + v, 100 * c + (t === 60 ? 80 : 60) + 10 + v, 100 * c + 10 + v]; }
      const options = shuffle([N, ...shuffle([...new Set(faux)].filter(x => x !== N)).slice(0, 3)]);
      const aide = n <= 2 ? 'Regarde bien la place du zéro.' : n <= 4 ? 'Lis d’abord les centaines, puis le nombre qui reste.' : n === 8 ? 'C’est 10 centaines.' : 'Soixante-dix, c’est 60 et 10. Quatre-vingt-dix, c’est 80 et 10.';
      const explique = `<span data-dire="">${fmt(N)} : </span>${mots(N)}.`;
      J.prevoir(aide, explique);
      api.consigne('Dans quelle boîte va cette lettre ?');
      const lettre = h('div', { class: 'nl-enveloppe', html: `<b>${enMots ? mots(N) : fmt(N)}</b>` });
      const boites = J.choix(options.map(v => ({ html: `<img src="${J.src('boite')}" alt=""><b>${enMots ? fmt(v) : mots(v)}</b>`, ok: v === N })), (op, b) => {
        const st = api.essai(op.ok, { indice: aide, explique });
        if (op.ok) { const a = lettre.getBoundingClientRect(), z = b.getBoundingClientRect(); lettre.style.transform = `translate(${z.left + z.width / 2 - a.left - a.width / 2}px, ${z.top + 40 - a.top - a.height / 2}px) scale(.15)`; lettre.classList.add('part'); }
        return st;
      }, 'nl-boites');
      api.stage.append(h('div', { class: 'nl-centre' }, lettre), boites);
    }
  });

  /* Les cartons du lutin : un carton par rang, superposés comme dans le cours. */
  G['nl-cartons'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-cartons',
    regles: ['Nino fabrique des nombres avec des cartons.', 'Choisis les bons cartons, puis touche « Vérifier ». Parfois, un rang reste vide.'],
    tour(api) {
      const n = api.n, [c, d, u] = shuffle([2, 3, 4, 5, 6, 7, 8, 9]);
      const ch = n === 3 ? [c, 0, u] : n === 5 ? [c, d, 0] : [c, d, u], N = 100 * ch[0] + 10 * ch[1] + ch[2];
      const cible = [fmt(N), mots(N), mots(N), `${enU(ch[2])}, ${J.enC(ch[0])} et ${enD(ch[1])}`, enD(N / 10), `${enD(10 * c + d)} et ${enU(u)}`][n - 1];
      const aide = ['Regarde la place de chaque chiffre.', 'Écoute le nombre : combien de centaines entends-tu ?', 'Il n’y a pas de dizaine seule : un rang reste vide.', 'Attention, les unités sont écrites en premier.', '10 dizaines, c’est une centaine.', '10 dizaines, c’est une centaine.'][n - 1];
      const explique = `${N} = ${ch.map((x, i) => x * [100, 10, 1][i]).filter(Boolean).join(' + ')}.`;
      J.prevoir(aide, explique);
      api.consigne(n === 1 ? 'Fabrique ce nombre avec les cartons.' : `Fabrique : <span class="nl-cible">${cible}</span>`);
      const pris = [0, 0, 0], pile = h('div', { class: 'nl-pile' });
      const montrer = () => { pile.innerHTML = pris.map((v, i) => (v ? `<span class="nl-carton r${i}">${v * [100, 10, 1][i]}</span>` : '')).join('') || '<i>Tes cartons</i>'; };
      const rangs = [0, 1, 2].map(i => {
        const autres = [...new Set([c, d, u].filter(x => x !== ch[i]))], reste = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== ch[i] && !autres.includes(x)));
        const l = [...(ch[i] ? [ch[i]] : []), ...autres, ...reste].slice(0, 5).sort((a, b) => a - b);
        const r = h('div', { class: 'nl-rang' });
        l.forEach(v => r.append(h('button', { type: 'button', class: `nl-carton r${i}`, onclick: e => {
          if (fini) return;
          sound('pop'); pris[i] = pris[i] === v ? 0 : v; [...r.children].forEach(b => b.classList.toggle('pris', b === e.currentTarget && !!pris[i])); montrer();
        } }, String(v * [100, 10, 1][i]))));
        return r;
      });
      let fini = false;
      const valider = h('button', { class: 'btn', onclick: () => {
        if (fini || !pris.some(Boolean)) return;
        const ok = pris.every((v, i) => v === ch[i]);
        fini = api.essai(ok, { indice: aide, explique, corrige: () => { ch.forEach((v, i) => { pris[i] = v; }); montrer(); pile.classList.add('corrige'); } }) !== 'encore';
        if (ok) pile.classList.add('ok');
        if (fini) valider.disabled = true;
      } }, 'Vérifier');
      montrer();
      api.stage.append(h('div', { class: 'nl-atelier' }, h('div', { class: 'nl-centre' }, n === 1 ? h('div', { class: 'nl-gros' }, cible) : '', pile, valider), h('div', { class: 'nl-rangs' }, ...rangs)));
    }
  });

  /* Le petit train : compléter la suite écrite sur les wagons. */
  G['nl-train'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'nl-train',
    regles: ['Les wagons du petit train portent des nombres qui se suivent.', 'Écris les nombres effacés par la neige.'],
    tour(api) {
      const n = api.n, c = rand(2, 8), d = rand(1, 8);
      const [de, pas, trous] = [
        [100 * c + 10 * d + 7, 1, [2, 3]], [100 * c + 97, 1, [1, 3]], [100 * c + 10 * d + 3, -1, [3, 4]], [100 * c + 2, -1, [2, 4]], [100 * c + 60, 10, [2, 4, 5]], [100 * (d % 4 + 1), 100, [1, 3, 5]], [995, 1, [1, 4, 5]]][n - 1];
      const suite = Array.from({ length: 6 }, (_, i) => de + i * pas), att = trous.map(i => suite[i]);
      const aide = [`Après 9 unités, on change de dizaine.`, 'Après 99, on change de centaine.', 'Attention, le train recule : 1 de moins à chaque wagon.', 'Attention, le train recule : 1 de moins à chaque wagon.', 'On avance de 10 à chaque wagon.', 'On avance de 100 à chaque wagon.', 'Après 999, il y a mille.'][n - 1];
      const explique = [`Après ${suite[2]}, il y a ${suite[3]}.`, `Après ${100 * c + 99}, il y a ${100 * c + 100}.`, `Juste avant ${suite[3]}, il y a ${suite[4]}.`, `Juste avant ${100 * c}, il y a ${100 * c - 1}.`, `On avance de 10 : après ${100 * c + 90}, il y a ${100 * c + 100}.`, 'On avance de 100 à chaque wagon.', 'Après 999, il y a 1&nbsp;000. On lit mille.'][n - 1];
      J.prevoir(aide, explique);
      api.consigne(pas < 0 ? 'Le train recule ! Complète les wagons.' : 'Complète les wagons.');
      let k = 0;
      const train = h('div', { class: 'nl-convoi', html: `<img src="${J.src('locomotive')}" alt="">${J.trous(suite.map((v, i) => `<span class="nl-wagon">${trous.includes(i) ? `{${k++}}` : `<b>${fmt(v)}</b>`}</span>`).join(''))}` });
      api.stage.append(train, J.reponse(api, train, att, { max: 4, retour: v => {
        if (v.every((x, i) => x === att[i])) api.plus(300, () => train.classList.add('roule'));
        return { indice: aide, explique };
      } }));
    }
  });

  /* Le cadenas du coffre : trois roues et une devinette. */
  G['nl-cadenas'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'nl-cadenas',
    regles: ['Le coffre de Nino est fermé par un cadenas à trois chiffres.', 'Lis la devinette, tourne les roues, puis ouvre le coffre.'],
    tour(api) {
      const n = api.n, [a, b, c] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const [N, dit, aide, exp] = [
        () => [100 * a + 10 * b + c, [`Mon chiffre des centaines est ${a}.`, `Mon chiffre des unités est ${c}.`, `Mon chiffre des dizaines est ${b}.`], 'Attention à l’ordre des chiffres.', ''],
        () => [100 * a + c, [`J’ai ${a} centaine${J.s(a)} et ${c} unité${J.s(c)}.`, 'Je n’ai pas de dizaine seule.'], 'Mets un zéro à la place des dizaines.', 'Le zéro garde la place des dizaines.'],
        () => [100 * a + 10 * b + c, [`J’ai ${10 * a + b} dizaines en tout.`, `Mon chiffre des unités est ${c}.`], '10 dizaines, c’est une centaine.', `${10 * a + b} dizaines, c’est ${100 * a + 10 * b}.`],
        () => [100 * a + 10 * b + c, [`Mes chiffres sont ${[a, b, c].sort((x, y) => x - y).join(', ')}.`, `Le ${a} vaut ${100 * a}.`, `Le ${c} vaut ${c}.`], 'Le chiffre qui vaut des centaines est à gauche.', ''],
        () => { const x = 100 * a + 99, y = x + 1; return a < 9 ? [y, [`Je suis juste après ${x}.`], 'Après 99, on change de centaine.', `${x} + 1 = ${y}.`] : [899, ['Je suis juste avant 900.'], 'Enlève 1.', '899 + 1 = 900.']; },
        () => { const u = rand(1, 4); return [100 * a + 10 * (2 * u) + u, [`Mon chiffre des unités est ${u}.`, 'Mon chiffre des dizaines est le double de mon chiffre des unités.', `J’ai ${a} centaine${J.s(a)}.`], `Calcule ${u} + ${u} pour trouver les dizaines.`, `Le double de ${u} est ${2 * u}.`]; }
      ][n - 1]();
      const explique = `Le code est <strong>${N}</strong>. ${exp}`;
      J.prevoir(aide, explique);
      api.consigne(dit.join(' '));
      const v = [0, 0, 0], image = J.img('cadenas', { class: 'nl-serrure' }); let fini = false;
      const rouge = ['centaines', 'dizaines', 'unités'];
      const roues = [0, 1, 2].map(i => {
        const chiffre = h('b', { 'aria-live': 'polite' }, '0'), tourne = s => { if (fini) return; v[i] = (v[i] + s + 10) % 10; chiffre.textContent = v[i]; sound('pop'); };
        return h('div', { class: `nl-roue r${i}` }, h('button', { type: 'button', 'aria-label': `Un de plus aux ${rouge[i]}`, onclick: () => tourne(1) }, '▲'), chiffre, h('button', { type: 'button', 'aria-label': `Un de moins aux ${rouge[i]}`, onclick: () => tourne(-1) }, '▼'), h('small', {}, rouge[i]));
      });
      const ouvrir = h('button', { class: 'btn', onclick: () => {
        if (fini) return;
        const ok = 100 * v[0] + 10 * v[1] + v[2] === N;
        fini = api.essai(ok, { indice: aide, explique, corrige: () => dec(N).forEach((x, i) => { roues[i].querySelector('b').textContent = x; roues[i].classList.add('corrige'); }) }) !== 'encore';
        if (ok) { image.src = J.src('ouvert'); image.classList.add('jg-pop'); roues.forEach(r => r.classList.add('ok')); }
        if (fini) ouvrir.disabled = true;
      } }, 'Ouvrir');
      api.stage.append(h('div', { class: 'nl-centre' }, image, h('div', { class: 'nl-roues' }, ...roues), ouvrir));
    }
  });
})(window.MJ);
