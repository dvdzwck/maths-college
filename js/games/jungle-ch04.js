/* Mini-jeux du chapitre 4 de CE1 « Problèmes : le tout et les parties » :
   jg-coffre (histoires animées, presque sans lecture), jg-dessin (reconnaître le schéma), jg-schema (construire le schéma puis calculer), jg-pont (choisir le calcul). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound, glisser } = MJ.U;
  const G = MJ.GAMES;

  /* Le coffre magique : on voit des objets entrer ou sortir, on trouve combien il y en a, ou combien il y en avait. */
  G['jg-coffre'] = (root, ctx) => {
    const OBJ = [['mangue', 'mangues'], ['diamant', 'diamants'], ['coco', 'noix'], ['fleur', 'fleurs'], ['piece', 'pièces'], ['plume', 'plumes']];
    const TOURS = ['ajoute', 'retire', 'debut+', 'ajoute', 'debut-', 'debut+'];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-coffre',
      regles: ['Regarde bien le coffre magique : des objets entrent ou sortent.', 'Ensuite, réponds à la question. Tu peux revoir l’histoire autant de fois que tu veux.'],
      tour(api) {
        const type = TOURS[api.n - 1], [img, nom] = OBJ[(api.n - 1 + rand(0, 5)) % 6];
        const fem = !['diamant'].includes(img);
        const k = rand(2, api.n > 3 ? 8 : 5), autre = rand(3, api.n > 3 ? 10 : 6), entre = type === 'ajoute' || type === 'debut-', aLaFin = type.startsWith('debut');
        const avant = entre ? autre : autre + k, apres = entre ? autre + k : autre, rep = aLaFin ? avant : apres;
        const scene = h('div', { class: 'jg-coffre-scene' });
        const coffre = h('div', { class: 'jg-coffre-boite' }, h('div', { class: 'jg-couvercle' }), h('div', { class: 'jg-caisse' }));
        const dedans = h('div', { class: 'jg-dedans' }), vol = h('div', { class: 'jg-vol' });
        const mur = h('div', { class: 'jg-film' });
        coffre.querySelector('.jg-caisse').append(dedans); scene.append(vol, coffre);
        const objets = n => Array.from({ length: n }, () => J.img(img));
        const carte = (i, titre, val) => h('div', { class: 'jg-carte-film', 'data-i': i }, h('small', {}, titre), h('b', {}, val));
        const pluriel = n => n > 1 ? nom : nom.replace(/s$/, '');
        const c1 = carte(0, 'Au début', aLaFin ? '?' : avant), c2 = carte(1, entre ? 'Entrent' : 'Sortent', (entre ? '+ ' : '− ') + k), c3 = carte(2, 'À la fin', aLaFin ? apres : '?');
        mur.append(c1, c2, c3);
        let seq = 0;
        function jouer() {
          const s = ++seq, puis = (ms, f) => api.plus(ms, () => { if (s === seq) f(); });
          [c1, c2, c3].forEach(c => c.classList.remove('vu')); vol.innerHTML = ''; dedans.innerHTML = ''; coffre.classList.remove('ouvert');
          let t = 300;
          puis(t, () => { c1.classList.add('vu'); if (!aLaFin) { dedans.append(...objets(avant)); coffre.classList.add('ouvert'); sound('flip'); } });
          t += aLaFin ? 1000 : 2400;
          puis(t, () => { coffre.classList.remove('ouvert'); });
          t += 600;
          puis(t, () => { c2.classList.add('vu'); const o = objets(k); o.forEach((x, i) => { x.className = entre ? 'entre' : 'sort'; x.style.setProperty('--x', `${(i - (k - 1) / 2) * Math.min(52, 330 / k)}px`); x.style.animationDelay = `${i * .28}s`; puis(i * 280 + 100, () => sound('pop')); }); vol.append(...o); });
          t += k * 280 + 1700;
          puis(t, () => { c3.classList.add('vu'); vol.innerHTML = ''; if (aLaFin) { dedans.innerHTML = ''; dedans.append(...objets(apres)); coffre.classList.add('ouvert'); sound('flip'); } });
        }
        api.consigne(aLaFin ? `Combien y avait-il de ${nom} au début ?` : `Combien y a-t-il de ${nom} à la fin ?`);
        const q = h('div', { class: 'jg-question', html: J.trous(`{0} ${nom}`) });
        const calc = entre ? (aLaFin ? `${apres} − ${k} = ${avant}` : `${avant} + ${k} = ${apres}`) : (aLaFin ? `${apres} + ${k} = ${avant}` : `${avant} − ${k} = ${apres}`);
        const montrer = () => { seq++; vol.innerHTML = ''; [c1, c2, c3].forEach(c => c.classList.add('vu')); (aLaFin ? c1 : c3).querySelector('b').textContent = rep; dedans.innerHTML = ''; dedans.append(...objets(rep)); coffre.classList.add('ouvert'); };
        const mot = `${k} ${pluriel(k)}`, sorti = fem ? 'sorties' : 'sortis', entres = fem ? 'entrées' : 'entrés';
        const pave = J.clavier(api, J.cases(q), { max: 2, valider([v]) {
          const c = J.cases(q), ok = Number(v) === rep; J.marquer(c, [ok]);
          const st = api.essai(ok, {
            indice: type === 'debut+' ? `Au début, il y avait les ${apres} qui restent et les ${k} ${sorti}.` : type === 'debut-' ? `Dans les ${apres} de la fin, il y en a ${k} qui sont ${entres}. Enlève-les.` : entre ? `Il y en avait ${avant}, et ${mot} ${k > 1 ? 'entrent' : 'entre'}.` : `Il y en avait ${avant}, et ${mot} ${k > 1 ? 'sortent' : 'sort'}.`,
            explique: `${calc}.`, corrige: () => J.corriger(c, [rep])
          });
          if (st !== 'encore') montrer();
          return st;
        } });
        api.stage.append(mur, scene, h('div', { class: 'jg-choix' }, h('button', { class: 'btn ghost small', onclick: () => { if (!pave.classList.contains('off')) jouer(); } }, 'Revoir l’histoire')), h('div', { class: 'jg-duo' }, q, pave));
        jouer();
      }
    });
  };

  /* L'album de Zoé : quel dessin raconte l'histoire ? */
  G['jg-dessin'] = (root, ctx) => {
    let vus = [];
    const TOURS = ['tout', 'partie', 'ajoute', 'retire', 'debut+', 'debut-'];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-dessin',
      regles: ['Zoé raconte ses aventures dans son album.', 'Touche le dessin qui va avec l’histoire. En haut, c’est toujours le tout.'],
      tour(api) {
        if (api.n === 1) vus = [];
        const x = J.histoire(TOURS[api.n - 1], vus), g = Math.max(...x.connus), p = Math.min(...x.connus);
        api.consigne('Quel dessin va avec l’histoire ?');
        const hist = J.histoireAvecLecture(x);
        const faux = x.plus ? [J.barre(g, p, '?', 40), J.barre(p, g, '?', 60)] : [J.barre('?', g, p, 62), J.barre(p, g, '?', 60)];
        const l = shuffle([{ html: J.barre(...x.cases, x.part), ok: true }, { html: faux[0], m: x.plus ? `Ce dessin dit que le tout est ${g}. Est-ce que l’histoire dit ça ?` : `Ce dessin dit qu’on cherche le tout. Mais on le connaît : c’est ${x.t}.` }, { html: faux[1], m: `Dans ce dessin, la partie ${g} est plus grande que le tout ${p}. C’est impossible !` }]);
        api.stage.append(hist, J.choix(l, op => api.essai(op.ok, { indice: op.m, explique: x.pourquoi }), 'dessins'));
      }
    });
  };

  /* Le schéma en morceaux : placer les étiquettes dans le schéma, puis calculer. */
  G['jg-schema'] = (root, ctx) => {
    let vus = [];
    const TOURS = ['tout', 'partie', 'retire', 'debut+', 'debut-'];
    return J.jeu(root, {
      ctx, nb: 5, classe: 'jg-schema',
      regles: ['Place les trois étiquettes dans le schéma.', 'En haut, mets le tout. En bas, mets les parties. Ensuite, calcule.'],
      tour(api) {
        if (api.n === 1) vus = [];
        const x = J.histoire(TOURS[api.n - 1], vus);
        api.consigne('Place les étiquettes dans le schéma.');
        const hist = J.histoireAvecLecture(x);
        const zone = h('div', { html: J.trous(J.barre('{0}', '{1}', '{2}')) });
        const cases = J.cases(zone); cases.forEach((c, i) => { c.valeur = ''; c.classList.add('jg-large'); c.insertAdjacentHTML('afterend', `<small>${x.noms[i]}</small>`); });
        let prise = null, etape = 1;
        const etiq = shuffle([...x.connus.map(String), '?']).map(v => { const e = h('div', { class: 'jg-etiq', role: 'button', tabindex: 0 }, v); glisser(e, { cibles: () => cases, poser: c => poser(c, e), toucher: () => prendre(e) }); return e; });
        const prendre = e => { if (e.classList.contains('posee')) return; prise = e; etiq.forEach(y => y.classList.toggle('prise', y === e)); };
        const poser = (c, e) => {
          if (etape !== 1 || e.classList.contains('posee')) return;
          if (c.etiq) c.etiq.classList.remove('posee');
          c.etiq = e; e.classList.add('posee'); e.classList.remove('prise'); prise = null; c.classList.remove('ko'); J.ecrire(c, e.textContent); sound('pop');
        };
        cases.forEach(c => { c.onclick = () => { if (etape !== 1) return; if (prise) poser(c, prise); else if (c.etiq) { c.etiq.classList.remove('posee'); c.etiq = null; c.classList.remove('ko', 'ok'); J.ecrire(c, ''); } }; });
        const verif = h('button', { class: 'btn', onclick() {
          if (cases.some(c => !c.valeur)) { api.dire('Place les trois étiquettes. Touche une étiquette, puis une case.'); return; }
          const v = cases.map(c => c.valeur), bon = x.cases.map(String), bons = v.map((y, i) => y === bon[i]);
          if (bons.every(Boolean)) { sound('good'); calculer(); return; }
          J.marquer(cases, bons);
          const st = api.essai(false, { indice: bons[0] ? 'Regarde les mots sous les cases du bas.' : x.plus ? 'Le tout, est-ce qu’on le connaît ? C’est lui qu’on cherche.' : `Le tout, c’est le plus grand nombre de l’histoire : ${x.t}.`, explique: x.pourquoi, corrige: () => J.corriger(cases, bon) });
          if (st !== 'encore') { etape = 3; bas.remove(); }
        } }, 'Vérifier');
        const bas = h('div', { class: 'jg-choix' }, etiq, verif);
        api.stage.append(hist, zone, bas);
        function calculer() {
          etape = 2; bas.remove(); cases.forEach(c => { c.classList.remove('ko'); c.classList.add('ok'); });
          api.consigne('Le schéma est juste ! Maintenant, calcule.'); api.dire('Est-ce que tu cherches le tout ou une partie ?');
          const q = h('div', { class: 'jg-question', html: `? = ${J.trous('{0}')}` });
          api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, x.rep, { retour: { indice: x.plus ? 'On cherche le tout : additionne les deux parties.' : `On cherche une partie : ${x.t} − ${x.a}.`, explique: x.pourquoi } })));
        }
      }
    });
  };

  /* Le pont de planches : choisir le calcul qui répond à l'histoire. */
  G['jg-pont'] = (root, ctx) => {
    let vus = [], types = [];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'jg-pont',
      regles: ['Le pont a perdu ses planches ! Choisis le calcul qui répond à l’histoire.', 'Attention aux mots pièges : pense au tout et aux parties.'],
      tour(api) {
        if (api.n === 1) { vus = []; types = ['tout', 'partie', ...shuffle(['ajoute', 'retire', 'debut+', 'debut-', 'debut+', 'partie'])]; }
        const x = J.histoire(types[api.n - 1], vus), g = Math.max(...x.connus), p = Math.min(...x.connus);
        api.consigne('Quel calcul répond à la question ?');
        const hist = J.histoireAvecLecture(x);
        const malo = h('img', { src: MJ.ART.jungle.mascot, alt: '', class: 'jg-marcheur' });
        const planches = Array.from({ length: api.nb }, (_, i) => h('i', { class: i < api.n - 1 ? 'la' : '' }));
        const pont = h('div', { class: 'jg-pont-scene' }, h('div', { class: 'jg-tablier' }, planches), malo);
        const pos = k => { malo.style.left = `${7 + k * 82 / api.nb}%`; }; pos(api.n - 1);
        const l = shuffle([{ html: `${x.connus.join(' + ')}`, ok: x.plus }, { html: `${g} − ${p}`, ok: !x.plus }]);
        api.stage.append(pont, hist, J.choix(l, op => {
          const r = api.essai(op.ok, { indice: x.piege || (x.plus ? 'On cherche le tout. Il est plus grand que les deux nombres.' : `On connaît le tout : ${x.t}. On cherche une partie.`), explique: x.pourquoi });
          if (r !== 'encore') { planches[api.n - 1].className = 'la neuve'; pos(api.n); }
          return r;
        }, 'planches'));
      }
    });
  };
})(window.MJ);
