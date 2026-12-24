/* Mini-jeu « Le ravitaillement » (4e · vitesses, partie III : débits).
   Il faut remplir la citerne exactement dans le temps donné. L'élève calcule le débit nécessaire, puis ouvre les bons robinets :
   leurs débits s'ajoutent. L'eau monte pour de vrai : pas assez, juste au trait, ou ça déborde. Jeu de réflexion : 6 citernes, deux essais. */
(function (MJ) {
  const { h, pick, shuffle, sound } = MJ.U;
  const { nb } = MJ.Vit;

  function partie(n) {
    const R = shuffle([5, 10, 15, 20, 30, 40]).slice(0, 4), k = n < 2 ? 2 : pick([2, 2, 3]), D = R.slice(0, k).reduce((a, b) => a + b, 0), t = pick(n < 2 ? [2, 3, 4, 5, 10] : [2, 4, 5, 10, 20]);
    const cube = n % 3 === 2;                                         // une citerne sur trois est donnée en m³
    if (cube ? (D * t) % 100 || D * t < 200 : D * t > 600) return partie(n);
    return { R: shuffle(R), D, t, V: D * t, cube };
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 6, scoreId, backHref, classe: 'vl-stage', titre: 'Le ravitaillement', bouton: '🚰 Ouvrir les robinets', unite: ['citerne bien remplie', 'citernes bien remplies'], titreFin: 'Le peloton n’aura pas soif !',
      consigne: 'Quels robinets faut-il ouvrir ?',
      regles: ['Le peloton arrive ! La citerne doit être pleine <strong>juste à temps</strong>. Calcule le <strong>débit</strong> nécessaire : volume ÷ durée.', 'Ouvre un ou plusieurs robinets : leurs débits <strong>s’ajoutent</strong>. Puis lance l’eau. Rappel : 1 m³ = 1 000 L.'],
      tour(api) {
        const P = partie(n++), ouverts = new Set(), vol = P.cube ? `${nb(P.V / 1000)} m³` : `${P.V} L`;
        let rates = 0, occupe = false, fini = false;
        const total = () => P.R.reduce((s, r, i) => s + (ouverts.has(i) ? r : 0), 0);
        const eau = h('div', { class: 'vl-eau' }), jets = h('div', { class: 'vl-jets' }, P.R.map(() => h('i', {})));
        const somme = h('p', { class: 'vl-somme', 'aria-live': 'polite' });
        const maj = () => { bts.forEach((b, i) => { b.setAttribute('aria-pressed', ouverts.has(i)); b.classList.toggle('vl-ouvert', ouverts.has(i)); }); somme.textContent = ouverts.size ? `Débit total : ${P.R.filter((_, i) => ouverts.has(i)).join(' + ')}${ouverts.size > 1 ? ` = ${total()}` : ''} L/min` : 'Tous les robinets sont fermés.'; };
        const bts = P.R.map((r, i) => h('button', { type: 'button', class: 'vl-robinet', 'aria-pressed': 'false', onclick: () => { if (occupe || fini || api.fini()) return; ouverts.has(i) ? ouverts.delete(i) : ouverts.add(i); sound('flip'); eau.style.transition = 'none'; eau.style.height = '0'; cuve.classList.remove('vl-deborde'); maj(); } },
          h('span', { class: 'vl-volant', 'aria-hidden': 'true' }), h('strong', {}, `${r}`), h('small', {}, 'L/min')));
        const cuve = h('div', { class: 'vl-cuve', role: 'img', 'aria-label': `Citerne de ${vol}` }, jets, eau, h('span', { class: 'vl-trait' }, vol));
        const couler = (D, fin) => {
          occupe = true; go.disabled = true; cuve.classList.remove('vl-deborde');
          [...jets.children].forEach((j, i) => j.classList.toggle('vl-coule', ouverts.has(i)));
          eau.style.transition = 'none'; eau.style.height = '0'; void eau.offsetWidth;
          eau.style.transition = 'height 1.4s linear'; eau.style.height = `${Math.min(100, D * P.t / P.V * 80)}%`;
          if (D * P.t > P.V) api.plus(1100, () => cuve.classList.add('vl-deborde'));
          api.plus(1500, () => { [...jets.children].forEach(j => j.classList.remove('vl-coule')); occupe = false; go.disabled = fini; fin(); });
        };
        const why = `${P.cube ? `${nb(P.V / 1000)} m³ = ${nb(P.V)} L. ` : ''}Débit = ${nb(P.V)} ÷ ${P.t} = ${P.D} L/min.`;
        const lancer = () => {
          if (occupe || fini || api.fini()) return;
          if (!ouverts.size) { api.info.textContent = 'Ouvre d’abord au moins un robinet.'; return; }
          const D = total();
          couler(D, () => {
            if (D === P.D) { fini = true; go.disabled = true; api.bon(why); return api.continuer(); }
            const c = `En ${P.t} min, il coule ${D} × ${P.t} = ${nb(D * P.t)} L : ${D > P.D ? 'ça déborde' : 'ce n’est pas assez'}.`;
            if (!rates++) return api.essai(`${c}${P.cube ? ` ${nb(P.V / 1000)} m³ = ${nb(P.V)} L.` : ''}`);
            fini = true; ouverts.clear();
            /* une bonne combinaison : la première dont la somme convient */
            for (let m = 1; m < 16; m++) if (P.R.reduce((s, r, i) => s + (m >> i & 1 ? r : 0), 0) === P.D) { P.R.forEach((_, i) => { if (m >> i & 1) ouverts.add(i); }); break; }
            maj(); couler(P.D, () => {}); api.faux(`${c} ${why}`); api.continuer();
          });
        };
        const go = h('button', { type: 'button', class: 'btn', onclick: lancer }, 'Faire couler l’eau');
        api.stage.innerHTML = '';
        api.stage.append(h('p', { class: 'vl-enonce', html: `Remplis <b>${vol}</b> en exactement <b>${P.t} min</b>.` }),
          h('div', { class: 'vl-poste' }, h('div', { class: 'vl-robinets' }, bts), cuve), somme, go, MJ.Velo.echo(api));
        maj();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['vl-citerne'] = mount;
  mount.partie = partie;
})(window.MJ);
