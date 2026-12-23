/* Mini-jeux du chapitre 17 de CE1 « Les prix à virgule » :
   cv-virgule (écrire un prix), cv-etal (ranger des prix), cv-monnaie (rendre la monnaie), cv-coffre (retrouver des pièces). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U, G = MJ.GAMES;
  const { bourse, sou, prix, total, rendre, euro, direPrix } = J;
  const trie = l => l.sort((a, b) => b - a);

  /* Les étiquettes du marché : écrire le prix avec une virgule, toujours deux chiffres après. */
  G['cv-virgule'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 8, classe: 'cv-virgule',
    regles: ['Le marchand prépare ses étiquettes.', 'Écris chaque prix avec une virgule.'],
    tour(api) {
      const n = api.n, e = rand(1, 9), [nom, c] = [['pain', 100 * e + 10 * rand(2, 9)], ['fromage', 100 * e + pick([25, 45, 65, 85])], ['tarte', 100 * rand(10, 18) + 50], ['pomme', 100 * e + rand(1, 9)], ['raisin', 10 * rand(3, 9) + 5], ['miel', 100 * e + 5], ['bouclier', 100 * rand(11, 19)], ['jus', 100 * e + pick([2, 5, 20])]][n - 1], pieces = [2, 4, 8].includes(n);
      const deux = 'Après la virgule, il faut toujours deux chiffres.', aide = c < 100 ? 'Il n’y a pas d’euro. Écris 0 avant la virgule.' : c % 100 === 0 ? 'Il n’y a pas de centimes. Écris deux zéros après la virgule.' : c % 100 < 10 ? 'Mets un zéro devant les centimes.' : 'Écris les euros avant la virgule, et les centimes après.', explique = `C’est le prix : ${direPrix(c)}.`;
      J.prevoir(deux, aide, explique);
      api.consigne(pieces ? 'Compte l’argent et écris le prix.' : `Écris le prix : ${prix(c)}.`);
      const q = h('div', { class: 'nl-centre' }, h('div', { class: 'ab-article' }, h('img', { src: J.src(nom), alt: '' }), pieces ? h('div', { html: bourse(rendre(c)) }) : h('b', { class: 'nl-papier' }, prix(c))), h('div', { class: 'ab-pancarte ab-ecrire', html: J.trous('{0}<b>,</b>{1} €') }));
      const cases = J.cases(q), att = [String(Math.floor(c / 100)), String(c % 100).padStart(2, '0')]; cases.forEach(x => { x.dataset.max = 2; }); cases[1].dataset.zeros = '';
      api.stage.append(h('div', { class: 'jg-duo' }, q, J.clavier(api, cases, { valider(v) {
        J.marquer(cases, v.map((x, i) => x === att[i]));
        return api.essai(v.every((x, i) => x === att[i]), { indice: v[1].length < 2 ? deux : aide, explique, corrige: () => J.corriger(cases, att) });
      } })));
    }
  });

  /* L'étal bien rangé : du moins cher au plus cher. */
  G['cv-etal'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'cv-etal',
    regles: ['Range les marchandises sur l’étal.', 'Touche les prix, du moins cher au plus cher.'],
    tour(api) {
      const n = api.n, e = rand(1, 6), l = [
        () => [100 * e + 95, 100 * e + 110, 100 * e + 250], () => [100 * e + 50, 100 * e + 5, 100 * e + 80], () => [90, 100 * e + 20, 100 * e + 2],
        () => [100 * e + 40, 100 * e + 4, 100 * e + 99, 100 * e + 104], () => [85, 105, 150, 100 * (e + 1) + 9], () => [100 * e + 70, 100 * e + 7, 100 * e + 107, 100 * e + 170]
      ][n - 1](), im = shuffle(['pain', 'fromage', 'raisin', 'miel', 'tarte', 'pomme', 'jus']);
      api.consigne('Touche les prix, du moins cher au plus cher.');
      J.ordre(api, { items: l.map((c, i) => ({ val: c, html: `<img src="${J.src(im[i])}" alt=""><span>${c < 100 && n === 3 ? '90 centimes' : euro(c)}</span>` })), aide: 'Compare d’abord les euros. S’il y a autant d’euros, compare les centimes.', explique: 'Les prix sont rangés du moins cher au plus cher.' });
    }
  });

  /* La monnaie du marchand : poser les pièces à rendre. */
  G['cv-monnaie'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 7, classe: 'cv-monnaie',
    regles: ['C’est toi le marchand !', 'Touche les pièces et les billets à rendre au client, puis touche « Rendre ».', 'Pour enlever une pièce, touche-la.'],
    tour(api) {
      const n = api.n, [nom, Pr, Do] = [['raisin', 100 * rand(1, 3) + 50, 500], ['pomme', 10 * rand(12, 18), 200], ['pain', 100 * rand(1, 3) + 10 * rand(2, 8), 500], ['tarte', 100 * rand(6, 8), 1000], ['fromage', 100 * rand(5, 7) + 10 * rand(2, 8), 1000], ['miel', 100 * rand(2, 3) + pick([85, 95]), 500], ['bouclier', 100 * rand(13, 16) + 10 * pick([5, 8]), 2000]][n - 1];
      const R = Do - Pr, haut = Math.ceil(Pr / 100) * 100, a = haut - Pr, b = Do - haut;
      const aide = a ? `Pars du prix. Combien de centimes faut-il pour aller à ${haut / 100} € ?` : `Pars de ${Pr / 100} € et va jusqu’à ${Do / 100} €.`, suite = [a ? `${euro(Pr)} et ${a} centimes, cela fait ${haut / 100} €.` : '', b ? `De ${haut / 100} € à ${Do / 100} €, il y a ${b / 100} €.` : '', `On rend ${prix(R)}.`].filter(Boolean).join(' ');
      J.prevoir(aide, suite);
      api.consigne(`Le prix est ${euro(Pr)}. Le client donne ${Do / 100} €. Rends la monnaie.`);
      let poses = [], fini = false;
      const zone = h('div', { class: 'nl-dessus' }), compte = h('div', { class: 'nl-compte' }), ligne = h('div', { class: 'ab-sauts', hidden: true, html: a && b ? J.sauts([[0, `${J.virgule(Pr)} €`], [4, `${haut / 100} €`], [10, `${Do / 100} €`]], ['+ ? c', '+ ? €']) : '' });
      const maj = () => {
        zone.innerHTML = '';
        poses.forEach((v, i) => zone.append(h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Enlever ${prix(v)}`, html: sou(v), onclick: () => { if (fini) return; poses.splice(i, 1); sound('pop'); maj(); } })));
        compte.textContent = `Je rends : ${poses.length ? prix(total(poses)) : 'rien'}`;
      };
      const caisse = h('div', { class: 'nl-caisse' }, [...(R >= 500 ? [500] : []), 200, 100, 50, 20, 10, 5].map(v => h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Rendre ${prix(v)}`, html: sou(v), onclick: () => { if (fini || poses.length > 11) return; poses.push(v); trie(poses); sound('pop'); maj(); } })));
      const ok = h('button', { class: 'btn', onclick: () => {
        if (fini || !poses.length) return;
        fini = api.essai(total(poses) === R, { indice: aide, explique: suite, corrige: () => { poses = rendre(R); } }) !== 'encore';
        if (a && b) ligne.hidden = false;
        maj(); if (fini) { ok.disabled = true; caisse.classList.add('off'); if (a && b) ligne.innerHTML = J.sauts([[0, `${J.virgule(Pr)} €`], [4, `${haut / 100} €`], [10, `${Do / 100} €`]], [`+ ${a} c`, `+ ${b / 100} €`]); }
      } }, 'Rendre');
      maj();
      api.stage.append(h('div', { class: 'nl-etal' }, h('div', { class: 'nl-article' }, J.img(nom), h('b', { html: euro(Pr) }), h('div', { class: 'ab-donne', html: sou(Do) })), zone), ligne, compte, caisse, h('div', { class: 'jg-choix' }, ok));
    }
  });

  /* Le coffre de Filou : retrouver des pièces quand on connaît leur nombre et la somme. */
  G['cv-coffre'] = (root, ctx) => J.jeu(root, {
    ctx, nb: 6, classe: 'cv-coffre',
    regles: ['Filou a fermé son coffre avec une énigme.', 'Trouve ses pièces : il faut le bon nombre de pièces et la bonne somme.'],
    tour(api) {
      const n = api.n, l = trie([[200, pick([50, 100])], [pick([100, 200]), 100, 50], [200, pick([50, 100]), pick([10, 20])], [100, 50, 20, pick([10, 20])], [200, 200, pick([50, 100]), 10], [200, 100, 50, pick([20, 50]), 10]][n - 1]), k = l.length, S = total(l);
      const plus = 'Il n’y a pas assez d’argent. Échange une pièce contre une pièce plus grande.', moins = 'Il y a trop d’argent. Échange une pièce contre une pièce plus petite.', explique = `Voici ${k} pièces qui font ${direPrix(S)}.`;
      J.prevoir(plus, moins, explique);
      api.consigne(`J’ai <strong>${k} pièces</strong>. En tout, j’ai <strong>${euro(S)}</strong>. Quelles sont mes pièces ?`);
      let poses = [], fini = false;
      const zone = h('div', { class: 'ab-coffre' }), compte = h('div', { class: 'nl-compte' });
      const maj = () => {
        zone.innerHTML = '';
        Array.from({ length: k }, (_, i) => zone.append(poses[i] ? h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Enlever ${prix(poses[i])}`, html: sou(poses[i]), onclick: () => { if (fini) return; poses.splice(i, 1); sound('pop'); maj(); } }) : h('i')));
        compte.textContent = poses.length ? `Dans le coffre : ${prix(total(poses))}` : 'Le coffre est vide.'; ok.disabled = fini || poses.length < k;
      };
      const caisse = h('div', { class: 'nl-caisse' }, [200, 100, 50, 20, 10].map(v => h('button', { type: 'button', class: 'nl-jeton', 'aria-label': `Mettre ${prix(v)}`, html: sou(v), onclick: () => { if (fini || poses.length >= k) return; poses.push(v); trie(poses); sound('pop'); maj(); } })));
      const ok = h('button', { class: 'btn', onclick: () => {
        if (fini || poses.length < k) return;
        const T = total(poses);
        fini = api.essai(T === S, { indice: T < S ? plus : moins, explique, corrige: () => { poses = l.slice(); } }) !== 'encore';
        maj(); if (fini) { caisse.classList.add('off'); zone.classList.add('ouvert'); }
      } }, 'Ouvrir le coffre');
      maj();
      api.stage.append(h('div', { class: 'ab-enigme' }, h('img', { src: J.src('filou'), alt: '' }), zone), compte, caisse, h('div', { class: 'jg-choix' }, ok));
    }
  });
})(window.MJ);
