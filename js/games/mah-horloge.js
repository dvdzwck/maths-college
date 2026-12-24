/* Mini-jeu « L'horloge de minuit » (4e · probabilités, partie II : issues qui n'ont pas la même chance).
   L'aiguille folle s'arrête au hasard. On règle l'angle du secteur vert (de 6° en 6°, comme les minutes) pour obtenir la probabilité
   demandée, ou on lit une probabilité sur l'horloge. Puis l'aiguille tourne pour de vrai. Jeu de réflexion : 8 horloges, deux essais. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound, frac, reduce } = MJ.U;
  const SIMPLES = [[1, 4], [1, 2], [3, 4], [1, 3], [2, 3], [1, 6]], DECIMAUX = [[1, 10], [1, 5], [3, 10], [2, 5], [3, 5], [1, 4], [3, 4], [1, 2]], CONTRAIRES = [[3, 4], [2, 3], [5, 6], [1, 4], [9, 10], [1, 2]];

  function tirer(type) {
    const { nb, contraire } = MJ.Proba, { COUL, ROUES, egalAngle } = MJ.Manoir;
    if (type === 'simple') { const [k, n] = pick(SIMPLES), d = 360 * k / n; return { type: 'regle', deg: d, but: `P(fantôme) = ${frac(k, n)}`, why: `${frac(k, n)} de 360° : ${k > 1 ? `360 ÷ ${n} × ${k}` : `360 ÷ ${n}`} = ${d}°.` }; }
    if (type === 'decimal') { const [k, n] = pick(DECIMAUX), d = 360 * k / n, p = k / n; return { type: 'regle', deg: d, but: `P(fantôme) = ${pick([nb(p), `${nb(100 * p)} %`])}`, why: `${nb(100 * p)} % de 360° : 360 × ${nb(p)} = ${d}°.` }; }
    if (type === 'contraire') { const [k, n] = pick(CONTRAIRES), d = 360 * (n - k) / n; return { type: 'regle', deg: d, but: `P(pas de fantôme) = ${frac(k, n)}`, why: `P(fantôme) = 1 − ${frac(k, n)} = ${frac(n - k, n)}, et ${frac(n - k, n)} de 360° = ${d}°.` }; }
    const D = shuffle(pick(ROUES.filter(r => r.every(Boolean)))), c = shuffle(['o', 'v', 'm']), i = rand(0, 2), un = COUL[c[i]].un, cache = type === 'cache';
    return { type: 'lire', parts: D.map((deg, k) => ({ deg, c: c[k], ...(cache && k === i ? { t: '?' } : {}) })), i, un, but: `P(${un}) = ?`, k: D[i],
      why: `${cache ? `360 − ${D.filter((_, k) => k !== i).join(' − ')} = ${D[i]}°. ` : ''}P(${un}) = ${egalAngle(D[i])}.`, autres: D.filter((_, k) => k !== i).map(x => reduce(x, 360)) };
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'mah-stage', titre: 'L’horloge de minuit', bouton: '🕛 Remonter l’horloge', unite: ['horloge réussie', 'horloges réussies'], titreFin: 'Dong ! Toutes les horloges sont réglées\u00a0!',
      consigne: 'La probabilité est proportionnelle à l’angle : le tour complet fait 360°.',
      regles: ['L’aiguille folle s’arrête <strong>au hasard</strong>. Si elle s’arrête sur le secteur vert, un fantôme sort de l’horloge !', 'Règle l’<strong>angle</strong> du secteur vert pour obtenir la probabilité demandée. Un tour complet mesure 360°, et chaque minute mesure 6°.'],
      tour(api) {
        const { COUL, horloge, propose, echo } = MJ.Manoir;
        if (!sac.length) sac = [...shuffle(['decimal', 'contraire', 'lire', 'cache', 'decimal', 'contraire']), 'lire', 'simple'];
        const E = tirer(sac.pop()), R = E.type === 'regle'; let essais = 0, fait = false, deg = R ? 36 * pick([2, 4, 6]) + 12 : 0;
        const parts = () => (R ? [{ deg, c: 'v', t: '' }, { deg: 360 - deg, c: 'b', t: '' }] : E.parts);
        const zone = h('div', { class: 'mah-cadran' }), sortie = h('p', { class: 'mah-sortie', 'aria-live': 'polite' });
        const dessiner = (aiguille = null) => { zone.innerHTML = horloge(parts(), { minutes: true, aiguille: aiguille == null && !R ? 0 : aiguille, classe: R && !fait ? 'mah-reglable' : '' }); };
        /* L'aiguille tourne pour de vrai : un angle au hasard */
        const tourner = () => {
          const L = parts().filter(p => p.deg), a = Math.random() * 360; let s = 0, k = 0;
          while (k < L.length - 1 && a >= s + L[k].deg) s += L[k++].deg;
          const fin = 1080 + a; dessiner(fin);
          const g = zone.querySelector('.mah-aiguille');
          if (g.animate) g.animate([{ transform: 'rotate(0deg)' }, { transform: `rotate(${fin}deg)` }], { duration: 1500, easing: 'cubic-bezier(.15, .7, .2, 1)' });
          api.plus(1500, () => { sortie.innerHTML = R ? (L[k].c === 'v' ? `<img src="${art.img.farceur}" alt=""> Bouh ! Un fantôme sort de l’horloge.` : 'Pas de fantôme cette fois.') : `L’aiguille s’arrête sur le <b>${COUL[L[k].c].un}</b>.`; });
        };
        const finir = juste => { fait = true; (juste ? api.bon : api.faux)(E.why); if (reglage) reglage.remove(); tourner(); api.continuer(); };
        let reglage = null, bas;
        if (R) {
          const valeur = h('strong', { class: 'mah-angle' }), curseur = h('input', { type: 'range', min: 0, max: 360, step: 6, value: deg, 'aria-label': 'Angle du secteur vert, en degrés' });
          const regler = v => { if (fait || api.fini()) return; deg = Math.max(0, Math.min(360, Math.round(v / 6) * 6)); curseur.value = deg; valeur.textContent = `${deg}°`; dessiner(); };
          curseur.addEventListener('input', () => regler(+curseur.value));
          /* On peut aussi tirer le bord du secteur directement sur l'horloge */
          const viser = e => { const r = zone.firstChild.getBoundingClientRect(), a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI + 90, v = (a + 360) % 360; regler(v < 3 && deg > 180 ? 360 : v); };
          let tient = false;
          zone.addEventListener('pointerdown', e => { if (fait) return; tient = true; e.preventDefault(); zone.setPointerCapture(e.pointerId); viser(e); });
          zone.addEventListener('pointermove', e => { if (tient) viser(e); });
          ['pointerup', 'pointercancel'].forEach(t => zone.addEventListener(t, () => { tient = false; }));
          const valider = h('button', { class: 'btn', type: 'button', onclick: () => {
            if (fait || api.fini()) return;
            const ok = deg === E.deg;
            if (!ok && !essais++) return api.essai(`Avec ${deg}°, P(fantôme) = ${MJ.Proba.decimal(deg, 360) ? '' : 'environ '}${MJ.Proba.nb(Math.round(deg / 3.6) / 100)}. Calcule la bonne part de 360°.`);
            if (!ok) deg = E.deg;
            finir(ok);
          } }, 'Lancer l’aiguille');
          bas = reglage = h('div', { class: 'mah-reglage' }, h('div', { class: 'mah-ligne' }, h('button', { type: 'button', class: 'fo-rep mah-pas', 'aria-label': 'Moins 6 degrés', onclick: () => regler(deg - 6) }, '−'), valeur, h('button', { type: 'button', class: 'fo-rep mah-pas', 'aria-label': 'Plus 6 degrés', onclick: () => regler(deg + 6) }, '+')), curseur, valider);
          regler(deg);
        } else {
          const rep = propose(E.k, 360, [...E.autres, [360 - E.k, 360], [E.k, 540]]);
          const bts = rep.map((r, j) => h('button', { type: 'button', class: 'fo-rep', html: r.html, onclick: () => {
            if (fait || api.fini() || bts[j].disabled) return;
            bts[j].classList.add(r.bon ? 'fo-bon' : 'fo-mauvais'); bts[j].disabled = true;
            if (!r.bon && !essais++) return api.essai('Divise l’angle du secteur par 360°, puis simplifie.');
            bts.forEach((b, x) => { b.disabled = true; if (rep[x].bon) b.classList.add('fo-bon'); });
            finir(r.bon);
          } }));
          bas = h('div', { class: 'fo-choix mah-quatre' }, bts); dessiner();
        }
        api.stage.replaceChildren(h('p', { class: 'mah-question', html: E.but }), h('div', { class: 'mah-duo' }, zone, h('div', { class: 'mah-cote' }, bas, sortie, echo(api))));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['mah-horloge'] = mount;
  Object.assign(mount, { tirer });   // pour les vérifications
})(window.MJ);
