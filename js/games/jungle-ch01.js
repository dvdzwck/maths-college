/* Mini-jeux du chapitre 1 de CE1 « Centaines, dizaines et unités » :
   jg-bananes (grouper par 10), jg-echange (échanger), jg-coco (construire une collection), jg-lianes (reconnaître un nombre). */
(function (MJ) {
  const J = MJ.Jungle, { h, rand, pick, shuffle, sound } = MJ.U;
  const { U, D, C, enU, enD, enC, materiel, dec } = J;
  const G = MJ.GAMES;

  /* La cueillette de bananes : on cueille en glissant le doigt, le panier contient 10 bananes, on en fait des paquets. */
  G['jg-bananes'] = (root, ctx) => {
    const TAILLES = [[21, 26], [27, 34], [35, 39], [42, 48]];
    return J.jeu(root, {
      ctx, nb: 4, classe: 'jg-bananes',
      regles: ['Glisse ton doigt sur les bananes pour les cueillir.', 'Quand le panier en a 10, fais un paquet. Ensuite, dis combien il y en a.'],
      tour(api) {
        const N = rand(...TAILLES[api.n - 1]);
        let panier = 0, paquets = 0, reste = N;
        api.consigne('Cueille les bananes et fais des paquets de 10.');
        const champ = h('div', { class: 'jg-champ' });
        const cols = 10, lignes = Math.ceil(N / cols);
        shuffle([...Array(cols * lignes).keys()]).slice(0, N).forEach(k => {
          champ.append(J.img('banane', { class: 'jg-ban', style: `left:${(k % cols + .5 + (rand(-22, 22) / 100)) * 100 / cols}%;top:${(Math.floor(k / cols) + .5 + (rand(-18, 18) / 100)) * 100 / lignes}%;rotate:${rand(-40, 40)}deg` }));
        });
        const cases = h('div', { class: 'jg-panier', 'aria-live': 'polite' });
        const tas = h('div', { class: 'jg-paquets' });
        const btnPaquet = h('button', { class: 'btn', onclick: faire }, 'Faire un paquet');
        const btnFini = h('button', { class: 'btn ghost', onclick: finir }, 'J’ai fini');
        const btnUne = h('button', { class: 'btn ghost small', onclick: () => cueillir(champ.querySelector('.jg-ban')) }, 'Cueillir 1 banane');
        const bas = h('div', { class: 'jg-bas' }, h('div', {}, cases), h('div', { class: 'jg-boutons' }, btnPaquet, btnFini, btnUne));
        api.stage.append(champ, bas, tas);
        const dessiner = () => { cases.innerHTML = Array.from({ length: 10 }, (_, i) => `<i>${i < panier ? `<img src="${J.src('banane')}" alt="">` : ''}</i>`).join(''); cases.setAttribute('aria-label', `${panier} bananes dans le panier`); btnPaquet.classList.toggle('jg-pret', panier === 10); };
        dessiner();
        function cueillir(b) {
          if (!b || !b.isConnected) return;
          if (panier === 10) { api.dire('Le panier est plein : il y a 10 bananes. Fais un paquet !'); return; }
          b.remove(); panier++; reste--; sound('pop'); dessiner();
        }
        let actif = false;
        const sous = e => { const el = document.elementFromPoint(e.clientX, e.clientY); if (el && el.classList.contains('jg-ban')) cueillir(el); };
        champ.addEventListener('pointerdown', e => { e.preventDefault(); actif = true; sous(e); });
        champ.addEventListener('pointermove', e => { if (actif) sous(e); });
        const lacher = () => { actif = false; };
        window.addEventListener('pointerup', lacher); window.addEventListener('pointercancel', lacher);
        api.quandFini(() => { window.removeEventListener('pointerup', lacher); window.removeEventListener('pointercancel', lacher); });
        function faire() {
          if (panier < 10) { api.dire(`Il y a ${panier} banane${J.s(panier)} dans le panier. Il en faut 10 pour faire un paquet.`); return; }
          panier = 0; paquets++; sound('good'); dessiner(); api.dire(`${paquets} paquet${J.s(paquets)} de 10 !`);
          tas.append(h('span', { class: 'jg-paquet', html: `<img src="${J.src('banane')}" alt="">`.repeat(10) }));
        }
        function finir() {
          if (panier + reste >= 10) { api.dire('Tu peux encore faire un paquet de 10. Continue !'); return; }
          champ.remove(); bas.remove();
          tas.append(h('span', { class: 'jg-paquet seul', html: `<img src="${J.src('banane')}" alt="">`.repeat(panier + reste) }));
          api.dire('');
          api.consigne('Combien y a-t-il de bananes ?');
          const [, d, u] = dec(N);
          const q = h('div', { class: 'jg-question gauche', html: J.trous(`{0} paquets de 10<br>{1} banane${J.s(u)} seule${J.s(u)}<br>En tout : {2} bananes`) });
          api.stage.append(h('div', { class: 'jg-duo' }, q, J.reponse(api, q, [d, u, N], { retour: { indice: 'Compte les paquets de 10, puis les bananes seules.', explique: `${enD(d)} et ${enU(u)} : ${N} bananes.` } })));
        }
      }
    });
  };

  /* La banque du toucan : échanger 10 cubes contre 1 barre, 10 barres contre 1 plaque, puis lire le nombre. */
  G['jg-echange'] = (root, ctx) => {
    const GENS = [
      () => [0, rand(2, 5), rand(11, 18)], () => [1, rand(1, 4), rand(12, 17)], () => [rand(1, 2), rand(11, 14), rand(1, 8)],
      () => [0, rand(3, 5), rand(21, 25)], () => [1, rand(11, 13), rand(11, 16)], () => [rand(1, 3), 9, rand(11, 17)]
    ];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-echange',
      regles: ['À la banque de la jungle, 10 cubes valent 1 barre, et 10 barres valent 1 plaque.', 'Fais les échanges, puis écris le nombre.'],
      tour(api) {
        let [c, d, u] = GENS[api.n - 1]();
        const N = c * 100 + d * 10 + u;
        api.consigne('Fais les échanges, puis écris le nombre.');
        const vue = h('div', { class: 'jg-comptoir' }), etiq = h('div', { class: 'jg-etiquettes' });
        const voir = () => { vue.innerHTML = materiel(c, d, u); etiq.innerHTML = `${enC(c)} · ${enD(d)} · ${enU(u)}`; };
        voir();
        const troc = (ok, faire, non) => () => { if (!ok()) { api.dire(non()); return; } faire(); sound('flip'); voir(); vue.classList.remove('jg-pop'); void vue.offsetWidth; vue.classList.add('jg-pop'); api.dire('Échange fait ! Le nombre de cubes n’a pas changé.'); };
        const b1 = h('button', { class: 'jg-carte', html: `${U('10 cubes')} → ${D('1 barre')}`, onclick: troc(() => u >= 10, () => { u -= 10; d++; }, () => `Il n’y a que ${enU(u)}. Il en faut 10 pour échanger.`) });
        const b2 = h('button', { class: 'jg-carte', html: `${D('10 barres')} → ${C('1 plaque')}`, onclick: troc(() => d >= 10, () => { d -= 10; c++; }, () => `Il n’y a que ${enD(d)}. Il en faut 10 pour échanger.`) });
        const q = h('div', { class: 'jg-question', html: J.trous('Le nombre est {0}') });
        const pave = J.reponse(api, q, N, { retour: () => ({ indice: u >= 10 || d >= 10 ? 'Tu peux encore faire un échange. Regarde bien !' : 'Lis les plaques, puis les barres, puis les cubes.', explique: `${[N >= 100 && enC(dec(N)[0]), enD(dec(N)[1]), enU(dec(N)[2])].filter(Boolean).join(', ')} : c’est ${N}.` }) });
        api.stage.append(vue, etiq, h('div', { class: 'jg-choix' }, b1, b2), h('div', { class: 'jg-duo' }, q, pave));
      }
    });
  };

  /* La pirogue de noix de coco : charger exactement la commande, parfois sans caisse de 100 ou avec peu de filets. */
  G['jg-coco'] = (root, ctx) => {
    const cdes = [
      () => ({ N: rand(3, 7) * 10 + rand(2, 8), stock: [0, 9, 9] }),
      () => ({ N: rand(1, 3) * 100 + rand(1, 6) * 10 + rand(1, 9), stock: [5, 9, 9] }),
      () => ({ N: rand(2, 4) * 100 + rand(2, 9), stock: [5, 9, 9] }),
      () => ({ N: 100 + rand(1, 6) * 10 + rand(1, 8), stock: [0, 18, 9], note: 'Il n’y a plus de caisse de 100 !' }),
      () => { const d = rand(2, 4), N = rand(1, 2) * 100 + d * 10 + rand(1, 7); return { N, stock: [5, d - 1, 19], note: `Il ne reste que ${d - 1} filet${J.s(d - 1)} de 10 !` }; },
      () => ({ N: 200 + rand(1, 4) * 10 + rand(1, 8), stock: [1, 18, 9], note: 'Il ne reste qu’une caisse de 100 !' })
    ];
    const LOTS = [['caisse', 100, 'c'], ['filet', 10, 'd'], ['noix', 1, 'u']];
    return J.jeu(root, {
      ctx, nb: 6, classe: 'jg-coco',
      regles: ['Charge la pirogue avec le bon nombre de noix de coco.', 'Prends des caisses de 100, des filets de 10 et des noix seules.'],
      tour(api) {
        const { N, stock, note } = cdes[api.n - 1](), pris = [0, 0, 0];
        api.consigne(`Charge <span class="jg-cible">${N}</span> noix de coco. ${note || ''}`);
        const cale = h('div', { class: 'jg-cale' }), rangs = [];
        const dessiner = () => {
          cale.innerHTML = LOTS.map(([, v, k], i) => `<span class="jg-lots">${`<b class="jg-lot ${k}">${v > 1 ? v : ''}</b>`.repeat(pris[i])}</span>`).join('') || '';
          rangs.forEach((r, i) => { r.nb.textContent = pris[i]; r.moins.disabled = !pris[i]; r.plus.disabled = pris[i] >= stock[i]; });
        };
        const etals = h('div', { class: 'jg-etals' }, LOTS.map(([nom, v, k], i) => {
          const r = { nb: h('strong', {}, '0') };
          const bouge = s => () => { pris[i] += s; sound('pop'); dessiner(); };
          r.moins = h('button', { class: 'jg-touche', 'aria-label': `Enlever : ${nom} de ${v}`, onclick: bouge(-1) }, '−');
          r.plus = h('button', { class: 'jg-touche', 'aria-label': `Ajouter : ${nom} de ${v}`, onclick: bouge(1) }, '+');
          rangs.push(r);
          return h('div', { class: 'jg-etal' + (stock[i] ? '' : ' vide') }, h('span', { class: `jg-lot ${k}` }, v > 1 ? v : ''), h('span', { class: 'jg-etal-nom' }, stock[i] ? (v > 1 ? `${nom} de ${v}` : 'noix seule') : 'plus de caisse'), h('div', {}, r.moins, r.nb, r.plus));
        }));
        const total = () => pris[0] * 100 + pris[1] * 10 + pris[2];
        const phrase = p => [p[0] && C(`${p[0]} caisse${J.s(p[0])}`), p[1] && D(`${p[1]} filet${J.s(p[1])}`), p[2] && U(`${p[2]} noix`)].filter(Boolean).join(', ');
        const solution = () => { const c = Math.min(stock[0], Math.floor(N / 100)), d = Math.min(stock[1], Math.floor((N - c * 100) / 10)); return [c, d, N - c * 100 - d * 10]; };
        const livrer = h('button', { class: 'btn', onclick() {
          const t = total(), sol = solution();
          const r = api.essai(t === N, { indice: `<span data-dire="">Tu as chargé ${t} noix de coco, il en faut ${N}.</span> ${t > N ? 'Il y en a trop. Enlève-en.' : 'Il en manque.'}`, explique: t === N ? `<span data-dire="">${phrase(pris)} : cela fait ${N}.</span>` : `On pouvait prendre ${phrase(sol)}.`, corrige: () => { sol.forEach((x, i) => { pris[i] = x; }); dessiner(); } });
          if (r !== 'encore') { etals.querySelectorAll('button').forEach(b => { b.disabled = true; }); livrer.disabled = true; if (r === 'juste') pirogue.classList.add('part'); }
        } }, 'Livrer');
        const pirogue = h('div', { class: 'jg-pirogue' }, cale, h('div', { class: 'jg-coque' }));
        api.stage.append(h('div', { class: 'jg-riviere' }, pirogue), etals, h('div', { class: 'jg-choix' }, livrer));
        dessiner();
      }
    });
  };

  /* Le singe sur les lianes : toucher la pierre qui porte le bon nombre pour que le singe avance. */
  G['jg-lianes'] = (root, ctx) => {
    const leurres = N => { const [c, d, u] = dec(N), s = new Set(); [c * 100 + u * 10 + d, d * 100 + c * 10 + u, c * 10 + d, c * 100 + d, N + 10, N - 10, N + 100, c * 100 + d * 10, N + 1].forEach(x => { if (x !== N && x > 9 && x < 1000) s.add(x); }); return shuffle([...s].slice(0, 5)).slice(0, 2); };
    const nombre = z => z === 'd' ? rand(2, 6) * 100 + rand(1, 9) : z === 'u' ? rand(2, 6) * 100 + rand(2, 9) * 10 : rand(1, 4) * 100 + rand(1, 8) * 10 + rand(1, 9);
    const GENS = [
      () => { const N = nombre(); return [N, materiel(...dec(N))]; },
      () => { const N = nombre(), [c, d, u] = dec(N); return [N, `${enC(c)}, ${enD(d)} et ${enU(u)}`]; },
      () => { const N = nombre('d'); return [N, materiel(...dec(N))]; },
      () => { const N = nombre('d'), [c, , u] = dec(N); return [N, `${enC(c)} et ${enU(u)}`]; },
      () => { const N = nombre(), [c, d, u] = dec(N); return [N, `${enU(u)}, ${enC(c)} et ${enD(d)}`]; },
      () => { const N = nombre('u'), [c, d] = dec(N); return [N, `${enD(d)} et ${enC(c)}`]; },
      () => { const N = rand(12, 29) * 10; return [N, enD(N / 10)]; },
      () => { const d = rand(11, 15), u = rand(1, 9); return [d * 10 + u, `${enD(d)} et ${enU(u)}`]; }
    ];
    return J.jeu(root, {
      ctx, nb: 8, classe: 'jg-lianes',
      regles: ['Aide le singe à traverser la rivière.', 'Touche la pierre qui porte le bon nombre.'],
      tour(api) {
        const [N, html] = GENS[api.n - 1]();
        api.consigne('Quel est ce nombre ?');
        const singe = J.img('singe', { class: 'jg-singe' });
        const pos = k => { singe.style.left = `${4 + k * 80 / api.nb}%`; };
        pos(api.n - 1);
        const scene = h('div', { class: 'jg-traversee' }, Array.from({ length: api.nb }, (_, i) => h('i', { style: `left:${9 + i * 80 / api.nb}%` })), singe, J.img('diamant', { class: 'jg-but' }));
        const opts = shuffle([{ html: String(N), ok: true }, ...leurres(N).map(x => ({ html: String(x), v: x }))]);
        const [c, d, u] = dec(N), conseil = ({ v = 0 }) => { const [x, y, z] = dec(v); return `${v}, c’est ${x ? `${enC(x)}, ` : ''}${enD(y)} et ${enU(z)}.`; };
        J.prevoir(...opts.filter(o => !o.ok).map(conseil));
        api.stage.append(scene, h('div', { class: 'jg-question', html }), J.choix(opts, op => {
          const r = api.essai(op.ok, { indice: op.ok ? '' : conseil(op), explique: `${enC(c)}, ${enD(d)} et ${enU(u)} : ${N}.` });
          if (r === 'juste') { singe.classList.add('saut'); pos(api.n); }
          return r;
        }, 'pierres'));
      }
    });
  };
})(window.MJ);
