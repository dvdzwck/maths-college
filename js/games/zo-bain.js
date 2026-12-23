/* Mini-jeu « Le bain du petit hippo » (6e · chapitre 13, partie III) : choisir 2 ou 3 récipients qui remplissent exactement le bassin.
   Les contenances sont en mL, cL, dL ou L : on convertit avant d'ajouter. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, sound } = MJ.U;
  const NIV = [1, 1, 1, 2, 2, 2, 3, 3], TR = '#22382c';

  function mount(root, { art, scoreId, backHref }) {
    let num = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'zo-stage', serie: 8, titre: 'Le bain du petit hippo', bouton: '🛁 Faire couler le bain', titreFin: 'Le petit hippo est tout propre !', unite: ['bain réussi', 'bains réussis'],
      regles: ['Le petit hippo veut un bain rempli <strong>pile</strong> jusqu’au trait. Choisis les récipients à verser dans sa bassine.', 'Écris toutes les contenances dans la <strong>même unité</strong>, par exemple en cL, puis cherche celles qui se complètent.'],
      tour(api) {
        const U = MJ.Uni, { total, nb, sol, bidons } = U.bain(NIV[num++ % 8]), pris = new Set(); let essais = 0, fini = false;
        const cl = ml => U.mes(ml * 100, 'cL');
        const vue = h('div', { class: 'zo-bassine' }), somme = h('p', { class: 'zo-egal', 'aria-live': 'polite' });
        function remplir(ml) {
          const y = 150 - 86 * Math.min(ml / total, 1.25);
          vue.innerHTML = `<svg viewBox="0 0 320 170" role="img" aria-label="Bassine du petit hippo, avec un trait à ${U.mes(total, 'L')}"><image href="${art.img.hippo}" x="100" y="18" width="120" height="130" preserveAspectRatio="xMidYMax meet"/>${ml ? `<path class="zo-eau" d="M${30 + (150 - y) * -.08} ${y} q32 -7 65 0 t65 0 t65 0 t65 0 L278 152 H42 Z" fill="#4db8e8" fill-opacity=".85"/>` : ''}<path d="M20 44 L40 154 H280 L300 44" fill="none" stroke="${TR}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 64 H292" stroke="#d8293a" stroke-width="4" stroke-dasharray="9 7"/><text x="296" y="34" text-anchor="end" class="zo-svgt" fill="#b0202e">${U.mes(total, 'L')}</text></svg>`;
        }
        const cartes = bidons.map((b, i) => h('button', { class: 'zo-carte', type: 'button', 'aria-pressed': 'false', onclick: () => {
          if (fini || api.fini()) return;
          if (pris.has(i)) pris.delete(i);
          else if (pris.size >= nb) { api.info.textContent = `Pas plus de ${nb} récipients : repose d’abord un récipient.`; return; } else pris.add(i);
          sound('pop'); montrer();
        } }, h('span', { class: 'zo-recip', html: art.recipient(b.ml) }), h('strong', {}, U.mes(b.m, b.u))));
        const btn = h('button', { class: 'btn', onclick: verser }, 'Verser');
        function montrer() {
          cartes.forEach((c, i) => c.setAttribute('aria-pressed', pris.has(i)));
          somme.textContent = Array.from({ length: nb }, (_, k) => { const i = [...pris][k]; return i == null ? '…' : U.mes(bidons[i].m, bidons[i].u); }).join(' + ');
        }
        const enCl = l => `${l.map(cl).join(' + ')} = ${cl(l.reduce((s, x) => s + x, 0))}`;
        function verser() {
          if (fini || api.fini()) return;
          if (pris.size < nb) { api.info.textContent = `Choisis ${nb} récipients.`; return; }
          const l = [...pris].map(i => bidons[i].ml), s = l.reduce((a, x) => a + x, 0);
          remplir(s);
          const fin = bons => { fini = true; remplir(total); btn.remove(); cartes.forEach((c, i) => { const ok = bons.includes(bidons[i].ml); c.disabled = true; c.classList.toggle('zo-ok', ok); c.classList.toggle('zo-pale', !ok); }); somme.textContent = enCl(bons); api.continuer(); };
          if (s === total) { api.bon(`${U.mes(total, 'L')} = ${cl(total)} : pile au trait !`); return fin(l); }
          if (++essais === 1) return api.essai(`${enCl(l)} : ${s > total ? 'ça déborde' : 'il manque de l’eau'}, car ${U.mes(total, 'L')} = ${cl(total)}.`);
          api.faux(`Il fallait verser ${enCl(sol)}.`); fin(sol);
        }
        remplir(0); montrer();
        api.stage.dataset.rep = sol.map(x => bidons.findIndex(b => b.ml === x)).join(',');
        api.stage.replaceChildren(
          h('div', { class: 'zo-ordre', html: `Choisis <strong>${nb} récipients</strong> pour verser exactement <strong>${U.mes(total, 'L')}</strong>.` }),
          vue, h('div', { class: 'zo-rayon' }, cartes), somme, btn);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['zo-bain'] = mount;
})(window.MJ);
