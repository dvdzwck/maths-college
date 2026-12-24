/* Mini-jeu « La racine qui pousse » (4e · racine carrée, partie II : encadrer entre deux entiers).
   La forêt en coupe : sous l'arbre, une droite graduée et un terrier entre deux entiers qui se suivent.
   On touche le terrier où √n va arriver ; la racine pousse alors jusqu'à sa vraie place. Jeu de réflexes : 60 s, 3 vies. */
(function (MJ) {
  const { h, rand, sound } = MJ.U;
  const O = '#1d2f2a', NB = 6, X0 = 48, PAS = 104, Y = 300;

  function tirer(n, avant) {
    let N; do N = n < 3 ? MJ.Rac.nonParfait(2, 40) : MJ.Rac.nonParfait(5, 143); while (N === avant);
    const k = Math.floor(Math.sqrt(N)), debut = Math.max(0, Math.min(12 - NB, k - rand(0, NB - 1)));
    return { N, k, debut };
  }

  function dessin(E, fini) {
    const { RS, t_, IMG } = MJ.Rac, X = v => X0 + (v - E.debut) * PAS, xr = X(Math.sqrt(E.N));
    let s = '';
    for (let i = 0; i < NB; i++) { const a = E.debut + i, x = X(a); s += `<g class="rm-terrier" data-k="${a}" tabindex="0" role="button" aria-label="Entre ${a} et ${a + 1}"><rect x="${x}" y="196" width="${PAS}" height="150" fill="transparent"/><path class="rm-trou" d="M${x + 9} 288 V250 Q${x + 9} 210 ${x + 52} 210 Q${x + 95} 210 ${x + 95} 250 V288 Z" fill="#4a3120" stroke="${O}" stroke-width="4"/></g>`; }
    for (let i = 0; i <= NB; i++) { const a = E.debut + i, borne = fini && (a === E.k || a === E.k + 1); s += `<path d="M${X(a)} ${Y - 12} V${Y + 12}" stroke="#fff" stroke-width="6"/>${t_(X(a), Y + 44, a, 34, borne ? '#ffd25e' : '#fff')}${borne ? RS(X(a), Y + 80, a * a, 26, '#ffd25e') : ''}`; }
    return `<svg viewBox="0 0 720 390" role="group" aria-label="La forêt en coupe : choisis le terrier où la racine va arriver"><rect width="720" height="390" fill="#8a5a36"/><rect width="720" height="136" fill="#bfe6f2"/><path d="M0 128 Q180 114 360 126 T720 122 V156 H0 Z" fill="#5fb56c"/>
      <g fill="#a87449"><circle cx="70" cy="178" r="7"/><circle cx="610" cy="186" r="9"/><circle cx="190" cy="190" r="5"/><circle cx="530" cy="172" r="5"/></g>
      <image href="${IMG}maison.png" x="60" y="42" width="92" height="86"/><image href="${IMG}renard.png" x="556" y="58" width="82" height="71"/><image href="${IMG}champi-violet.png" x="196" y="88" width="30" height="38"/><image href="${IMG}champi-jaune.png" x="492" y="86" width="32" height="40"/>
      <image href="${IMG}arbre.png" x="278" y="2" width="164" height="192"/>${s}<path d="M20 ${Y} H700" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
      ${fini ? `<path class="rm-racine" pathLength="1" d="M360 168 C360 210 ${xr.toFixed(1)} 196 ${xr.toFixed(1)} ${Y}" fill="none" stroke="#ffd25e" stroke-width="11" stroke-linecap="round"/><circle cx="${xr.toFixed(1)}" cy="${Y}" r="10" fill="#ffd25e" stroke="${O}" stroke-width="4"/>` : ''}</svg>`;
  }

  function mount(root, { scoreId, backHref }) {
    let n = 0, avant = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, classe: 'rm-stage', titre: 'La racine qui pousse', bouton: '🌳 Faire pousser les racines', titreTemps: 'L’arbre s’endort !', seuils: [8, 15], unite: ['racine bien plantée', 'racines bien plantées'],
      consigne: 'Dans quel terrier la racine va-t-elle arriver ?',
      regles: [`La racine de l’arbre pousse jusqu’au nombre demandé, par exemple <strong>${MJ.Rac.R(30)}</strong>. Touche le terrier où elle va arriver, entre deux entiers.`, `Pense aux carrés parfaits : 25 < 30 < 36, donc ${MJ.Rac.R(30)} est entre 5 et 6.`],
      tour(api) {
        const E = tirer(n++, avant); avant = E.N; let fait = false;
        const zone = h('div', { class: 'rm-coupe', html: dessin(E) });
        const viser = k => {
          if (fait || api.fini()) return; fait = true; sound('flip');
          const ok = k === E.k, why = `${MJ.Rac.entre(E.N).why}.`;
          zone.innerHTML = dessin(E, true); zone.classList.add('rm-fini');
          zone.querySelectorAll('.rm-terrier').forEach(g => { const v = +g.dataset.k; if (v === E.k) g.classList.add('rm-oui'); else if (v === k) g.classList.add('rm-non'); });
          ok ? api.bon(why) : api.faux(why);
          api.suivant(ok ? 1300 : 3000);
        };
        const cible = e => e.target.closest('.rm-terrier');
        zone.addEventListener('click', e => { const g = cible(e); if (g) viser(+g.dataset.k); });
        zone.addEventListener('keydown', e => { const g = cible(e); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); viser(+g.dataset.k); } });
        api.stage.replaceChildren(h('div', { class: 'rm-question', html: `Où va arriver <b>${MJ.Rac.R(E.N)}</b> ?` }), zone);
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['rm-pousse'] = mount;
  Object.assign(MJ.GAMES['rm-pousse'], { tirer });   // pour les vérifications
})(window.MJ);
