/* Mini-jeu « La soute à bagages » (5e · calculer avec les décimaux, partie III : distributivité).
   La soute est un rectangle. Développer : on la coupe en deux compartiments faciles à calculer (7 × 102 = 7 × 100 + 7 × 2).
   Factoriser : on réunit deux compartiments de même hauteur (4,7 × 13 + 4,7 × 87 = 4,7 × 100).
   Jeu de réflexion : 8 soutes, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const { fr, num, rectangle } = MJ.Aero;
  const r = x => Math.round(x * 1e9) / 1e9;

  /* Développer : k × (a ± b) ; Factoriser : k × a ± k × b */
  const D = (k, a, b, s) => ({ type: 'dev', k, a, b, s, n: r(s === '+' ? a + b : a - b) });
  const F = (k, a, b, s) => ({ type: 'fac', k, a, b, s, n: s === '+' ? a + b : a - b });
  const GENS = [
    () => D(rand(3, 9), 100, pick([1, 2, 3]), '+'), () => D(rand(3, 9), 100, pick([1, 2]), '−'), () => D(rand(3, 9), 10, 0.1, '−'), () => D(pick([4, 6, 8]), 10, 0.5, '+'), () => D(pick([5, 6, 8]), 20, pick([1, 2]), '−'),
    () => { const a = pick([13, 27, 36, 45, 62]); return F(pick([4.7, 3.6, 5.2]), a, 100 - a, '+'); }, () => { const a = pick([6, 7, 8]); return F(pick([7.3, 2.8, 9.4]), a, 10 - a, '+'); }, () => { const b = rand(2, 6); return F(pick([1.2, 3.4, 5.6]), 10 + b, b, '−'); }
  ];
  /* Découpages proposés : un seul redonne la bonne longueur */
  const coupes = ({ a, b, s, n }) => {
    const bon = `${fr(a)} ${s} ${fr(b)}`, L = [`${fr(a)} ${s === '+' ? '−' : '+'} ${fr(b)}`, `${fr(a)} ${s} ${fr(b * 10)}`, `${fr(a / 10)} ${s} ${fr(b)}`];
    return shuffle([{ html: bon, bon: true }, ...L.map(html => ({ html, bon: false }))]).map(c => ({ ...c, n }));
  };

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'av-stage', titre: 'La soute à bagages', bouton: '🧳 Ouvrir la soute', titreFin: 'Soutes bien rangées !',
      consigne: 'Coupe la soute ou réunis les compartiments pour calculer de tête.', unite: ['soute réussie', 'soutes réussies'],
      regles: ['Le plancher de la soute est un <strong>rectangle</strong> : son aire est le produit de ses deux dimensions.', 'Pour 7 × 102, <strong>coupe</strong> la soute en 100 et 2 : 7 × 100 + 7 × 2. Pour 4,7 × 13 + 4,7 × 87, <strong>réunis</strong> les deux compartiments : 4,7 × 100.'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const E = sac.pop()(), { k, a, b, s, n } = E, K = fr(k), moins = s === '−';
        const enonce = E.type === 'dev' ? `${K} × ${fr(n)}` : `${K} × ${a} ${s} ${K} × ${b}`, resultat = r(k * n);
        const fig = h('div', { class: 'av-soute' }), zone = h('div', { class: 'av-etapes' });
        const entier = () => rectangle({ k: K, a: '', b: '', total: '' }).replace(/<rect x="318"[^>]*>/, '').replace('width="260"', 'width="380"').replace(/<text x="188" y="170"[^>]*><\/text>/, `<text x="248" y="170" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="19" fill="#14324f">${fr(n)}</text>`).replace(/aria-label="[^"]*"/, `aria-label="Soute de dimensions ${K} et ${fr(n)}"`);
        const partage = (pa = '', pb = '') => rectangle({ k: K, a: fr(a), b: fr(b), dansA: pa, dansB: pb });
        const enleve = (pb = '') => rectangle({ k: K, a: fr(n), b: `${fr(b)} en trop`, dansB: pb, moins: true, total: fr(a) });

        /* Une ligne à compléter : texte avec des trous {0}, {1}… ; suite(ok) est appelé quand tout est juste ou corrigé */
        function question(texte, trous, suite, boutonTexte = '✔ Valider') {
          let essais = 0, fini = false;
          const p = h('p', { class: 'av-question', html: texte.replace(/\{(\d)\}/g, (_, i) => `<input class="q-trou av-champ" data-i="${i}" size="5" autocomplete="off" inputmode="decimal" aria-label="Réponse ${+i + 1}">`) });
          const champs = [...p.querySelectorAll('input')], bt = h('button', { class: 'btn', type: 'button' }, boutonTexte);
          const valider = () => {
            if (fini || api.fini()) return;
            const vide = champs.find(c => !c.value.trim());
            if (vide) { vide.focus(); return; }
            const res = trous.map((t, i) => t.check(champs[i].value));
            res.forEach((x, i) => { champs[i].classList.toggle('ok', x.ok); champs[i].classList.toggle('ko', !x.ok); });
            const ok = res.every(x => x.ok);
            if (!ok && !essais++) { api.essai([...new Set(res.filter(x => !x.ok && x.msg).map(x => x.msg))].join(' ') || 'Vérifie les cases en rouge.'); return; }
            fini = true; bt.remove();
            champs.forEach((c, i) => { c.readOnly = true; if (!res[i].ok) { c.classList.remove('ko'); c.classList.add('corrige'); c.value = trous[i].rep; } });
            suite(ok);
          };
          champs.forEach(c => { c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); valider(); } }); c.addEventListener('input', () => c.classList.remove('ko', 'ok')); });
          bt.addEventListener('click', valider);
          zone.append(p, bt); champs[0].focus({ preventScroll: true });
        }
        const finir = (ok, msg) => { if (ok) api.bon(msg); else api.faux(msg); api.continuer(); };

        function developper() {
          fig.innerHTML = entier();
          const boutons = h('div', { class: 'fo-choix' }, coupes(E).map(c => {
            const bt = h('button', { class: 'fo-rep', type: 'button' }, c.html);
            bt.addEventListener('click', () => {
              if (api.fini() || bt.disabled) return;
              if (!c.bon) { bt.disabled = true; bt.classList.add('fo-mauvais'); api.essai(`${c.html} ne fait pas ${fr(n)}.`); return; }
              sound('pop'); titre.remove(); boutons.remove();
              api.info.innerHTML = moins ? `${K} rangées de ${fr(a)}, puis on retire ce qui est en trop.` : 'La soute est coupée : calcule chaque compartiment.';
              fig.innerHTML = moins ? enleve(`${K} × ${fr(b)}`) : partage(`${K} × ${fr(a)}`, `${K} × ${fr(b)}`);
              question(`${K} × ${fr(n)} = ${K} × ${fr(a)} ${s} ${K} × ${fr(b)}<br>= {0} ${s} {1} = {2}`,
                [num(r(k * a)), num(r(k * b), { [b]: `${fr(b)} aussi est multiplié par ${K}.` }), num(resultat)], ok => finir(ok, `${enonce} = ${fr(k * a)} ${s} ${fr(k * b)} = ${fr(resultat)}.${ok ? ' Tu as développé.' : ''}`));
            });
            return bt;
          }));
          const titre = h('p', { class: 'av-question' }, `Comment couper ${fr(n)} pour calculer facilement ?`);
          zone.append(titre, boutons);
        }
        function factoriser() {
          fig.innerHTML = moins ? rectangle({ k: K, a: fr(n) === '10' ? '?' : '', b: `${b} en trop`, dansB: `${K} × ${b}`, moins: true, total: String(a) }) : partage(`${K} × ${a}`, `${K} × ${b}`);
          question(`Les deux compartiments ont la même hauteur : {0}<br>${enonce} = ${K} × ({1} ${s} {2})`, [num(k), num(a), num(b)], ok1 => {
            sound('pop'); fig.innerHTML = entier();
            question(`= ${K} × {0} = {1}`, [num(n), num(resultat, { [r(k * n * 10)]: 'Compte bien les zéros.' })], ok2 => finir(ok1 && ok2, `${enonce} = ${K} × ${n} = ${fr(resultat)}.${ok1 && ok2 ? ' Tu as factorisé.' : ''}`));
          }, 'Réunir les compartiments');
        }

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, E.type === 'dev' ? 'Développe' : 'Factorise'), h('strong', {}, enonce)),
          h('div', { class: 'av-chargement' }, h('img', { src: art.img.valises, alt: '' }), fig, h('img', { src: art.img.valiseVerte, alt: '' })), zone);
        if (E.type === 'dev') developper(); else factoriser();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['av-soute'] = mount;
  MJ.GAMES['av-soute'].GENS = GENS;   // pour les vérifications
})(window.MJ);
