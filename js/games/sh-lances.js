/* Mini-jeu « Les lances d'Aqua » (3e · vitesses et débits, partie III : D = V ÷ t, débits qui s'ajoutent, m³ et litres).
   Un réservoir doit être rempli exactement en un temps donné : calcule le débit nécessaire et ouvre les lances dont la somme convient.
   Toutes les combinaisons justes sont acceptées. Jeu de réflexion : 8 réservoirs, deux essais chacun. */
(function (MJ) {
  const { h, pick, rand, shuffle, sound } = MJ.U;
  const { nb } = MJ.Vit;
  const DEBITS = [5, 10, 15, 20, 25, 30, 40];

  function epreuve(n) {
    const lances = shuffle(DEBITS).slice(0, 5).sort((a, b) => a - b), D = shuffle(lances).slice(0, n < 2 ? 2 : pick([2, 3])).reduce((a, b) => a + b, 0);
    const type = n < 3 ? 'L' : pick(['L', 'm3', 'h', 'm3']);
    if (type === 'm3') { const t = pick([10, 20, 100].filter(x => D * x % 100 === 0)) || 20, v = D * t / 1000; return { lances, D, V: `${nb(v)} m³`, t: `${t} min`, why: `${nb(v)} m³ = ${nb(D * t)} L, et ${nb(D * t)} ÷ ${t} = ${D} L/min.` }; }
    if (type === 'h') { const k = pick([1, 2]), v = D * 60 * k; return { lances, D, V: `${nb(v)} L`, t: `${k} h`, why: `${k} h = ${60 * k} min, et ${nb(v)} ÷ ${60 * k} = ${D} L/min.` }; }
    const t = pick([4, 5, 6, 8, 10]); return { lances, D, V: `${nb(D * t)} L`, t: `${t} min`, why: `${nb(D * t)} ÷ ${t} = ${D} L/min.` };
  }
  /* Une combinaison de lances qui donne D */
  const solution = (L, D) => { for (let m = 1; m < 1 << L.length; m++) { const S = L.filter((_, i) => m >> i & 1); if (S.reduce((a, b) => a + b, 0) === D) return S; } return []; };

  function mount(root, { art, scoreId, backHref }) {
    let n = 0;
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'sh-stage sh-lances', titre: 'Les lances d’Aqua', bouton: '💧 Ouvrir l’eau', unite: ['réservoir rempli', 'réservoirs remplis'], titreFin: 'Tous les réservoirs sont pleins !',
      consigne: 'Choisis les lances à ouvrir, puis tourne la vanne.',
      regles: ['Un incendie menace ! Il faut remplir le réservoir des pompiers <strong>exactement</strong> dans le temps prévu. Calcule le <strong>débit</strong> nécessaire, puis ouvre les lances qui conviennent : leurs débits s’ajoutent.', 'Rappel : 1 m³ = 1 000 L. Tu as deux essais.'],
      tour(api) {
        const E = epreuve(n++), pris = new Set();
        let essais = 0, fini = false, coule = false;
        const eau = h('div', { class: 'sh-eau' }), total = h('output', { class: 'sh-ecran', 'aria-live': 'polite' }), somme = () => [...pris].reduce((a, i) => a + E.lances[i], 0);
        const maj = () => { total.textContent = `Débit total : ${somme()} L/min`; boutons.forEach((b, i) => { b.classList.toggle('sh-pris', pris.has(i)); b.setAttribute('aria-pressed', pris.has(i)); }); };
        const boutons = E.lances.map((d, i) => h('button', { class: 'sh-lance-bt', type: 'button', onclick: () => { if (fini || coule) return; pris.has(i) ? pris.delete(i) : pris.add(i); sound('flip'); maj(); } }, h('img', { src: art.img.robinet, alt: '' }), h('b', {}, `${d} L/min`)));
        const go = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fini || coule || api.fini()) return;
          if (!pris.size) { api.info.textContent = 'Ouvre au moins une lance !'; return; }
          coule = true; go.disabled = true;
          const S = somme(), ok = S === E.D;
          eau.classList.add('sh-monte'); eau.style.height = `${Math.min(100, 84 * S / E.D)}%`;
          api.plus(1300, () => {
            coule = false;
            if (ok) { fini = true; api.bon(E.why); }
            else if (!essais++) { api.essai(S < E.D ? 'Le temps est écoulé et le réservoir n’est pas plein : il faut plus de débit.' : 'Ça déborde avant la fin : le débit est trop grand.'); eau.classList.remove('sh-monte'); eau.style.height = '0'; go.disabled = false; return; }
            else { fini = true; const L = solution(E.lances, E.D); api.faux(`${E.why} Par exemple : ${L.join(' + ')}.`); boutons.forEach((b, i) => b.classList.toggle('sh-ok', L.includes(E.lances[i]))); }
            go.remove(); api.continuer();
          });
        } }, '🔧 Tourner la vanne');
        api.stage.innerHTML = '';
        api.stage.append(
          h('div', { class: 'sh-ligne' }, h('img', { class: 'sh-perso', src: art.img.aqua, alt: 'Aqua' }), h('div', { class: 'sh-panneau' }, h('small', {}, 'Mission des pompiers'), h('strong', {}, `Remplir ${E.V} en ${E.t}`)),
            h('div', { class: 'sh-bac' }, eau, h('span', { class: 'sh-trait', 'aria-hidden': 'true' }), h('b', {}, E.V))),
          h('div', { class: 'sh-robinets' }, boutons), total, go);
        maj();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sh-lances'] = mount;
})(window.MJ);
