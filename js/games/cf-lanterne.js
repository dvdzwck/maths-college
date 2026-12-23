/* Mini-jeu « Le guetteur de la tour » (5e · angles, partie I : complémentaires et supplémentaires).
   Un angle rouge est donné : on tourne le rayon de la lanterne pour former son angle complémentaire ou supplémentaire.
   À la validation, les deux angles se mettent côte à côte et forment un angle droit ou un angle plat. Série de 8, sans chrono, deux essais. */
(function (MJ) {
  const { h, rand, shuffle } = MJ.U;
  const RAD = Math.PI / 180, OR = '#e8a100';

  function mount(root, { art, scoreId, backHref }) {
    let liste = [];
    return MJ.Explo.jeu(root, {
      scoreId, backHref, serie: 8, classe: 'rj-stage', titre: 'Le guetteur de la tour', bouton: '🔥 Allumer la lanterne', titreFin: 'La garde est finie !', unite: ['signal réussi', 'signaux réussis'],
      consigne: 'Tourne la lanterne, puis envoie le signal.',
      regles: ['Deux angles <strong>complémentaires</strong> font 90° ensemble. Deux angles <strong>supplémentaires</strong> font 180° ensemble.', 'Tourne le rayon jaune (en le tirant, ou avec le curseur) jusqu’à la bonne mesure.'],
      tour(api) {
        const A = MJ.Angl;
        if (!liste.length) liste = shuffle([90, 90, 90, 90, 180, 180, 180, 180]);
        const total = liste.pop(), mot = total === 90 ? 'complémentaire' : 'supplémentaire', donne = total === 90 ? rand(2, 16) * 5 : rand(3, 16) * 10, bon = total - donne;
        let angle = 0, essais = 0, fini = false;
        do angle = rand(2, 34) * 5; while (Math.abs(angle - bon) < 15);
        const plan = h('div', { class: 'rj-plan cf-guet' }), mesure = h('strong', { class: 'rj-valeur' });
        /* Cadre fixe : le sommet O reste au même endroit pendant que le rayon tourne */
        function dessiner(ensemble) {
          const F = A.dessin(17), O = [0, 0], c = Math.cos, s = Math.sin, u = (a, l) => [l * c(a * RAD), l * s(a * RAD)];
          const cone = (a, col) => { const [x1, y1] = u(a - 4, 150), [x2, y2] = u(a + 4, 150); F.brut(`<path d="M0 0 L${x1} ${-y1} L${x2} ${-y2} Z" fill="${col}" opacity=".45"/>`); };
          const depart = ensemble ? donne : 0, but = depart + angle;
          F.brut('<path d="M-16 26 L-12 3 H12 L16 26 Z" fill="#9aa1ad" stroke="#2b2230" stroke-width="3" stroke-linejoin="round"/>');
          cone(but, '#ffd84d');
          F.ligne(O, 0, ensemble && total === 180 ? 155 : 0, 155);
          if (ensemble) { F.secteur(O, 0, donne, { txt: `${donne}°`, c: A.ROUGE, r: 48 }); F.rayon(O, donne, 150, { c: A.ROUGE }); if (total === 90) F.rayon(O, 90, 150, { c: OR }); }
          F.secteur(O, depart, but, { txt: `${angle}°`, c: ensemble ? '#a86f00' : OR, r: 62 });
          F.rayon(O, but, 150, { c: OR, w: 4 });
          plan.innerHTML = F.svg({ aria: ensemble ? `Les angles de ${donne}° et ${angle}° côte à côte` : `Le rayon de la lanterne forme un angle de ${angle}°` });
          const svg = plan.querySelector('svg'); svg.setAttribute('viewBox', '-180 -185 360 220'); svg.removeAttribute('style');
          mesure.textContent = `${angle}°`;
        }
        const regler = a => { if (fini) return; angle = Math.max(5, Math.min(175, Math.round(a / 5) * 5)); curseur.value = angle; dessiner(); };
        const curseur = h('input', { type: 'range', min: 5, max: 175, step: 5, value: angle, 'aria-label': 'Angle du rayon en degrés', oninput: () => regler(+curseur.value) });
        const viser = e => { const m = plan.querySelector('svg').getScreenCTM(), x = (e.clientX - m.e) / m.a, y = (e.clientY - m.f) / m.d; if (Math.hypot(x, y) > 12) regler(y > 0 ? (x > 0 ? 5 : 175) : Math.atan2(-y, x) / RAD); };
        plan.addEventListener('pointerdown', e => { plan.setPointerCapture(e.pointerId); viser(e); });
        plan.addEventListener('pointermove', e => { if (plan.hasPointerCapture(e.pointerId)) viser(e); });
        const btn = h('button', { class: 'btn', type: 'button', onclick: valider }, 'Envoyer le signal');
        function valider() {
          if (fini || api.fini()) return;
          const ok = angle === bon;
          if (!ok && !essais++) return api.essai(`${donne}° + ${angle}° = ${donne + angle}°. Il faut ${total}° en tout.`);
          fini = true; angle = bon; dessiner(true);
          const why = `${donne}° + ${bon}° = ${total}° : les deux angles forment un angle ${total === 90 ? 'droit' : 'plat'}.`;
          ok ? api.bon(why) : api.faux(why);
          reglage.remove(); btn.remove(); api.continuer();
        }
        const F0 = A.dessin(17); F0.rayon([0, 0], 0, 95).rayon([0, 0], donne, 95, { c: A.ROUGE }).secteur([0, 0], 0, donne, { txt: `${donne}°`, c: A.ROUGE, r: 30 });
        const reglage = h('label', { class: 'rj-regle' }, 'Rayon : ', mesure, curseur);
        api.stage.replaceChildren(
          h('div', { class: 'rj-question', html: `Forme l’angle <strong>${mot}</strong> de l’angle rouge.` }),
          h('div', { class: 'rj-ligne' }, h('div', { class: 'rj-carte cf-donne' }, h('div', { class: 'rj-dessin', html: F0.svg({ aria: `Angle rouge de ${donne}°` }) }), h('img', { class: 'rj-perso', src: art.img.garde, alt: '' })), plan),
          reglage, btn);
        dessiner();
      }
    });
  }
  MJ.GAMES = MJ.GAMES || {};
  MJ.GAMES['cf-lanterne'] = mount;
})(window.MJ);
