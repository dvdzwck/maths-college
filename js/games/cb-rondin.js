/* Mini-jeu « Le rondin qui roule » (6e · chapitre 16, partie I) : le périmètre d'un cercle, déroulé sur une règle.
   Un rondin fait un tour complet : l'élève plante le drapeau à l'endroit où la marque rouge touchera de nouveau le sol
   (un peu plus de 3 fois le diamètre). Variantes : on donne le rayon ; ou bien on lit le trajet et on retrouve le diamètre.
   Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const D = 118, R = D / 2, SOL = 172, NB = 50;   // la règle mesure 5 diamètres, une graduation = un dixième du diamètre

  function mount(root, { art, scoreId, backHref }) {
    const { fmt, arr } = MJ.Aire;
    const ORDRE = ['d', 'd', 'r', 'inv', 'd', 'r', 'inv', 'r'];
    let num = 0, derniers = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'cb-stage', serie: 8, titre: 'Le rondin qui roule', bouton: '🪵 Faire rouler !', titreFin: 'Tous les rondins sont livrés !', unite: ['rondin bien placé', 'rondins bien placés'],
      regles: ['Le rondin fait <strong>un tour complet</strong>. Où sa marque rouge touchera-t-elle de nouveau le sol ? Plante le drapeau sur la règle.', 'Un tour, c’est le <strong>périmètre</strong> du cercle : un peu plus de 3 fois le diamètre (π ≈ 3,14).'],
      tour(api) {
        const genre = ORDRE[num++ % 8];
        let d, u; do { [d, u] = pick(genre === 'r' ? [[10, 'cm'], [2, 'm'], [20, 'cm'], [100, 'cm'], [4, 'dm']] : [[10, 'cm'], [1, 'm'], [2, 'm'], [20, 'cm'], [100, 'cm'], [5, 'dm']]); } while (derniers.includes(genre + d));
        derniers = [...derniers, genre + d].slice(-3);
        const tour = arr(3.14 * d), g = i => arr(i * d / 10), calcul = `π × ${fmt(d)} ≈ 3,14 × ${fmt(d)} = ${fmt(tour)} ${u}`;
        const pourquoi = `${genre === 'r' ? `Le diamètre vaut 2 × ${fmt(d / 2)} = ${fmt(d)} ${u}. ` : ''}Un tour mesure ${calcul}.`;
        let pos = 0, fige = genre === 'inv', essais = 0;

        let regle = '';
        for (let i = 0; i <= NB; i++) { const x = i * D / 10, k = i % 10 ? (i % 5 ? 10 : 17) : 25; regle += `<path d="M${x} ${SOL + 6} v${k}" stroke="#3b2a1a" stroke-width="${i % 10 ? 1.8 : 3.5}"/>`; if (i % 10 === 0) regle += `<text x="${x}" y="${SOL + 56}" text-anchor="middle" class="cb-lab" font-size="25">${fmt(g(i))}</text>`; }
        const cote = genre === 'inv' ? '' : genre === 'r'
          ? `<path d="M0 0 L${-R} 0" stroke="#1d5fbf" stroke-width="5"/><text x="-4" y="${-R - 12}" text-anchor="middle" class="cb-lab" font-size="25" fill="#1d5fbf">rayon ${fmt(d / 2)} ${u}</text>`
          : `<path d="M${-R} 0 H${R}" stroke="#1d5fbf" stroke-width="5"/><text x="-4" y="${-R - 12}" text-anchor="middle" class="cb-lab" font-size="25" fill="#1d5fbf">diamètre ${fmt(d)} ${u}</text>`;
        const piste = h('div', { class: 'cb-piste', tabindex: fige ? null : 0, role: fige ? null : 'slider', 'aria-label': fige ? null : `Position du drapeau, en ${u}`, 'aria-valuemin': 0, 'aria-valuemax': g(NB), 'aria-valuenow': 0,
          html: `<svg viewBox="-112 0 730 236" aria-hidden="true"><rect x="-112" y="${SOL}" width="730" height="64" fill="#f3dcae"/><path d="M-112 ${SOL} H618" stroke="#3b2a1a" stroke-width="4"/>${regle}<text x="-60" y="${SOL + 40}" text-anchor="middle" class="cb-lab" font-size="25">${u}</text>
            <path class="cb-trace" d="M0 ${SOL} H${Math.PI * D}" stroke="#c22f2f" stroke-width="9" stroke-dasharray="${Math.PI * D}" stroke-dashoffset="${fige ? 0 : Math.PI * D}"/>
            <g class="cb-drapeau" style="transform:translate(0px,0px)"${fige ? ' visibility="hidden"' : ''}><path d="M0 ${SOL} V84" stroke="#3b2a1a" stroke-width="5"/><path d="M2 84 l42 15 l-42 15 Z" fill="#ffd84a" stroke="#3b2a1a" stroke-width="3.5"/></g>
            <g class="cb-roule" style="transform:translate(${fige ? Math.PI * D : 0}px,${SOL - R}px)"><g class="cb-tourne">${art.rondin(R - 2)}</g>${cote}</g></svg>` });
        const svg = piste.querySelector('svg'), drapeau = piste.querySelector('.cb-drapeau'), roule = piste.querySelector('.cb-roule'), tourne = piste.querySelector('.cb-tourne'), trace = piste.querySelector('.cb-trace');
        const lu = h('output', { class: 'cb-lu', 'aria-live': 'polite' }, `0 ${u}`);
        function mettre(i) {
          if (fige || api.fini()) return;
          pos = Math.max(0, Math.min(NB, i));
          drapeau.style.transform = `translate(${pos * D / 10}px,0px)`;
          lu.textContent = `${fmt(g(pos))} ${u}`; piste.setAttribute('aria-valuenow', g(pos));
        }
        const lire = e => { const r = svg.getBoundingClientRect(); mettre(Math.round(((e.clientX - r.left) / r.width * 730 - 112) / (D / 10))); };
        piste.addEventListener('pointerdown', e => { if (fige) return; e.preventDefault(); lire(e); const mv = ev => lire(ev), up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); }; window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); });
        piste.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[e.key]; if (k) { e.preventDefault(); mettre(pos + k); } });
        const derouler = () => { roule.classList.add('cb-anime'); tourne.classList.add('cb-anime'); trace.classList.add('cb-anime'); void svg.getBoundingClientRect(); roule.style.transform = `translate(${Math.PI * D}px,${SOL - R}px)`; tourne.style.transform = 'rotate(360deg)'; trace.style.strokeDashoffset = 0; };

        const ordre = h('div', { class: 'cb-ordre' });
        if (genre === 'inv') {
          ordre.innerHTML = `Le rondin a fait un tour complet : il a parcouru environ <strong>${fmt(tour)} ${u}</strong>.<br>Quel est son <strong>diamètre</strong> ?`;
          const faux = [...new Set([d / 2, 2 * d, 3 * d, arr(tour / 4)])].filter(x => x !== d).slice(0, 3);
          const R4 = MJ.Explo.essais(api, shuffle([{ html: `${fmt(d)} ${u}`, bon: true }, ...faux.map(x => ({ html: `${fmt(x)} ${u}`, bon: false }))]), { indice: 'Le tour mesure un peu plus de 3 fois le diamètre.', pourquoi: `${calcul}.` });
          api.stage.replaceChildren(ordre, piste, R4.el);
          delete api.stage.dataset.rep;
          return;
        }
        ordre.innerHTML = `Ce rondin a un <strong>${genre === 'r' ? 'rayon' : 'diamètre'} de ${fmt(genre === 'r' ? d / 2 : d)} ${u}</strong>.<br>Où sera la marque rouge après <strong>un tour</strong> ?`;
        const bt = h('button', { class: 'btn', type: 'button', onclick: () => {
          if (fige || api.fini()) return;
          if (!pos) { api.info.textContent = 'Place d’abord le drapeau : touche la règle, ou utilise − et +.'; return; }
          const ok = pos === 31 || pos === 32;
          if (!ok && !essais++) return api.essai(genre === 'r' && (pos === 15 || pos === 16) ? 'Attention, c’est le rayon qui est donné : le diamètre est deux fois plus grand.' : `Le tour mesure un peu plus de <strong>3 fois le diamètre</strong>${genre === 'r' ? `, et le diamètre vaut ${fmt(d)} ${u}` : ''}. ${pos < 31 ? 'Le rondin ira plus loin.' : 'Le rondin n’ira pas si loin.'}`);
          fige = true; reglage.remove();
          derouler();
          ok ? api.bon(pourquoi) : api.faux(pourquoi);
          api.continuer();
        } }, 'Rouler !');
        const pas = (t, k, l) => h('button', { type: 'button', class: 'cb-pas', 'aria-label': l, onclick: () => mettre(pos + k) }, t);
        const reglage = h('div', { class: 'cb-reglage' }, pas('−', -1, 'Reculer d’une graduation'), lu, pas('+', 1, 'Avancer d’une graduation'), bt);
        api.stage.dataset.rep = 31;
        api.stage.replaceChildren(ordre, piste, reglage);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cb-rondin'] = mount;
})(window.MJ);
