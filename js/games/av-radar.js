/* Mini-jeu « Le radar des carrés » (5e · calculer avec les décimaux, partie V : carrés et cubes).
   La tour annonce un nombre (49) : six avions tournent sur l'écran radar avec un calcul (7², 7 × 2, 2³…).
   Il faut toucher celui qui vaut le nombre annoncé. Parfois c'est l'inverse : la tour annonce 7². Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const { fr, val, detail, eg } = MJ.Aero;

  const DECI = ['0,2²', '0,3²', '0,5²', '0,1²', '1,5²'];
  const POOL = [...Array.from({ length: 12 }, (_, i) => `${i + 1}²`), '2³', '3³', '4³', '5³', '10³', '2 × 3²', '3 × 4²', '2 × 5²', '5 × 2²', '(2 × 3)²', '(2 × 5)²', '10 × 3²', '2³ + 1', '10 − 3²', '7² − 4²', '3² + 4²', ...DECI];
  /* Pièges : a² confondu avec a × 2, a³ avec a × 3 */
  const piege = e => { const m = e.match(/^([\d,]+)([²³])$/); return m ? `${m[1]} × ${m[2] === '²' ? 2 : 3}` : e.includes('(') ? e.replace(/[()]/g, '') : null; };
  /* Une manche : { annonce, inverse, blips: [{ t, bon }], why } */
  function manche() {
    const e = pick(Math.random() < .55 ? POOL.slice(1, 17) : POOL), x = val(e), inverse = Math.random() < .35;
    const L = [{ t: inverse ? fr(x) : e, bon: true }], vus = [x];
    const ajout = (t, v) => { if (L.length < 6 && !vus.some(y => eg(y, v))) { vus.push(v); L.push({ t, bon: false }); } };
    const p = piege(e);
    if (p) ajout(inverse ? fr(val(p)) : p, val(p));
    for (const f of shuffle(POOL)) ajout(inverse ? fr(val(f)) : f, val(f));
    return { annonce: inverse ? e : fr(x), inverse, blips: shuffle(L), why: detail(e) };
  }

  function mount(root, { scoreId, backHref }) {
    let raf = 0;
    const demonter = MJ.Foire.jeu(root, {
      scoreId, backHref, classe: 'av-stage', titre: 'Le radar des carrés', bouton: '📡 Allumer le radar', titreTemps: 'Fin de la garde !',
      consigne: 'Touche l’avion qui vaut le nombre annoncé.', unite: ['avion repéré', 'avions repérés'], seuils: [7, 12],
      regles: ['La tour annonce un nombre, par exemple <strong>49</strong>. Touche vite l’avion qui porte un calcul égal à 49 : <strong>7²</strong>.', 'Attention : 7², ce n’est pas 7 × 2 !'],
      tour(api) {
        cancelAnimationFrame(raf);
        const M = manche(), sens = Math.random() < .5 ? 1 : -1, a0 = Math.random() * 6.28;
        let fait = false;
        const ecran = h('div', { class: 'av-radar' }, h('div', { class: 'av-faisceau' }));
        const toucher = el => {
          if (fait || api.fini()) return;
          fait = true;
          const bonne = blips.find(b => b._bon);
          bonne.classList.add('av-ok');
          if (el !== bonne) el.classList.add('av-ko');
          if (el === bonne) api.bon(M.why); else api.faux(M.why);
          api.plus(el === bonne ? 750 : 2400, () => this.tour(api));
        };
        const blips = M.blips.map((b, i) => {
          const el = h('button', { class: 'av-blip', type: 'button' }, h('i', { 'aria-hidden': 'true' }, '✈'), h('span', {}, b.t));
          el._a = a0 + i * Math.PI / 3; el._r = i % 2 ? 39 : 33; el._bon = b.bon;
          el.addEventListener('pointerdown', ev => { ev.preventDefault(); toucher(el); });
          el.addEventListener('click', () => toucher(el));
          return el;
        });
        ecran.append(...blips);
        const t0 = performance.now(), lent = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const bouger = t => {
          if (!ecran.isConnected || api.fini()) return;
          blips.forEach(b => { const a = b._a + (lent || fait ? (b._d || 0) : (b._d = sens * (t - t0) / 9000)); b.style.left = `${50 + b._r * Math.cos(a)}%`; b.style.top = `${50 + b._r * Math.sin(a)}%`; });
          raf = requestAnimationFrame(bouger);
        };
        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'fo-panneau-q' }, h('small', {}, M.inverse ? 'La tour annonce un calcul. Quel avion porte son résultat ?' : 'La tour annonce un nombre. Quel avion lui est égal ?'), h('strong', {}, M.annonce)), ecran);
        bouger(performance.now());
      }
    });
    return () => { cancelAnimationFrame(raf); demonter(); };
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['av-radar'] = mount;
  MJ.GAMES['av-radar'].manche = manche;   // pour les vérifications
})(window.MJ);
