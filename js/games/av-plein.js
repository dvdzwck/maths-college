/* Mini-jeu « Le plein de kérosène » (5e · calculer avec les décimaux, partie IV : diviser par un nombre décimal).
   Combien de jerricans de 0,75 L avec 6 L ? L'élève multiplie le dividende et le diviseur par 10 ou 100 (le même nombre pour les deux !)
   jusqu'à ce que le diviseur soit entier, puis donne le quotient. Jeu de réflexion : 8 pleins, sans limite de temps. */
(function (MJ) {
  const { h, rand, pick, shuffle, sound } = MJ.U;
  const { fr, num, eg } = MJ.Aero;
  const r = x => Math.round(x * 1e9) / 1e9;

  /* A ÷ B (quotient entier, au plus 30) */
  const cas = (d, q, p) => ({ A: r(d * q / p), B: d / p });
  const GENS = [
    () => cas(rand(2, 9), rand(3, 9), 10), () => cas(rand(2, 9), rand(3, 9), 10), () => cas(5, rand(6, 20), 10), () => cas(2, 5 * rand(2, 5), 10), () => cas(12, rand(3, 9), 10),
    () => cas(75, pick([2, 4, 8]), 100), () => cas(25, pick([4, 6, 8, 12]), 100), () => cas(rand(3, 9), rand(3, 9), 100), () => cas(15, pick([2, 4, 6]), 10), () => cas(25, rand(2, 8), 10)
  ];

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      serie: 8, scoreId, backHref, classe: 'av-stage', titre: 'Le plein de kérosène', bouton: '⛽ Brancher le tuyau', titreFin: 'Tous les réservoirs sont pleins !',
      consigne: 'Rends le diviseur entier sans changer le quotient.', unite: ['plein réussi', 'pleins réussis'],
      regles: ['Combien de jerricans peut-on remplir ? Il faut <strong>diviser par un nombre décimal</strong>.', 'Utilise les boutons × 10 pour que le <strong>diviseur devienne entier</strong>. Attention : si tu multiplies un seul des deux nombres, le quotient change !'],
      tour(api) {
        if (!sac.length) sac = shuffle(GENS);
        const { A, B } = sac.pop()(), q = r(A / B);
        let ka = 1, kb = 1, essais = 0, fait = false;
        const cA = h('output', { class: 'av-compteur' }), cB = h('output', { class: 'av-compteur' }), champ = h('input', { class: 'q-trou av-champ', size: 5, autocomplete: 'off', inputmode: 'decimal', 'aria-label': 'Quotient' });
        const montrer = () => { cA.textContent = fr(A * ka); cB.textContent = fr(B * kb); };
        const regler = (quoi, f) => {
          if (fait) return;
          const n = (quoi === 'a' ? ka : kb) * f;
          if (n < 1 || n > 1000) return;
          if (quoi === 'a') ka = n; else kb = n;
          sound('flip'); montrer();
        };
        const pompe = (nom, c, quoi) => h('div', { class: 'av-pompe' }, h('small', {}, nom), c, h('div', { class: 'av-pompe-bt' },
          h('button', { class: 'btn ghost', type: 'button', onclick: () => regler(quoi, 0.1), 'aria-label': `Diviser le ${nom} par 10` }, '÷ 10'), h('button', { class: 'btn', type: 'button', onclick: () => regler(quoi, 10), 'aria-label': `Multiplier le ${nom} par 10` }, '× 10')));
        const valider = h('button', { class: 'btn', type: 'button' }, '✔ Valider');
        const bidons = h('div', { class: 'av-bidons', 'aria-hidden': 'true' });
        const verifier = () => {
          if (fait || api.fini()) return;
          if (!champ.value.trim()) { api.info.textContent = 'Écris le quotient avant de valider.'; champ.focus(); return; }
          const x = num(q).check(champ.value), entier = Number.isInteger(r(B * kb)), equilibre = eg(ka, kb);
          const ok = x.ok && entier && equilibre;
          if (!ok && !essais++) {
            champ.classList.toggle('ko', !x.ok);
            api.essai(!equilibre ? `Tu as multiplié le dividende par ${fr(ka)} et le diviseur par ${fr(kb)} : le quotient a changé.` : !entier ? `Le diviseur ${fr(B * kb)} n’est pas encore entier.` : x.msg || `Combien de fois ${fr(B * kb)} dans ${fr(A * ka)} ?`);
            return;
          }
          fait = true; valider.remove(); champ.readOnly = true; champ.classList.remove('ko'); champ.classList.add(ok ? 'ok' : 'corrige'); champ.value = fr(q);
          const p = Number.isInteger(r(B * 10)) ? 10 : 100;
          ka = kb = ok ? ka : p; montrer();
          api.stage.querySelectorAll('.av-pompe-bt button').forEach(b => { b.disabled = true; });
          bidons.append(...Array.from({ length: q }, (_, i) => h('img', { src: art.img.jerrican, alt: '', style: `--i:${i}` })));
          const msg = `${fr(A)} ÷ ${fr(B)} = ${fr(A * ka)} ÷ ${fr(B * kb)} = ${fr(q)}${q > A ? ` : on divise par un nombre plus petit que 1, donc ${fr(q)} est plus grand que ${fr(A)}` : ''}.`;
          if (ok) api.bon(msg); else api.faux(msg);
          api.continuer();
        };
        valider.addEventListener('click', verifier);
        champ.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); verifier(); } });
        champ.addEventListener('input', () => champ.classList.remove('ko'));

        api.stage.innerHTML = '';
        api.stage.append(h('div', { class: 'av-station' }, h('img', { class: 'av-camion', src: art.img.citerne, alt: '' }), h('p', {}, `Il reste ${fr(A)} L de kérosène. Combien de jerricans de ${fr(B)} L peut-on remplir ?`)),
          h('div', { class: 'av-pompes' }, pompe('dividende', cA, 'a'), h('span', { class: 'av-geant' }, '÷'), pompe('diviseur', cB, 'b'), h('span', { class: 'av-geant' }, '='), h('div', { class: 'av-pompe av-res' }, h('small', {}, 'quotient'), champ)),
          h('div', { class: 'av-bas' }, valider), bidons);
        montrer();
      }
    });
  }

  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['av-plein'] = mount;
  MJ.GAMES['av-plein'].GENS = GENS;   // pour les vérifications
})(window.MJ);
