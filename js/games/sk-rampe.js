/* Mini-jeu « La rampe de Noé » (6e · angles, partie III : construire un angle de mesure donnée).
   On fait tourner la planche autour du sommet O (doigt, souris, boutons ou flèches du clavier) pour construire l'angle demandé,
   puis Noé ou Ollie la descend. Le 0 est à droite ou à gauche. Série de 8 questions sans chrono, deux essais. */
(function (MJ) {
  const { h, pick, shuffle } = MJ.U;
  const tirer = (sens, n = 1) => ({ sens, a: n <= 4 ? pick([20, 30, 40, 50, 60, 110, 120, 130, 140, 150]) : pick([15, 25, 35, 45, 55, 65, 75, 105, 115, 125, 135, 145, 155]) });

  function mount(root, { art, scoreId, backHref }) {
    let sac = [], n = 0;
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'sk-stage', titre: 'La rampe de Noé', bouton: '🔨 Construire', titreFin: 'Le skatepark est construit !', unite: ['rampe réussie', 'rampes réussies'],
      consigne: 'Tourne la planche, puis valide.',
      regles: ['Fais tourner la <strong>planche</strong> autour de ' + MJ.Skate.it('O') + ' pour construire l’angle demandé avec ' + MJ.Skate.dd('O', 'x') + '.', 'Pars bien du <strong>0</strong> qui est sur ' + MJ.Skate.dd('O', 'x') + '. Si la rampe est juste, on peut la descendre !'],
      tour(api) {
        const S = MJ.Skate, R = S.R;
        if (!sac.length) { sac = shuffle(['d', 'd', 'd', 'd', 'g', 'g', 'g', 'g']); n = 0; }
        const E = tirer(sac.pop(), ++n), but = S.dirRap(E.a, E.sens), zone = h('div', { class: 'sk-plan sk-tourne', tabindex: 0, role: 'slider', 'aria-label': 'La planche', 'aria-valuemin': 0, 'aria-valuemax': 180 });
        let dir = 90, essais = 0, fait = false;
        zone.innerHTML = S.figRap({ a: null, sens: E.sens, plus: '<g class="sk-mobile"></g>' });
        const svg = zone.querySelector('svg'), mobile = zone.querySelector('.sk-mobile');
        /* pendant la construction, la planche est transparente : on lit les graduations dessous, au ras du trait central */
        const planche = d => `<g transform="rotate(${-d})"><g opacity="${fait ? 1 : .3}"><path d="M0 0 H262" stroke="#1f2540" stroke-width="15" stroke-linecap="round"/><path d="M0 0 H262" stroke="#d9984f" stroke-width="9" stroke-linecap="round"/></g>${fait ? '' : '<path d="M0 0 H262" stroke="#1f2540" stroke-width="3" stroke-linecap="round"/>'}</g>`;
        const dessiner = () => {
          const x = Math.round(272 * Math.cos(dir * Math.PI / 180)), y = Math.round(-272 * Math.sin(dir * Math.PI / 180));
          mobile.innerHTML = planche(dir) + (fait ? '' : `<circle cx="${x}" cy="${y}" r="18" fill="#ffd23f" stroke="#1f2540" stroke-width="4"/>`) + '<circle r="9" fill="#ff5d4a" stroke="#1f2540" stroke-width="4"/>';
          zone.setAttribute('aria-valuenow', dir); zone.setAttribute('aria-valuetext', `planche à la graduation ${dir} de l’échelle bleue, ${180 - dir} de l’échelle orange`);
        };
        const poser = d => { if (fait || api.fini()) return; dir = Math.max(0, Math.min(180, d)); dessiner(); };
        const suivre = e => {
          const m = svg.getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d;
          if (Math.hypot(x, y) < 25) return;
          const d = Math.atan2(-y, x) * 180 / Math.PI;
          poser(d < -90 ? 180 : d < 0 ? 0 : Math.round(d / 5) * 5);
        };
        zone.addEventListener('pointerdown', e => { if (fait) return; e.preventDefault(); zone.focus({ preventScroll: true }); try { zone.setPointerCapture(e.pointerId); } catch { /* pointeur déjà relâché */ } suivre(e); });
        zone.addEventListener('pointermove', e => { if (e.buttons && !fait) suivre(e); });
        zone.addEventListener('keydown', e => { const k = { ArrowLeft: 5, ArrowUp: 5, ArrowRight: -5, ArrowDown: -5 }[e.key]; if (k) { e.preventDefault(); poser(dir + k); } else if (e.key === 'Enter') valider(); });

        function valider() {
          if (fait || api.fini()) return;
          const vu = E.sens === 'd' ? dir : 180 - dir, juste = dir === but;
          if (!juste && !essais++) return api.essai(vu === 180 - E.a ? `Ta rampe mesure ${vu}° : tu es parti du mauvais 0. ${S.dd('O', 'x')} est sur le 0 de l’échelle ${S.NOMECH[E.sens]}.` : `Ta rampe mesure ${vu}°. Cherche ${E.a} sur l’échelle ${S.NOMECH[E.sens]}.`);
          fait = true; dir = but; dessiner();
          mobile.innerHTML += S.rider(pick([art.img.grenouille, art.img.casque]), but);
          zone.classList.remove('sk-tourne'); barre.remove();
          const why = `${S.ang('xOy')} = ${E.a}°, lu sur l’échelle ${S.NOMECH[E.sens]}. C’est un angle ${S.nature(E.a)}.`;
          juste ? api.bon(why) : api.faux(why);
          api.continuer();
        }
        const bt = (t, d, dit) => h('button', { class: 'btn ghost rj-fleche', type: 'button', 'aria-label': dit, onclick: () => poser(dir + d) }, t);
        const barre = h('div', { class: 'rj-boutons' }, bt('↺ 5°', 5, 'Tourner de 5 degrés vers la gauche'), h('button', { class: 'btn', type: 'button', onclick: valider }, 'Valider la rampe'), bt('5° ↻', -5, 'Tourner de 5 degrés vers la droite'));
        api.stage.replaceChildren(h('div', { class: 'sk-question', html: `Construis ${S.ang('xOy')} = <strong class="sk-grand">${E.a}°</strong>` }), zone, barre);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['sk-rampe'] = mount;
  MJ.GAMES['sk-rampe'].tirer = tirer;   // pour les vérifications
})(window.MJ);
