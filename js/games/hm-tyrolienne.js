/* Mini-jeu « La tyrolienne de Cosmo » (4e · cosinus, partie II : calculer le côté adjacent).
   Le câble part du haut de la falaise : on connaît sa longueur et son angle avec le sol. On pose le camp au bon endroit du sol gradué
   (longueur du câble × cosinus), puis Cosmo s'élance. Série de 8 sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const W = 520, H = 430, X0 = 118, Y0 = 370, LP = 340;   // pied de la falaise, sol, longueur du câble en pixels

  const tirer = a => { const X = MJ.Cordee, c = pick([10, 20, 50, 100]), k = X.cosDe(a); return { a, c, k, pas: c / 10, d: Math.round(c * k), n: Math.round(k * 10) }; };

  function dessin(art, E, n, etat) {
    const { ROUGE, INK } = MJ.Cordee, petit = innerWidth < 620, fs = petit ? 25 : 18, f = z => z.toFixed(1);
    const vraiX = X0 + LP * E.k, ht = LP * Math.sin(E.a * Math.PI / 180), yS = Y0 - ht, x = X0 + LP * n / 10, juste = n === E.n;
    let g = '';
    for (let i = 0; i <= 10; i++) { const gx = X0 + LP * i / 10; g += `<path d="M${f(gx)} ${Y0 - 6} v14" stroke="${INK}" stroke-width="3"/>${petit && i % 2 ? '' : `<text x="${f(gx)}" y="${Y0 + 12 + fs}" text-anchor="middle" font-size="${fs}" fill="${INK}" class="ob-mes">${i * E.pas}</text>`}`; }
    const cable = etat ? `<path d="M${X0 - 8} ${f(yS)} L${f(vraiX)} ${Y0}" stroke="${ROUGE}" stroke-width="5"/>` : `<path d="M${X0 - 8} ${f(yS)} q14 60 -8 ${f(Math.min(110, ht * .6))}" fill="none" stroke="${ROUGE}" stroke-width="5" stroke-linecap="round"/>`;
    const arc = etat ? `<path d="M${f(vraiX - 44)} ${Y0} A44 44 0 0 1 ${f(vraiX - 44 * (vraiX - X0) / Math.hypot(vraiX - X0, ht))} ${f(Y0 - 44 * ht / Math.hypot(vraiX - X0, ht))}" fill="none" stroke="${ROUGE}" stroke-width="4"/><text x="${f(vraiX - 74)}" y="${Y0 - 12}" text-anchor="middle" font-size="${fs}" fill="${ROUGE}" stroke="#fff" stroke-width="5" class="ob-mes">${E.a}°</text>` : '';
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Une falaise et un sol gradué de 0 à ${E.c} mètres ; le camp est posé à ${n * E.pas} mètres"><rect width="${W}" height="${H}" fill="#d5ecfb"/>${art.pic(270, 560, Y0, 430, 150, '#b9cfe8', 3)}
      <path d="M0 ${Y0} H${W} V${H} H0 Z" fill="#fff"/><path d="M0 ${Y0} H${W}" stroke="${INK}" stroke-width="4"/><path d="M-6 ${Y0} V${f(yS + 8)} L30 ${f(yS - 4)} L${X0} ${f(yS + 4)} V${Y0} Z" fill="#6f8fbd" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><path d="M-6 ${f(yS + 12)} L30 ${f(yS - 2)} L${X0 - 2} ${f(yS + 6)} v14 l-20 10 l-24 -12 l-26 12 l-24 -8 Z" fill="#fff"/>
      ${g}${cable}${arc}<image href="${art.img.tente}" x="${f(x - 37)}" y="${Y0 - 41}" width="74" height="38"${etat && !juste ? ' opacity=".45"' : ''}/><path d="M${f(x)} ${Y0 - 2} l-9 16 h18 Z" fill="${etat ? (juste ? '#2b8a3e' : '#e03131') : '#f2792b'}" stroke="${INK}" stroke-width="2.5"/>
      <g class="${etat ? 'hm-glisse' : ''}" style="--dx:${f(vraiX - X0 - 12)}px;--dy:${f(ht - 34)}px"><image href="${art.img.cosmo}" x="${X0 - 66}" y="${f(yS - 48)}" width="62" height="55"/></g></svg>`;
  }

  function mount(root, { art, scoreId, backHref }) {
    let sac = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'hm-stage', titre: 'La tyrolienne de Cosmo', bouton: '🐂 Tendre le câble', titreFin: 'Cosmo est arrivé au camp !', unite: ['bon atterrissage', 'bons atterrissages'],
      regles: ['Cosmo descend de la falaise en tyrolienne. Tu connais la <strong>longueur du câble</strong> et son <strong>angle avec le sol</strong>.', 'Pose le camp sur le sol gradué, juste là où le câble arrivera : c’est le <strong>côté adjacent</strong> à l’angle.'],
      tour(api) {
        const X = MJ.Cordee, { fmt } = MJ.Trigo;
        if (!sac.length) sac = shuffle([26, 37, 46, 53, 60, 66, 60, 37]);
        const E = tirer(sac.pop()), zone = h('div', { class: 'hm-zone hm-haute' });
        let n = E.n > 5 ? 2 : 9, rates = 0, fait = false;
        const lu = h('strong', { class: 'hm-lu' });
        const bouger = v => { if (fait) return; n = Math.max(1, Math.min(10, v)); curseur.value = n; lu.textContent = `${n * E.pas} m`; zone.innerHTML = dessin(art, E, n); };
        const curseur = h('input', { type: 'range', min: 1, max: 10, step: 1, value: n, class: 'hm-curseur', 'aria-label': 'Position du camp', oninput: () => bouger(+curseur.value) });
        const pas = s => h('button', { type: 'button', class: 'hm-pas', 'aria-label': s < 0 ? 'Rapprocher le camp' : 'Éloigner le camp', onclick: () => bouger(n + s) }, s < 0 ? '−' : '+');
        const reglage = h('div', { class: 'hm-reglage' }, pas(-1), curseur, pas(1));
        const valider = h('button', { type: 'button', class: 'btn', onclick: () => {
          if (fait || api.fini()) return;
          const ok = n === E.n;
          if (!ok && !rates++) return api.essai(`cos(${E.a}°) = distance au sol ÷ ${E.c}, donc distance = ${E.c} × ${fmt(E.k)}.`);
          fait = true; zone.innerHTML = dessin(art, E, n, true); reglage.remove(); valider.remove();
          const why = `Distance = ${E.c} × cos(${E.a}°) ${X.eg(E.a)} ${E.c} × ${fmt(E.k)} = ${E.d} m.`;
          ok ? api.bon(why) : api.faux(why);
          api.continuer();
        } }, 'Poser le camp à ', lu);
        api.info.innerHTML = 'Le sol, le câble et la falaise forment un triangle rectangle.';
        bouger(n);
        api.stage.replaceChildren(h('div', { class: 'hm-question', html: `Câble de ${E.c} m, angle de ${E.a}° avec le sol.<br><span class="hm-donne">${X.donne(E.a)}</span>` }), zone, h('div', { class: 'hm-commandes' }, reglage, valider));
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['hm-tyrolienne'] = mount;
  MJ.GAMES['hm-tyrolienne'].tirer = tirer;   // pour les vérifications
})(window.MJ);
